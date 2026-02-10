const { hash } = require('bcryptjs');

class CreateUserService {
  // Receive repository via constructor (Dependency Injection)
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute({ name, email, password }) {
    // Rule: Do not allow users with the same email
    const userAlreadyExists = await this.userRepository.findByEmail(email);

    if (userAlreadyExists) {
      throw new Error("Email already registered");
    }

    // Hash password with bcrypt
    const passwordHash = await hash(password, 8);

    // Call repository to save data
    const user = await this.userRepository.create({
      name,
      email,
      password: passwordHash
    });

    return user;
  }
}

module.exports = { CreateUserService };