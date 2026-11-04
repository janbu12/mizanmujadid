import mongoose, { Schema, Document } from 'mongoose';

export interface ICV extends Document {
  url: string;
  fileName: string;
  fileSize?: number;
}

const CVSchema: Schema = new Schema({
  url: { type: String, required: true },
  fileName: { type: String, required: true },
  fileSize: { type: Number },
}, { timestamps: true });

export default mongoose.models.CV || mongoose.model<ICV>('CV', CVSchema);
