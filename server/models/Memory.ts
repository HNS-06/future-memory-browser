import mongoose, { Schema, Document } from 'mongoose';

export interface IMemory extends Document {
  title: string;
  description: string;
  date: string;
  location?: string;
  tags: string[];
  imageUrl: string;
  type: 'past' | 'present' | 'future';
  probability?: string;
  fidelity?: string;
  synchronization?: string;
  resonance?: string;
  longDescription?: string;
  emotion?: string;
  isFuturePrediction?: boolean;
}

const MemorySchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: String, required: true },
  location: { type: String },
  tags: [{ type: String }],
  imageUrl: { type: String, required: true },
  type: { type: String, enum: ['past', 'present', 'future'], required: true },
  probability: { type: String },
  fidelity: { type: String },
  synchronization: { type: String },
  resonance: { type: String },
  longDescription: { type: String },
  emotion: { type: String },
  isFuturePrediction: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model<IMemory>('Memory', MemorySchema);
