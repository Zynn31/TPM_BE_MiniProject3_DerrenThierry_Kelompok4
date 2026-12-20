import { Router } from 'express';
import * as tagihan from '../controllers/tagihanController.js';
import { validateId, validateTagihan, validateLunas } from '../middlewares/validator.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { uploadGambar } from '../middlewares/upload.js';

const router = Router();

router.use(authenticate);

router.get('/', tagihan.getAll);
router.get('/:id', validateId, tagihan.getById);
router.post('/', uploadGambar, validateTagihan, tagihan.create);
router.put('/:id', validateId, uploadGambar, validateTagihan, tagihan.update);
router.patch('/:id/lunas', validateId, validateLunas, tagihan.setLunas);
router.delete('/:id', validateId, tagihan.remove);

export default router;
