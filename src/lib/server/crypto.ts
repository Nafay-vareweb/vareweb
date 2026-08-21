import { createCipheriv, createDecipheriv, randomBytes } from 'crypto';

// AES-256-GCM field-level encryption for real third-party credentials
// (ClientCredential.passwordEncrypted — hosting/domain/CRM/API logins a
// client hands over). Never used for anything else; this is not a general
// app secret store. GCM gives us both confidentiality and tamper detection
// (decrypt throws if the ciphertext was altered), which a plain cipher mode
// wouldn't.
//
// Ciphertext is stored as "iv:authTag:data", all hex — self-contained so a
// single DB column round-trips without a side table.

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12; // 96-bit IV is the GCM-recommended size

function getKey(): Buffer {
  const raw = process.env.CREDENTIAL_ENCRYPTION_KEY;
  if (!raw) {
    throw new Error(
      'CREDENTIAL_ENCRYPTION_KEY environment variable is not set. Required to store/read client ' +
        'credentials. Generate one with `node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'base64\'))"` ' +
        'and set it directly on the server (it is gitignored, so it never travels with a deploy).'
    );
  }
  const key = Buffer.from(raw, 'base64');
  if (key.length !== 32) {
    throw new Error('CREDENTIAL_ENCRYPTION_KEY must decode to exactly 32 bytes (base64 of crypto.randomBytes(32)).');
  }
  return key;
}

export function encrypt(plaintext: string): string {
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv(ALGORITHM, getKey(), iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`;
}

export function decrypt(ciphertext: string): string {
  const [ivHex, authTagHex, dataHex] = ciphertext.split(':');
  if (!ivHex || !authTagHex || !dataHex) {
    throw new Error('Malformed ciphertext — expected "iv:authTag:data".');
  }
  const decipher = createDecipheriv(ALGORITHM, getKey(), Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(authTagHex, 'hex'));
  const decrypted = Buffer.concat([decipher.update(Buffer.from(dataHex, 'hex')), decipher.final()]);
  return decrypted.toString('utf8');
}
