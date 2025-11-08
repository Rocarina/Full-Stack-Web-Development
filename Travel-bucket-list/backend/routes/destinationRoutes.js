const express = require('express');
const router = express.Router();

const {
  getDestinations,
  getDestination,
  createDestination,
  updateDestination,
  deleteDestination,
  markAsVisited,
  getDestinationStats
} = require('../controllers/destinationController');

// Statistics route (should be before /:id route)
router.get('/stats', getDestinationStats);

// Main CRUD routes
router.route('/')
  .get(getDestinations)         // GET /api/destinations
  .post(createDestination);     // POST /api/destinations

router.route('/:id')
  .get(getDestination)          // GET /api/destinations/:id
  .put(updateDestination)       // PUT /api/destinations/:id
  .delete(deleteDestination);   // DELETE /api/destinations/:id

// Mark as visited route
router.patch('/:id/visit', markAsVisited); // PATCH /api/destinations/:id/visit

module.exports = router;