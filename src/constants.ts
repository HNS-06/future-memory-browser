import { Memory } from './types';

export const MOCK_MEMORIES: Memory[] = [
  {
    id: '1',
    title: 'Morning Hike in Vermont',
    description: 'The smell of damp pine and the crisp air. Everything felt still.',
    date: 'Sept 12, 2023',
    tags: ['Nature', 'Serenity'],
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800',
    type: 'past',
    fidelity: '2.1 Petabytes',
    synchronization: '100% Realized',
    resonance: 'Peaceful',
    longDescription: 'A crisp morning trek through the Green Mountains. The foliage was at its peak, and the silence was only broken by the occasional crunch of leaves underfoot. A pure moment of disconnect that remains etched in high fidelity.'
  },
  {
    id: '2',
    title: 'Metropolis Pulse',
    description: 'The heart of the city beats tonight. High-energy interaction detected.',
    date: 'PRESENT DAY',
    tags: ['Urban', 'Energy'],
    imageUrl: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=800',
    type: 'present',
    fidelity: 'Real-time Stream',
    synchronization: 'Active',
    resonance: 'Vibrant',
    longDescription: 'Standing at the intersection of Neo-Kyoto and the Digital Hub. The neon lights dance on the wet pavement, reflecting a thousand stories overlapping in this very second.'
  },
  {
    id: '3',
    title: 'The Lunar Outpost',
    description: 'A potential milestone for the collective memory. Estimated probability: 84%.',
    date: 'June 14, 2042',
    tags: ['Space', 'Expansion'],
    imageUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=800',
    type: 'future',
    probability: '84%',
    fidelity: '8.4 Petabytes',
    synchronization: '98% Synchronized',
    resonance: 'Happy',
    longDescription: 'Visualizing the first permanent settlement on the moon. Organic architecture meets harsh vacuum. A vision of resilience and the next step for human archival nodes.'
  },
  {
    id: '4',
    title: 'Festival of Lights',
    description: 'Archive ID: #8829-X. A recurring node of shared human celebration.',
    date: 'Oct 24, 2024',
    tags: ['Culture', 'Joy'],
    imageUrl: 'https://images.unsplash.com/photo-1514525253361-b83f859b73c0?auto=format&fit=crop&q=80&w=800',
    type: 'past',
    fidelity: '1.5 Petabytes',
    synchronization: 'Reconstructed',
    resonance: 'Social',
    longDescription: 'The 2024 Festival of Lights. Thousands of lanterns released into the sky, symbolizing the release of old data and the embrace of new beginnings.'
  },
  {
    id: '5',
    title: 'The First Bloom of the Neon Peony',
    description: 'Neo-Kyoto Sector 7. A biological-digital hybrid flourishing.',
    date: 'June 14, 2042',
    tags: ['Nature', 'Future'],
    imageUrl: 'https://images.unsplash.com/photo-1467685790346-20bfe74a61f0?auto=format&fit=crop&q=80&w=800',
    type: 'future',
    probability: '62%',
    fidelity: '4.2 Petabytes',
    synchronization: '75% Probable',
    resonance: 'Happy',
    longDescription: 'The air smelled of ozone and damp moss. I remember the exact moment the bio-luminescent petals unfurled, casting a soft teal glow across the veranda. It wasn\'t just a sight; it was a frequency.'
  }
];

export const FUTURE_GOALS = [
  {
    id: 'g1',
    title: 'Establishing the Chrysalis Collective',
    description: 'A self-sustaining creative sanctuary built on the foundations of empathy and modular bio-architecture.',
    date: '2035',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    probability: 'High'
  },
  {
    id: 'g2',
    title: 'Quiet Morning in the Alps',
    description: 'A recurring vision of solitude and high-altitude clarity. Expected alignment: Late 2028.',
    date: '2028',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
    probability: '84%'
  }
];
