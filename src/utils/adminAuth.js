/**
 * 관리자(본인) 인증 및 세션 유틸리티
 * 기본 비밀번호: cloud2026 (관리 모드에서 변경 가능)
 */

const SESSION_KEY = 'cloud_note_admin_session_v1';
const HASH_KEY = 'cloud_note_admin_hash_v1';
const DEFAULT_PASSWORD_HASH =
  '818d540d5ced020a22072cf9459f02f060b770478a1dedd47bbba012c1947a00';

export async function hashPassword(password) {
  if (window.crypto?.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  // 비보안 컨텍스트 폴백: 기본 비밀번호 직접 비교용
  return password === 'cloud2026' ? DEFAULT_PASSWORD_HASH : `plain:${password}`;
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
