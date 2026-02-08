import { LucideIcon } from 'lucide-react';

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: LucideIcon;
  isPrimary?: boolean;
}

export interface ProfileData {
  name: string;
  role: string;
  description: string;
  avatarUrl: string;
}