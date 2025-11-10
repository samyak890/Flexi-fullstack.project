const Card = require('../models/Card');

// Create new card
const createCard = async (req, res) => {
  try {
    const card = await Card.create({ ...req.body, user: req.user._id });
    res.status(201).json(card);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all cards for user
const getMyCards = async (req, res) => {
  try {
    const cards = await Card.find({ user: req.user._id });
    res.json(cards);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch cards' });
  }
};

// Update card
const updateCard = async (req, res) => {
  try {
    const card = await Card.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!card) return res.status(404).json({ message: 'Card not found' });
    res.json(card);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete card
const deleteCard = async (req, res) => {
  try {
    const card = await Card.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!card) return res.status(404).json({ message: 'Card not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete card' });
  }
};

// Get single card (owner only) by id
const getCard = async (req, res) => {
  try {
    const card = await Card.findOne({ _id: req.params.id, user: req.user._id });
    if (!card) return res.status(404).json({ message: 'Card not found' });
    res.json(card);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch card' });
  }
};

// Public view by slug
const getPublicCard = async (req, res) => {
  try {
    const card = await Card.findOne({ slug: req.params.slug, isPublic: true });
    if (!card) return res.status(404).json({ message: 'Card not found' });
    res.json(card);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch card' });
  }
};

module.exports = { createCard, getMyCards, updateCard, deleteCard, getCard, getPublicCard };
