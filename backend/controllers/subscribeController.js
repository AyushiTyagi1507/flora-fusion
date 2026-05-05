const Subscriber = require("../models/Subscriber");

// @desc    Subscribe to newsletter
// @route   POST /api/subscribe
// @access  Public
exports.subscribe = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    // Check if subscriber already exists
    const existingSubscriber = await Subscriber.findOne({ email });
    if (existingSubscriber) {
      return res.status(400).json({ success: false, message: "Already subscribed!" });
    }

    await Subscriber.create({ email });

    res.status(201).json({ success: true, message: "Subscribed successfully! 🌿" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all subscribers
// @route   GET /api/subscribe
// @access  Private/Admin
exports.getSubscribers = async (req, res) => {
  try {
    const subscribers = await Subscriber.find().sort("-subscribedAt");
    res.status(200).json({ success: true, subscribers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
