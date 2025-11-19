export const applicationTypes = [
  {
    id: 'data-integrity',
    title: 'Data Handling Issues',
    description: 'Request corrections for student or faculty records with supporting documents.',
    gradient: ['#FF6B6B', '#FF8E53'],
    badge: 'High Priority',
  },
  {
    id: 'accessibility',
    title: 'Limited Accessibility',
    description: 'Ask for remote document verification or virtual meetings with the DCO.',
    gradient: ['#24C8FF', '#6C63FF'],
    badge: 'Remote',
  },
  {
    id: 'workload',
    title: 'Repetitive Workload',
    description: 'Automate repetitive approvals and FAQs for staff to save time.',
    gradient: ['#FFA62B', '#FFDD57'],
    badge: 'Efficiency',
  },
  {
    id: 'centralization',
    title: 'Lack of Centralization',
    description: 'Merge attendance, course clash, and record updates in a single request.',
    gradient: ['#6EE7B7', '#3B82F6'],
    badge: 'Unified',
  },
  {
    id: 'communication',
    title: 'Inefficient Communication',
    description: 'Trigger instant push + email alerts for urgent DCO updates.',
    gradient: ['#7C3AED', '#F472B6'],
    badge: 'Instant',
  },
];

export const applicationMethods = [
  { id: 'camera', label: 'Camera Upload', description: 'Scan handwritten application using camera.' },
  { id: 'document', label: 'Upload PDF', description: 'Attach digital documents or official forms.' },
  { id: 'typing', label: 'Type Application', description: 'Compose a detailed request on-screen.' },
];

export const submittedApplications = [
  {
    id: 'APP-2312',
    type: 'Course Clash Resolution',
    submittedAt: 'Nov 18, 2025',
    status: 'Approved',
    notes: 'Registrar cleared updated timetable.',
  },
  {
    id: 'APP-2311',
    type: 'Attendance Review',
    submittedAt: 'Nov 16, 2025',
    status: 'Pending',
    notes: 'DCO verifying biometric logs.',
  },
  {
    id: 'APP-2309',
    type: 'Scholarship Appeal',
    submittedAt: 'Nov 12, 2025',
    status: 'Rejected',
    notes: 'Additional documents required.',
  },
];

export const announcements = [
  {
    id: 'campus-evacuation',
    title: 'Campus Evacuation Drill',
    summary: 'Mandatory drill for all departments scheduled tomorrow at 11 AM.',
    category: 'Emergency',
    postedAgo: '15m ago',
    gradient: ['#F73F52', '#FF884B'],
    content:
      'The DCO office is coordinating a comprehensive evacuation drill covering every academic block and hostel. Attendance is mandatory for students, faculty, and administrative staff. Please review evacuation routes posted in your departments and gather at the primary assembly points at least 10 minutes before the drill begins.',
  },
  {
    id: 'midterm-schedule',
    title: 'Mid-Term Exam Schedule',
    summary: 'Updated timings for mid-term exams are now available on the portal.',
    category: 'Semester',
    postedAgo: '2h ago',
    gradient: ['#F8CB2E', '#FDE68A'],
    content:
      'The examination branch has published revised time slots for the upcoming mid-terms after accommodating section swaps and lab availability. Download the PDF from the Exams tab or open Quick Access → Exam Status to sync reminders into your calendar.',
  },
  {
    id: 'guest-lecture-ai',
    title: 'Guest Lecture on AI',
    summary: 'Dr. Evelyn Reed will discuss AI governance in education tomorrow.',
    category: 'Batch',
    postedAgo: '1d ago',
    gradient: ['#38B6FF', '#4285F4'],
    content:
      'Seats are limited for the AI governance session. Priority will be given to batches 2021–2025. Use the Announcements screen to RSVP and attach any pre-reads or questions for the speaker.',
  },
  {
    id: 'library-hours',
    title: 'Library Hours Extended',
    summary: 'Main library now open till 2 AM for exam prep starting next week.',
    category: 'All',
    postedAgo: '2d ago',
    gradient: ['#8E2DE2', '#4A00E0'],
    content:
      'With course submissions and exams approaching, the main library will operate from 7 AM to 2 AM Monday through Saturday. Use your digital ID at the entrance kiosk and keep noise levels minimal.',
  },
];

export const notifications = [
  {
    id: 'grade',
    title: 'New Grade Posted',
    body: 'Your Math 101 assignment has been graded.',
    timeAgo: '5m ago',
  },
  {
    id: 'deadline',
    title: 'Upcoming Deadline',
    body: 'History project submissions close tomorrow at 11:59 PM.',
    timeAgo: '1h ago',
  },
  {
    id: 'message',
    title: 'New Message',
    body: 'You have a new message from Prof. Evans.',
    timeAgo: '3h ago',
  },
];

export const examStatuses = [
  {
    id: 'math-101',
    course: 'Math 101',
    status: 'Result Released',
    score: 'A',
    updatedAt: '5m ago',
  },
  {
    id: 'cs-205',
    course: 'CS 205',
    status: 'Evaluation In-progress',
    score: '--',
    updatedAt: '1h ago',
  },
  {
    id: 'phy-115',
    course: 'Physics 115',
    status: 'Pending Faculty Review',
    score: '--',
    updatedAt: '1d ago',
  },
];

export const aiAssistMessages = [
  {
    id: '1',
    sender: 'bot',
    message: 'Hey Alex! I can help you draft applications, check statuses, or summarize announcements.',
    timestamp: '09:30 AM',
  },
  {
    id: '2',
    sender: 'user',
    message: 'Need help writing an application for attendance correction.',
    timestamp: '09:31 AM',
  },
  {
    id: '3',
    sender: 'bot',
    message:
      'Sure! Mention the dates you missed, attach supporting logs, and highlight any approved leave. Want me to generate a template?',
    timestamp: '09:31 AM',
  },
];

