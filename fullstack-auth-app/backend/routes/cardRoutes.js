const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { createCard, getMyCards, updateCard, deleteCard, getCard, getPublicCard } = require('../controllers/cardController');

// Public access by slug (no auth middleware)
router.get('/public/:slug', getPublicCard);

router.use(protect);

router.route('/')
  .post(createCard)
  .get(getMyCards);

router.route('/:id')
  .put(updateCard)
  .delete(deleteCard)
  .get(getCard);


module.exports = router;
