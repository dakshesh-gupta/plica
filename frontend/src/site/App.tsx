import { useEffect, useState } from 'react';
import { Footer, Nav, VideoModal } from './chrome';
import { consumePendingSection, useRoute } from './router';
import { Demo } from './pages/Demo';
import { Landing } from './pages/Landing';
import { Verify } from './pages/Verify';

export function App() {
  const route = useRoute();
  const [video, setVideo] = useState(false);

  useEffect(() => {
    const sec = consumePendingSection();
    if (sec) setTimeout(() => document.getElementById(sec)?.scrollIntoView({ behavior: 'smooth' }), 60);
    else window.scrollTo({ top: 0 });
    document.title = route.path === '/verify' ? 'Verify a receipt — Plica' : route.path === '/demo' ? 'Try the demo — Plica' : 'Plica — every AI answer comes with a receipt';
  }, [route.path]);

  return (
    <>
      <Nav route={route.path} onVideo={() => setVideo(true)} />
      <main>
        {route.path === '/' && <Landing onVideo={() => setVideo(true)} />}
        {route.path === '/verify' && <Verify query={route.query} />}
        {route.path === '/demo' && <Demo />}
      </main>
      <Footer onVideo={() => setVideo(true)} />
      {video && <VideoModal onClose={() => setVideo(false)} />}
    </>
  );
}
