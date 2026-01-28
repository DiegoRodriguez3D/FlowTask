import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from './models/User';
import { Board } from './models/Board';
import { List } from './models/List';
import { Card, Priority } from './models/Card';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/flowtask';

const seed = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Board.deleteMany({});
        await List.deleteMany({});
        await Card.deleteMany({});

        // 1. Create User
        const user = await User.create({
            username: 'diego',
            email: 'diego@flowtask.com'
        });

        // 2. Create Board
        const board = await Board.create({
            title: 'FlowTask Board',
            owner: user._id,
            members: [user._id],
            listsOrder: []
        });

        // 3. Create Lists
        const todoList = await List.create({ title: 'To Do', boardId: board._id, cardsOrder: [] });
        const inProgressList = await List.create({ title: 'In Progress', boardId: board._id, cardsOrder: [] });
        const doneList = await List.create({ title: 'Done', boardId: board._id, cardsOrder: [] });

        // Update Board with Lists Order
        board.listsOrder = [todoList._id as any, inProgressList._id as any, doneList._id as any];
        await board.save();

        // 4. Create Cards
        const card1 = await Card.create({
            title: 'Initialize Project',
            description: 'Setup Node.js and Next.js',
            priority: Priority.High,
            listId: todoList._id,
            boardId: board._id
        });

        const card2 = await Card.create({
            title: 'Design DB Schema',
            priority: Priority.Medium,
            listId: todoList._id,
            boardId: board._id
        });

        // Update List with Cards Order
        todoList.cardsOrder = [card1._id as any, card2._id as any];
        await todoList.save();

        console.log('✅ Database Seeded');
        console.log(`📋 Board ID: ${board._id}`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Seed Error:', error);
        process.exit(1);
    }
};

seed();
