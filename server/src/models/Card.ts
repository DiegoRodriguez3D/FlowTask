import mongoose, { Schema, Document } from 'mongoose';

export enum Priority {
    Low = 'Low',
    Medium = 'Medium',
    High = 'High'
}

export interface IComment {
    user: mongoose.Types.ObjectId;
    text: string;
    date: Date;
}

export interface ICard extends Document {
    title: string;
    description?: string;
    listId: mongoose.Types.ObjectId;
    boardId: mongoose.Types.ObjectId;
    assignees: mongoose.Types.ObjectId[];
    priority: Priority;
    dueDate?: Date;
    comments: IComment[];
    createdAt: Date;
}

const CardSchema = new Schema<ICard>({
    title: { type: String, required: true },
    description: { type: String },
    listId: { type: Schema.Types.ObjectId, ref: 'List', required: true },
    boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true }, // Denormalized for quick search
    assignees: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    priority: {
        type: String,
        enum: Object.values(Priority),
        default: Priority.Medium
    },
    dueDate: { type: Date },
    comments: [{
        user: { type: Schema.Types.ObjectId, ref: 'User' },
        text: String,
        date: { type: Date, default: Date.now }
    }],
    createdAt: { type: Date, default: Date.now }
});

export const Card = mongoose.model<ICard>('Card', CardSchema);
