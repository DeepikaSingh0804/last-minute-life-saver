const { spawn } = require('child_process');

// Filter out '--host' and its potential next argument (e.g. '0.0.0.0') or '--host=...'
const args = [];
const rawArgs = process.argv.slice(2);
for (let i = 0; i < rawArgs.length; i++) {
  if (rawArgs[i] === '--host') {
    if (i + 1 < rawArgs.length && !rawArgs[i + 1].startsWith('-')) {
      i++; // Skip the host value (e.g., '0.0.0.0')
    }
  } else if (rawArgs[i].startsWith('--host=')) {
    // Skip inline host definition
  } else {
    args.push(rawArgs[i]);
  }
}

// Prepare next command arguments
const nextArgs = ['dev', '-p', '3000', ...args];

console.log(`Starting Next.js dev server: next ${nextArgs.join(' ')}`);

const child = spawn('npx', ['next', ...nextArgs], {
  stdio: 'inherit',
  shell: true
});

child.on('close', (code) => {
  process.exit(code);
});
