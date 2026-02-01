const express = require("express");

const Application = require("../models/Application");
const Pet = require("../models/Pet");
const { verifyToken, isAdmin } = require("../middleware/auth");

const router = express.Router();

router.post("/", verifyToken, async (req, res, next) => {
  try {
    const { petId, message } = req.body;
    if (!petId) {
      return res.status(400).json({ message: "petId is required" });
    }

    const pet = await Pet.findById(petId);
    if (!pet) {
      return res.status(404).json({ message: "Pet not found" });
    }
    if (pet.status === "Adopted") {
      return res.status(409).json({ message: "Pet is already adopted" });
    }

    const existing = await Application.findOne({
      pet: petId,
      applicant: req.user.id,
    });
    if (existing) {
      return res.status(409).json({ message: "Already applied for this pet" });
    }

    const application = await Application.create({
      pet: petId,
      applicant: req.user.id,
      message: message || "",
    });

    return res.status(201).json(application);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Already applied for this pet" });
    }
    return next(error);
  }
});

router.get("/my", verifyToken, async (req, res, next) => {
  try {
    const applications = await Application.find({ applicant: req.user.id })
      .populate("pet")
      .sort({ createdAt: -1 });
    return res.json(applications);
  } catch (error) {
    return next(error);
  }
});

router.get("/all", verifyToken, isAdmin, async (req, res, next) => {
  try {
    const applications = await Application.find()
      .populate("pet")
      .populate("applicant", "name email role")
      .sort({ createdAt: -1 });
    return res.json(applications);
  } catch (error) {
    return next(error);
  }
});

router.patch("/:id", verifyToken, isAdmin, async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["Pending", "Approved", "Rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const application = await Application.findById(req.params.id).populate("pet");
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (
      status === "Approved" &&
      application.pet.status === "Adopted" &&
      application.status !== "Approved"
    ) {
      return res.status(409).json({ message: "Pet already adopted" });
    }

    application.status = status;
    await application.save();

    if (status === "Approved" && application.pet.status !== "Adopted") {
      application.pet.status = "Adopted";
      await application.pet.save();
    }

    return res.json(application);
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
