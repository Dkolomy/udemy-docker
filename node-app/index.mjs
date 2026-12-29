import fs from 'fs';

fs.appendFile('my-filr.txt', 'utf8', (err) => {
    if (err) throw err;
    console.log("File created successfully");
});
