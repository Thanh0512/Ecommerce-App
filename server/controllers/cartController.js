const Cart = require("../models/Cart");


exports.addToCart = async(req, res) => {
    try {
        const { idUser, idProduct, quantity } = req.body;
        console.log(req.body);
        let cart = await Cart.findOne({ user: idUser });

        if (!cart) {
            cart = new Cart({
                user: idUser,
                products: [{ product: idProduct, quantity }]
            });
        } else {

            const itemIndex = cart.products.findIndex(p => p.product.toString() === idProduct);
            if (itemIndex > -1) {
                cart.products[itemIndex].quantity += quantity;
            } else {
                cart.products.push({ product: idProduct, quantity });
            }
        }

        await cart.save();
        const populatedCart = await Cart.findById(cart._id).populate("products.product");
        res.json(populatedCart);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


exports.getCarts = async(req, res) => {
    try {
        console.log("📥 getCarts req.query:", req.query);
        const cart = await Cart.findOne({ user: req.query.idUser }).populate("products.product");
        console.log("🔎 Found cart:", cart);
        if (!cart) return res.json([]);
        res.json(cart.products);
    } catch (err) {
        console.error("❌ getCarts error:", err);
        res.status(500).json({ message: err.message });
    }
};


exports.updateCart = async(req, res) => {
    try {
        const { idUser, idProduct, quantity } = req.body;
        const cart = await Cart.findOne({ user: idUser });
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        const itemIndex = cart.products.findIndex(p => p.product.toString() === idProduct);
        if (itemIndex === -1) {
            return res.status(404).json({ message: "Product not in cart" });
        }

        cart.products[itemIndex].quantity = quantity;
        await cart.save();


        const populatedCart = await Cart.findById(cart._id).populate("products.product");


        return res.json(populatedCart.products);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

exports.deleteCart = async(req, res) => {
    try {
        const { idUser, idProduct } = req.body;
        const cart = await Cart.findOne({ user: idUser });
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        cart.products = cart.products.filter(p => p.product.toString() !== idProduct);
        await cart.save();

        const populatedCart = await Cart.findById(cart._id).populate("products.product");
        res.json(populatedCart);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.clearCart = async(req, res) => {
    try {
        const { idUser } = req.body;
        const cart = await Cart.findOne({ user: idUser });
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        cart.products = [];
        await cart.save();

        res.json({ message: "Cart cleared successfully", cart });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};