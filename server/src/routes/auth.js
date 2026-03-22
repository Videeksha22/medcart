"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma_1 = __importDefault(require("../prisma"));
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const JWT_SECRET = process.env.JWT_SECRET || 'wellbeing_secret_key_12345';
router.post('/register', async (req, res) => {
    try {
        const { email, password, fullName, phone, address } = req.body;
        // Check if user exists
        const existingUser = await prisma_1.default.user.findUnique({ where: { email } });
        if (existingUser) {
            res.status(400).json({ error: 'Email already registered.' });
            return;
        }
        // Hash password
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        // Create user
        const user = await prisma_1.default.user.create({
            data: {
                email,
                password: hashedPassword,
                profile: {
                    create: {
                        fullName,
                        phone,
                        address,
                    }
                },
                roles: {
                    create: {
                        role: 'user'
                    }
                }
            },
            include: {
                profile: true,
                roles: true
            }
        });
        // Create token
        const token = jsonwebtoken_1.default.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
        res.status(201).json({
            token,
            user: {
                id: user.id,
                email: user.email,
                profile: user.profile,
                roles: user.roles
            }
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error during registration.' });
    }
});
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await prisma_1.default.user.findUnique({
            where: { email },
            include: {
                profile: true,
                roles: true
            }
        });
        if (!user) {
            res.status(400).json({ error: 'Invalid credentials.' });
            return;
        }
        const validPassword = await bcrypt_1.default.compare(password, user.password);
        if (!validPassword) {
            res.status(400).json({ error: 'Invalid credentials.' });
            return;
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
        res.json({
            token,
            user: {
                id: user.id,
                email: user.email,
                profile: user.profile,
                roles: user.roles
            }
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error during login.' });
    }
});
router.get('/me', auth_1.authenticateToken, async (req, res) => {
    try {
        const user = await prisma_1.default.user.findUnique({
            where: { id: req.user.userId },
            include: {
                profile: true,
                roles: true
            }
        });
        if (!user) {
            res.status(404).json({ error: 'User not found.' });
            return;
        }
        res.json({
            id: user.id,
            email: user.email,
            profile: user.profile,
            roles: user.roles
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error fetching profile.' });
    }
});
exports.default = router;
//# sourceMappingURL=auth.js.map