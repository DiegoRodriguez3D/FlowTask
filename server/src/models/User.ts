import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    username: string;
    email: string;
    avatarUrl?: string;
    boards: mongoose.Types.ObjectId[];
    createdAt: Date;
}

const UserSchema = new Schema<IUser>({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    avatarUrl: { type: String },
    boards: [{ type: Schema.Types.ObjectId, ref: 'Board' }],
    createdAt: { type: Date, default: Date.now }
});

export const User = mongoose.model<IUser>('User', UserSchema);
