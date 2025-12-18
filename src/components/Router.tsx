import { useState, useEffect } from 'react';
import { HomePage } from '../pages/HomePage';
import { RestaurantPage } from '../pages/RestaurantPage';
import { BookingPage } from '../pages/BookingPage';
import { ProfilePage } from '../pages/ProfilePage';
import { AdminPage } from '../pages/AdminPage';

export function Router() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');

      if (link && link.href.startsWith(window.location.origin)) {
        e.preventDefault();
        const newPath = new URL(link.href).pathname;
        window.history.pushState({}, '', newPath);
        setCurrentPath(newPath);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  if (currentPath === '/') {
    return <HomePage />;
  }

  if (currentPath === '/profile') {
    return <ProfilePage />;
  }

  if (currentPath === '/admin') {
    return <AdminPage />;
  }

  if (currentPath.startsWith('/restaurant/')) {
    const slug = currentPath.split('/restaurant/')[1]?.split('/')[0];
    return <RestaurantPage slug={slug} />;
  }

  if (currentPath.startsWith('/booking/')) {
    const slug = currentPath.split('/booking/')[1]?.split('/')[0];
    return <BookingPage restaurantSlug={slug} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-light text-gray-800 mb-4">404</h1>
        <p className="text-gray-600 font-light mb-6">Сторінку не знайдено</p>
        <a
          href="/"
          className="inline-block bg-amber-600 text-white px-6 py-3 rounded-md hover:bg-amber-700 transition font-light"
        >
          На головну
        </a>
      </div>
    </div>
  );
}
