import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, Clock, Users, MapPin, X, Edit2, Check, AlertCircle } from 'lucide-react';
import { ConfirmModal } from '../components/ConfirmModal';

interface Booking {
  id: string;
  booking_date: string;
  booking_time: string;
  guests: number;
  status: string;
  total_amount: number;
  comment: string;
  restaurant: {
    name: string;
    address: string;
  };
  table: {
    table_number: string;
    zone: string;
  };
  booking_items: Array<{
    quantity: number;
    menu_item: {
      name: string;
      price: number;
    };
  }>;
}

// Функція валідації
const validateProfile = (fullName: string, phone: string): string | null => {
  // Перевірка імені
  if (!fullName || !fullName.trim()) {
    return "Ім'я не може бути порожнім";
  }
  if (fullName.trim().length < 2) {
    return "Ім'я має містити мінімум 2 символи";
  }
  if (fullName.length > 50) {
    return "Ім'я не може перевищувати 50 символів";
  }

  // Перевірка телефону
  if (!phone || !phone.trim()) {
    return 'Телефон не може бути порожнім';
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length !== 10) {
    return 'Телефон має містити 10 цифр';
  }

  return null;
};

export function ProfilePage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(''); // Для відображення помилок
  
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [confirmModalConfig, setConfirmModalConfig] = useState<{
    title: string;
    message: string;
    onConfirm: () => void;
    confirmText: string;
    type: 'warning' | 'danger';
  }>({
    title: '',
    message: '',
    onConfirm: () => {},
    confirmText: '',
    type: 'warning',
  });

  useEffect(() => {
    if (user) {
      loadProfile();
      loadBookings();
    }
  }, [user]);

  useEffect(() => {
    if (profile && !editedProfile) {
      setEditedProfile(profile);
    }
  }, [profile]);

  const loadProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user?.id)
        .maybeSingle();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const loadBookings = async () => {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          id,
          booking_date,
          booking_time,
          guests,
          status,
          total_amount,
          comment,
          restaurants!inner(name, address),
          tables!inner(table_number, zone),
          booking_items(
            quantity,
            menu_items(name, price)
          )
        `)
        .eq('user_id', user?.id)
        .order('booking_date', { ascending: false })
        .order('booking_time', { ascending: false });

      if (error) throw error;

      const formattedBookings = (data || []).map((booking: any) => ({
        id: booking.id,
        booking_date: booking.booking_date,
        booking_time: booking.booking_time,
        guests: booking.guests,
        status: booking.status,
        total_amount: booking.total_amount,
        comment: booking.comment,
        restaurant: {
          name: booking.restaurants.name,
          address: booking.restaurants.address,
        },
        table: {
          table_number: booking.tables.table_number,
          zone: booking.tables.zone,
        },
        booking_items: (booking.booking_items || []).map((item: any) => ({
          quantity: item.quantity,
          menu_item: {
            name: item.menu_items.name,
            price: item.menu_items.price,
          },
        })),
      }));

      setBookings(formattedBookings);
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!editedProfile) return;

    // Очистити попередні помилки
    setError('');

    // Валідація на фронтенді
    const validationError = validateProfile(
      editedProfile.full_name,
      editedProfile.phone
    );

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setIsSaving(true);
      const { error: updateError } = await supabase
        .from('user_profiles')
        .update({
          full_name: editedProfile.full_name.trim(),
          phone: editedProfile.phone.trim(),
        })
        .eq('id', user?.id);

      if (updateError) {
        // Показати помилку з бази даних
        setError(updateError.message);
        return;
      }

      // Успіх
      setProfile(editedProfile);
      setIsEditing(false);
      setError('');
    } catch (error: any) {
      console.error('Error saving profile:', error);
      setError(error.message || 'Помилка при збереженні профілю');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedProfile(profile);
    setIsEditing(false);
    setError(''); // Очистити помилки
  };

  const handleCancelBooking = async (bookingId: string) => {
    setConfirmModalConfig({
      title: 'Скасувати бронювання?',
      message: 'Ви впевнені, що хочете скасувати це бронювання? Столик стане доступним для інших відвідувачів.',
      confirmText: 'Так, скасувати',
      type: 'warning',
      onConfirm: async () => {
        try {
          const { error } = await supabase
            .from('bookings')
            .update({ status: 'cancelled' })
            .eq('id', bookingId);

          if (error) throw error;
          await loadBookings();
        } catch (error) {
          console.error('Error cancelling booking:', error);
          alert('Помилка при скасуванні бронювання');
        }
      },
    });
    setConfirmModalOpen(true);
  };

  const handleDeleteBooking = async (bookingId: string) => {
    setConfirmModalConfig({
      title: 'Видалити бронювання?',
      message: 'Ви впевнені, що хочете видалити це бронювання назавжди? Цю дію неможливо скасувати.',
      confirmText: 'Так, видалити',
      type: 'danger',
      onConfirm: async () => {
        try {
          await supabase
            .from('booking_items')
            .delete()
            .eq('booking_id', bookingId);

          const { error } = await supabase
            .from('bookings')
            .delete()
            .eq('id', bookingId);

          if (error) throw error;
          await loadBookings();
        } catch (error) {
          console.error('Error deleting booking:', error);
          alert('Помилка при видаленні бронювання');
        }
      },
    });
    setConfirmModalOpen(true);
  };

  function getStatusLabel(status: string) {
    const labels: Record<string, string> = {
      pending: 'Очікує підтвердження',
      confirmed: 'Підтверджено',
      cancelled: 'Скасовано',
      completed: 'Завершено',
    };
    return labels[status] || status;
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      completed: 'bg-gray-100 text-gray-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Будь ласка, увійдіть до системи</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Завантаження...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-light text-gray-800">Мій профіль</h1>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 text-amber-600 hover:text-amber-700 font-light transition"
              >
                <Edit2 size={20} />
                Редагувати
              </button>
            )}
          </div>

          {isEditing ? (
            <div className="bg-white rounded-lg p-8 shadow-md">
              {/* ПОМИЛКА */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-800 font-medium">Помилка при збереженні</p>
                    <p className="text-red-700 text-sm mt-1">{error}</p>
                  </div>
                </div>
              )}

              <div className="space-y-6 mb-6">
                <div>
                  <label className="block text-sm font-light text-gray-700 mb-2">
                    Повне ім'я <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editedProfile?.full_name || ''}
                    onChange={(e) => {
                      setEditedProfile({ ...editedProfile, full_name: e.target.value });
                      setError(''); // Очистити помилку при введенні
                    }}
                    maxLength={50}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-amber-600 font-light"
                    placeholder="Іван Петренко"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {(editedProfile?.full_name || '').length}/50 символів
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-light text-gray-700 mb-2">
                    Телефон <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={editedProfile?.phone || ''}
                    onChange={(e) => {
                      const formatted = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setEditedProfile({ ...editedProfile, phone: formatted });
                      setError(''); // Очистити помилку при введенні
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-amber-600 font-light"
                    placeholder="0501234567"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    10 цифр (наприклад: 0501234567)
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-light text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-600 font-light"
                  />
                  <p className="text-xs text-gray-500 mt-1 font-light">
                    Для зміни email зверніться в службу підтримки
                  </p>
                </div>
              </div>

              <div className="flex gap-4 justify-end">
                <button
                  onClick={handleCancelEdit}
                  disabled={isSaving}
                  className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition font-light disabled:opacity-50"
                >
                  Скасувати
                </button>
                <button
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-6 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 transition font-light disabled:opacity-50"
                >
                  <Check size={18} />
                  {isSaving ? 'Збереження...' : 'Зберегти'}
                </button>
              </div>
            </div>
          ) : (
            profile && (
              <div className="bg-white rounded-lg p-8 shadow-md">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 font-light mb-1">Повне ім'я</p>
                    <p className="text-xl font-light text-gray-800">{profile.full_name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-light mb-1">Email</p>
                    <p className="text-xl font-light text-gray-800">{user.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-light mb-1">Телефон</p>
                    <p className="text-xl font-light text-gray-800">
                      {profile.phone || 'Не вказано'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-light mb-1">Дата реєстрації</p>
                    <p className="text-xl font-light text-gray-800">
                      {profile.created_at ? new Date(profile.created_at).toLocaleDateString('uk-UA') : '-'}
                    </p>
                  </div>
                </div>
              </div>
            )
          )}
        </div>

        <div>
          <h2 className="text-2xl font-light text-gray-800 mb-6">Мої бронювання</h2>

          {bookings.length === 0 ? (
            <div className="bg-white rounded-lg p-12 text-center">
              <p className="text-gray-600 font-light mb-4">
                У вас поки немає бронювань
              </p>
              <a
                href="/"
                className="inline-block bg-amber-600 text-white px-6 py-3 rounded-md hover:bg-amber-700 transition font-light"
              >
                Переглянути заклади
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-light text-gray-800 mb-1">
                            {booking.restaurant.name}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin size={16} />
                            <span className="font-light">{booking.restaurant.address}</span>
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-light ${getStatusColor(
                            booking.status
                          )}`}
                        >
                          {getStatusLabel(booking.status)}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-gray-700">
                          <Calendar size={18} className="text-amber-600" />
                          <span className="font-light">{booking.booking_date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-700">
                          <Clock size={18} className="text-amber-600" />
                          <span className="font-light">{booking.booking_time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-700">
                          <Users size={18} className="text-amber-600" />
                          <span className="font-light">{booking.guests} гостей</span>
                        </div>
                        <div className="text-gray-700">
                          <span className="font-light">
                            Столик {booking.table.table_number} ({booking.table.zone})
                          </span>
                        </div>
                      </div>

                      {booking.comment && (
                        <div className="mb-4 p-3 bg-gray-50 rounded">
                          <p className="text-sm text-gray-600 font-light">
                            <span className="font-normal">Коментар:</span> {booking.comment}
                          </p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        {booking.status === 'confirmed' && (
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="flex items-center gap-2 text-red-600 hover:text-red-700 font-light text-sm transition"
                          >
                            <X size={16} />
                            Скасувати бронювання
                          </button>
                        )}
                        
                        {booking.status === 'cancelled' && (
                          <button
                            onClick={() => handleDeleteBooking(booking.id)}
                            className="flex items-center gap-2 text-gray-600 hover:text-gray-700 font-light text-sm transition"
                          >
                            <X size={16} />
                            Видалити з історії
                          </button>
                        )}
                        
                        {booking.status === 'completed' && (
                          <button
                            onClick={() => handleDeleteBooking(booking.id)}
                            className="flex items-center gap-2 text-gray-600 hover:text-gray-700 font-light text-sm transition"
                          >
                            <X size={16} />
                            Видалити з історії
                          </button>
                        )}
                      </div>
                    </div>

                    {booking.booking_items.length > 0 && (
                      <div className="md:w-80 bg-gray-50 p-6 md:border-l border-gray-200">
                        <h4 className="text-sm font-light text-gray-700 mb-4">
                          Замовлення
                        </h4>
                        <div className="space-y-2">
                          {booking.booking_items.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex justify-between text-sm text-gray-600"
                            >
                              <span className="font-light">
                                {item.menu_item.name}
                              </span>
                              <span className="font-light text-right">
                                x{item.quantity} {item.menu_item.price * item.quantity} ₴
                              </span>
                            </div>
                          ))}
                          <div className="flex justify-between font-light pt-3 mt-3 border-t border-gray-300">
                            <span>Разом:</span>
                            <span className="text-lg text-amber-600 font-light">{booking.total_amount} ₴</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={confirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        onConfirm={confirmModalConfig.onConfirm}
        title={confirmModalConfig.title}
        message={confirmModalConfig.message}
        confirmText={confirmModalConfig.confirmText}
        type={confirmModalConfig.type}
      />
    </div>
  );
}