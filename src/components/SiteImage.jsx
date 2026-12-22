import { useState } from 'react';

// Shows the configured image; if the file is not there yet it renders the supplied fallback instead.
export default function SiteImage({ src, alt, className = '', fallback = null, ...rest }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) return fallback;
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} {...rest} />;
}
