import mediaManifest from './media.data.json';

export interface MediaItem {
  type: 'image' | 'video';
  src: string;
  alt: string;
  poster?: string;
}

export interface ProfileData {
  name: string;
  email: string;
  links: {
    github: string;
    linkedin: string;
  };
  technologies: Array<{
    name: string;
    mark: string;
    className: string;
  }>;
  reading: {
    count: number;
    featured: Array<{
      title: string;
      author?: string;
    }>;
  };
  interests: string[];
  /** Photos shown in the horizontal strip of the home "interests" card. */
  interestsPhotos: string[];
  /** Personal photos and videos (portraits, tattoos, coffee, city, people). */
  media: MediaItem[];
  /** Walking / outdoor photos and videos (landscapes, buildings, flowers). */
  walkMedia: MediaItem[];
  /** Gym photos. */
  gymMedia: MediaItem[];
  /** Gym videos shown as tap-to-play tiles on the gym page. */
  gymVideos: Array<{ src: string; poster: string }>;
  /** Cat photos and videos. */
  catMedia: MediaItem[];
  /** Featured cats shown on the cats page. The first one plays as the ambient loop. */
  featuredCats: Array<{
    name: string;
    type: 'video' | 'image';
    src: string;
  }>;
}

const manifest = mediaManifest as {
  general: MediaItem[];
  caminadas: MediaItem[];
  gym: MediaItem[];
  cats: MediaItem[];
};

export const profile: ProfileData = {
  name: 'Pablo Mira Barrera',
  email: 'pablomirab03@gmail.com',
  links: {
    github: 'https://github.com/your-username',
    linkedin: 'https://www.linkedin.com/in/pablo-mira-barrera-60ba57304'
  },
  technologies: [
    { name: 'AWS', mark: 'A', className: 'aws' },
    { name: 'Node.js', mark: 'N', className: 'node' },
    { name: 'NestJS', mark: 'N', className: 'nestjs' },
    { name: 'Next.js', mark: '\u25B2', className: 'next' },
    { name: 'Angular', mark: 'A', className: 'angular' },
    { name: 'Java', mark: 'J', className: 'java' },
    { name: 'SQL', mark: '\u25C8', className: 'sql' }
  ],
  reading: {
    count: 13,
    featured: [
      { title: 'Diario para estoicos', author: 'Ryan Holiday' },
      { title: 'Ayuda rápida', author: 'Dra. Caroline Leaf' },
      { title: 'De mí para mí: puedes con esto y más' },
      { title: 'De mí para mí: la tormenta pasará' },
      { title: 'Aprendiendo a amarme', author: 'Sara Espejo' },
      { title: 'Los cuatro acuerdos', author: 'Miguel Ruiz' },
      { title: '50 cápsulas de amor propio', author: 'Sara Espejo' },
      { title: 'Mi psicóloga me dijo', author: 'Katherin Hoyer' },
      { title: 'Ikigai esencial', author: 'Ken Mogi' },
      { title: 'Memento mori' },
      { title: 'Amor fati' },
      { title: 'Carpe diem' },
      { title: 'El sutil arte de que todo te importe una mierda', author: 'Mark Manson' }
    ]
  },
  interests: ['Tattoos', 'Gym', 'Caf\u00e9s', 'Museos', 'Caminatas', 'Anime', 'Gatos'],
  interestsPhotos: [
    'media/photo-086.webp',
    'media/photo-016.webp',
    'media/photo-010.webp',
    'media/photo-002.webp',
    'media/photo-036.webp'
  ],
  media: manifest['general'] ?? [],
  walkMedia: manifest['caminadas'] ?? [],
  gymMedia: manifest['gym'] ?? [],
  gymVideos: [
    { src: 'media/gym-video-001.mp4', poster: 'media/poster-gym-video-001.jpg' },
    { src: 'media/gym-video-002.mp4', poster: 'media/poster-gym-video-002.jpg' },
    { src: 'media/gym-video-003.mp4', poster: 'media/poster-gym-video-003.jpg' }
  ],
  catMedia: manifest['cats'] ?? [],
  featuredCats: [
    { name: 'Caps', type: 'image', src: 'media/photo-005.webp' },
    { name: 'Noah', type: 'image', src: 'media/photo-103.webp' },
    { name: 'Tammy', type: 'image', src: 'media/photo-007.webp' }
  ]
};