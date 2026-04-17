const express = require('express');
const router = express.Router();

const dbTalent = require('../config/dbTalent');
const dbJobs = require('../config/dbJobs');

router.post('/', async (req, res) => {
    try {
        const { id_candidate, id_offer } = req.body;

    
        const [candidate] = await dbTalent.query(
            'SELECT * FROM candidates WHERE id = ? AND status = "active"',
            [id_candidate]
        );

        if (candidate.length === 0) {
            return res.status(400).json({ error: 'Candidate not found or inactive' });
        }

  
        const [existing] = await dbJobs.query(
            'SELECT * FROM applications WHERE id_candidate = ? AND id_offer = ?',
            [id_candidate, id_offer]
        );

        if (existing.length > 0) {
            return res.status(400).json({ error: 'Already applied to this job' });
        }

        const [skills] = await dbTalent.query(
            'SELECT * FROM candidate_skill WHERE id_candidate = ?',
            [id_candidate]
        );

        const [requirements] = await dbJobs.query(
            'SELECT * FROM offer_skill WHERE id_offer = ?',
            [id_offer]
        );

        let valid = false;

        for (let s of skills) {
            for (let r of requirements) {
                if (s.id_skill === r.id_skill && s.level >= r.min_level) {
                    valid = true;
                }
            }
        }

        if (!valid) {
            return res.status(400).json({ error: 'Does not meet skill requirements' });
        }

        await dbJobs.query(
            'INSERT INTO applications (id_candidate, id_offer, status) VALUES (?, ?, "in process")',
            [id_candidate, id_offer]
        );

        res.json({ message: 'Application successful' });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// GET APPLICATION STATUS
router.get('/:id_candidate/:id_offer', async (req, res) => {
    try {
        const { id_candidate, id_offer } = req.params;

        const [result] = await dbJobs.query(
            'SELECT status FROM applications WHERE id_candidate = ? AND id_offer = ?',
            [id_candidate, id_offer]
        );

        if (result.length === 0) {
            return res.status(404).json({ error: 'Application not found' });
        }

        res.json(result[0]);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;