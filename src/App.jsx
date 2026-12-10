import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { BlogProvider } from './context/BlogContext';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import GuestbookPage from './pages/GuestbookPage';
import HomePage from './pages/HomePage';
import PostDetailPage from './pages/PostDetailPage';
import TravelMapPage from './pages/TravelMapPage';
import WritePostPage from './pages/WritePostPage';

export default function App() {
  return (
    <BlogProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="post/:id" element={<PostDetailPage />} />
            <Route path="write" element={<WritePostPage />} />
            <Route path="travel" element={<TravelMapPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="guestbook" element={<GuestbookPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BlogProvider>
  );
}
