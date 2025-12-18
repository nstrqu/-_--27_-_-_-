import { useState } from 'react';
import { User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { AuthModal } from './AuthModal';
import { ConfirmModal } from './ConfirmModal';

export function Header() {
  const { user, signOut } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleSignOutClick = () => {
    setShowLogoutModal(true);
  };

  const handleSignOutConfirm = async () => {
    try {
      await signOut();
      window.location.href = '/';
    } catch (error) {
      console.error('Error signing out:', error);
      alert('Помилка при виході з системи');
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <a href="/" className="text-2xl font-light tracking-wider text-gray-800 hover:text-amber-600 transition">
            RESERVIO
          </a>

          <nav className="flex items-center gap-6">
            {user ? (
              <div className="flex items-center gap-4">
                <a href="/profile" className="text-gray-600 hover:text-gray-800 font-light flex items-center gap-2">
                  <User size={20} />
                  <span>Профіль</span>
                </a>
                <button
                  onClick={handleSignOutClick}
                  className="text-gray-600 hover:text-red-600 font-light flex items-center gap-2 transition"
                >
                  <LogOut size={20} />
                  <span>Вийти</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setAuthMode('signin');
                    setShowAuthModal(true);
                  }}
                  className="text-gray-600 hover:text-gray-800 font-light"
                >
                  Вхід
                </button>
                <button
                  onClick={() => {
                    setAuthMode('signup');
                    setShowAuthModal(true);
                  }}
                  className="bg-amber-600 text-white px-6 py-2 rounded-md hover:bg-amber-700 transition font-light"
                >
                  Реєстрація
                </button>
              </div>
            )}
          </nav>
        </div>
      </header>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode={authMode}
      />

      {/* Модальне вікно підтвердження виходу */}
      <ConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleSignOutConfirm}
        title="Вийти з аккаунту?"
        message="Ви впевнені, що хочете вийти? Вам доведеться увійти знову, щоб переглянути свої бронювання."
        confirmText="Так, вийти"
        cancelText="Скасувати"
        type="warning"
      />
    </>
  );
}