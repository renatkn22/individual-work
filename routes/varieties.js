const router = require('express').Router();
const Variety = require('../models/Variety');
const { ZONES } = Variety;

const esc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/varieties?q=&crop=&zone=&page=&limit=
router.get('/', async (req, res, next) => {
  try {
    const { q, crop, zone } = req.query;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 20, 1), 100);
    const filter = {};
    if (q)    filter.name = new RegExp(esc(q), 'i');
    if (crop) filter.crop = crop;
    if (zone) filter.zones = zone;

    const [items, total] = await Promise.all([
      Variety.find(filter).sort({ crop: 1, name: 1 }).skip((page - 1) * limit).limit(limit).lean(),
      Variety.countDocuments(filter)
    ]);
    res.json({ items, total, page, pages: Math.ceil(total / limit) });
  } catch (e) { next(e); }
});

// Значення для фільтрів
router.get('/meta/filters', async (req, res, next) => {
  try {
    const crops = await Variety.distinct('crop');
    res.json({ crops: crops.sort(), zones: ZONES });
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const doc = await Variety.findById(req.params.id).lean();
    if (!doc) return res.status(404).json({ error: 'Сорт не знайдено' });
    res.json(doc);
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try { res.status(201).json(await Variety.create(req.body)); } catch (e) { next(e); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const doc = await Variety.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!doc) return res.status(404).json({ error: 'Сорт не знайдено' });
    res.json(doc);
  } catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const doc = await Variety.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Сорт не знайдено' });
    res.status(204).end();
  } catch (e) { next(e); }
});

module.exports = router;
