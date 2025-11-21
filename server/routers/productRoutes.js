const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");


router.get("/", productController.getProducts);

router.get("/category/:category", productController.getProductsByCategory);

router.get("/toptrending", productController.getTopTrending);

router.get("/search", productController.searchProducts);

router.get("/pagination", productController.getProductsPagination);


router.get("/:id", productController.getProductDetail);


module.exports = router;