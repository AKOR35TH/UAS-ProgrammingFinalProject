// services/AuthenticateUserService.js
const { sign } = require('jsonwebtoken');
const { compare } = require('bcryptjs');

class AuthenticateUserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute({ email, password }) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) throw new Error('Invalid email or password');

    const passwordMatch = await compare(password, user.password);
    if (!passwordMatch) throw new Error('Invalid email or password');

    const token = sign(
      { email: user.email, name: user.name, role: user.role }, // Adicionado Role
      process.env.JWT_SECRET,
      { subject: String(user.id), expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );

    return { user, token };
  }
}
module.exports = { AuthenticateUserService };