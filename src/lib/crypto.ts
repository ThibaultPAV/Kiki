import type { LetterPayload } from '../types/letter';

let cachedVaultBuffer: ArrayBuffer | null = null;

async function loadVaultBuffer(): Promise<ArrayBuffer> {
  if (cachedVaultBuffer) {
    return cachedVaultBuffer;
  }
  const response = await fetch('./vault.bin', { cache: 'force-cache' });
  if (!response.ok) {
    throw new Error('Vault could not be loaded');
  }
  cachedVaultBuffer = await response.arrayBuffer();
  return cachedVaultBuffer;
}

/**
 * Fetches ./vault.bin and attempts authenticated AES-256-GCM decryption
 * using a key derived via PBKDF2-SHA256 (600,000 iterations).
 * Returns the decrypted LetterPayload (text + all 16 embedded photos),
 * or null if the password is incorrect.
 */
export async function decryptVault(
  password: string,
): Promise<LetterPayload | null> {
  const normalized = password.trim();
  if (!normalized || !globalThis.crypto?.subtle) {
    return null;
  }

  const startTime = performance.now();

  try {
    const buffer = await loadVaultBuffer();
    const view = new DataView(buffer);

    if (buffer.byteLength < 52) {
      return null;
    }

    const magic = String.fromCharCode(
      view.getUint8(0),
      view.getUint8(1),
      view.getUint8(2),
      view.getUint8(3),
    );
    if (magic !== 'KIKI') {
      return null;
    }

    const iterations = view.getUint32(4, false);
    const salt = new Uint8Array(buffer.slice(8, 24));
    const iv = new Uint8Array(buffer.slice(24, 36));
    const ciphertext = new Uint8Array(buffer.slice(36));

    const encoder = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      encoder.encode(normalized),
      'PBKDF2',
      false,
      ['deriveKey'],
    );

    const aesKey = await crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt,
        iterations,
        hash: 'SHA-256',
      },
      keyMaterial,
      {
        name: 'AES-GCM',
        length: 256,
      },
      false,
      ['decrypt'],
    );

    const decryptedBuffer = await crypto.subtle.decrypt(
      {
        name: 'AES-GCM',
        iv,
      },
      aesKey,
      ciphertext,
    );

    const decoded = new TextDecoder().decode(decryptedBuffer);
    const parsed = JSON.parse(decoded) as LetterPayload;

    const elapsed = performance.now() - startTime;
    if (elapsed < 400) {
      await new Promise((resolve) => setTimeout(resolve, 400 - elapsed));
    }

    return parsed;
  } catch {
    const elapsed = performance.now() - startTime;
    if (elapsed < 480) {
      await new Promise((resolve) => setTimeout(resolve, 480 - elapsed));
    }
    return null;
  }
}
