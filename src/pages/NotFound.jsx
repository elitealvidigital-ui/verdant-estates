import { Link } from 'react-router-dom';
import useDocumentTitle from '../lib/useDocumentTitle';
import { Emblem } from '../components/Logo';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <section className="grid min-h-[90vh] place-items-center bg-night px-6 pt-24 text-center">
      <div>
        <Emblem className="mx-auto h-16 w-auto" />
        <p className="mt-8 font-script text-[72px] leading-none text-gold">Lost your way?</p>
        <p className="mx-auto mt-4 max-w-sm text-[14px] text-ivory/70">The page you were looking for doesn't exist. Let's take you somewhere calmer.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/" className="pill-gold">
            Back to Home
          </Link>
          <Link to="/projects" className="pill-ghost-light">
            View Residences
          </Link>
        </div>
      </div>
    </section>
  );
}
