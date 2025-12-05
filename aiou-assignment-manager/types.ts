export interface Assignment {
  id: string;
  number: string; // e.g., "01"
  name?: string; // New field for user-friendly name
  courseName: string;
  courseCode: string;
  totalPages: number;
  fileSizeMB?: number; // Desired max file size
  studentName: string;
  studentId: string;
  semester: string;
  createdAt: number;
  // In a full app, we would store per-page content here. 
  // For this printable generator, we'll mostly rely on the structure, 
  // but allow ephemeral editing or basic storage if needed.
  pagesContent?: string[]; 
  
  // Cover page fields
  universityName?: string;
  submissionDate?: string;
  marksObtained?: string;
  teacherName?: string;
  subject?: string;
}

export interface User {
  username: string;
}

export enum AppState {
  AUTH = 'AUTH',
  DASHBOARD = 'DASHBOARD',
  VIEW_ASSIGNMENT = 'VIEW_ASSIGNMENT',
}