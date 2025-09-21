const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚂 Setting up Rail Radar...');

// Create necessary directories
const dirs = [
  'frontend/src/components',
  'frontend/src/services',
  'frontend/public',
  'backend/routes',
  'backend/services',
  'backend/simulator',
  'logs'
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

// Install dependencies
console.log('📦 Installing dependencies...');
try {
  execSync('npm run install-all', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Error installing dependencies:', error.message);
  process.exit(1);
}

console.log('🎉 Setup complete! Run "npm run dev" to start the application');

