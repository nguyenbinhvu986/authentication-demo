export type DummyRole = "admin" | "moderator" | "user";
export type AppRole = "ADMIN" | "HR" | "INTERVIEWER";

export type Permission =
  | "candidate:read"
  | "candidate:update"
  | "candidate:delete"
  | "candidate:salary:view"
  | "candidate:interview:note"
  | "user:manage";

// Quyền của từng role theo đề bài
export const rolePermissions: Record<AppRole, Permission[]> = {
  ADMIN: [
    "candidate:read",
    "candidate:update",
    "candidate:delete",
    "candidate:salary:view",
    "user:manage",
  ],
  HR: ["candidate:read", "candidate:update", "candidate:salary:view"],
  INTERVIEWER: ["candidate:read", "candidate:interview:note"],
};

export const roleMap: Record<DummyRole, AppRole> = {
  admin: "ADMIN",
  moderator: "HR",
  user: "INTERVIEWER",
};

export type CandidateStatus = "Mới" | "Đang xử lý" | "Đã tuyển";

export interface DummyUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  age: number;
  phone: string;
  address: { address: string; city: string };
  company: { name: string; title: string; department: string };
  role: DummyRole;
}

export interface AuthUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  role: AppRole;
  accessToken: string;
  refreshToken: string;
}

export interface Candidate {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  position: string;
  skills: string[];
  status: CandidateStatus;
  image: string;
  expectedSalary: number;
  assignedInterviewerId: number;
}

const SKILL_POOL = [
  "JavaScript",
  "React",
  "Giao tiếp",
  "Quản lý thời gian",
  "Excel",
  "Làm việc nhóm",
  "Phân tích dữ liệu",
  "Tiếng Anh",
];

const STATUS_LIST: CandidateStatus[] = ["Mới", "Đang xử lý", "Đã tuyển"];

export function toCandidate(u: DummyUser): Candidate {
  return {
    id: u.id,
    name: `${u.firstName} ${u.lastName}`,
    email: u.email,
    phone: u.phone,
    address: `${u.address?.address ?? ""}, ${u.address?.city ?? ""}`,
    position: u.company.title,
    skills: [SKILL_POOL[u.id % SKILL_POOL.length], SKILL_POOL[(u.id + 3) % SKILL_POOL.length]],
    status: STATUS_LIST[u.id % STATUS_LIST.length],
    image: u.image,
    expectedSalary: u.age * 1000000,
    assignedInterviewerId: u.id % 5,
  };
}

export function maskEmail(email: string): string {
  const [name, domain] = email.split("@");
  if (!domain) return "***";
  const visible = name.slice(0, 2);
  return `${visible}***@${domain}`;
}

export function maskPhone(phone: string): string {
  return phone.replace(/\d(?=\d{3})/g, "*");
}
