import { encrypt, decrypt } from '@/lib/server/crypto';

// Shared shaping between all three ClientCredential routes (client/admin/
// employee) — the DB row's `passwordEncrypted` never leaves this module;
// every response carries a decrypted `password` field instead, and every
// write goes back through `encrypt()` before hitting Prisma.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function toCredentialResponse(row: any) {
  const { passwordEncrypted, ...rest } = row;
  let password: string | null = null;
  if (passwordEncrypted) {
    try {
      password = decrypt(passwordEncrypted);
    } catch (err) {
      // Ciphertext that fails to decrypt (e.g. CREDENTIAL_ENCRYPTION_KEY
      // rotated without re-encrypting existing rows) shouldn't 500 the whole
      // list — surface it as a visible placeholder instead of silently
      // losing the row.
      console.error('[credentials] failed to decrypt password for', row.id, err);
      password = '(unable to decrypt — contact admin)';
    }
  }
  return { ...rest, password };
}

// undefined = "field not present in this PATCH", leave column untouched;
// '' = "clear the password"; non-empty = encrypt and store.
export function encryptPasswordInput(password: string | undefined): { passwordEncrypted?: string | null } {
  if (password === undefined) return {};
  if (password === '') return { passwordEncrypted: null };
  return { passwordEncrypted: encrypt(password) };
}
