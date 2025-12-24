const router = require("express").Router();
const Item = require("../models/Item");

router.get("/", async (req, res) => {
  const items = await Item.find({ isActive: true }).lean();

  res.send(`
    <h1>Items</h1>
    <ul>
      ${items.map((i) => `<li>${i.title} — ${i.price}</li>`).join("")}
    </ul>
  `);
});

module.exports = router;
