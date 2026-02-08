import { Github, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { SocialLink, ProfileData } from './types';

// Replace the URL below with the direct link to your profile image
export const PROFILE_DATA: ProfileData = {
  name: "Kauan Alves",
  role: "Web Developer & AI Solutions",
  description: "Unindo Design e Inteligência Artificial para escalar seu negócio.",
  // Using a placeholder that resembles the dark moody portrait in the example
  // You can replace this string with any direct image link, e.g., "https://imgur.com/your-image.jpg"
  avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80" 
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'whatsapp',
    label: 'Vamos conversar?',
    url: 'https://wa.me/5511999999999', // Replace with actual WhatsApp link
    icon: MessageCircle,
    isPrimary: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://instagram.com/yourusername',
    icon: Instagram,
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/yourusername',
    icon: Github,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/yourusername',
    icon: Linkedin,
  },
];