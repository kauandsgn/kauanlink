import { Github, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { SocialLink, ProfileData } from './types';

export const PROFILE_DATA: ProfileData = {
  name: "Kauan Alves",
  role: "Web Developer & AI Solutions",
  description: "Unindo Design e Inteligência Artificial para escalar seu negócio.",
  avatarUrl: "/profile.jpg" 
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'whatsapp',
    label: 'Vamos conversar?',
    url: 'http://wa.me/+5575981202398',
    icon: MessageCircle,
    isPrimary: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/_kauandev/',
    icon: Instagram,
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/kauandsgn',
    icon: Github,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/kauandsgn/',
    icon: Linkedin,
  },
];