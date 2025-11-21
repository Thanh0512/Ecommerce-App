const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");


router.get("/", cartController.getCarts);

router.post("/add", cartController.addToCart);


router.put("/update", cartController.updateCart);


router.delete("/delete", cartController.deleteCart);

router.post('/clear', cartController.clearCart);

module.exports = router;