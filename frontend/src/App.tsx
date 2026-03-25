import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Templates from './pages/Templates';
import TemplateView from './pages/TemplateView';
import Editor from './pages/Editor';
import PublicInvitation from './pages/PublicInvitation';

function App() {
  const location = useLocation();
  const isPreviewPage = location.pathname.startsWith('/i/') || (location.pathname.startsWith('/templates/') && location.pathname !== '/templates');

  return (
    <>
      {!isPreviewPage && <Navbar />}
      <main className={!isPreviewPage ? "content-wrapper" : ""}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/templates/:slug" element={<TemplateView />} />
          <Route path="/editor/:id" element={<Editor />} />
          <Route path="/i/:slug" element={<PublicInvitation />} />
          {/* We will add more routes here soon: /dashboard */}
        </Routes>
      </main>
    </>
  );
}

export default App;
