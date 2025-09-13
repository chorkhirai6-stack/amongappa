export interface Ebook {
  id: string;
  title: string;
  author: string;
  description: string;
  coverImageUrl: string;
  fileUrl: string;
}

export type UserRole = 'admin' | 'user' | null;

export interface User {
  email: string;
  password: string;
  role: UserRole;
  name?: string;
  profilePictureUrl?: string;
}

export interface MonetizationSettings {
  costPerAdView: number;
}

export interface LoginRecord {
  userEmail: string;
  timestamp: string;
}

export interface DownloadRecord {
  userEmail: string;
  ebookId: string;
  timestamp: string;
}
