const identityApi = process.env.NEXT_PUBLIC_IDENTITY_API ?? "http://localhost:5101";
const learningApi = process.env.NEXT_PUBLIC_LEARNING_API ?? "http://localhost:5102";
const assessmentApi = process.env.NEXT_PUBLIC_ASSESSMENT_API ?? "http://localhost:5103";
const notificationApi = process.env.NEXT_PUBLIC_NOTIFICATION_API ?? "http://localhost:5104";

export type UserProfile = {
  id: string;
  fullName: string;
  role: string;
  email: string;
  program: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  teacherName: string;
  progressPercent: number;
  status: string;
};

export type Lesson = {
  id: string;
  courseId: string;
  title: string;
  startsAt: string;
  durationMinutes: number;
  location: string;
};

export type AssignmentItem = {
  id: string;
  courseId: string;
  title: string;
  dueDate: string;
  maxScore: number;
};

export type StudentProgress = {
  studentId: string;
  totalAssignments: number;
  submittedAssignments: number;
  averageScore: number;
};

export type NotificationMessage = {
  id: string;
  title: string;
  message: string;
  createdAt: string;
};

export type IntegrationEvent = {
  id: string;
  type: string;
  message: string;
  createdAt: string;
};

export async function getDashboardData() {
  // Frontend försöker hämta data från API:erna.
  // Om API:erna inte är igång visas enkel fallback-data så att sidan ändå fungerar.
  const user = await fetchJson<UserProfile>(`${identityApi}/users/me`, fallbackUser);
  const courses = await fetchJson<Course[]>(`${learningApi}/courses`, fallbackCourses);
  const lessons = await fetchJson<Lesson[]>(`${learningApi}/calendar`, fallbackLessons);
  const assignments = await fetchJson<AssignmentItem[]>(`${assessmentApi}/assignments`, fallbackAssignments);
  const progress = await fetchJson<StudentProgress>(`${assessmentApi}/progress/student/${user.id}`, fallbackProgress);
  const notifications = await fetchJson<NotificationMessage[]>(`${notificationApi}/notifications`, fallbackNotifications);
  const learningEvents = await fetchJson<IntegrationEvent[]>(`${learningApi}/events`, []);
  const assessmentEvents = await fetchJson<IntegrationEvent[]>(`${assessmentApi}/events`, []);
  const events = [...learningEvents, ...assessmentEvents];

  return { user, courses, lessons, assignments, progress, notifications, events };
}

async function fetchJson<T>(url: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(url, { cache: "no-store" });

    if (!response.ok) {
      return fallback;
    }

    return await response.json() as T;
  } catch {
    return fallback;
  }
}

const fallbackUser: UserProfile = {
  id: "u-1001",
  fullName: "Amina Yusuf",
  role: "Student",
  email: "amina@student.shiko.dev",
  program: "Product Design"
};

const fallbackCourses: Course[] = [
  {
    id: "c-101",
    title: "UI/UX Design Fundamentals",
    description: "Learn design systems, wireframes and prototypes.",
    teacherName: "Erik Lind",
    progressPercent: 68,
    status: "In Progress"
  },
  {
    id: "c-102",
    title: "ASP.NET Core Web API",
    description: "Build REST APIs for distributed systems.",
    teacherName: "Nora Admin",
    progressPercent: 42,
    status: "In Progress"
  }
];

const fallbackLessons: Lesson[] = [
  {
    id: "l-1001",
    courseId: "c-101",
    title: "Design tokens and components",
    startsAt: new Date(Date.now() + 86400000).toISOString(),
    durationMinutes: 90,
    location: "Online"
  },
  {
    id: "l-1002",
    courseId: "c-102",
    title: "Minimal APIs and service boundaries",
    startsAt: new Date(Date.now() + 172800000).toISOString(),
    durationMinutes: 120,
    location: "Classroom"
  }
];

const fallbackAssignments: AssignmentItem[] = [
  {
    id: "a-101",
    courseId: "c-101",
    title: "Create a component library",
    dueDate: new Date(Date.now() + 259200000).toISOString(),
    maxScore: 100
  },
  {
    id: "a-102",
    courseId: "c-102",
    title: "Build a REST endpoint",
    dueDate: new Date(Date.now() + 432000000).toISOString(),
    maxScore: 100
  }
];

const fallbackProgress: StudentProgress = {
  studentId: "u-1001",
  totalAssignments: 3,
  submittedAssignments: 1,
  averageScore: 86
};

const fallbackNotifications: NotificationMessage[] = [
  {
    id: "n-1001",
    title: "Live class starts soon",
    message: "Design tokens and components starts at 09:00.",
    createdAt: new Date().toISOString()
  }
];
