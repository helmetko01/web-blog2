import {
  INITIAL_GUESTBOOK,
  INITIAL_PHOTOS,
  INITIAL_POSTS,
} from '../data/mockData';

const KEYS = {
  POSTS: 'cloud_note_posts_v1',
  PHOTOS: 'cloud_note_photos_v1',
  GUESTBOOK: 'cloud_note_guestbook_v1',
  LIKED_POSTS: 'cloud_note_liked_posts_v1',
};

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage 용량 초과 등 예외 시 무시
  }
}

export function loadPosts() {
  return safeRead(KEYS.POSTS, INITIAL_POSTS);
}

export function savePosts(posts) {
  safeWrite(KEYS.POSTS, posts);
}

export function loadLikedIds() {
  return safeRead(KEYS.LIKED_POSTS, []);
}

export function saveLikedIds(ids) {
  safeWrite(KEYS.LIKED_POSTS, ids);
}

export function loadPhotos() {
  return safeRead(KEYS.PHOTOS, INITIAL_PHOTOS);
}

export function savePhotos(photos) {
  safeWrite(KEYS.PHOTOS, photos);
}

export function loadGuestbook() {
  return safeRead(KEYS.GUESTBOOK, INITIAL_GUESTBOOK);
}

export function saveGuestbook(entries) {
  safeWrite(KEYS.GUESTBOOK, entries);
}
