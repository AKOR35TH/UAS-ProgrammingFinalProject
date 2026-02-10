const { prisma } = require('../config/database');

class UserRepository {
  // Find a specific user by email (used in validation)
  async findByEmail(email) {
    return prisma.user.findUnique({
      where: { email }
    });
  }

  // Find a specific user by ID
  async findById(id) {
    return prisma.user.findUnique({
      where: { id: parseInt(id) }
    });
  }

  // Create a new user record in dev.db
  async create(data) {
    return prisma.user.create({
      data
    });
  }

  // Return all registered users for Dashboard
  async findAll() {
    return prisma.user.findMany({
      orderBy: {
        createdAt: 'desc' // Most recent appear first
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true
      }
    });
  }
}

module.exports = { UserRepository };