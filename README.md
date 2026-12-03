# GriyaLaju SQL Practice Lab

[Open the lab](https://subhanaristiadi.github.io/griyalaju-sql-practice-lab/)

75 PostgreSQL exercises for the GriyaLaju property dataset: all 44 original business questions plus 31 additional exercises. The UI is adapted from [Klinik Medinara SQL Practice Lab](https://github.com/subhanaristiadi/klinikmedinara-sql-practice-lab), with the same layout, light/dark themes, and a complete Indonesian/English language switch.

- Query execution, result tables, server-side answer validation, and reference SQL.
- Local answers, notes, completion progress, search, filters, and JSON export/import.
- The first 44 business questions retain the original wording and numbering.
- Strategic exercises specify reproducible evidence outputs; interpretation belongs in personal notes.
- Outcome snapshots are not longitudinal funnel transitions. Correlation is not causality.

## Architecture

GitHub Pages serves only the frontend. A Python/Flask API runs on Render and connects to Neon over TLS using `griyalaju_reader`, a dedicated SELECT-only role. The `griyalaju` database lives in its own `griyalaju-sql-practice-lab` Neon project (`frosty-sun-73374595`), on the `production` branch. Both Neon and Render use the requested second accounts.

| Table | Rows |
| --- | ---: |
| agencies | 20 |
| agents | 150 |
| listings | 1,000 |
| inquiries | 2,000 |
| transactions | 500 |

Period: January 2022–February 2025. Agent phone and email columns are omitted from the public practice dataset. Financial, date, relationship, and analytic fields retain the source values.

## Local development

Install `pip install -r requirements.txt`. Set `DATABASE_URL` in an ignored `.env` to the dedicated reader connection, and `REQUIRE_NON_SUPERUSER=true`. Run `python server.py` for API development. The frontend API base is configured in `index.html`; set it to `http://127.0.0.1:8000` when using the local API. Copy only `index.html`, `i18n.js`, `exercises.json`, and `docs/` into `_site/`, then serve with `python -m http.server 5500 --bind 127.0.0.1 --directory _site`. Never serve the repository root when it contains credentials.

Place the five source CSVs in an ignored `data/` directory (omit phone and email from agents.csv to match schema.sql). To initialize a **new empty database**, supply its owner connection as `DATABASE_URL` and run `python seed.py`. It refuses to load into a nonempty database and never drops tables. Keep the owner credential out of the running public API. Provision a SELECT-only role for the five public tables after seeding.

## Validation

Run `python scripts/verify.py` using the reader connection. It executes all 75 references, checks result comparisons and representative Flask validation requests, rejects changed result sets, checks CSV row counts, unsafe SQL rejection, API errors, and CORS. `--update-columns` refreshes the expected output column contract from PostgreSQL.

`scripts/catalog.py` is the bilingual catalog source. After editing it, run it and then `python scripts/verify.py --update-columns` before committing. Strict validation compares column names/order and row multisets, including duplicate counts; output row order is unrestricted. Required numeric rounding and ranking tie rules are described per exercise. Results are capped at 2,000 rows and 1 MB; a truncated answer never passes validation.

## Deployment

The Pages workflow publishes only `index.html`, `i18n.js`, `exercises.json`, and documentation. The backend/reference queries remain repository source, not Pages assets. Raw CSVs are excluded from Git and remain local; the API reads the hosted Neon dataset. Reference SQL can also be intentionally revealed through the API.

Render configuration (directly managed through the Render service, no Blueprint sync):

- Runtime: Python 3.13; region: Virginia; compute plan: Free.
- Build: `pip install -r requirements.txt`
- Start: `gunicorn server:app --bind 0.0.0.0:$PORT --workers 1 --threads 4 --timeout 150`
- `DATABASE_URL`: Neon reader connection, configured only in Render environment.
- `REQUIRE_NON_SUPERUSER=true`
- `CORS_ALLOWED_ORIGINS=https://subhanaristiadi.github.io`
- Health endpoint: `/health`; query endpoint: `/api/query`; validation endpoint: `/api/validate`.

The service enforces read-only transactions, a SELECT/CTE AST allowlist, table/function allowlists, statement timeouts, response limits, and bounded concurrency. One Gunicorn worker keeps the in-memory rate limiter and concurrency limit consistent. Free services can take time to wake after inactivity; the frontend provides a retry control.

Progress is stored per browser and is not an account or cross-device sync. Export it before clearing browser storage.
