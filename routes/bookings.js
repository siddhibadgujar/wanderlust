const express = require("express");
const router = express.Router();

const Listing = require("../models/listing");
const Booking = require("../models/booking");
const { isLoggedIn } = require("../middleware");
const QRCode = require("qrcode");

/**
 * CREATE BOOKING
 * POST /bookings/:id   (id = listing id)
 */
router.post("/:id", isLoggedIn, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      req.flash("error", "Listing not found!");
      return res.redirect("/listings");
    }

    const booking = new Booking({
      listing: listing._id,
      user: req.user._id,
      amount: listing.price,
      paymentStatus: "pending",
    });

    await booking.save();

    req.flash("success", "Booking created!");
    // 👇 FIRST show booking (pending)
    res.redirect(`/bookings/${booking._id}`);
  } catch (err) {
    console.log(err);
    req.flash("error", "Something went wrong!");
    res.redirect("/listings");
  }
});

/**
 * SHOW BOOKING
 * GET /bookings/:id
 * ⚠️ KEEP THIS ABOVE NOTHING ELSE
 */
router.get("/:id", isLoggedIn, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("listing")
      .populate("user");

    if (!booking) {
      req.flash("error", "Booking not found!");
      return res.redirect("/listings");
    }

    let qrCodeImage = null;
    if (booking.paymentStatus === "paid") {
      const qrData = `
Booking ID: ${booking._id}
Listing: ${booking.listing.title}
User: ${booking.user.username}
`;
      qrCodeImage = await QRCode.toDataURL(qrData);
    }

    res.render("bookings/show", { booking, qrCodeImage });
  } catch (err) {
    console.log(err);
    req.flash("error", "Something went wrong!");
    res.redirect("/listings");
  }
});

/**
 * PAYMENT PAGE
 * GET /bookings/:id/payment
 */
router.get("/:id/payment", isLoggedIn, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("listing")
      .populate("user");

    if (!booking) {
      req.flash("error", "Booking not found");
      return res.redirect("/listings");
    }

    // 🔒 Block double payment
    if (booking.paymentStatus === "paid") {
      req.flash("success", "Payment already completed!");
      return res.redirect(`/bookings/${booking._id}`);
    }

    res.render("bookings/payment", { booking });
  } catch (err) {
    console.log(err);
    req.flash("error", "Something went wrong");
    res.redirect("/listings");
  }
});

/**
 * COMPLETE PAYMENT
 * POST /bookings/:id/pay
 */
router.post("/:id/pay", isLoggedIn, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      req.flash("error", "Booking not found");
      return res.redirect("/listings");
    }

    booking.paymentStatus = "paid";
    booking.paymentId = "MOCK_" + Date.now();
    await booking.save();

    req.flash("success", "Payment successful!");
    res.redirect(`/bookings/${booking._id}`);
  } catch (err) {
    console.log(err);
    req.flash("error", "Payment failed!");
    res.redirect(`/bookings/${req.params.id}/payment`);
  }
});

module.exports = router;