import { Router } from 'express';
import { CategoryController } from '../controllers/categoryController';

const router = Router();

router.get('/', CategoryController.getAll);
router.get('/:slug/products', CategoryController.getProducts);

export default router;
