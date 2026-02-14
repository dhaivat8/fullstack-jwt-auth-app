import authService from '../services/auth.service.js';
import userRepository from '../repositories/user.repository.js';
import { query } from '../config/db.js';

/**
 * Seed database with initial data
 * Creates users table and inserts test user
 */
async function seedDatabase() {
  try {
    console.log('🌱 Starting database seed...');

    // Create users table if it doesn't exist
    await query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('✅ Users table created/verified');

    // Check if test user already exists
    const existingUser = await userRepository.findByEmail('test@example.com');

    if (existingUser) {
      console.log('ℹ️  Test user already exists');
      console.log('   📧 Email: test@example.com');
      console.log('   🔑 Password: Test@123');
      console.log('   🆔 ID:', existingUser.id);
      return;
    }

    // Create test user
    const passwordHash = await authService.hashPassword('Test@123');
    const newUser = await userRepository.create({
      email: 'test@example.com',
      passwordHash
    });

    console.log('✅ Test user created successfully');
    console.log('   📧 Email: test@example.com');
    console.log('   🔑 Password: Test@123');
    console.log('   🆔 ID:', newUser.id);
    console.log('   📅 Created:', newUser.created_at);

    console.log('\n🎉 Database seed completed!');
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    throw error;
  } finally {
    process.exit(0);
  }
}

seedDatabase();
