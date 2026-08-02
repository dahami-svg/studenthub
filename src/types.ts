export type CourseCode = 'CS101' | 'BIO202' | 'MATH301' | 'PHYS150' | 'ECON110' | 'ENG204';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface NoteComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  date: string;
  likes: number;
}

export interface NoteItem {
  id: string;
  title: string;
  course: CourseCode;
  courseName: string;
  author: string;
  authorAvatar: string;
  date: string;
  tags: string[];
  content: string;
  summary?: string;
  keyTakeaways?: string[];
  likes: number;
  downloads: number;
  isLiked?: boolean;
  aiGeneratedQuiz?: QuizQuestion[];
  comments: NoteComment[];
  fileUrl?: string;
  fileType?: 'pdf' | 'doc' | 'md' | 'image';
}

export interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  role: 'leader' | 'member';
  status: 'online' | 'offline' | 'studying';
}

export interface ResourceLink {
  id: string;
  title: string;
  url: string;
  addedBy: string;
  type: 'pdf' | 'link' | 'doc';
}

export interface GroupMessage {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export interface StudyGroup {
  id: string;
  name: string;
  course: CourseCode;
  courseName: string;
  description: string;
  memberCount: number;
  maxMembers: number;
  schedule: string;
  tags: string[];
  isPrivate: boolean;
  isJoined?: boolean;
  meetingLink?: string;
  members: GroupMember[];
  resources: ResourceLink[];
  messages: GroupMessage[];
  location: string;
}

export interface PeerTutor {
  id: string;
  name: string;
  avatar: string;
  major: string;
  rating: number;
  reviewsCount: number;
  coursesTaught: CourseCode[];
  hourlyRate: number; // 0 for volunteer/free peer tutoring
  bio: string;
  availability: string[];
  badges: string[];
  verifiedStudent: boolean;
}

export interface TutoringBooking {
  id: string;
  tutorId: string;
  tutorName: string;
  tutorAvatar: string;
  course: CourseCode;
  date: string;
  timeSlot: string;
  topic: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  meetingUrl: string;
}

export interface ChatChannel {
  id: string;
  name: string;
  course?: CourseCode;
  category: 'courses' | 'general' | 'exam-prep';
  unreadCount: number;
  description: string;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  isAi?: boolean;
  codeSnippet?: {
    language: string;
    code: string;
  };
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  mastered?: boolean;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  course: CourseCode;
  description: string;
  cards: Flashcard[];
  createdAt: string;
  author: string;
}

export interface StudySessionLog {
  id: string;
  topic: string;
  course: CourseCode;
  durationMinutes: number;
  date: string;
  quality: 'productive' | 'focused' | 'light';
}

export interface UserProfile {
  name: string;
  major: string;
  university: string;
  year: string;
  streakDays: number;
  totalStudyHours: number;
  xpPoints: number;
  avatar: string;
  email: string;
  enrolledCourses: CourseCode[];
}
