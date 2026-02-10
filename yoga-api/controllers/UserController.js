const { prisma } = require('../config/database');
const bcrypt = require('bcryptjs');

class UserController {
  async create(req, res) {
    try {
      const { name, email, password, role = 'STUDENT' } = req.body;

      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email }
      });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          error: 'Email já cadastrado'
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 8);

      // Create user
      const user = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          role
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true
        }
      });

      return res.status(201).json({  // MUDADO: 201 Created em vez de 200
        success: true,
        data: user,
        message: 'Usuário criado com sucesso'
      });
    } catch (error) {
      console.error('Error creating user:', error);
      return res.status(500).json({
        success: false,
        error: 'Erro ao criar usuário'
      });
    }
  }

  async index(req, res) {
    try {
      const users = await prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
          _count: {
            select: {
              classes: true,
              bookings: true
            }
          }
        },
        orderBy: {
          name: 'asc'
        }
      });

      return res.json({
        success: true,
        data: users
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      return res.status(500).json({
        success: false,
        error: 'Erro ao buscar usuários'
      });
    }
  }
}

module.exports = new UserController();