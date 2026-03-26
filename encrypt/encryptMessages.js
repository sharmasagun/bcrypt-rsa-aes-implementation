const crypto = require('crypto');
const fs = require('fs');

const SYM_ALGORITHM = 'aes-128-ctr';
const ASYM_PAD = crypto.constants.RSA_PKCS1_OAEP_PADDING;

const publicKey = fs.readFileSync('public.pem', 'utf8');
const key = crypto.randomBytes(16);
const iv = crypto.randomBytes(16);

function encrypt(text,key,iv){
  let cipher = crypto.createCipheriv(SYM_ALGORITHM, key, iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return encrypted.toString('base64');
}

let phrases = [
  'hello world!!!!!',
  'whatever whatever',
  'x, y, z, whatever',
  'this can be anything.... ☺️☺️☺️'
];

const encryptedData = phrases.map(phrase => encrypt(phrase, key, iv));


function encryptPub(dataBuffer, publicKey) {
    const encryptedBuffer = crypto.publicEncrypt({
        key: publicKey,
        padding: ASYM_PAD,
        oaepHash: 'sha256',
    }, dataBuffer);
    return encryptedBuffer.toString('base64');
}


const encryptedKey = encryptPub(key, publicKey);
const encryptedIv = encryptPub(iv, publicKey);


const output = {
    key: encryptedKey,
    iv: encryptedIv,
    data: encryptedData
};

fs.writeFileSync('messages.json', JSON.stringify(output, null, 2));
console.log("Encrypted data saved to messages.json");