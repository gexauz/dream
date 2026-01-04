// generate-config.js
const { exec } = require('child_process');
const fs = require('fs');

exec('ipconfig', (error, stdout, stderr) => {
  if (error || stderr) {
    console.error('Failed to fetch IP address.');
    return;
  }

  const lines = stdout.split('\n');
  let ipAddress = 'localhost';

  for (const line of lines) {
    if (line.includes('IPv4 Address')) {
      const match = line.match(/IPv4 Address[.\s]*: ([\d.]+)/);
      if (match) {
        ipAddress = match[1];
        break;
      }
    }
  }

  const content = `// Auto-generated config file
export const API_URL = "http://${ipAddress}:/api/dream/";
`;

  fs.writeFileSync('./config.js', content);
  console.log(`✅ config.js created with IP: ${ipAddress}`);
});
