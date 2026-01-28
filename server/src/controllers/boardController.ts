import { Request, Response } from 'express';
import { Board } from '../models/Board';
import { User } from '../models/User';

export const createBoard = async (req: Request, res: Response) => {
    try {
        const { title, userId } = req.body;

        // TODO: Validate user existence properly with middleware/auth
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const newBoard = new Board({
            title,
            owner: userId,
            members: [userId],
            listsOrder: []
        });

        await newBoard.save();

        // Add board to user's boards
        user.boards.push(newBoard._id as any);
        await user.save();

        res.status(201).json(newBoard);
    } catch (error) {
        res.status(500).json({ message: 'Error creating board', error });
    }
};

export const getBoards = async (req: Request, res: Response) => {
    try {
        // TODO: Filter by logged in user (req.user)
        const { userId } = req.query;

        const query = userId
            ? { $or: [{ owner: userId }, { members: userId }] }
            : {}; // If no userId, return all boards (for now)

        const boards = await Board.find(query);
        res.json(boards);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching boards', error });
    }
};

export const getBoardById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // Deep populate: Board -> Lists -> Cards
        const board = await Board.findById(id)
            .populate({
                path: 'listsOrder',
                populate: {
                    path: 'cardsOrder',
                    model: 'Card'
                }
            });

        if (!board) return res.status(404).json({ message: 'Board not found' });

        res.json(board);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching board', error });
    }
};
