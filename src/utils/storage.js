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

const COSMOS_IMAGE_URL =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Cosmos_bipinnatus_2026_G1.jpg/1280px-Cosmos_bipinnatus_2026_G1.jpg';

export function loadPosts() {
  const saved = safeRead(KEYS.POSTS, INITIAL_POSTS);
  const initialMap = new Map(INITIAL_POSTS.map((p) => [p.id, p]));
  const updated = saved.map((post) => {
    const initial = initialMap.get(post.id);
    if (
      initial &&
      typeof post.coverImage === 'string' &&
      post.coverImage.startsWith('data:image/svg+xml')
    ) {
      return { ...post, coverImage: initial.coverImage };
    }
    if (
      post.title?.includes('코스모스') &&
      (!post.coverImage || post.coverImage.startsWith('data:image/svg+xml'))
    ) {
      return { ...post, coverImage: COSMOS_IMAGE_URL };
    }
    return post;
  });

  const nonsanPost = initialMap.get('post-nonsan-topjeong');
  if (nonsanPost && !updated.some((p) => p.id === 'post-nonsan-topjeong')) {
    return [nonsanPost, ...updated];
  }
  return updated;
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
  const saved = safeRead(KEYS.PHOTOS, INITIAL_PHOTOS);
  const initialMap = new Map(INITIAL_PHOTOS.map((p) => [p.id, p]));
  return saved.map((photo) => {
    const initial = initialMap.get(photo.id);
    if (
      initial &&
      typeof photo.image === 'string' &&
      photo.image.startsWith('data:image/svg+xml')
    ) {
      return { ...photo, image: initial.image };
    }
    if (
      photo.title?.includes('코스모스') &&
      (!photo.image || photo.image.startsWith('data:image/svg+xml'))
    ) {
      return { ...photo, image: COSMOS_IMAGE_URL };
    }
    return photo;
  });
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
