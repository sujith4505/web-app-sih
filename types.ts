
export enum Role {
  STUDENT = 'student',
  FACULTY = 'faculty',
  ADMIN = 'admin',
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  dept: string;
}

export enum ActivityType {
  CERTIFICATE = 'certificate',
  CONFERENCE = 'conference',
  WORKSHOP = 'workshop',
  INTERNSHIP = 'internship',
  VOLUNTEERING = 'volunteering',
  LEADERSHIP = 'leadership',
  COMPETITION = 'competition',
  CLUB = 'club',
  PROJECT = 'project',
  PAPER = 'paper',
}

export enum ActivityStatus {
  PENDING = 'pending',
  VERIFIED = 'verified',
  REJECTED = 'rejected',
}

export interface Activity {
  id: number;
  studentId: number;
  studentName?: string;
  type: ActivityType;
  title: string;
  description: string;
  issuer: string;
  startDate: string;
  endDate: string;
  status: ActivityStatus;
  evidenceUrl?: string;
  rejectionComment?: string;
}
