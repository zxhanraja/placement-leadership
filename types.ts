
export enum UserRole {
  CANDIDATE = 'CANDIDATE',
  EMPLOYER = 'EMPLOYER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  resumeUrl?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  category: string;
  salary: string;
  description: string;
  requirements: string[];
  postedAt: string;
  isOverseas: boolean;
  employerId: string;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  status: 'Pending' | 'Reviewing' | 'Interviewing' | 'Accepted' | 'Rejected';
  appliedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string;
}
