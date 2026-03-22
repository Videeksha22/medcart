import { Router, Request, Response } from 'express';
import prisma from '../prisma';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all medicines
router.get('/', async (req: Request, res: Response) => {
  try {
    const medicines = await prisma.medicine.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(medicines);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medicines' });
  }
});

// Get a single medicine
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const medicine = await prisma.medicine.findUnique({
      where: { id }
    });
    
    if (!medicine) {
      res.status(404).json({ error: 'Medicine not found' });
      return;
    }
    
    res.json(medicine);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medicine' });
  }
});

// Admin ONLY: Create medicine
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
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
    
    const medicine = await prisma.medicine.create({
      data: req.body
    });
    
    res.status(201).json(medicine);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create medicine' });
  }
});

// Admin ONLY: Update medicine
router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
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
    
    const medicine = await prisma.medicine.update({
      where: { id: req.params.id as string },
      data: req.body
    });
    
    res.json(medicine);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update medicine' });
  }
});

// Admin ONLY: Delete medicine
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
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
    
    await prisma.medicine.delete({
      where: { id: req.params.id as string }
    });
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete medicine' });
  }
});

export default router;
