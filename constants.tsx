
import { Role } from './types';

interface NavLink {
  path: string;
  label: string;
  roles: Role[];
}

export const NAV_LINKS: NavLink[] = [
  // Fix: Use Role enum for type safety
  { path: '/dashboard', label: 'Dashboard', roles: [Role.STUDENT] },
  // Fix: Use Role enum for type safety
  { path: '/activities', label: 'My Activities', roles: [Role.STUDENT] },
  // Fix: Use Role enum for type safety
  { path: '/activities/add', label: 'Add Activity', roles: [Role.STUDENT] },
  // Fix: Use Role enum for type safety
  { path: '/approval-queue', label: 'Verification Queue', roles: [Role.FACULTY, Role.ADMIN] },
  // Fix: Use Role enum for type safety
  { path: '/analytics', label: 'Analytics', roles: [Role.ADMIN] },
];

export const ACTIVITY_TYPES = [
    'certificate', 'conference', 'workshop', 'internship', 
    'volunteering', 'leadership', 'competition', 'club', 'project', 'paper'
];
