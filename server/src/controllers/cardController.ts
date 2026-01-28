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

export const updateCard = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, description, priority, listId, newIndex } = req.body;

        const card = await Card.findById(id);
        if (!card) return res.status(404).json({ message: 'Card not found' });

        // 1. Simple update (title, desc, etc.)
        if (title) card.title = title;
        if (description) card.description = description;
        if (priority) card.priority = priority;

        // 2. Move Card (Change List and/or Index)
        if (listId && listId !== String(card.listId)) {
            // Moving to a different list
            const sourceList = await List.findById(card.listId);
            const destList = await List.findById(listId);

            if (sourceList && destList) {
                // Remove from source
                sourceList.cardsOrder = sourceList.cardsOrder.filter(cId => String(cId) !== id);
                await sourceList.save();

                // Add to destination at specific index
                const index = typeof newIndex === 'number' ? newIndex : destList.cardsOrder.length;
                destList.cardsOrder.splice(index, 0, card._id as any);
                await destList.save();

                card.listId = listId;
            }
        } else if (typeof newIndex === 'number' && listId === String(card.listId)) {
            // Reordering within the SAME list
            const list = await List.findById(card.listId);
            if (list) {
                // Remove from old position
                list.cardsOrder = list.cardsOrder.filter(cId => String(cId) !== id);
                // Insert at new position
                list.cardsOrder.splice(newIndex, 0, card._id as any);
                await list.save();
            }
        }

        await card.save();
        res.json(card);
    } catch (error) {
        res.status(500).json({ message: 'Error updating card', error });
    }
};
