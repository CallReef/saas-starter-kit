from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings
from .api import auth, oauth, teams, billing, admin

app = FastAPI(
    title=settings.app_name,
    description="A comprehensive SaaS starter kit with authentication, billing, and team management",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(oauth.router)
app.include_router(teams.router)
app.include_router(billing.router)
app.include_router(admin.router)


@app.get("/")
def read_root():
    return {"message": "Welcome to SaaS Starter Kit API"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
