/**
 * 관리자(본인) 인증 및 세션 유틸리티
 * SHA-256 해시 비교를 통해 관리자 비밀번호를 검증합니다.
 */

const SESSION_KEY = 'cloud_note_admin_session_v2';
const HASH_KEY = 'cloud_note_admin_hash_v2';
const DEFAULT_PASSWORD_HASH =
  '4caa5a93611947ea0eded55ce4e81eb984c9b540203d13030d0214bda23b4ade';

export async function hashPassword(password) {
  if (window.crypto?.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  return '';
}

export function isAdminAuthenticated() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAdminSession(active) {
  try {
    if (active) {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
    } else {
      window.sessionStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // 무시
  }
}

export async function verifyAdminPassword(password) {
  let storedHash = DEFAULT_PASSWORD_HASH;
  try {
    storedHash = window.localStorage.getItem(HASH_KEY) || DEFAULT_PASSWORD_HASH;
  } catch {
    // 기본 해시 사용
  }
  const inputHash = await hashPassword(password);
  return inputHash === storedHash;
}

export async function changeAdminPassword(newPassword) {
  const newHash = await hashPassword(newPassword);
  try {
    window.localStorage.setItem(HASH_KEY, newHash);
  } catch {
    // 무시
  }
}
