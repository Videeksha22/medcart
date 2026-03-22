"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = __importDefault(require("../prisma"));
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Get all medicines
router.get('/', async (req, res) => {
    try {
        const medicines = await prisma_1.default.medicine.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(medicines);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch medicines' });
    }
});
// Get a single medicine
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const medicine = await prisma_1.default.medicine.findUnique({
            where: { id }
        });
        if (!medicine) {
            res.status(404).json({ error: 'Medicine not found' });
            return;
        }
        res.json(medicine);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch medicine' });
    }
});
// Admin ONLY: Create medicine
router.post('/', auth_1.authenticateToken, async (req, res) => {
    try {
        const user = await prisma_1.default.user.findUnique({
            where: { id: req.user.userId },
            include: { roles: true }
        });
        const isAdmin = user?.roles.some(r => r.role === 'admin');
        if (!isAdmin) {
            res.status(403).json({ error: 'Requires admin privileges' });
            return;
        }
        const medicine = await prisma_1.default.medicine.create({
            data: req.body
        });
        res.status(201).json(medicine);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create medicine' });
    }
});
// Admin ONLY: Update medicine
router.put('/:id', auth_1.authenticateToken, async (req, res) => {
    try {
        const user = await prisma_1.default.user.findUnique({
            where: { id: req.user.userId },
            include: { roles: true }
        });
        const isAdmin = user?.roles.some(r => r.role === 'admin');
        if (!isAdmin) {
            res.status(403).json({ error: 'Requires admin privileges' });
            return;
        }
        const medicine = await prisma_1.default.medicine.update({
            where: { id: req.params.id },
            data: req.body
        });
        res.json(medicine);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update medicine' });
    }
});
// Admin ONLY: Delete medicine
router.delete('/:id', auth_1.authenticateToken, async (req, res) => {
    try {
        const user = await prisma_1.default.user.findUnique({
            where: { id: req.user.userId },
            include: { roles: true }
        });
        const isAdmin = user?.roles.some(r => r.role === 'admin');
        if (!isAdmin) {
            res.status(403).json({ error: 'Requires admin privileges' });
            return;
        }
        await prisma_1.default.medicine.delete({
            where: { id: req.params.id }
        });
        res.json({ success: true });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete medicine' });
    }
});
exports.default = router;
//# sourceMappingURL=medicines.js.map