const express = require('express');
const router = express.Router();
const dbTalent = require('../config/dbTalent');

// Register candidate
router.post('/', async (req, res) => {
    try {
        const { name, status } = req.body;

        const [result] = await dbTalent.query(
            'INSERT INTO candidates (name, status) VALUES (?, ?)',
            [name, status || 'active']
        );

        res.json({ message: 'Candidate registered', id: result.insertId });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;