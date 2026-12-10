import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { BlogProvider, useBlog } from './context/BlogContext';
import AboutPage from './pages/AboutPage';
import AdminPage from './pages/AdminPage';
import GalleryPage from './pages/GalleryPage';
import GuestbookPage from './pages/GuestbookPage';
import HomePage from './pages/HomePage';
import PostDetailPage from './pages/PostDetailPage';
import TravelMapPage from './pages/TravelMapPage';
import WritePostPage from './pages/WritePostPage';

function AdminOnlyRoute({ children }) {
  const { isAdmin } = useBlog();
  return isAdmin ? children : <Navigate to="/admin" replace />;
}

export default function App() {
  return (
    <BlogProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="post/:id" element={<PostDetailPage />} />
            <Route
              path="write"
              element={
                <AdminOnlyRoute>
                  <WritePostPage />
                </AdminOnlyRoute>
              }
            />
            <Route path="admin" element={<AdminPage />} />
            <Route path="travel" element={<TravelMapPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="guestbook" element={<GuestbookPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </BlogProvider>
  );
}
