const bcrypt  =require('bcrypt');
const fs = require('fs');

const inputPassword = process.argv[2];
const storedHash = fs.readFileSync('password.txt', 'utf8');

bcrypt.compare(inputPassword, storedHash, (err, result) => {
    if (err) throw err;

    if (result) {
        console.log('Match successful');
    } else {
        console.log('Invalid password');
    }
});