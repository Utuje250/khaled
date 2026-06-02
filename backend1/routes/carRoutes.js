const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
  const { plakeno, cartype, carsize, drivername, phone } = req.body;
  db.query(
    "INSERT INTO car (plakeno, cartype, carsize, drivername, phone) VALUES (?,?,?,?,?)",
    [plakeno, cartype, carsize, drivername, phone],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Car added successfully" });
    }
  );
});

router.get("/", (req, res) => {
  db.query("SELECT * FROM car", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

router.put("/:plakeno", (req, res) => {
  const { plakeno } = req.params;
  const { cartype, carsize, drivername, phone } = req.body;
  db.query(
    "UPDATE car SET cartype=?, carsize=?, drivername=?, phone=? WHERE plakeno=?",
    [cartype, carsize, drivername, phone, plakeno],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Car updated successfully" });
    }
  );
});

router.delete("/:plakeno", (req, res) => {
  const { plakeno } = req.params;
  db.query("DELETE FROM car WHERE plakeno=?", [plakeno], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Car deleted successfully" });
  });
});

module.exports = router;
