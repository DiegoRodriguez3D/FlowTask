import mongoose, { Schema, Document } from 'mongoose';

export interface IBoard extends Document {
    title: string;
    owner: mongoose.Types.ObjectId;
    members: mongoose.Types.ObjectId[];
    listsOrder: mongoose.Types.ObjectId[];
    theme?: string;
    createdAt: Date;
}

const BoardSchema = new Schema<IBoard>({
    title: { type: String, required: true },
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    listsOrder: [{ type: Schema.Types.ObjectId, ref: 'List' }], // Critical for ordering lists
    theme: { type: String, default: 'default' },
    createdAt: { type: Date, default: Date.now }
});

export const Board = mongoose.model<IBoard>('Board', BoardSchema);
