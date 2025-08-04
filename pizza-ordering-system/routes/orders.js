const express = require("express");
const router = express.Router();
const db = require("../models");

// Show all orders
router.get("/", async (req, res) => {
  const orders = await db.Order.findAll({ include: db.Customer });
  res.render("orders/index", { orders });
});

// New order form
router.get("/new", async (req, res) => {
  const customers = await db.Customer.findAll();
  res.render("orders/new", { customers });
});

// Create order
router.post("/", async (req, res) => {
  await db.Order.create(req.body);
  res.redirect("/orders");
});

// Show one order
router.get("/:id", async (req, res) => {
  const order = await db.Order.findByPk(req.params.id, {
    include: db.Customer,
  });
  res.render("orders/show", { order });
});

// Edit form
router.get("/:id/edit", async (req, res) => {
  const order = await db.Order.findByPk(req.params.id);
  const customers = await db.Customer.findAll();
  res.render("orders/edit", { order, customers });
});

// Update order
router.put("/:id", async (req, res) => {
  await db.Order.update(req.body, { where: { id: req.params.id } });
  res.redirect("/orders");
});

// Delete order
router.delete("/:id", async (req, res) => {
  await db.Order.destroy({ where: { id: req.params.id } });
  res.redirect("/orders");
});

module.exports = router;
