
import { PropItem } from './types';

export const COLORS = {
  primary: '#F47521', // Crunchyroll Orange
  secondary: '#23252B', // Dark Slate
  background: '#F2F2F2',
  text: '#141519',
  white: '#FFFFFF'
};

export const MOCK_PROPS: PropItem[] = [
  {
    id: '1',
    title: 'Excalibur - Fate/Stay Night',
    creator: 'SaberCraft',
    imageUrl: 'https://picsum.photos/seed/excalibur/800/1000',
    category: 'Weapon',
    series: 'Fate Series',
    description: 'Forged with high-density EVA foam and automotive-grade gold paint. Features integrated LED strips for the "Excaliblast" effect.',
    materials: ['EVA Foam', 'LEDs', 'Acrylic Paint'],
    likes: 1240,
    comments: [],
    createdAt: '2024-05-01',
    isPinned: true,
    isOfficial: true
  },
  {
    id: '2',
    title: 'Cyberpunk 2077 Malorian Arms 3516',
    creator: 'JohnnySilver',
    imageUrl: 'https://picsum.photos/seed/cyber/800/1000',
    category: 'Weapon',
    series: 'Cyberpunk 2077',
    description: '3D printed with resin for maximum detail. Real metal hardware used for the hammer mechanism.',
    materials: ['Resin', 'Metal Springs', 'Weathering Kit'],
    likes: 850,
    comments: [],
    createdAt: '2024-05-05',
    isOfficial: true
  },
  {
    id: '3',
    title: 'Link\'s Hylian Shield',
    creator: 'ZeldaMaker',
    imageUrl: 'https://picsum.photos/seed/hylian/800/1000',
    category: 'Armor',
    series: 'The Legend of Zelda',
    description: 'Hand-carved wood core with fiberglass reinforcement. The heraldry is etched using a custom laser template.',
    materials: ['Wood', 'Fiberglass', 'Silver Leaf'],
    likes: 2100,
    comments: [],
    createdAt: '2024-05-10',
    isPinned: false
  },
  {
    id: '4',
    title: 'Cloud Strife Buster Sword',
    creator: 'MakoEngineer',
    imageUrl: 'https://picsum.photos/seed/buster/800/1000',
    category: 'Weapon',
    series: 'Final Fantasy VII',
    description: 'A 1:1 scale replica. Despite its size, it weighs only 3kg thanks to a hollow aluminum frame.',
    materials: ['Aluminum', 'PVC', 'Magnets'],
    likes: 3400,
    comments: [],
    createdAt: '2024-05-12'
  },
  {
    id: '5',
    title: 'Sheikah Slate',
    creator: 'AncientTech',
    imageUrl: 'https://picsum.photos/seed/sheikah/800/800',
    category: 'Electronics',
    series: 'BOTW',
    description: 'Fully functional case with a built-in tablet running custom UI software. Features glowing blue LED backlighting.',
    materials: ['3D Print', 'Tablet', 'LEDs'],
    likes: 5600,
    comments: [],
    createdAt: '2024-05-15',
    isOfficial: true
  },
  {
    id: '6',
    title: 'Vision of Anemo',
    creator: 'VentiFan',
    imageUrl: 'https://picsum.photos/seed/vision/800/1200',
    category: 'Accessory',
    series: 'Genshin Impact',
    description: 'Hand-polished glass gem with a cast resin frame. Painted with iridescent pigments.',
    materials: ['Resin', 'Glass', 'Metallic Paint'],
    likes: 1800,
    comments: [],
    createdAt: '2024-05-18'
  },
  {
    id: '7',
    title: 'T-60 Power Armor Helmet',
    creator: 'WastelandSmith',
    imageUrl: 'https://picsum.photos/seed/powerarmor/800/1100',
    category: 'Armor',
    series: 'Fallout',
    description: 'Weathered and rusted look achieved through real iron filings and vinegar oxidation. Includes working headlamp.',
    materials: ['Plastic', 'Rust Paint', 'Flashlight'],
    likes: 4200,
    comments: [],
    createdAt: '2024-05-20'
  }
];
