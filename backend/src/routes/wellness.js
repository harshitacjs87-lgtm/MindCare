const express = require('express');
const WellnessEntry = require('../models/WellnessEntry');
const auth = require('../middleware/auth');
const router = express.Router();

// Create
router.post('/', auth, async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    if (!title) return res.status(400).json({ error: 'Title required' });
    const entry = new WellnessEntry({
      user: req.userId,
      title,
      content: content || '',
      tags: Array.isArray(tags) ? tags : []
    });
    await entry.save();
    res.status(201).json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// List
router.get('/', auth, async (req, res) => {
  try {
    const entries = await WellnessEntry.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(entries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get by id
router.get('/:id', auth, async (req, res) => {
  try {
    const entry = await WellnessEntry.findOne({ _id: req.params.id, user: req.userId });
    if (!entry) return res.status(404).json({ error: 'Entry not found' });
    res.json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const entry = await WellnessEntry.findOne({ _id: req.params.id, user: req.userId });
    if (!entry) return res.status(404).json({ error: 'Entry not found' });
    if (title) entry.title = title;
    if (typeof content !== 'undefined') entry.content = content;
    if (Array.isArray(tags)) entry.tags = tags;
    entry.updatedAt = Date.now();
    await entry.save();
    res.json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const entry = await WellnessEntry.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!entry) return res.status(404).json({ error: 'Entry not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
