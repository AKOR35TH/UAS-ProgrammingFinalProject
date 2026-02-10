const { UserRepository } = require('../repositories/UserRepository');
const { AuthenticateUserService } = require('../services/AuthenticateUserService');

class SessionsController {
  async create(req, res) {
    try {
      // Use validated data from middleware
      const { email, password } = req.validatedData;

      const userRepository = new UserRepository();
      const authenticateUser = new AuthenticateUserService(userRepository);

      const { user, token } = await authenticateUser.execute({ email, password });

      // Remove password from response for security
      const { password: _, ...userSafe } = user;

      return res.json({
        success: true,
        message: 'Authentication successful',
        data: {
          user: userSafe,
          token
        }
      });
    } catch (error) {
      // Specific error messages for authentication failures
      return res.status(401).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = { SessionsController };