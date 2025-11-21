const nodemailer = require("nodemailer");
const Order = require("../models/Order");

exports.createOrder = async(req, res) => {
    try {
        const { user, fullname, email, phone, address, products, totalPrice } = req.body;

        const newOrder = new Order({
            user,
            fullname,
            email,
            phone,
            address,
            products,
            totalPrice,
            status: "pending"
        });

        await newOrder.save();
        const populatedOrder = await Order.findById(newOrder._id)
            .populate("products.product", "name price img1");

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_PASS
            }
        });


        const productRows = populatedOrder.products.map(p => `
            <tr>
                <td>${p.product.name}</td>
                <td>${p.quantity}</td>
                <td>${Number(p.price).toLocaleString()} VND</td>
            </tr>
            `).join("");

        const mailOptions = {
            from: "shopdemo263@gmail.com",
            to: email,
            subject: "Xác nhận đơn hàng từ Shop Demo",
            html: `
    <h2>Xin chào ${fullname},</h2>
    <p>Cảm ơn bạn đã đặt hàng tại <strong>Shop Demo</strong>. Đây là thông tin đơn hàng của bạn:</p>

    <p><strong>SĐT:</strong> ${phone}<br/>
    <strong>Địa chỉ:</strong> ${address}<br/>
    <strong>Thời gian đặt:</strong> ${newOrder.createdAt.toLocaleString()}</p>

    <h3>Danh sách sản phẩm:</h3>
    <table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse;">
      <thead>
        <tr>
          <th>Sản phẩm</th>
          <th>Số lượng</th>
          <th>Giá</th>
        </tr>
      </thead>
      <tbody>
        ${productRows}
      </tbody>
    </table>

    <p><strong>Tổng tiền:</strong> ${Number(totalPrice).toLocaleString()} VND</p>

    <p>Chúng tôi sẽ liên hệ để xác nhận và giao hàng sớm nhất.<br/>
    Trân trọng,<br/>
    <em>Shop Demo</em></p>
  `
        };

        await transporter.sendMail(mailOptions);

        res.status(201).json({
            message: "Order created successfully! Confirmation email sent.",
            order: newOrder
        });
    } catch (err) {
        console.error("❌ createOrder error:", err);
        res.status(500).json({ message: err.message });
    }
};
exports.getOrders = async(req, res) => {
    try {
        const { idUser } = req.query;


        const filter = idUser ? { user: idUser } : {};

        const orders = await Order.find(filter)
            .populate("user", "_id")
            .sort({ createdAt: -1 });

        const formatted = orders.map(order => ({
            idOrder: order._id,
            idUser: order.user._id,
            name: order.fullname,
            phone: order.phone,
            address: order.address,
            total: order.totalPrice,
            delivery: order.delivery,
            status: order.status,
            createdAt: order.createdAt
        }));

        res.status(200).json({ orders: formatted });
    } catch (err) {
        console.error("❌ getOrders error:", err);
        res.status(500).json({ message: err.message });
    }
};
exports.getOrderDetail = async(req, res) => {
    try {
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: "Order ID is required" });

        const order = await Order.findById(id)
            .populate("products.product", "name price img1");

        if (!order) return res.status(404).json({ message: "Order not found" });

        const formattedProducts = order.products.map(p => ({
            idProduct: p.product._id,
            nameProduct: p.product.name,
            priceProduct: p.product.price,
            img: p.product.img1,
            count: p.quantity
        }));

        const result = {
            idOrder: order._id,
            idUser: order.user,
            fullname: order.fullname,
            email: order.email,
            phone: order.phone,
            address: order.address,
            total: order.totalPrice,
            status: order.status,
            createdAt: order.createdAt,
            products: formattedProducts
        };

        res.status(200).json({ order: result });
    } catch (err) {
        console.error("❌ getOrderDetail error:", err);
        res.status(500).json({ message: err.message });
    }
};