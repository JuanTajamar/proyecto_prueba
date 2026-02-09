import { Router } from 'express';
import { OrderController } from '../controllers/orderController';
import { authMiddleware } from '../middleware/authMiddleware';
import { optionalAuth } from '../middleware/optionalAuth';
import { validateRequest } from '../middleware/validateRequest';
import { z } from 'zod';

const router = Router();

const createOrderSchema = z.object({
  guestEmail: z.string().email().optional(),
  items: z.array(z.object({
    productId: z.number().int().positive(),
    size: z.string().min(1),
    quantity: z.number().int().positive(),
  })).min(1),
  shipping: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    address1: z.string().min(1),
    address2: z.string().optional(),
    city: z.string().min(1),
    postalCode: z.string().min(1),
    country: z.string().min(1),
  }),
  payment: z.object({
    cardLastFour: z.string().length(4),
  }),
});

router.post('/', optionalAuth, validateRequest(createOrderSchema), OrderController.create);
router.get('/', authMiddleware, OrderController.getUserOrders);
router.get('/:id', optionalAuth, OrderController.getById);

export default router;
