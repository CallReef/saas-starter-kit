from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
from datetime import timedelta
import httpx
from ..core.database import get_db
from ..core.security import create_access_token
from ..core.config import settings
from ..models.user import User
from ..schemas.auth import Token
from ..api.dependencies import get_current_active_user

router = APIRouter(prefix="/oauth", tags=["oauth"])


@router.post("/google")
async def google_oauth(request: Request, db: Session = Depends(get_db)):
    """Handle Google OAuth login"""
    body = await request.json()
    access_token = body.get("access_token")
    
    if not access_token:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Access token required"
        )
    
    # Verify token with Google
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"https://www.googleapis.com/oauth2/v2/userinfo?access_token={access_token}"
        )
        
        if response.status_code != 200:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid Google access token"
            )
        
        google_user = response.json()
    
    # Check if user exists
    user = db.query(User).filter(User.google_id == google_user["id"]).first()
    
    if not user:
        # Check if user exists with same email
        user = db.query(User).filter(User.email == google_user["email"]).first()
        
        if user:
            # Link Google account to existing user
            user.google_id = google_user["id"]
            db.commit()
        else:
            # Create new user
            user = User(
                email=google_user["email"],
                username=google_user["email"].split("@")[0],
                full_name=google_user.get("name"),
                google_id=google_user["id"],
                is_verified=True
            )
            db.add(user)
            db.commit()
            db.refresh(user)
    
    # Create JWT token
    access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}


@router.post("/github")
async def github_oauth(request: Request, db: Session = Depends(get_db)):
    """Handle GitHub OAuth login"""
    body = await request.json()
    access_token = body.get("access_token")
    
    if not access_token:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Access token required"
        )
    
    # Verify token with GitHub
    async with httpx.AsyncClient() as client:
        headers = {"Authorization": f"token {access_token}"}
        response = await client.get("https://api.github.com/user", headers=headers)
        
        if response.status_code != 200:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid GitHub access token"
            )
        
        github_user = response.json()
    
    # Check if user exists
    user = db.query(User).filter(User.github_id == github_user["id"]).first()
    
    if not user:
        # Check if user exists with same email
        user = db.query(User).filter(User.email == github_user["email"]).first()
        
        if user:
            # Link GitHub account to existing user
            user.github_id = github_user["id"]
            db.commit()
        else:
            # Create new user
            user = User(
                email=github_user["email"],
                username=github_user["login"],
                full_name=github_user.get("name"),
                github_id=github_user["id"],
                is_verified=True
            )
            db.add(user)
            db.commit()
            db.refresh(user)
    
    # Create JWT token
    access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}
