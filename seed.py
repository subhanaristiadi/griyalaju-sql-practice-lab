"""Load an EMPTY GriyaLaju database atomically. Never drops existing tables.

Set DATABASE_URL to the database owner connection. This is a one-time admin task;
the running API uses a separate SELECT-only role.
"""
import csv, os
from pathlib import Path
import psycopg2
from psycopg2 import sql

ROOT=Path(__file__).resolve().parent
def seed():
    with psycopg2.connect(os.environ['DATABASE_URL'], sslmode='require') as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT tablename FROM pg_tables WHERE schemaname='public'")
            if cur.fetchall():
                raise RuntimeError('Refusing to seed a nonempty database.')
            cur.execute((ROOT/'schema.sql').read_text(encoding='utf-8'))
            for table in ['agencies','agents','listings','inquiries','transactions']:
                with (ROOT/'data'/f'{table}.csv').open(encoding='utf-8',newline='') as f:
                    columns=next(csv.reader(f)); f.seek(0)
                    command=sql.SQL('COPY {} ({}) FROM STDIN WITH (FORMAT CSV, HEADER TRUE)').format(sql.Identifier(table),sql.SQL(',').join(map(sql.Identifier,columns)))
                    cur.copy_expert(command.as_string(conn),f)
                cur.execute(sql.SQL('SELECT count(*) FROM {}').format(sql.Identifier(table)))
                print(table,cur.fetchone()[0])
            cur.execute('CREATE INDEX ON listings(agent_id); CREATE INDEX ON inquiries(listing_id); CREATE INDEX ON inquiries(agent_id); CREATE INDEX ON transactions(agent_id); CREATE INDEX ON transactions(listing_id);')
if __name__=='__main__': seed()
