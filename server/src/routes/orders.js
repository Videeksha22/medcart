"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = __importDefault(require("../prisma"));
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Create an order
router.post('/', auth_1.authenticateToken, async (req, res) => {
    try {
        const { items, shippingAddress, prescriptionUrl } = req.body;
        // items should be array of { medicineId, quantity, price }
        if (!items || !items.length) {
            res.status(400).json({ error: 'Order must contain items' });
            return;
        }
        const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        const order = await prisma_1.default.order.create({
            data: {
                userId: req.user.userId,
                total,
                shippingAddress,
                prescriptionUrl,
                items: {
                    create: items.map((item) => ({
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
            await prisma_1.default.medicine.update({
                where: { id: item.medicineId },
                data: { stock: { decrement: item.quantity } }
            });
        }
        res.status(201).json(order);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create order' });
    }
});
// Get user orders or all orders if admin
router.get('/', auth_1.authenticateToken, async (req, res) => {
    try {
        const user = await prisma_1.default.user.findUnique({
            where: { id: req.user.userId },
            include: { roles: true }
        });
        const isAdmin = user?.roles.some(r => r.role === 'admin');
        const orders = await prisma_1.default.order.findMany({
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
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});
// Admin update order status
router.put('/:id/status', auth_1.authenticateToken, async (req, res) => {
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
        const order = await prisma_1.default.order.update({
            where: { id: req.params.id },
            data: { status: req.body.status }
        });
        res.json(order);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to update order status' });
    }
});
exports.default = router;
//# sourceMappingURL=orders.js.map