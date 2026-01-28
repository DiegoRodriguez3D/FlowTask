import { Router } from 'express';
import { createBoard, getBoards, getBoardById } from '../controllers/boardController';
import { createList } from '../controllers/listController';
import { createCard, updateCard } from '../controllers/cardController';

const router = Router();

// Boards
router.post('/boards', createBoard);
router.get('/boards', getBoards);
router.get('/boards/:id', getBoardById);

// Lists
router.post('/lists', createList);

// Cards
router.post('/cards', createCard);
router.put('/cards/:id', updateCard);

export default router;
