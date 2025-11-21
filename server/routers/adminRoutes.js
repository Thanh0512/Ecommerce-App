const express = require("express");
const { loginAdmin, logoutAdmin, getAllOrders } = require("../controllers/adminController");

const router = express.Router();

router.post("/login", loginAdmin);
router.post("/logout", logoutAdmin);
router.get('/orders', getAllOrders);
module.exports = router;