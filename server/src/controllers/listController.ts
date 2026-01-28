import { Request, Response } from 'express';
import { List } from '../models/List';
import { Board } from '../models/Board';

export const createList = async (req: Request, res: Response) => {
    try {
        const { title, boardId } = req.body;

        const board = await Board.findById(boardId);
        if (!board) return res.status(404).json({ message: 'Board not found' });

        const newList = new List({
            title,
            boardId,
            cardsOrder: []
        });

        await newList.save();

        // Init list in board's order
        board.listsOrder.push(newList._id as any);
        await board.save();

        res.status(201).json(newList);
    } catch (error) {
        res.status(500).json({ message: 'Error creating list', error });
    }
};
