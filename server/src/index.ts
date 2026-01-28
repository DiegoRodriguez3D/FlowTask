import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const server = http.createServer(app);

// Socket.io Setup
const io = new Server(server, {
    cors: {
        origin: "*", // TODO: Update based on frontend URL
        methods: ["GET", "POST"]
    }
});

import apiRoutes from './routes/api';

// ... (middleware setup)

app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('FlowTask API is running');
});

app.use('/api', apiRoutes);
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/flowtask';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.get('/', (req, res) => {
    res.send('FlowTask API is running');
});

// Socket.io Events
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join_board', (boardId) => {
        socket.join(boardId);
        console.log(`User ${socket.id} joined board: ${boardId}`);
    });

    socket.on('leave_board', (boardId) => {
        socket.leave(boardId);
        console.log(`User ${socket.id} left board: ${boardId}`);
    });

    // When a user moves a card, broadcast it to others
    socket.on('card_moved', ({ boardId, sourceListId, destListId, oldIndex, newIndex, cardId }) => {
        // Broadcast to everyone in the room EXCEPT sender
        socket.to(boardId).emit('update_board', {
            type: 'CARD_MOVE',
            data: { sourceListId, destListId, oldIndex, newIndex, cardId }
        });
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Start Server
// Start Server
const PORT = process.env.PORT || 5555;
server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
