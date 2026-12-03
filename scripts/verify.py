"""Exercise every reference against PostgreSQL and test the API safety boundary.

Usage: DATABASE_URL=<reader> python scripts/verify.py [--update-columns]
An optional --credential-bridge URL reads credentials once from a local,
short-lived in-memory bridge; no credentials are saved or printed.
"""
import os,sys,json,csv,urllib.request
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
if '--credential-bridge' in sys.argv:
    url=sys.argv[sys.argv.index('--credential-bridge')+1]
    with urllib.request.urlopen(url) as r: os.environ['DATABASE_URL']=json.load(r)['reader']
os.environ['REQUIRE_NON_SUPERUSER']='true'
import server
server.app.config['RATELIMIT_ENABLED']=False
server.limiter.enabled=False
exercises=json.loads((ROOT/'exercises.json').read_text(encoding='utf-8'))
assert len(exercises)==len(server.REFERENCES)==75
assert all(x.get('business_question_en') and x.get('limitations_en') and x.get('title_en') for x in exercises)
client=server.app.test_client()
assert client.get('/health').status_code==200
# Reuse one verified read-only connection for the batch. Production still opens
# independent connections; health above exercises its real privilege checks.
verified_connection=server.connect_db()
class BorrowedConnection:
    def cursor(self,*a,**kw): return verified_connection.cursor(*a,**kw)
    def rollback(self): return verified_connection.rollback()
    def close(self): pass
server.connect_db=lambda: BorrowedConnection()
report=[]
for ex in exercises:
    sql=server.REFERENCES[ex['id']]['sql']
    server.validate_sql(sql)
    with verified_connection.cursor() as cur:
        cur.execute(sql)
        columns=[c.name for c in cur.description]
        rows=[[server.json_safe(v) for v in row] for row in cur.fetchall()]
    verified_connection.rollback()
    result={'columns':columns,'rows':rows,'row_count':len(rows),'truncated':len(rows)>server.MAX_ROWS}
    assert not result['truncated'],ex['id']
    if '--update-columns' in sys.argv: ex['expected_output']=result['columns']
    else: assert ex['expected_output']==result['columns'],ex['id']
    assert server.compare_results(result,result,{})['passed']
    if ex['id'] in ['GL-01','GL-44','GL-71']:
        checked=client.post('/api/validate',json={'exercise_id':ex['id'],'sql':sql})
        assert checked.status_code==200,(ex['id'],checked.get_json())
        assert checked.get_json()['validation']['passed'],ex['id']
    wrong={**result,'rows':result['rows'][:-1] if result['rows'] else [[None]*len(result['columns'])]}
    assert not server.compare_results(wrong,result,{})['passed']
    report.append({'id':ex['id'],'rows':result['row_count'],'columns':result['columns']})
    print(ex['id'],'PASS',result['row_count'],'rows',flush=True)
for table in server.TABLES:
    with (ROOT/'data'/f'{table}.csv').open(encoding='utf-8',newline='') as f: expected=sum(1 for _ in csv.DictReader(f))
    assert server.execute_query(f'SELECT count(*) FROM {table}')['rows'][0][0]==expected
for bad in ['DELETE FROM listings','SELECT 1; SELECT 2','WITH x AS (DELETE FROM listings RETURNING *) SELECT * FROM x','SELECT * INTO bad FROM listings','SELECT * FROM listings FOR UPDATE','SELECT pg_sleep(10)','SELECT * FROM pg_catalog.pg_authid','SELECT * FROM information_schema.tables',"SELECT set_config('transaction_read_only','off',false)","SELECT pg_read_file('/etc/passwd')"]:
    response=client.post('/api/query',json={'sql':bad})
    assert response.status_code==422,(bad,response.status_code)
assert client.post('/api/query',json=[]).status_code==400
assert client.post('/api/validate',json={'exercise_id':'missing','sql':'SELECT 1'}).status_code==404
cors=client.options('/api/query',headers={'Origin':'https://subhanaristiadi.github.io','Access-Control-Request-Method':'POST'})
assert cors.headers['Access-Control-Allow-Origin']=='https://subhanaristiadi.github.io'
assert 'Access-Control-Allow-Origin' not in client.get('/',headers={'Origin':'https://untrusted.example'}).headers
if '--update-columns' in sys.argv: (ROOT/'exercises.json').write_text(json.dumps(exercises,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(ROOT/'verification.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print('PASS: 75 live references and result comparisons; representative API validations; CSV counts; unsafe SQL rejection; API errors; CORS.')
verified_connection.close()
