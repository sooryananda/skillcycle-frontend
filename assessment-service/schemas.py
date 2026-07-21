"""
schemas.py

Pydantic models that define the shape of data flowing in and out of the
/assess endpoint. FastAPI uses these for automatic validation, and for
generating the interactive API docs at /docs.
"""

from typing import List, Optional
from pydantic import BaseModel, Field


class AssessmentRequest(BaseModel):
    education: str = Field(
        ...,
        description="Highest education level",
        examples=["graduate"],
    )
    skills: List[str] = Field(
        default_factory=list,
        description="List of skill tags selected/entered by the user",
        examples=[["painting", "cooking"]],
    )
    interests: List[str] = Field(
        default_factory=list,
        description="List of interest tags selected/entered by the user",
        examples=[["art", "gardening"]],
    )
    experience: str = Field(
        ...,
        description="Experience bucket",
        examples=["1_to_3"],
    )
    hobbies: List[str] = Field(
        default_factory=list,
        description="Free-text hobbies converted into tags",
        examples=[["knitting", "baking"]],
    )


class Recommendation(BaseModel):
    opportunity_id: str
    title: str
    description: str
    match_score: int
    matched_tags: List[str]


class AssessmentResponse(BaseModel):
    recommendations: List[Recommendation]
