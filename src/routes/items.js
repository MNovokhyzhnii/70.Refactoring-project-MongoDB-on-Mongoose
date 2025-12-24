const router = require("express").Router();
const Item = require("../models/Item");

// READ all
router.get("/", async (req, res) => {
  const items = await Item.find({}).sort({ createdAt: -1 }).lean();
  res.json(items);
});

// CREATE
router.post("/", async (req, res) => {
  const created = await Item.create(req.body);
  res.status(201).json(created);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const updated = await Item.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).lean();

  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
  const deleted = await Item.findByIdAndDelete(req.params.id).lean();
  if (!deleted) return res.status(404).json({ message: "Not found" });
  res.json({ ok: true });
});

module.exports = router;
