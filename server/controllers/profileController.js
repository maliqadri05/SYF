const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createOrUpdateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { firstName, lastName, bio, location, contactNumber, hourlyRate } = req.body;

    const existingProfile = await prisma.profile.findUnique({
      where: { userId }
    });

    let profile;
    if (existingProfile) {
      profile = await prisma.profile.update({
        where: { userId },
        data: { firstName, lastName, bio, location, contactNumber, hourlyRate }
      });
    } else {
      profile = await prisma.profile.create({
        data: {
          userId,
          firstName,
          lastName,
          bio,
          location,
          contactNumber,
          hourlyRate
        }
      });
    }

    res.json({ message: 'Profile saved successfully', profile });
  } catch (error) {
    res.status(500).json({ message: 'Error saving profile', error: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const userId = req.params.id || (req.user && req.user.id);
    
    const profile = await prisma.profile.findUnique({
      where: { userId },
      include: {
        portfolios: true,
        user: { select: { email: true, role: true } }
      }
    });

    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile', error: error.message });
  }
};

const addPortfolioItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title, description, imageUrl } = req.body;

    const profile = await prisma.profile.findUnique({ where: { userId } });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found. Create profile first.' });
    }

    const portfolio = await prisma.portfolio.create({
      data: {
        profileId: profile.id,
        title,
        description,
        imageUrl
      }
    });

    res.status(201).json({ message: 'Portfolio item added', portfolio });
  } catch (error) {
    res.status(500).json({ message: 'Error adding portfolio item', error: error.message });
  }
};

const searchProfessionals = async (req, res) => {
  try {
    const { role, location } = req.query;

    const whereClause = {};
    if (role) {
      whereClause.user = { role: role.toUpperCase() };
    }
    if (location) {
      whereClause.location = { contains: location, mode: 'insensitive' };
    }

    const professionals = await prisma.profile.findMany({
      where: whereClause,
      include: {
        user: { select: { email: true, role: true } },
        portfolios: true
      }
    });

    res.json(professionals);
  } catch (error) {
    res.status(500).json({ message: 'Error searching professionals', error: error.message });
  }
};

module.exports = { createOrUpdateProfile, getProfile, addPortfolioItem, searchProfessionals };
