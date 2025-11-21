require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const fs = require("fs");

async function run() {
    try {
        await connectDB();


        const data = JSON.parse(fs.readFileSync("products.json", "utf-8"));


        const cleanData = data.map(item => {
            const { _id, ...rest } = item;
            return rest;
        });


        await Product.deleteMany({});
        console.log("Đã xóa dữ liệu cũ trong collection products");


        const result = await Product.insertMany(cleanData);
        console.log(`✅ Import thành công ${result.length} sản phẩm lên Atlas!`);
    } catch (err) {
        console.error("❌ Lỗi import:", err);
    } finally {
        mongoose.connection.close();
    }
}

run();