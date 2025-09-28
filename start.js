const { spawn, exec } = require('child_process');
const path = require('path');

console.log('🚀 Starting Deepak Keshri Portfolio...\n');

function runCommand(command, cwd, label) {
  console.log(`▶️  Starting ${label}...`);
  
  const child = spawn(command, { 
    shell: true, 
    cwd: cwd,
    stdio: 'inherit' 
  });
  
  child.on('error', (error) => {
    console.error(`❌ Error starting ${label}:`, error);
  });
  
  return child;
}

// Start backend
const backendPath = path.join(__dirname, 'backend');
const backendProcess = runCommand('npm run dev', backendPath, 'Backend Server');

// Wait a bit then start frontend
setTimeout(() => {
  const frontendPath = path.join(__dirname, 'frontend');
  const frontendProcess = runCommand('npm start', frontendPath, 'Frontend Development Server');
}, 3000);

console.log('\n📋 Quick Access:');
console.log('Frontend: http://localhost:3000');
console.log('Backend API: http://localhost:5000/api');
console.log('Admin Login: POST http://localhost:5000/api/auth/login');
console.log('\n⚠️  Make sure MongoDB is running locally!');
console.log('\nPress Ctrl+C to stop both servers\n');

// Handle cleanup
process.on('SIGINT', () => {
  console.log('\n🛑 Stopping servers...');
  process.exit();
});