import { createContext, useContext, useEffect, useState } from 'react';
import {
  changeAdminPassword,
  isAdminAuthenticated,
  setAdminSession,
  verifyAdminPassword,
} from '../utils/adminAuth';
import {
  loadGuestbook,
  loadLikedIds,
  loadPhotos,
  loadPosts,
  saveGuestbook,
  saveLikedIds,
  savePhotos,
  savePosts,
} from '../utils/storage';

const BlogContext = createContext(null);

export function BlogProvider({ children }) {
  const [posts, setPosts] = useState(() => loadPosts());
  const [likedIds, setLikedIds] = useState(() => loadLikedIds());
  const [photos, setPhotos] = useState(() => loadPhotos());
  const [guestbook, setGuestbook] = useState(() => loadGuestbook());
  const [isAdmin, setIsAdmin] = useState(() => isAdminAuthenticated());

  useEffect(() => {
    savePosts(posts);
  }, [posts]);

  useEffect(() => {
    saveLikedIds(likedIds);
  }, [likedIds]);

  useEffect(() => {
    savePhotos(photos);
  }, [photos]);

  useEffect(() => {
    saveGuestbook(guestbook);
  }, [guestbook]);

  const addPost = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const deletePost = (postId) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const toggleLike = (postId) => {
    const alreadyLiked = likedIds.includes(postId);
    setLikedIds((prev) =>
      alreadyLiked ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, likes: Math.max(0, post.likes + (alreadyLiked ? -1 : 1)) }
          : post
      )
    );
  };

  const addComment = (postId, comment) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...(post.comments || []), comment] }
          : post
      )
    );
  };

  const addPhoto = (photo) => {
    setPhotos((prev) => [photo, ...prev]);
  };

  const addGuestbookEntry = (entry) => {
    setGuestbook((prev) => [entry, ...prev]);
  };

  const deleteGuestbookEntry = (entryId) => {
    setGuestbook((prev) => prev.filter((e) => e.id !== entryId));
  };

  const loginAdmin = async (password) => {
    const ok = await verifyAdminPassword(password);
    if (ok) {
      setAdminSession(true);
      setIsAdmin(true);
    }
    return ok;
  };

  const logoutAdmin = () => {
    setAdminSession(false);
    setIsAdmin(false);
  };

  const updateAdminPassword = async (newPassword) => {
    await changeAdminPassword(newPassword);
  };

  return (
    <BlogContext.Provider
      value={{
        posts,
        likedIds,
        photos,
        guestbook,
        isAdmin,
        loginAdmin,
        logoutAdmin,
        updateAdminPassword,
        addPost,
        deletePost,
        toggleLike,
        addComment,
        addPhoto,
        addGuestbookEntry,
        deleteGuestbookEntry,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export function useBlog() {
  const ctx = useContext(BlogContext);
  if (!ctx) {
    throw new Error('useBlog는 BlogProvider 내부에서 사용해야 합니다.');
  }
  return ctx;
}
