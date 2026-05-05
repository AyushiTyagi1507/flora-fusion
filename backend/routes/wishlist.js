const express = require("express");
const router = express.Router();
const {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} = require("../controllers/wishlistController");
const { protect } = require("../middleware/auth");

router.use(protect); // All wishlist routes are protected

router.route("/").get(getWishlist).post(addToWishlist);
router.route("/:id").delete(removeFromWishlist);

module.exports = router;
