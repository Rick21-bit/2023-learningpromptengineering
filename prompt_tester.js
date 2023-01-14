// tiny tool to save a prompt to a file, later can expand to call api
const fs = require('fs');
const prompt = process.argv.slice(2).join(' ') || 'hello';
const now = new Date().toISOString();
const line = `${now} | ${prompt}\n`;

fs.appendFileSync('prompt_log.txt', line);
console.log('saved prompt:', prompt);
