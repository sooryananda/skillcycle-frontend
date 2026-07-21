// apiClient.js
//
// Thin wrapper around fetch() for talking to the Skill Assessment
// FastAPI backend. If the backend is not running, it falls back
// to a local JS implementation of the same scoring engine.

const API_BASE_URL = import.meta.env.VITE_ASSESSMENT_API_URL || "http://127.0.0.1:8001";

const OPPORTUNITIES = [
  {
    id: "handmade_products",
    title: "Selling Handmade Products",
    description: "List handmade crafts, art, or DIY products on the SkillCycle marketplace.",
    tags: ["handmade", "crafts", "painting", "art", "diy", "sewing", "knitting", "jewellery"],
    education_weight: ["any"],
    experience_weight: ["none", "less_than_1", "1_to_3", "3_plus"],
  },
  {
    id: "repair_services",
    title: "Repair Services",
    description: "Offer repair services for electronics, furniture, or appliances in your local community.",
    tags: ["repair", "electronics", "carpentry", "mechanical", "furniture", "technical", "troubleshooting"],
    education_weight: ["diploma", "graduate", "any"],
    experience_weight: ["1_to_3", "3_plus"],
  },
  {
    id: "freelancing",
    title: "Freelancing",
    description: "Freelance in writing, design, coding, or other digital services.",
    tags: ["coding", "writing", "design", "programming", "video-editing", "graphic-design", "content"],
    education_weight: ["graduate", "postgraduate", "any"],
    experience_weight: ["1_to_3", "3_plus"],
  },
  {
    id: "tutoring",
    title: "Tutoring",
    description: "Teach students or peers in academic subjects or skills you're strong in.",
    tags: ["teaching", "subject-knowledge", "mentoring", "education", "explaining", "academics"],
    education_weight: ["graduate", "postgraduate"],
    experience_weight: ["none", "less_than_1", "1_to_3", "3_plus"],
  },
  {
    id: "art_commissions",
    title: "Art Commissions",
    description: "Take custom art or design commissions from local buyers.",
    tags: ["painting", "drawing", "art", "sketching", "digital-art", "illustration", "creative"],
    education_weight: ["any"],
    experience_weight: ["none", "less_than_1", "1_to_3", "3_plus"],
  },
  {
    id: "gardening_services",
    title: "Gardening Services",
    description: "Provide gardening, landscaping, or plant care services locally.",
    tags: ["gardening", "plants", "landscaping", "outdoors", "nature"],
    education_weight: ["any"],
    experience_weight: ["none", "less_than_1", "1_to_3", "3_plus"],
  },
  {
    id: "home_business",
    title: "Small Home Business",
    description: "Start a small home-based business, such as homemade food or a home bakery.",
    tags: ["cooking", "baking", "homemade-food", "recipes", "entrepreneurship", "business"],
    education_weight: ["any"],
    experience_weight: ["none", "less_than_1", "1_to_3", "3_plus"],
  },
  {
    id: "community_services",
    title: "Local Community Services",
    description: "Offer services like event help, errands, pet care, or childcare in your community.",
    tags: ["community", "childcare", "pet-care", "event-management", "organizing", "helping"],
    education_weight: ["any"],
    experience_weight: ["none", "less_than_1", "1_to_3", "3_plus"],
  },
  {
    id: "second_hand_reselling",
    title: "Second-Hand Product Reselling",
    description: "Sell second-hand clothes, books, furniture, or electronics you no longer need.",
    tags: ["second-hand", "reselling", "clothes", "books", "furniture", "electronics", "decluttering"],
    education_weight: ["any"],
    experience_weight: ["none", "less_than_1", "1_to_3", "3_plus"],
  },
];

function normalizeTags(tags) {
  return tags
    .map((t) => t.trim().toLowerCase().replace(/\s+/g, "-"))
    .filter(Boolean);
}

function calculateScore(payload) {
  const { education, skills, interests, experience, hobbies } = payload;

  const normSkills = normalizeTags(skills || []);
  const normInterests = normalizeTags(interests || []);
  const normHobbies = normalizeTags(hobbies || []);

  const userTags = new Set([...normSkills, ...normInterests, ...normHobbies]);
  const normEducation = (education || "").trim().toLowerCase();
  const normExperience = (experience || "").trim().toLowerCase();

  const results = [];

  for (const opp of OPPORTUNITIES) {
    const oppTags = new Set(opp.tags);
    const matchedTags = [];

    for (const tag of userTags) {
      if (oppTags.has(tag)) {
        matchedTags.push(tag);
      }
    }
    matchedTags.sort();

    let tagScore = 0.0;
    if (oppTags.size > 0) {
      tagScore = matchedTags.length / oppTags.size;
    }

    let score = tagScore * 80; // tags contribute up to 80 points

    // Education fit bonus (up to 10 points)
    if (opp.education_weight.includes("any") || opp.education_weight.includes(normEducation)) {
      score += 10;
    }

    // Experience fit bonus (up to 10 points)
    if (opp.experience_weight.includes(normExperience)) {
      score += 10;
    }

    const matchScore = Math.min(Math.round(score), 100);

    // Only include if matched at least one tag or score >= 15
    if (matchedTags.length > 0 || matchScore >= 15) {
      results.push({
        opportunity_id: opp.id,
        title: opp.title,
        description: opp.description,
        match_score: matchScore,
        matched_tags: matchedTags,
      });
    }
  }

  results.sort((a, b) => b.match_score - a.match_score);
  return { recommendations: results.slice(0, 5) };
}

export async function submitAssessment(payload) {
  try {
    const response = await fetch(`${API_BASE_URL}/assess`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return await response.json();
    }
  } catch (err) {
    console.warn("Could not connect to FastAPI server. Running local matching engine fallback...", err);
  }

  // Local calculation fallback
  return calculateScore(payload);
}
