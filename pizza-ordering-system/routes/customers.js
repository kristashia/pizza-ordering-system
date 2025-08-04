const express = require("express");
const router = express.Router();
const Customer = require("../models/customer");

router.get("/", async (req, res) => {
  const customers = await Customer.findAll();
  res.render("customers/index", { customers });
});

router.get("/new", (req, res) => res.render("customers/new"));

router.post("/", async (req, res) => {
  await Customer.create(req.body);
  res.redirect("/customers");
});

router.get("/:id", async (req, res) => {
  const customer = await Customer.findByPk(req.params.id);
  res.render("customers/show", { customer });
});

router.get("/:id/edit", async (req, res) => {
  const customer = await Customer.findByPk(req.params.id);
  res.render("customers/edit", { customer });
});

router.put("/:id", async (req, res) => {
  await Customer.update(req.body, { where: { id: req.params.id } });
  res.redirect("/customers");
});

router.delete("/:id", async (req, res) => {
  await Customer.destroy({ where: { id: req.params.id } });
  res.redirect("/customers");
});

module.exports = router;
