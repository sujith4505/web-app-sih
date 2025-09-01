
import { Role, ActivityType, ActivityStatus } from '../types';
import type { User, Activity } from '../types';

export const MOCK_USERS: User[] = [
  { id: 1, name: 'Rohan Sharma', email: 'rohan.s@example.edu', role: Role.STUDENT, dept: 'CSE' },
  { id: 2, name: 'Dr. Priya Mehta', email: 'priya.m@example.edu', role: Role.FACULTY, dept: 'CSE' },
  { id: 3, name: 'Admin User', email: 'admin@example.edu', role: Role.ADMIN, dept: 'Administration' },
  { id: 4, name: 'Aisha Khan', email: 'aisha.k@example.edu', role: Role.STUDENT, dept: 'ECE' },
];

let MOCK_ACTIVITIES: Activity[] = [
  { id: 1, studentId: 1, studentName: 'Rohan Sharma', type: ActivityType.INTERNSHIP, title: 'Summer Intern at TechCorp', description: 'Developed frontend features for a major client project.', issuer: 'TechCorp', startDate: '2023-06-01', endDate: '2023-08-01', status: ActivityStatus.VERIFIED, evidenceUrl: 'https://picsum.photos/200' },
  { id: 2, studentId: 1, studentName: 'Rohan Sharma', type: ActivityType.CERTIFICATE, title: 'React Advanced Certification', description: 'Completed an in-depth course on advanced React patterns.', issuer: 'Coursera', startDate: '2023-09-15', endDate: '2023-09-15', status: ActivityStatus.PENDING, evidenceUrl: 'https://picsum.photos/200' },
  { id: 3, studentId: 4, studentName: 'Aisha Khan', type: ActivityType.PROJECT, title: 'IoT Weather Station', description: 'Built and programmed a weather station using Raspberry Pi.', issuer: 'Personal Project', startDate: '2023-10-01', endDate: '2023-11-15', status: ActivityStatus.VERIFIED, evidenceUrl: 'https://picsum.photos/200' },
  { id: 4, studentId: 4, studentName: 'Aisha Khan', type: ActivityType.VOLUNTEERING, title: 'Code for Cause Volunteer', description: 'Mentored underprivileged students in basic programming.', issuer: 'NGO Connect', startDate: '2023-05-10', endDate: '2023-07-10', status: ActivityStatus.REJECTED, rejectionComment: 'Evidence is unclear. Please upload a certificate of appreciation.', evidenceUrl: 'https://picsum.photos/200' },
  { id: 5, studentId: 1, studentName: 'Rohan Sharma', type: ActivityType.COMPETITION, title: 'Smart India Hackathon 2023', description: 'Participated as team lead for a project on digital education.', issuer: 'Govt. of India', startDate: '2023-03-20', endDate: '2023-03-22', status: ActivityStatus.PENDING, evidenceUrl: 'https://picsum.photos/200' },
  { id: 6, studentId: 4, studentName: 'Aisha Khan', type: ActivityType.LEADERSHIP, title: 'Student Council Secretary', description: 'Organized student events and managed council budgets.', issuer: 'University Student Council', startDate: '2022-08-01', endDate: '2023-05-01', status: ActivityStatus.PENDING, evidenceUrl: 'https://picsum.photos/200' },
];

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const fetchActivitiesByStudent = async (studentId: number): Promise<Activity[]> => {
  await delay(500);
  return MOCK_ACTIVITIES.filter(a => a.studentId === studentId);
};

export const fetchPendingActivities = async (dept: string): Promise<Activity[]> => {
  await delay(500);
  return MOCK_ACTIVITIES.filter(a => {
      const student = MOCK_USERS.find(u => u.id === a.studentId);
      return a.status === ActivityStatus.PENDING && student?.dept === dept;
  });
};

export const addActivity = async (activityData: Omit<Activity, 'id' | 'status' | 'studentName'>): Promise<Activity> => {
  await delay(500);
  const student = MOCK_USERS.find(u => u.id === activityData.studentId);
  const newActivity: Activity = {
    ...activityData,
    id: MOCK_ACTIVITIES.length + 1,
    status: ActivityStatus.PENDING,
    studentName: student?.name
  };
  MOCK_ACTIVITIES.push(newActivity);
  return newActivity;
};

export const updateActivityStatus = async (activityId: number, status: ActivityStatus, comment?: string): Promise<Activity> => {
  await delay(500);
  const activity = MOCK_ACTIVITIES.find(a => a.id === activityId);
  if (!activity) {
    throw new Error('Activity not found');
  }
  activity.status = status;
  if (status === ActivityStatus.REJECTED) {
    activity.rejectionComment = comment;
  }
  return activity;
};

export const getAdminAnalytics = async () => {
  await delay(500);
  return {
    activitiesByType: [
      { name: 'Internship', value: MOCK_ACTIVITIES.filter(a=>a.type === 'internship').length },
      { name: 'Certificate', value: MOCK_ACTIVITIES.filter(a=>a.type === 'certificate').length },
      { name: 'Project', value: MOCK_ACTIVITIES.filter(a=>a.type === 'project').length },
      { name: 'Competition', value: MOCK_ACTIVITIES.filter(a=>a.type === 'competition').length },
      { name: 'Volunteering', value: MOCK_ACTIVITIES.filter(a=>a.type === 'volunteering').length },
    ],
    verifiedVsPending: [
        { name: 'Verified', value: MOCK_ACTIVITIES.filter(a=>a.status === 'verified').length, fill: '#059669' },
        { name: 'Pending', value: MOCK_ACTIVITIES.filter(a=>a.status === 'pending').length, fill: '#F97316' },
        { name: 'Rejected', value: MOCK_ACTIVITIES.filter(a=>a.status === 'rejected').length, fill: '#DC2626' },
    ]
  };
};
