# Skill Assessment Service

FastAPI microservice that powers the "Skill Assessment" feature in the
SkillCycle app (Module 3). The main SkillCycle backend is written in Go, so
this stays a separate Python service rather than being merged into it — the
React frontend simply calls both APIs.

## Run it

```bash
cd assessment-service
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

Docs: http://127.0.0.1:8001/docs

## Wiring to the frontend

The frontend (`src/assessment/apiClient.js`) calls this service at
`http://127.0.0.1:8001` by default. To point it elsewhere (e.g. a deployed
URL), set an env var before building/running the frontend:

```
VITE_ASSESSMENT_API_URL=https://your-deployed-url
```

## Where it's used in the app

Clicking **Skill Assessment** in the navbar (desktop nav, or the mobile menu)
takes the user to `/skill-assessment`, which renders the same
form → loading → results flow from the original Skill Assessment module,
now embedded at `src/assessment/`.
