export type MemoryType = 'past' | 'present' | 'future';

export interface Memory {
  id: string;
  title: string;
  description: string;
  date: string;
  location?: string;
  tags: string[];
  imageUrl: string;
  type: MemoryType;
  probability?: string;
  fidelity?: string;
  synchronization?: string;
  resonance?: string;
  longDescription?: string;
  emotion?: string;
  isFuturePrediction?: boolean;
}

export type ViewState = 'past' | 'present' | 'future' | 'map';
