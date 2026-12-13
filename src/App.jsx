import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import DirectorsDesk from './pages/DirectorsDesk';
import Projects from './pages/Projects';
import Residence from './pages/Residence';
import Upcoming from './pages/Upcoming';
import Retreat from './pages/Retreat';
import Careers from './pages/Careers';
import Blog from './pages/Blog';
import News from './pages/News';
import Article from './pages/Article';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about-us" element={<About />} />
        <Route path="about" element={<About />} />
        <Route path="directors-desk" element={<DirectorsDesk />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<Residence />} />
        <Route path="upcoming-projects" element={<Upcoming />} />
        <Route path="upcoming-projects/:slug" element={<Retreat />} />
        <Route path="careers" element={<Careers />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<Article kind="blog" />} />
        <Route path="news" element={<News />} />
        <Route path="news/:slug" element={<Article kind="news" />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<Legal doc="privacy" />} />
        <Route path="terms-and-conditions" element={<Legal doc="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
