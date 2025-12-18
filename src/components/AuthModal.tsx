import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'signin' | 'signup';
}

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\d{10}$/;
  return phoneRegex.test(phone);
};

const formatPhone = (value: string): string => {
  let digits = value.replace(/\D/g, '');
  return digits.slice(0, 10);
};

const validateName = (name: string): boolean => {
  const nameRegex = /^[а-яА-ЯёЁіїєґІЇЄҐьЬ\s'-]+$/;
  return nameRegex.test(name) && name.length > 0;
};

export function AuthModal({ isOpen, onClose, mode: initialMode }: AuthModalProps) {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  if (!isOpen) return null;

  const validateSignUp = (): string | null => {
    if (!fullName.trim()) return 'Ім\'я обов\'язкове';
    if (!validateName(fullName)) return 'Ім\'я має містити лише букви';
    if (fullName.length > 50) return 'Ім\'я не може перевищувати 50 символів';

    if (!phone.trim()) return 'Телефон обов\'язковий';
    if (!validatePhone(phone)) return 'Телефон має бути 10 цифр';

    if (!email.trim()) return 'Email обов\'язковий';
    if (!validateEmail(email)) return 'Email мусить мати формат: name@example.com';
    if (email.length > 50) return 'Email не може перевищувати 50 символів';

    if (!password.trim()) return 'Пароль обов\'язковий';
    if (password.length < 6) return 'Пароль має бути мінімум 6 символів';
    if (password.length > 50) return 'Пароль не може перевищувати 50 символів';

    return null;
  };

  const validateSignIn = (): string | null => {
    if (!email.trim()) return 'Email обов\'язковий';
    if (!password.trim()) return 'Пароль обов\'язковий';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'signin') {
        const validationError = validateSignIn();
        if (validationError) {
          setError(validationError);
          setLoading(false);
          return;
        }
        await signIn(email, password);
        onClose();
      } else {
        const validationError = validateSignUp();
        if (validationError) {
          setError(validationError);
          setLoading(false);
          return;
        }
        await signUp(email, password, fullName, phone);
        onClose();
      }
    } catch (err: any) {
      setError(err.message || 'Сталася помилка');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-light mb-6 text-gray-800">
          {mode === 'signin' ? 'Вхід' : 'Реєстрація'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">
                  Повне ім'я <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    const val = e.target.value.slice(0, 50);
                    setFullName(val);
                  }}
                  maxLength={50}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="Іван Петренко"
                />
                <p className="text-xs text-gray-500 mt-1">{fullName.length}/50 символів</p>
              </div>

              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">
                  Телефон <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    const formatted = formatPhone(e.target.value);
                    setPhone(formatted);
                  }}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="0501234567"
                />
                <p className="text-xs text-gray-500 mt-1">10 цифр (наприклад: 0501234567)</p>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-light text-gray-700 mb-2">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                const val = e.target.value.slice(0, 50);
                setEmail(val);
              }}
              maxLength={50}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="example@mail.com"
            />
            <p className="text-xs text-gray-500 mt-1">{email.length}/50 символів</p>
          </div>

          <div>
            <label className="block text-sm font-light text-gray-700 mb-2">
              Пароль <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                const val = e.target.value.slice(0, 50);
                setPassword(val);
              }}
              maxLength={50}
              required
              minLength={6}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Мінімум 6 символів"
            />
            <p className="text-xs text-gray-500 mt-1">{password.length}/50 символів</p>
          </div>

          {error && (
            <div className="text-red-500 text-sm">{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-600 text-white py-3 rounded-md hover:bg-amber-700 transition disabled:opacity-50 font-light"
          >
            {loading ? 'Зачекайте...' : mode === 'signin' ? 'Увійти' : 'Зареєструватися'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
            className="text-sm text-amber-600 hover:text-amber-700 font-light"
          >
            {mode === 'signin' ? 'Немає акаунту? Зареєструйтеся' : 'Вже є акаунт? Увійдіть'}
          </button>
        </div>
      </div>
    </div>
  );
}
