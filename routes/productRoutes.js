const express = require("express")

const router = express.Router()
const productController = require("../controllers/productController")


router.get("/",productController.getProducts)

router.get("/:id",productController.postProductById)

router.post("/",productController.post2ProductById)

router.post("/:id",productController.post3ProductById)

module.exports = router;