import { Request, Response } from 'express';
import { Card } from '../models/Card';
import { List } from '../models/List';

export const createCard = async (req: Request, res: Response) => {
    try {
        const { title, listId, boardId } = req.body;

        const list = await List.findById(listId);
        if (!list) return res.status(404).json({ message: 'List not found' });

        const newCard = new Card({
            title,
            listId,
            boardId,
            assignees: [], // Init empty
            comments: []
        });

        await newCard.save();

        // Add to list's order
        list.cardsOrder.push(newCard._id as any);
        await list.save();

        res.status(201).json(newCard);
    } catch (error) {
        res.status(500).json({ message: 'Error creating card', error });
    }
};
