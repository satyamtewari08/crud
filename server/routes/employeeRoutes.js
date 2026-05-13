const express = require("express");

const router = express.Router();

const Employee = require("../models/Employee");


// CREATE
router.post("/", async (req, res) => {

  const employee = await Employee.create(
    req.body
  );

  res.json(employee);
});


// GET
router.get("/", async (req, res) => {

  const employees = await Employee.find();

  res.json(employees);
});
//put call
router.put("/:id", async (req, res) => {

  console.log("PUT API CALLED");

  const employee =
    await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

  res.json(employee);
});

// UPDATE
router.put("/:id", async (req, res) => {

  const employee =
    await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

  res.json(employee);
});


// DELETE
router.delete("/:id", async (req, res) => {

  await Employee.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Deleted",
  });
});

module.exports = router;