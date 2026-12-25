export interface EducationMilestone {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  dates: string;
  note: string;
}

export const EDUCATION: EducationMilestone[] = [
  {
    id: "btech",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering",
    institution: "Vardhaman College of Engineering",
    location: "Shamshabad, Hyderabad, Telangana",
    dates: "2023 – 2027 (expected)",
    note:
      "8.49 CGPA (as of late 2026); focused on machine learning, systems, and competitive programming alongside GATE 2027 CSE prep.",
  },
  {
    id: "intermediate",
    degree: "Intermediate (Class XI–XII)",
    field: "Mathematics, Physics & Chemistry (MPC)",
    institution: "Sri Chaitanya Junior Kalasala",
    location: "Hyderabad, Telangana",
    dates: "2021 – 2023",
    note:
      "Core analytical track in mathematics, physics, and chemistry prior to undergraduate CS.",
  },
  {
    id: "linguaskill",
    degree: "Linguaskill Business — CEFR C1",
    field: "English proficiency",
    institution: "Cambridge English",
    location: "Cambridge University Press & Assessment",
    dates: "Dec 2025",
    note:
      "Certified advanced workplace and business English proficiency.",
  },
  {
    id: "smart-coder",
    degree: "Certified Smart Coder (DSA)",
    field: "Data structures & algorithms",
    institution: "Smart Interviews",
    location: "",
    dates: "Confirm issue month/year",
    note:
      "Algorithmic problem-solving credential spanning core data structures and competitive programming fundamentals.",
  },
];
