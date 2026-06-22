import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Articles from './pages/Articles';
import ArticleEdit from './pages/ArticleEdit';
import Categories from './pages/Categories';
import Videos from './pages/Videos';
import VideoEdit from './pages/VideoEdit';
import Courses from './pages/Courses';
import CourseEdit from './pages/CourseEdit';
import Solutions from './pages/Solutions';
import SolutionEdit from './pages/SolutionEdit';
import SiteSettings from './pages/SiteSettings';
import SiteContent from './pages/SiteContent';
import AboutEdit from './pages/AboutEdit';
import Newsletter from './pages/Newsletter';
import Consultations from './pages/Consultations';
import Users from './pages/Users';
import Account from './pages/Account';

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="muted" style={{ padding: 32 }}>載入中...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename="/admin">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/*"
            element={
              <Protected>
                <Layout />
              </Protected>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="articles" element={<Articles />} />
            <Route path="articles/:id" element={<ArticleEdit />} />
            <Route path="categories" element={<Categories />} />
            <Route path="videos" element={<Videos />} />
            <Route path="videos/:id" element={<VideoEdit />} />
            <Route path="courses" element={<Courses />} />
            <Route path="courses/:id" element={<CourseEdit />} />
            <Route path="solutions" element={<Solutions />} />
            <Route path="solutions/:id" element={<SolutionEdit />} />
            <Route path="site-settings" element={<SiteSettings />} />
            <Route path="site-content" element={<SiteContent />} />
            <Route path="about" element={<AboutEdit />} />
            <Route path="newsletter" element={<Newsletter />} />
            <Route path="consultations" element={<Consultations />} />
            <Route path="users" element={<Users />} />
            <Route path="account" element={<Account />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
