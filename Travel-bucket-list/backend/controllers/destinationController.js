const Destination = require('../models/Destination');

/**
 * @desc    Get all destinations
 * @route   GET /api/destinations
 * @access  Public
 */
exports.getDestinations = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      sort = '-createdAt', 
      search = '',
      visited,
      priority,
      category,
      country
    } = req.query;

    // Build query object
    let query = {};

    // Search by name or country
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { country: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by visited status
    if (visited !== undefined) {
      query.visited = visited === 'true';
    }

    // Filter by priority
    if (priority) {
      query.priority = priority;
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by country
    if (country) {
      query.country = { $regex: country, $options: 'i' };
    }

    // Execute query with pagination
    const destinations = await Destination.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort(sort)
      .select('-__v');

    const count = await Destination.countDocuments(query);

    res.status(200).json({
      success: true,
      count: destinations.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: Number(page),
      data: destinations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: error.message
    });
  }
};

/**
 * @desc    Get single destination by ID
 * @route   GET /api/destinations/:id
 * @access  Public
 */
exports.getDestination = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id).select('-__v');

    if (!destination) {
      return res.status(404).json({
        success: false,
        error: 'Destination not found'
      });
    }

    res.status(200).json({
      success: true,
      data: destination
    });
  } catch (error) {
    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        error: 'Destination not found'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: error.message
    });
  }
};

/**
 * @desc    Create new destination
 * @route   POST /api/destinations
 * @access  Public
 */
exports.createDestination = async (req, res) => {
  try {
    const destination = await Destination.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Destination added to bucket list successfully',
      data: destination
    });
  } catch (error) {
    // Handle validation error
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        error: messages
      });
    }

    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: error.message
    });
  }
};

/**
 * @desc    Update destination
 * @route   PUT /api/destinations/:id
 * @access  Public
 */
exports.updateDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // Return updated document
        runValidators: true // Run schema validators
      }
    );

    if (!destination) {
      return res.status(404).json({
        success: false,
        error: 'Destination not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Destination updated successfully',
      data: destination
    });
  } catch (error) {
    // Handle validation error
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        error: messages
      });
    }

    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: error.message
    });
  }
};

/**
 * @desc    Delete destination
 * @route   DELETE /api/destinations/:id
 * @access  Public
 */
exports.deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);

    if (!destination) {
      return res.status(404).json({
        success: false,
        error: 'Destination not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Destination removed from bucket list successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: error.message
    });
  }
};

/**
 * @desc    Mark destination as visited
 * @route   PATCH /api/destinations/:id/visit
 * @access  Public
 */
exports.markAsVisited = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);

    if (!destination) {
      return res.status(404).json({
        success: false,
        error: 'Destination not found'
      });
    }

    await destination.markAsVisited(req.body.visitedDate);

    res.status(200).json({
      success: true,
      message: 'Destination marked as visited',
      data: destination
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: error.message
    });
  }
};

/**
 * @desc    Get destination statistics
 * @route   GET /api/destinations/stats
 * @access  Public
 */
exports.getDestinationStats = async (req, res) => {
  try {
    const totalDestinations = await Destination.countDocuments();
    const visitedDestinations = await Destination.countDocuments({ visited: true });
    const unvisitedDestinations = await Destination.countDocuments({ visited: false });

    const destinationsByCategory = await Destination.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    const destinationsByPriority = await Destination.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    const topCountries = await Destination.aggregate([
      {
        $group: {
          _id: '$country',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    const totalBudget = await Destination.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: '$estimatedBudget' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalDestinations,
        visitedDestinations,
        unvisitedDestinations,
        destinationsByCategory,
        destinationsByPriority,
        topCountries,
        totalEstimatedBudget: totalBudget[0]?.total || 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: error.message
    });
  }
};