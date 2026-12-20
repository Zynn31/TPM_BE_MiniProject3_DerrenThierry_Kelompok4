import { Router } from 'express';
import * as category from '../controllers/categoryController.js';
import { validateId, validateCategory } from '../middlewares/validator.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authenticate);

router.get('/', category.getAll);
router.get('/:id', validateId, category.getById);
router.post('/', validateCategory, category.create);
router.put('/:id', validateId, validateCategory, category.update);
router.delete('/:id', validateId, category.remove);

export default router;