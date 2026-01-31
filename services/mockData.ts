
import { Job, Testimonial } from '../types';

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'TechFlow Solutions',
    location: 'Kolkata, India',
    type: 'Full-time',
    category: 'IT & Software',
    salary: '₹12L - ₹18L per annum',
    description: 'We are looking for an experienced Software Engineer with proficiency in React and Node.js to lead our core development team.',
    requirements: ['5+ years experience', 'Strong Javascript skills', 'Cloud experience (AWS/Azure)', 'Leadership qualities'],
    postedAt: '2024-03-20',
    isOverseas: false,
    employerId: 'e1'
  },
  {
    id: '2',
    title: 'Registered Nurse',
    company: 'MediCare International',
    location: 'London, UK',
    type: 'Full-time',
    category: 'Healthcare',
    salary: '£35,000 - £45,000 per annum',
    description: 'Placement Leadership is facilitating recruitment for several NHS trusts in the United Kingdom. Relocation assistance provided.',
    requirements: ['B.Sc Nursing', 'Valid License', 'IELTS/OET Score 7.0+', 'Compassionate care'],
    postedAt: '2024-03-18',
    isOverseas: true,
    employerId: 'e2'
  },
  {
    id: '3',
    title: 'Construction Project Manager',
    company: 'Al-Bahar Construction',
    location: 'Dubai, UAE',
    type: 'Contract',
    category: 'Civil Engineering',
    salary: 'AED 15,000 - 20,000 per month',
    description: 'Lead large-scale infrastructure projects in the heart of Dubai. Tax-free salary and excellent benefits.',
    requirements: ['PMP Certification', '10+ years experience', 'Gulf experience preferred', 'Strong communication'],
    postedAt: '2024-03-15',
    isOverseas: true,
    employerId: 'e3'
  }
];

export const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Anirudh Mazumdar',
    role: 'Lead Architect, Singapore Delta',
    content: 'Placement Leadership transformed my career trajectory. Their deep understanding of the overseas visa process made my transition to Singapore completely stress-free.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=75&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Priyanka Chatterjee',
    role: 'Senior Nursing Officer, NHS UK',
    content: 'The team at PL provided end-to-end support for my OET exams and London placement. They are truly the bridge to international healthcare roles.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=75&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Rahul Sharma',
    role: 'Project Manager, Dubai Infrastructure',
    content: 'From Kolkata to Dubai, the journey was seamless. PL handled all documentation for my civil engineering role with absolute precision.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=75&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Megha Singhania',
    role: 'Software Engineer, Google India',
    content: 'Even for domestic placements, their connections in the Bangalore and Kolkata tech circuits are unmatched. Found my dream role within 3 weeks.',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&q=75&auto=format&fit=crop'
  },
  {
    id: '5',
    name: 'Debasish Paul',
    role: 'Operations Head, Qatar Airways',
    content: 'Exceptional service! They guided me through the complex aviation recruitment process. Highly recommend for senior leadership roles.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=75&auto=format&fit=crop'
  },
  {
    id: '6',
    name: 'Arpita Mukherjee',
    role: 'Clinical Researcher, Canada Health',
    content: 'Moving to Toronto seemed impossible until I met the consultants at Placement Leadership. Their visa assistance is top-notch.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=75&auto=format&fit=crop'
  },
  {
    id: '7',
    name: 'Sagnik Ghosh',
    role: 'Senior Consultant, PwC Kolkata',
    content: 'The personal attention I received at their Poddar Court office was remarkable. They truly care about the candidate’s long-term growth.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&q=75&auto=format&fit=crop'
  },
  {
    id: '8',
    name: 'Ritu Varshney',
    role: 'HR Manager, Saudi Aramco',
    content: 'PL helped me navigate the HR recruitment landscape in the Middle East. Their expertise in international labor laws is invaluable.',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&q=75&auto=format&fit=crop'
  },
  {
    id: '9',
    name: 'Vikram Malhotra',
    role: 'Data Scientist, Microsoft USA',
    content: 'The mock interviews and resume polishing services at PL gave me the edge I needed for the US tech market. Truly a world-class agency.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=75&auto=format&fit=crop'
  }
];
