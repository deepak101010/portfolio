import dotenv from 'dotenv';
import connectDB from '../config/database';
import Admin from '../models/Admin';

// Load environment variables
dotenv.config();

async function createAdmin() {
  try {
    console.log('🔧 Setting up admin user...\n');
    
    // Connect to database
    await connectDB();
    
    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: 'deepakkeshri263@gmail.com' });
    
    if (existingAdmin) {
      console.log('✅ Admin user already exists!');
      console.log('📧 Email:', existingAdmin.email);
      console.log('👤 Name:', existingAdmin.name);
      console.log('🕐 Created:', existingAdmin.createdAt.toLocaleString());
      console.log('\n💡 Use these credentials to login to admin panel.');
      process.exit(0);
    }
    
    // Create new admin user
    const adminData = {
      name: 'Deepak Keshri',
      email: 'deepakkeshri263@gmail.com',
      password: 'admin123', // Change this password!
    };
    
    const admin = new Admin(adminData);
    await admin.save();
    
    console.log('✅ Admin user created successfully!');
    console.log('📧 Email:', admin.email);
    console.log('👤 Name:', admin.name);
    console.log('🔑 Password: admin123');
    console.log('🆔 ID:', admin._id);
    
    console.log('\n🚨 IMPORTANT SECURITY NOTICE:');
    console.log('🔐 Please change the default password immediately after first login!');
    console.log('🔗 Login at: POST /api/auth/login');
    console.log('\n📋 Login API Example:');
    console.log('POST http://localhost:5000/api/auth/login');
    console.log('Content-Type: application/json');
    console.log(JSON.stringify({
      email: 'deepakkeshri263@gmail.com',
      password: 'admin123'
    }, null, 2));
    
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
  } finally {
    process.exit(0);
  }
}

// Run the setup
createAdmin();