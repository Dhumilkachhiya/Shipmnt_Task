const express = require("express");

const router = express.Router();

const { makeCustomer, getCustomer } = require("../../controllers/customer.controller");

router.post("/", makeCustomer);
router.get("/:id", getCustomer);

module.exports = router;


