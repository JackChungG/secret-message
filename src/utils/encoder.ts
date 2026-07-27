import QRCode from 'qrcode';
import { SecretMessagePayload } from '../types';

/**
 * Encodes payload object to URL-safe Base64 string supporting full UTF-8
 */
export function encodePayload(payload: SecretMessagePayload): string {
  try {
    const jsonStr = JSON.stringify(payload);
    // Encode UTF-8 characters safely before btoa
    const utf8Bytes = encodeURIComponent(jsonStr).replace(/%([0-9A-F]{2})/g, (_, p1) =>
      String.fromCharCode(parseInt(p1, 16))
    );
    return btoa(utf8Bytes);
  } catch (error) {
    console.error('Failed to encode payload:', error);
    return '';
  }
}

/**
 * Decodes URL Base64 string back into SecretMessagePayload
 */
export function decodePayload(encodedStr: string): SecretMessagePayload | null {
  try {
    // Clean string from any trailing spaces or hash prefixes
    const cleanStr = encodedStr.trim().replace(/^#?(msg=|letter=)?/, '');
    if (!cleanStr) return null;

    const utf8Bytes = atob(cleanStr);
    const jsonStr = decodeURIComponent(
      Array.prototype.map
        .call(utf8Bytes, (c: string) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    const data = JSON.parse(jsonStr) as SecretMessagePayload;
    if (data && data.letter && data.passwordHash !== undefined) {
      return data;
    }
    return null;
  } catch (error) {
    console.error('Failed to decode payload:', error);
    return null;
  }
}

/**
 * Password hash or simple obfuscator comparison
 */
export function hashPassword(password: string): string {
  if (!password) return '';
  // Basic obfuscation algorithm for self-contained URLs
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return btoa(`pass_${hash}_${password.length}`);
}

export function verifyPassword(inputPassword: string, targetHash: string): boolean {
  if (!targetHash) return true; // No password set
  return hashPassword(inputPassword) === targetHash;
}

/**
 * Generate QR code data URL image
 */
export async function generateQRCodeDataUrl(url: string): Promise<string> {
  try {
    const qrDataUrl = await QRCode.toDataURL(url, {
      width: 320,
      margin: 2,
      color: {
        dark: '#1e1b4b', // Midnight indigo
        light: '#ffffff',
      },
      errorCorrectionLevel: 'M',
    });
    return qrDataUrl;
  } catch (err) {
    console.error('Error generating QR Code:', err);
    return '';
  }
}

/**
 * Get current App URL with hash parameter
 */
export function buildShareableUrl(payload: SecretMessagePayload): string {
  const encoded = encodePayload(payload);
  const baseUrl = window.location.origin + window.location.pathname;
  return `${baseUrl}#msg=${encoded}`;
}
