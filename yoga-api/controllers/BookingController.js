const { prisma } = require('../config/database');

class BookingController {
  async index(req, res) {
    try {
      const { id: userId, role } = req.user;

      let bookings;

      if (role === 'ADMIN') {
        bookings = await prisma.booking.findMany({
          include: {
            class: {
              select: {
                title: true,
                startTime: true,
                capacity: true
              }
            },
            user: {
              select: {
                name: true,
                email: true
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          }
        });
      } else {
        bookings = await prisma.booking.findMany({
          where: { userId: userId },
          include: {
            class: {
              select: {
                title: true,
                startTime: true,
                capacity: true
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          }
        });
      }

      return res.json({
        success: true,
        data: bookings
      });
    } catch (error) {
      console.error('Error fetching bookings:', error);
      return res.status(500).json({
        success: false,
        error: 'Erro ao buscar reservas'
      });
    }
  }

  async create(req, res) {
    try {
      const { classId } = req.body;
      const { id: userId, role } = req.user;

      if (role !== 'STUDENT') {
        return res.status(403).json({
          success: false,
          error: 'Apenas alunos podem fazer reservas'
        });
      }

      const yogaClass = await prisma.class.findUnique({
        where: { id: parseInt(classId) },
        include: {
          _count: {
            select: { bookings: true }
          }
        }
      });

      if (!yogaClass) {
        return res.status(404).json({
          success: false,
          error: 'Aula não encontrada'
        });
      }

      if (yogaClass._count.bookings >= yogaClass.capacity) {
        return res.status(400).json({
          success: false,
          error: 'Aula lotada'
        });
      }

      if (new Date(yogaClass.startTime) < new Date()) {
        return res.status(400).json({
          success: false,
          error: 'Não é possível reservar aulas passadas'
        });
      }

      const existingBooking = await prisma.booking.findFirst({
        where: {
          classId: parseInt(classId),
          userId: userId
        }
      });

      if (existingBooking) {
        return res.status(400).json({
          success: false,
          error: 'Você já reservou esta aula'
        });
      }

      const booking = await prisma.booking.create({
        data: {
          classId: parseInt(classId),
          userId: userId
        },
        include: {
          class: {
            select: {
              title: true,
              startTime: true
            }
          }
        }
      });

      return res.json({
        success: true,
        data: booking,
        message: 'Reserva realizada com sucesso'
      });
    } catch (error) {
      console.error('Error creating booking:', error);
      return res.status(500).json({
        success: false,
        error: 'Erro ao fazer reserva'
      });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const { id: userId, role } = req.user;

      const booking = await prisma.booking.findUnique({
        where: { id: parseInt(id) }
      });

      if (!booking) {
        return res.status(404).json({
          success: false,
          error: 'Reserva não encontrada'
        });
      }

      if (role !== 'ADMIN' && booking.userId !== userId) {
        return res.status(403).json({
          success: false,
          error: 'Você não tem permissão para cancelar esta reserva'
        });
      }

      await prisma.booking.delete({
        where: { id: parseInt(id) }
      });

      return res.json({
        success: true,
        message: 'Reserva cancelada com sucesso'
      });
    } catch (error) {
      console.error('Error deleting booking:', error);
      return res.status(500).json({
        success: false,
        error: 'Erro ao cancelar reserva'
      });
    }
  }
}

module.exports = new BookingController();