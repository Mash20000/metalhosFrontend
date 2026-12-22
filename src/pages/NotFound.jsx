import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound({ title = 'Page not found', text = 'The page you are looking for does not exist or may have moved.' }) {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-16 text-center">
      <div>
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-teal-50 text-teal-600"><Compass size={38} /></span>
        <p className="eyebrow mt-6">Error 404</p>
        <h1 className="mt-2 text-4xl">{title}</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-500">{text}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">Back to home</Link>
          <Link to="/services" className="btn-outline">Browse services</Link>
        </div>
      </div>
    </div>
  );
}
