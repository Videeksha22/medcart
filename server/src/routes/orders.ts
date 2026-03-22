import { Router, Response } from 'express';
import prisma from '../prisma';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = Router();

// Create an order
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { items, shippingAddress, prescriptionUrl } = req.body;
    // items should be array of { medicineId, quantity, price }
    
    if (!items || !items.length) {
      res.status(400).json({ error: 'Order must contain items' });
      return;
    }
    
    const total = items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);
    
    const order = await prisma.order.create({
      data: {
        userId: req.user.userId,
        total,
        shippingAddress,
        prescriptionUrl,
        items: {
          create: items.map((item: any) => ({
            medicineId: item.medicineId,
            quantity: item.quantity,
            price: item.price
          }))
        }
      },
      include: {
        items: {
          include: {
            medicine: true
          }
        }
      }
    });
    
    // Decrement stock for medicines
    for (const item of items) {
      await prisma.medicine.update({
        where: { id: item.medicineId },
        data: { stock: { decrement: item.quantity } }
      });
    }
    
    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get user orders or all orders if admin
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      include: { roles: true }
    });
    
    const isAdmin = user?.roles.some((r) => r.role === 'admin');
    
    const orders = await prisma.order.findMany({
      where: isAdmin ? undefined : { userId: req.user.userId },
      include: {
        items: {
          include: { medicine: true }
        },
        user: {
          include: { profile: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Admin update order status
router.put('/:id/status', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      include: { roles: true }
    });
    
    const isAdmin = user?.roles.some((r) => r.role === 'admin');
    if (!isAdmin) {
      res.status(403).json({ error: 'Requires admin privileges' });
      return;
    }
    
    const order = await prisma.order.update({
      where: { id: req.params.id as string },
      data: { status: req.body.status as string }
    });
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

export default router;
