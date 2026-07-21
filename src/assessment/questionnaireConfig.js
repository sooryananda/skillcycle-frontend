// questionnaireConfig.js
//
// Defines the steps of the multi-step Skill Assessment form.
// Keeping this in a config file means adding/editing questions later
// doesn't require touching the form logic itself.

export const EDUCATION_OPTIONS = [
  { value: "high_school", label: "High School" },
  { value: "diploma", label: "Diploma" },
  { value: "graduate", label: "Graduate" },
  { value: "postgraduate", label: "Postgraduate" },
  { value: "other", label: "Other" },
];

export const EXPERIENCE_OPTIONS = [
  { value: "none", label: "No experience yet" },
  { value: "less_than_1", label: "Less than 1 year" },
  { value: "1_to_3", label: "1 - 3 years" },
  { value: "3_plus", label: "3+ years" },
  { value: "other", label: "Other" },
];

export const SKILL_OPTIONS = [
  "Painting", "Cooking", "Baking", "Sewing", "Knitting", "Coding",
  "Writing", "Design", "Repair", "Electronics", "Carpentry",
  "Teaching", "Gardening", "Photography", "Handmade Crafts", "Others",
];

export const INTEREST_OPTIONS = [
  "Art", "Food", "Technology", "Gardening", "Fashion", "Education",
  "Community Service", "Business", "Music", "Outdoors", "Others",
];

export const STEPS = [
  { key: "education", title: "Your Education" },
  { key: "skills", title: "Your Skills" },
  { key: "interests", title: "Your Interests" },
  { key: "experience", title: "Your Experience" },
  { key: "hobbies", title: "Your Hobbies" },
];
