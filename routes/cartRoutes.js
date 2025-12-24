const express = require("express")
const router = express.Router()
const cartController = require("../controllers/cartContoller")
 
router.get("/:id",cartController.getCartById)
router.post("/:id",cartController.postCartById)

module.exports = router;