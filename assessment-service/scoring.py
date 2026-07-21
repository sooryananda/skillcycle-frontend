"""
scoring.py

Rule-based matching engine.

Approach:
1. Combine the user's skills + interests + hobbies into one tag set.
2. For each opportunity, compute overlap between user tags and opportunity tags.
3. Add small bonus points if education/experience fit the opportunity's
   expected weight buckets.
4. Convert raw overlap into a 0-100 match_score.
5. Sort opportunities by score, descending, and return the top matches.

This is intentionally simple and explainable (no ML training data required).
It can later be swapped for an embedding-similarity or ML-classifier based
approach without changing the API contract in schemas.py.
"""

from typing import List, Dict
from opportunities import OPPORTUNITIES


def _normalize_tags(tags: List[str]) -> set:
    return {t.strip().lower().replace(" ", "-") for t in tags if t.strip()}


def score_opportunities(
    education: str,
    skills: List[str],
    interests: List[str],
    experience: str,
    hobbies: List[str],
    top_n: int = 5,
) -> List[Dict]:
    user_tags = _normalize_tags(skills) | _normalize_tags(interests) | _normalize_tags(hobbies)
    education = education.strip().lower()
    experience = experience.strip().lower()

    results = []

    for opp in OPPORTUNITIES:
        opp_tags = set(opp["tags"])
        matched_tags = sorted(user_tags & opp_tags)

        # Base score: proportion of the opportunity's tags that the user matches,
        # weighted against how many tags the user actually provided.
        if not opp_tags:
            tag_score = 0.0
        else:
            tag_score = len(matched_tags) / len(opp_tags)

        score = tag_score * 80  # tags contribute up to 80 points

        # Education fit bonus (up to 10 points)
        if "any" in opp["education_weight"] or education in opp["education_weight"]:
            score += 10

        # Experience fit bonus (up to 10 points)
        if experience in opp["experience_weight"]:
            score += 10

        match_score = round(min(score, 100))

        # Only include opportunities with at least one matched tag,
        # or a reasonable baseline score (avoids showing 0% matches).
        if matched_tags or match_score >= 15:
            results.append({
                "opportunity_id": opp["id"],
                "title": opp["title"],
                "description": opp["description"],
                "match_score": match_score,
                "matched_tags": matched_tags,
            })

    results.sort(key=lambda r: r["match_score"], reverse=True)
    return results[:top_n]
