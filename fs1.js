const fs = require('fs');
const { rename } = require('fs');
fs.writeFile('fs2.js', 'console.log("This is fs2 file");', (err) => {
  if (err) throw err;
  console.log('fs2.js has been created!');
});

rename('fs2.js', 'fs3.js', (err) => {
  if (err) throw err;
  console.log('fs2.js has been renamed to fs3.js');
});