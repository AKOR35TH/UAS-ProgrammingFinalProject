const { prisma } = require('../config/database');

class ClassController {
  async index(req, res) {
    try {
      const yogaClasses = await prisma.class.findMany({
        include: {
          _count: {
            select: { bookings: true }
          },
          instructor: {
            select: {
              name: true
            }
          }
        },
        orderBy: {
          startTime: 'asc'
        }
      });

      return res.json(yogaClasses);
    } catch (error) {
      console.error('Error fetching classes:', error);
      return res.status(500).json({
        success: false,
        error: 'Erro ao buscar aulas'
      });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;

      const yogaClass = await prisma.class.findUnique({
        where: { id: parseInt(id) },
        include: {
          _count: {
            select: { bookings: true }
          },
          instructor: {
            select: {
              name: true,
              email: true
            }
          },
          bookings: {
            include: {
              user: {
                select: {
                  name: true,
                  email: true
                }
              }
            }
          }
        }
      });

      if (!yogaClass) {
        return res.status(404).json({
          success: false,
          error: 'Aula não encontrada'
        });
      }

      return res.json({
        success: true,
        data: yogaClass
      });
    } catch (error) {
      console.error('Error fetching class:', error);
      return res.status(500).json({
        success: false,
        error: 'Erro ao buscar aula'
      });
    }
  }

  async create(req, res) {
    try {
      const { title, startTime, capacity } = req.body;
      const { id: userId, role } = req.user;

      if (role !== 'ADMIN') {
        return res.status(403).json({
          success: false,
          error: 'Apenas administradores podem criar aulas'
        });
      }

      const yogaClass = await prisma.class.create({
        data: {
          title,
          startTime: new Date(startTime),
          capacity: parseInt(capacity),
          instructorId: userId
        }
      });

      return res.json({
        success: true,
        data: yogaClass
      });
    } catch (error) {
      console.error('Error creating class:', error);
      return res.status(500).json({
        success: false,
        error: 'Erro ao criar aula'
      });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { title, startTime, capacity } = req.body;
      const { role } = req.user;

      if (role !== 'ADMIN') {
        return res.status(403).json({
          success: false,
          error: 'Apenas administradores podem atualizar aulas'
        });
      }

      const yogaClass = await prisma.class.update({
        where: { id: parseInt(id) },
        data: {
          title,
          startTime: startTime ? new Date(startTime) : undefined,
          capacity: capacity ? parseInt(capacity) : undefined
        }
      });

      return res.json({
        success: true,
        data: yogaClass
      });
    } catch (error) {
      console.error('Error updating class:', error);
      return res.status(500).json({
        success: false,
        error: 'Erro ao atualizar aula'
      });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const { role } = req.user;

      if (role !== 'ADMIN') {
        return res.status(403).json({
          success: false,
          error: 'Apenas administradores podem deletar aulas'
        });
      }

      await prisma.class.delete({
        where: { id: parseInt(id) }
      });

      return res.json({
        success: true,
        message: 'Aula deletada com sucesso'
      });
    } catch (error) {
      console.error('Error deleting class:', error);
      return res.status(500).json({
        success: false,
        error: 'Erro ao deletar aula'
      });
    }
  }
}

module.exports = new ClassController();