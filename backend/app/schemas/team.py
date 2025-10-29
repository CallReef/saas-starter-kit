from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from ..models.team import TeamRole


class TeamBase(BaseModel):
    name: str
    description: Optional[str] = None


class TeamCreate(TeamBase):
    pass


class TeamUpdate(TeamBase):
    name: Optional[str] = None
    description: Optional[str] = None


class TeamResponse(TeamBase):
    id: int
    slug: str
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None
    owner_id: int

    class Config:
        from_attributes = True


class Team(TeamResponse):
    pass


class TeamMemberBase(BaseModel):
    role: TeamRole = TeamRole.MEMBER


class TeamMemberCreate(TeamMemberBase):
    user_id: int


class TeamMember(TeamMemberBase):
    id: int
    is_active: bool
    joined_at: datetime
    user_id: int
    team_id: int

    class Config:
        from_attributes = True
