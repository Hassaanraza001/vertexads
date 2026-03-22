
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const output = fs.createWriteStream(path.join(process.cwd(), 'vertex-ads-project.zip'));
const archive = archiver('zip', {
  zlib: { level: 9 } // Sets the compression level.
});

output.on('close', function() {
  console.log('Project zipped successfully!');
  console.log('Total bytes: ' + archive.pointer());
  console.log('File: vertex-ads-project.zip');
});

archive.on('error', function(err) {
  throw err;
});

archive.pipe(output);

// Files and folders to exclude
const excludes = [
  'node_modules',
  '.next',
  '.git',
  'vertex-ads-project.zip',
  'dist',
  '.env',
  '.DS_Store'
];

const files = fs.readdirSync(process.cwd());

files.forEach(file => {
  if (!excludes.includes(file)) {
    const fullPath = path.join(process.cwd(), file);
    const stats = fs.statSync(fullPath);
    
    if (stats.isDirectory()) {
      archive.directory(file + '/', file);
    } else {
      archive.file(fullPath, { name: file });
    }
  }
});

archive.finalize();
