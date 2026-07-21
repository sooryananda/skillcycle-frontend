"""
main.py

FastAPI application for the SkillCycle Skill Assessment & Opportunity
Recommendation module.

Run locally:
    pip install -r requirements.txt
    uvicorn main:app --reload --port 8001

Then open http://127.0.0.1:8001/docs for the interactive API docs.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from schemas import AssessmentRequest, AssessmentResponse
from scoring import score_opportunities

app = FastAPI(
    title="SkillCycle - Skill Assessment Service",
    description="Recommends monetization opportunities based on a user's skill assessment answers.",
    version="1.0.0",
)

# Allow the React frontend (running on a different port) to call this API.
# Tighten allow_origins to your actual frontend URL(s) in production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.post("/assess", response_model=AssessmentResponse)
def assess(payload: AssessmentRequest):
    recommendations = score_opportunities(
        education=payload.education,
        skills=payload.skills,
        interests=payload.interests,
        experience=payload.experience,
        hobbies=payload.hobbies,
    )
    return {"recommendations": recommendations}
