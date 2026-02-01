const express = require("express");
const multer = require("multer");
const path = require("path");

const Pet = require("../models/Pet");
const { verifyToken, isAdmin } = require("../middleware/auth");

const router = express.Router();

const uploadsDir = path.join(__dirname, "..", "uploads");
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, name);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

const buildPetPayload = (req) => {
  const payload = { ...req.body };
  if (payload.age !== undefined) {
    payload.age = Number(payload.age);
  }
  if (req.file) {
    payload.imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
  }
  return payload;
};

router.get("/", async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      search,
      species,
      breed,
      age,
      status,
    } = req.query;

    const query = {};
    if (species) {
      query.species = species;
    }
    if (breed) {
      query.breed = breed;
    }
    if (age) {
      query.age = Number(age);
    }
    if (status) {
      query.status = status;
    }
    if (search) {
      const pattern = new RegExp(search, "i");
      query.$or = [
        { name: pattern },
        { breed: pattern },
        { species: pattern },
      ];
    }

    const pageNumber = Math.max(Number(page), 1);
    const pageSize = Math.min(Math.max(Number(limit), 1), 50);
    const skip = (pageNumber - 1) * pageSize;

    const [pets, total] = await Promise.all([
      Pet.find(query).sort({ createdAt: -1 }).skip(skip).limit(pageSize),
      Pet.countDocuments(query),
    ]);

    return res.json({
      data: pets,
      pagination: {
        total,
        page: pageNumber,
        limit: pageSize,
        pages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    return next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) {
      return res.status(404).json({ message: "Pet not found" });
    }
    return res.json(pet);
  } catch (error) {
    return next(error);
  }
});

router.post("/", verifyToken, isAdmin, upload.single("image"), async (req, res, next) => {
  try {
    const pet = await Pet.create(buildPetPayload(req));
    return res.status(201).json(pet);
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", verifyToken, isAdmin, upload.single("image"), async (req, res, next) => {
  try {
    const pet = await Pet.findByIdAndUpdate(req.params.id, buildPetPayload(req), {
      new: true,
      runValidators: true,
    });
    if (!pet) {
      return res.status(404).json({ message: "Pet not found" });
    }
    return res.json(pet);
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", verifyToken, isAdmin, async (req, res, next) => {
  try {
    const pet = await Pet.findByIdAndDelete(req.params.id);
    if (!pet) {
      return res.status(404).json({ message: "Pet not found" });
    }
    return res.json({ message: "Pet removed" });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
