import { useEffect } from 'react';
import { brand } from '../data/siteConfig';

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${brand.name}` : brand.seo.title;
  }, [title]);
}
