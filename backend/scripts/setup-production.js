const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up production environment...\n');

// Check if .env.example exists
const envExamplePath = path.join(__dirname, '../.env.example');
const envPath = path.join(__dirname, '../.env');

if (!fs.existsSync(envExamplePath)) {
  console.error('❌ .env.example file not found!');
  process.exit(1);
}

// Copy .env.example to .env if it doesn't exist
if (!fs.existsSync(envPath)) {
  fs.copyFileSync(envExamplePath, envPath);
  console.log('✅ Created .env file from .env.example');
  console.log('⚠️  Please update the environment variables in .env file');
} else {
  console.log('✅ .env file already exists');
}

console.log('\n📋 Production Setup Checklist:');
console.log('□ Update MongoDB URI for production');
console.log('□ Set strong JWT secret');
console.log('□ Configure email settings (SMTP)');
console.log('□ Set correct frontend URL for CORS');
console.log('□ Update rate limiting settings');

console.log('\n🔗 Useful Commands:');
console.log('npm run build        - Build for production');
console.log('npm start           - Start production server');
console.log('npm run setup:admin - Create admin user');

console.log('\n✨ Setup complete!');