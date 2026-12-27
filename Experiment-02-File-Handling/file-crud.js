'use strict';

const { writeFile, readFile, appendFile, unlink } = require('node:fs/promises');
const path = require('node:path');

const fileName = path.join(__dirname, 'notes.txt');

async function performFileCrud() {
  try {
    // Create a new file. The wx flag protects any existing notes.txt.
    await writeFile(fileName, 'FSD Workshop-I', { encoding: 'utf8', flag: 'wx' });
    console.log('File created.');

    const original = await readFile(fileName, 'utf8');
    console.log('Original content:');
    console.log(original);

    await appendFile(fileName, '\nLearning Node.js file system module.', 'utf8');
    const updated = await readFile(fileName, 'utf8');
    console.log('Updated content:');
    console.log(updated);

    await unlink(fileName);
    console.log('File deleted.');
  } catch (error) {
    console.error('File operation failed:', error.message);
    process.exitCode = 1;
  }
}

performFileCrud();
