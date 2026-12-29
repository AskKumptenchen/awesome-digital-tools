'use client';

import { useEffect, useRef } from 'react';
import { asset } from '@/lib/site';

/** Loads the repository's dependency-free search widget into the embed demo panel. */
export function EmbedWidget() {
  const mounted = useRef(false);

  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;
    const script = document.createElement('script');
    script.src = asset('/assets/widget.js');
    script.defer = true;
    script.setAttribute('data-src', asset('/catalog.json'));
    script.setAttribute('data-target', '#adt-widget');
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return <div id="adt-widget" />;
}
