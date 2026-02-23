const express = require('express');
const { rootInfo } = require('../controllers/rootController');

const router = express.Router();

router.get('/', rootInfo);

module.exports = router;
