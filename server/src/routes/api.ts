import { Router } from 'express';
import { createBoard, getBoards, getBoardById } from '../controllers/boardController';
import { createList } from '../controllers/listController';
import { createCard } from '../controllers/cardController';

const router = Router();

// Boards
router.post('/boards', createBoard);
router.get('/boards', getBoards);
router.get('/boards/:id', getBoardById);

// Lists
router.post('/lists', createList);

// Cards
router.post('/cards', createCard);

export default router;
