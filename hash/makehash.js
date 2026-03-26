const bcrypt = require('bcrypt');
const fs = require('fs');

const password = process.argv[2];
const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hash) => {
    if (err) throw err;
    fs.writeFileSync('password.txt', hash);
});
