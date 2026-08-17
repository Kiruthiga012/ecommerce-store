const express = require("express");

const router = express.Router();

const {

    addProduct,
    getProducts,
    getProductById,
    searchProducts,
    featuredProducts

} = require("../controllers/productController");

router.post("/", addProduct);

router.get("/", getProducts);

router.get("/featured", featuredProducts);

router.get("/search", searchProducts);

router.get("/:id", getProductById);

module.exports = router;