const express = require("express");

const router = express.Router();

const destinoController = require("../controllers/destinoController");

router.post("/",destinoController.crear);

router.get("/",destinoController.listar);

module.exports = router;