const express = require('express');
const router = express.Router();
const ilanService = require('../services/ilanService');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/', async (req, res, next) => {
    try {
        const rows = await ilanService.getAll(req.user.id, req.query.search);
        res.status(200).json(rows);
    } catch (err) {
        next(err); 
    }
});

router.post('/', async (req, res, next) => {
    try {
        const result = await ilanService.create(req.user.id, req.body);
        res.status(201).json(result);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.put('/:id', async (req, res, next) => {
    try {
        const changes = await ilanService.update(req.params.id, req.user.id, req.body);
        if (changes === 0) return res.status(404).json({ error: "İlan bulunamadı veya yetkiniz yok." });
        res.status(200).json({ message: "Güncellendi" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res, next) => {
    try {
        const changes = await ilanService.delete(req.params.id, req.user.id);
        if (changes === 0) return res.status(404).json({ error: "İlan bulunamadı veya yetkiniz yok." });
        res.status(200).json({ message: "Silindi" });
    } catch (err) {
        next(err);
    }
});

module.exports = router;