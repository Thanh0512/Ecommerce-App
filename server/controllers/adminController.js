const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Order = require('../models/Order');

const loginAdmin = async(req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (user.role !== "admin" && user.role !== "consultant") {
            return res.status(403).json({ message: "Not authorized for admin panel" });
        }
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }




        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "1d",
        });

        res.cookie("jwt", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
        });

        res.json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};


const logoutAdmin = (req, res) => {
    res.clearCookie("jwt");
    res.json({ message: "Logout successful" });
};
const getAllOrders = async(req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "_id email")
            .sort({ createdAt: -1 });

        const formatted = orders.map(order => ({
            idOrder: order._id,
            idUser: order.user && order.user._id ? order.user._id : order.user,
            name: order.fullname,
            phone: order.phone,
            address: order.address,
            total: order.totalPrice,
            delivery: order.delivery,
            status: order.status,
            createdAt: order.createdAt
        }));

        const uniqueUsers = new Set(formatted.map(o => o.idUser));
        const clients = uniqueUsers.size;

        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();


        const monthOrders = formatted.filter(o => {
            const d = new Date(o.createdAt);
            return (
                d.getMonth() === currentMonth &&
                d.getFullYear() === currentYear &&
                (o.status === "paid" || o.status === "completed")
            );
        });

        const earningsOfMonth = monthOrders.reduce((sum, o) => sum + (o.total || 0), 0);


        const newOrders = formatted.filter(o => o.status === "pending").length;

        res.status(200).json({
            summary: {
                clients,
                earningsOfMonth,
                newOrders
            },
            orders: formatted
        });
    } catch (err) {
        console.error("❌ getAllOrders error:", err);
        res.status(500).json({ message: err.message });
    }
};


module.exports = {
    loginAdmin,
    logoutAdmin,
    getAllOrders,
};