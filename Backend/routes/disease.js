const express = require('express');
const router = express.Router();
const { suggestDisease } = require('../controllers/diseasecontroller');

router.post('/suggest', suggestDisease);

module.exports = router;
