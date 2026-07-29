export type CategoryType = 'Semua' | 'Video Tutorial' | 'Tools' | 'Bonus';

export type ContentType = 'video' | 'link';

export interface PortalItem {
  id: string;
  title: string;
  description: string;
  category: 'Video Tutorial' | 'Tools' | 'Bonus';
  type: ContentType;
  url: string;
  thumbnailUrl?: string;
  youtubeId?: string;
  badgeText?: string;
  accessRole?: 'ALL' | 'ANGGOTA' | 'ADMIN';
  createdAt: string;
  clickCount?: number;
}

export interface UserMember {
  id: string;
  email: string;
  name: string;
  role: 'ANGGOTA' | 'ADMIN' | 'VIP';
  status: 'Aktif' | 'Pending' | 'Nonaktif';
  registeredAt: string;
}

export interface GasConfig {
  sheetName: string;
  sheetId: string;
  webAppTitle: string;
  requireAuth: boolean;
}
