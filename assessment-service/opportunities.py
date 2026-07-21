"""
opportunities.py

Defines the master list of SkillCycle 'opportunities' that a user can be
matched to, based on their skill assessment questionnaire answers.

Each opportunity has a tag profile. Tags are lowercase strings that get
compared against tags extracted from the user's answers (see scoring.py).

To add a new opportunity later, just add a new dict to OPPORTUNITIES —
no other code needs to change.
"""

OPPORTUNITIES = [
    {
        "id": "handmade_products",
        "title": "Selling Handmade Products",
        "description": "List handmade crafts, art, or DIY products on the SkillCycle marketplace.",
        "tags": ["handmade", "crafts", "painting", "art", "diy", "sewing", "knitting", "jewellery"],
        "education_weight": ["any"],
        "experience_weight": ["none", "less_than_1", "1_to_3", "3_plus"],
    },
    {
        "id": "repair_services",
        "title": "Repair Services",
        "description": "Offer repair services for electronics, furniture, or appliances in your local community.",
        "tags": ["repair", "electronics", "carpentry", "mechanical", "furniture", "technical", "troubleshooting"],
        "education_weight": ["diploma", "graduate", "any"],
        "experience_weight": ["1_to_3", "3_plus"],
    },
    {
        "id": "freelancing",
        "title": "Freelancing",
        "description": "Freelance in writing, design, coding, or other digital services.",
        "tags": ["coding", "writing", "design", "programming", "video-editing", "graphic-design", "content"],
        "education_weight": ["graduate", "postgraduate", "any"],
        "experience_weight": ["1_to_3", "3_plus"],
    },
    {
        "id": "tutoring",
        "title": "Tutoring",
        "description": "Teach students or peers in academic subjects or skills you're strong in.",
        "tags": ["teaching", "subject-knowledge", "mentoring", "education", "explaining", "academics"],
        "education_weight": ["graduate", "postgraduate"],
        "experience_weight": ["none", "less_than_1", "1_to_3", "3_plus"],
    },
    {
        "id": "art_commissions",
        "title": "Art Commissions",
        "description": "Take custom art or design commissions from local buyers.",
        "tags": ["painting", "drawing", "art", "sketching", "digital-art", "illustration", "creative"],
        "education_weight": ["any"],
        "experience_weight": ["none", "less_than_1", "1_to_3", "3_plus"],
    },
    {
        "id": "gardening_services",
        "title": "Gardening Services",
        "description": "Provide gardening, landscaping, or plant care services locally.",
        "tags": ["gardening", "plants", "landscaping", "outdoors", "nature"],
        "education_weight": ["any"],
        "experience_weight": ["none", "less_than_1", "1_to_3", "3_plus"],
    },
    {
        "id": "home_business",
        "title": "Small Home Business",
        "description": "Start a small home-based business, such as homemade food or a home bakery.",
        "tags": ["cooking", "baking", "homemade-food", "recipes", "entrepreneurship", "business"],
        "education_weight": ["any"],
        "experience_weight": ["none", "less_than_1", "1_to_3", "3_plus"],
    },
    {
        "id": "community_services",
        "title": "Local Community Services",
        "description": "Offer services like event help, errands, pet care, or childcare in your community.",
        "tags": ["community", "childcare", "pet-care", "event-management", "organizing", "helping"],
        "education_weight": ["any"],
        "experience_weight": ["none", "less_than_1", "1_to_3", "3_plus"],
    },
    {
        "id": "second_hand_reselling",
        "title": "Second-Hand Product Reselling",
        "description": "Sell second-hand clothes, books, furniture, or electronics you no longer need.",
        "tags": ["second-hand", "reselling", "clothes", "books", "furniture", "electronics", "decluttering"],
        "education_weight": ["any"],
        "experience_weight": ["none", "less_than_1", "1_to_3", "3_plus"],
    },
]


def get_all_tags():
    """Utility: returns the set of all known tags across opportunities."""
    tags = set()
    for opp in OPPORTUNITIES:
        tags.update(opp["tags"])
    return sorted(tags)
