require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User } = require('./models');

async function seed() {
  try {
    await sequelize.sync({ alter: true });
    const exists = await User.findOne({ where: { email: 'admin@jobconnect.com' } });
    if (!exists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'System Admin',
        email: 'admin@jobconnect.com',
        password: hashedPassword,
        role: 'admin',
      });
      console.log('Admin created: admin@jobconnect.com / admin123');
    } else {
      console.log('Admin already exists.');
    }
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
