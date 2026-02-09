import { Router } from 'express';
import { CartController } from '../controllers/cartController';
import { authMiddleware } from '../middleware/authMiddleware';
import { validateRequest } from '../middleware/validateRequest';
import { z } from 'zod';

const router = Router();

// All cart routes require authentication
router.use(authMiddleware);

const addItemSchema = z.object({
  productId: z.number().int().positive(),
  size: z.string().min(1),
  quantity: z.number().int().positive().optional().default(1),
});

const updateItemSchema = z.object({
  quantity: z.number().int().positive(),
});

const mergeCartSchema = z.object({
  items: z.array(z.object({
    productId: z.number().int().positive(),
    size: z.string().min(1),
    quantity: z.number().int().positive(),
  })),
});

router.get('/', CartController.getCart);
router.post('/items', validateRequest(addItemSchema), CartController.addItem);
router.put('/items/:id', validateRequest(updateItemSchema), CartController.updateItem);
router.delete('/items/:id', CartController.removeItem);
router.delete('/', CartController.clearCart);
router.post('/merge', validateRequest(mergeCartSchema), CartController.mergeCart);

export default router;
