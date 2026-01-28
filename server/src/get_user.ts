import mongoose from 'mongoose';
import { User } from './models/User';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/flowtask';

const run = async () => {
    await mongoose.connect(MONGO_URI);
    const user = await User.findOne();
    if (user) {
        console.log('USER_ID:', user._id);
    } else {
        console.log('No user found');
    }
    process.exit(0);
};

run();
