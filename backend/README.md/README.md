# SaaS Starter Kit - Backend API

FastAPI service that powers the SaaS Starter Kit. It ships with JWT
authentication, role-based access control, multi-tenant teams, Stripe billing
and an admin dashboard.

## Stack

- FastAPI + Uvicorn
- SQLAlchemy 2 + Alembic migrations
- PostgreSQL
- Stripe billing, SendGrid email, Google/GitHub OAuth

## Setup

```bash
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -e .                 # installs the backend and its dependencies

cp .env.example .env             # then fill in your own values
alembic upgrade head             # apply the database migrations
uvicorn app.main:app --reload    # API on http://localhost:8000
```

The API documentation is served at http://localhost:8000/docs.

## Tests

```bash
python -m pytest tests/ -v
```

The suite runs against an isolated SQLite database, so it never touches your
development data. GitHub Actions runs it on every push.
