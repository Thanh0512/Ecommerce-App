const Product = require("../models/Product");

exports.getProducts = async(req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getProductsByCategory = async(req, res) => {
    try {
        const category = req.params.category;
        const products = await Product.find({ category });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getProductDetail = async(req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getTopTrending = async(req, res) => {
    try {

        const products = await Product.find()
            .limit(8)
            .select("img1 name price");

        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getProductsPagination = async(req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 8;
        const skip = (page - 1) * limit;

        const products = await Product.find().skip(skip).limit(limit);
        const total = await Product.countDocuments();

        res.json({
            page,
            limit,
            total,
            products,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.searchProducts = async(req, res) => {
    try {
        const keyword = req.query.search || "";
        const regex = new RegExp(keyword, "i");

        const products = await Product.find({ name: regex });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};