import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './hooks/useApp';
import Layout from './components/Layout';
import AdminLayout, { ProtectedRoute } from './components/admin/AdminLayout';
import './styles/index.css';

// Sahifalar kerak bo‘lganda yuklanadi (tezlik uchun)
const page = (load) => { const Page = lazy(load); return <Suspense fallback={<div className="min-h-screen" />}><Page /></Suspense>; };

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={page(() => import('./pages/Home'))} />
            <Route path="/about" element={page(() => import('./pages/About'))} />
            <Route path="/products" element={page(() => import('./pages/Products'))} />
            <Route path="/try-on" element={page(() => import('./pages/TryOn'))} />
            <Route path="/gallery" element={page(() => import('./pages/GalleryPage'))} />
            <Route path="/favorites" element={page(() => import('./pages/Favorites'))} />
            <Route path="/contact" element={page(() => import('./pages/Contact'))} />
            <Route path="*" element={page(() => import('./pages/NotFound'))} />
          </Route>
          <Route path="/login" element={page(() => import('./pages/Login'))} />
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={page(() => import('./pages/admin/Dashboard'))} />
            <Route path="courses" element={page(() => import('./pages/admin/Courses'))} />
            <Route path="groups" element={page(() => import('./pages/admin/Groups'))} />
            <Route path="students" element={page(() => import('./pages/admin/Students'))} />
            <Route path="payments" element={page(() => import('./pages/admin/Payments'))} />
            <Route path="settings" element={page(() => import('./pages/admin/AdminSettings'))} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  </StrictMode>,
);
