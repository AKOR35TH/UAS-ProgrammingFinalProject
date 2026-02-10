const { Router } = require('express');
const AuthController = require('../controllers/AuthController');
const ClassController = require('../controllers/ClassController');
const BookingController = require('../controllers/BookingController');
const UserController = require('../controllers/UserController');
const authMiddleware = require('../middleware/auth');

const routes = Router();

// Public routes
routes.post('/sessions', AuthController.create);
routes.post('/users', UserController.create);

// Protected routes (require authentication)
routes.use(authMiddleware);

routes.get('/classes', ClassController.index);
routes.post('/classes', ClassController.create);
routes.get('/classes/:id', ClassController.show);
routes.put('/classes/:id', ClassController.update);
routes.delete('/classes/:id', ClassController.delete);

routes.get('/bookings', BookingController.index);
routes.post('/bookings', BookingController.create);
routes.delete('/bookings/:id', BookingController.delete);

routes.get('/users', UserController.index);
routes.get('/me', AuthController.me);

module.exports = routes;