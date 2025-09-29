import { Student } from "@shared/schema";

export const studentsData: Student[] = [
  {
    id: "2023001",
    name: "Rohan Mishra",
    email: "john.smith@university.edu",
    dropoutProbability: 87,
    riskLevel: "high",
    reasons: ["Low Attendance", "Poor Grades"],
    attendance: {
      "Mathematics": 45,
      "Computer Science": 52,
      "Physics": 38,
      "Chemistry": 41,
    },
    grades: {
      "Mathematics": 2.1,
      "Computer Science": 2.3,
      "Physics": 1.8,
      "Chemistry": 2.0,
    },
    gpa: 2.05,
    communityServiceHours: 5,
  },
  {
    id: "2023045",
    name: "Abhinandan Kumar",
    email: "maria.johnson@university.edu",
    dropoutProbability: 54,
    riskLevel: "medium",
    reasons: ["Financial Issues", "Course Difficulty"],
    attendance: {
      "Mathematics": 78,
      "Computer Science": 82,
      "Physics": 75,
      "Chemistry": 80,
    },
    grades: {
      "Mathematics": 3.2,
      "Computer Science": 3.0,
      "Physics": 2.8,
      "Chemistry": 3.1,
    },
    gpa: 3.02,
    communityServiceHours: 12,
  },
  {
    id: "2023089",
    name: "Vyomika Singh",
    email: "alex.lee@university.edu",
    dropoutProbability: 12,
    riskLevel: "low",
    reasons: ["High Performance", "Good Engagement"],
    attendance: {
      "Mathematics": 95,
      "Computer Science": 93,
      "Physics": 96,
      "Chemistry": 94,
    },
    grades: {
      "Mathematics": 3.9,
      "Computer Science": 3.8,
      "Physics": 4.0,
      "Chemistry": 3.7,
    },
    gpa: 3.85,
    communityServiceHours: 25,
  },
];

export const currentStudentData: Student = {
  id: "2023156",
  name: "Sarah Wilson",
  email: "sarah.wilson@university.edu",
  dropoutProbability: 25,
  riskLevel: "low",
  reasons: ["Good Progress", "Active Participation"],
  attendance: {
    "Mathematics": 92,
    "Computer Science": 88,
    "Physics": 76,
    "Chemistry": 68,
  },
  grades: {
    "Mathematics": 3.8,
    "Computer Science": 3.6,
    "Physics": 3.2,
    "Chemistry": 3.0,
  },
  gpa: 3.4,
  communityServiceHours: 18,
};

export const statsData = {
  totalStudents: 247,
  highRisk: 23,
  mediumRisk: 45,
  lowRisk: 179,
};

export const dropoutTrendData = [
  { month: "Jan", high: 15, medium: 32, low: 200 },
  { month: "Feb", high: 18, medium: 38, low: 191 },
  { month: "Mar", high: 22, medium: 42, low: 183 },
  { month: "Apr", high: 20, medium: 45, low: 182 },
  { month: "May", high: 23, medium: 45, low: 179 },
];

export const marksProgressData = [
  { subject: "Math", semester1: 85, semester2: 88, current: 92 },
  { subject: "CS", semester1: 78, semester2: 82, current: 88 },
  { subject: "Physics", semester1: 72, semester2: 75, current: 76 },
  { subject: "Chemistry", semester1: 70, semester2: 68, current: 68 },
];

export const riskDistributionData = [
  { name: "Low Risk", value: 179, color: "#10b981" },
  { name: "Medium Risk", value: 45, color: "#f59e0b" },
  { name: "High Risk", value: 23, color: "#ef4444" },
];
