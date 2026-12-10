import React from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import ArticleDetail from './pages/ArticleDetail';
import ServiceDetail from './pages/ServiceDetail';
import FisioDomiciliarIdosos from './pages/FisioDomiciliarIdosos';

/** Endereços antigos (/services/:id) levam para o novo endereço da fisioterapia pélvica. */
const RedirecionaServico: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return <Navigate to={`/fisioterapia-pelvica/${id ?? ''}`} replace />;
};

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fisioterapia-pelvica" element={<Services />} />
        <Route path="/fisioterapia-pelvica/:id" element={<ServiceDetail />} />
        <Route path="/fisioterapia-idoso" element={<FisioDomiciliarIdosos />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<ArticleDetail />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/contato" element={<Contact />} />

        {/* Endereços antigos */}
        <Route path="/services" element={<Navigate to="/fisioterapia-pelvica" replace />} />
        <Route path="/services/:id" element={<RedirecionaServico />} />
        <Route path="/about" element={<Navigate to="/sobre" replace />} />
        <Route path="/contact" element={<Navigate to="/contato" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
