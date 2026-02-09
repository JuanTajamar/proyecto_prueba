import { Router } from 'express';
import { SeasonController } from '../controllers/seasonController';

const router = Router();

router.get('/', SeasonController.getAll);
router.get('/:slug/products', SeasonController.getProducts);

export default router;
