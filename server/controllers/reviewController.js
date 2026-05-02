const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createReview = async (req, res) => {
  try {
    const clientId = req.user.id;
    const { profileId, rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const profile = await prisma.profile.findUnique({ where: { id: profileId } });
    if (!profile) {
      return res.status(404).json({ message: 'Professional profile not found' });
    }

    // Prevent professionals from reviewing themselves
    if (profile.userId === clientId) {
      return res.status(400).json({ message: 'You cannot review yourself' });
    }

    const review = await prisma.review.create({
      data: {
        clientId,
        profileId,
        rating,
        comment,
      },
    });

    res.status(201).json({ message: 'Review submitted successfully', review });
  } catch (error) {
    res.status(500).json({ message: 'Error creating review', error: error.message });
  }
};

const getReviewsForProfile = async (req, res) => {
  try {
    const { profileId } = req.params;

    const reviews = await prisma.review.findMany({
      where: { profileId },
      include: {
        client: { select: { email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching reviews', error: error.message });
  }
};

module.exports = { createReview, getReviewsForProfile };
