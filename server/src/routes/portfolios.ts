import { Router } from 'express';
import { listPortfolios, createPortfolio, updatePortfolio, deletePortfolio, getUserPortfolio } from '../modules/portfolios/manage.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/', listPortfolios);
router.get('/user/:userId', getUserPortfolio);
router.post('/', authenticate, createPortfolio);
router.patch('/:id', authenticate, updatePortfolio);
router.delete('/:id', authenticate, deletePortfolio);

export default router;
