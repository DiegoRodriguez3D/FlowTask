import mongoose, { Schema, Document } from 'mongoose';

export interface IList extends Document {
    title: string;
    boardId: mongoose.Types.ObjectId;
    cardsOrder: mongoose.Types.ObjectId[];
    archived: boolean;
    createdAt: Date;
}

const ListSchema = new Schema<IList>({
    title: { type: String, required: true },
    boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true },
    cardsOrder: [{ type: Schema.Types.ObjectId, ref: 'Card' }], // Critical for ordering cards
    archived: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

export const List = mongoose.model<IList>('List', ListSchema);
