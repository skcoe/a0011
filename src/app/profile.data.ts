export interface ContactLink {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  icon: 'email' | 'github' | 'linkedin' | 'facebook' | 'line' | 'x' | 'globe';
  copyValue?: string;
  accent?: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  location: string;
  availability: string;
  bio: string;
  highlights: string[];
  contacts: ContactLink[];
}

export const PROFILE: ProfileData = {
  name: 'Your Name',
  initials: 'YN',
  role: 'Web Developer & Designer',
  location: 'Bangkok, Thailand',
  availability: 'Open for collaboration',
  bio: 'สร้างสรรค์เว็บแอปพลิเคชันที่รวดเร็ว ทันสมัย และใช้งานง่าย ด้วย Angular และเทคโนโลยีบน Cloud',
  highlights: ['Angular v22', 'TypeScript', 'Cloudflare', 'UI/UX'],
  contacts: [
    {
      id: 'email',
      label: 'Email',
      subtitle: 'hello@example.com',
      href: 'mailto:hello@example.com',
      icon: 'email',
      copyValue: 'hello@example.com',
    },
    {
      id: 'github',
      label: 'GitHub',
      subtitle: 'github.com/username',
      href: 'https://github.com/username',
      icon: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      subtitle: 'linkedin.com/in/username',
      href: 'https://linkedin.com/in/username',
      icon: 'linkedin',
    },
    {
      id: 'line',
      label: 'LINE',
      subtitle: '@yourlineid',
      href: 'https://line.me/ti/p/~yourlineid',
      icon: 'line',
      copyValue: '@yourlineid',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      subtitle: 'fb.com/username',
      href: 'https://facebook.com/username',
      icon: 'facebook',
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      subtitle: '@username',
      href: 'https://x.com/username',
      icon: 'x',
    },
  ],
};
