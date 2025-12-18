import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Edit, Trash2, Check, X } from 'lucide-react';

interface Booking {
  id: string;
  booking_date: string;
  booking_time: string;
  guests: number;
  status: string;
  total_amount: number;
  user_profile: {
    full_name: string;
    phone: string;
  };
  table: {
    table_number: string;
  };
}

export function AdminPage() {
  const { user } = useAuth();
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadRestaurants();
    }
  }, [user]);

  useEffect(() => {
    if (selectedRestaurant) {
      loadBookings();
    }
  }, [selectedRestaurant]);

  const loadRestaurants = async () => {
    try {
      const { data, error } = await supabase
        .from('restaurant_owners')
        .select(`
          restaurant_id,
          restaurants(*)
        `)
        .eq('user_id', user?.id);

      if (error) throw error;
      setRestaurants((data || []).map((item: any) => item.restaurants));
      if (data && data.length > 0) {
        setSelectedRestaurant(data[0].restaurants.id);
      }
    } catch (error) {
      console.error('Error loading restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadBookings = async () => {
    if (!selectedRestaurant) return;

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
          user_profiles!inner(full_name, phone),
          tables!inner(table_number)
        `)
        .eq('restaurant_id', selectedRestaurant)
        .gte('booking_date', new Date().toISOString().split('T')[0])
        .order('booking_date')
        .order('booking_time');

      if (error) throw error;

      const formattedBookings = (data || []).map((booking: any) => ({
        id: booking.id,
        booking_date: booking.booking_date,
        booking_time: booking.booking_time,
        guests: booking.guests,
        status: booking.status,
        total_amount: booking.total_amount,
        user_profile: {
          full_name: booking.user_profiles.full_name,
          phone: booking.user_profiles.phone,
        },
        table: {
          table_number: booking.tables.table_number,
        },
      }));

      setBookings(formattedBookings);
    } catch (error) {
      console.error('Error loading bookings:', error);
    }
  };

  const updateBookingStatus = async (bookingId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', bookingId);

      if (error) throw error;
      loadBookings();
    } catch (error) {
      console.error('Error updating booking:', error);
    }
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

  if (restaurants.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 font-light mb-4">
            У вас немає закладів для управління
          </p>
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

  const selectedRestaurantData = restaurants.find(r => r.id === selectedRestaurant);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-light text-gray-800 mb-8">
          Панель управління
        </h1>

        <div className="mb-8">
          <label className="block text-sm font-light text-gray-700 mb-2">
            Оберіть заклад
          </label>
          <select
            value={selectedRestaurant || ''}
            onChange={(e) => setSelectedRestaurant(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            {restaurants.map((restaurant) => (
              <option key={restaurant.id} value={restaurant.id}>
                {restaurant.name}
              </option>
            ))}
          </select>
        </div>

        {selectedRestaurantData && (
          <div className="mb-12">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-light text-gray-800 mb-2">
                    {selectedRestaurantData.name}
                  </h2>
                  <p className="text-gray-600 font-light">
                    {selectedRestaurantData.address}
                  </p>
                </div>
                <a
                  href={`/restaurant/${selectedRestaurantData.slug}`}
                  className="text-amber-600 hover:text-amber-700 font-light text-sm"
                >
                  Переглянути сторінку
                </a>
              </div>
            </div>
          </div>
        )}

        <div>
          <h2 className="text-2xl font-light text-gray-800 mb-6">
            Активні бронювання
          </h2>

          {bookings.length === 0 ? (
            <div className="bg-white rounded-lg p-12 text-center">
              <p className="text-gray-600 font-light">
                Немає активних бронювань
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-amber-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-light text-gray-700 uppercase tracking-wider">
                        Дата і час
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-light text-gray-700 uppercase tracking-wider">
                        Столик
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-light text-gray-700 uppercase tracking-wider">
                        Клієнт
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-light text-gray-700 uppercase tracking-wider">
                        Гостей
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-light text-gray-700 uppercase tracking-wider">
                        Сума
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-light text-gray-700 uppercase tracking-wider">
                        Статус
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-light text-gray-700 uppercase tracking-wider">
                        Дії
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-light text-gray-900">
                            {booking.booking_date}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.booking_time}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-light text-gray-900">
                          {booking.table.table_number}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-light text-gray-900">
                            {booking.user_profile.full_name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.user_profile.phone}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-light text-gray-900">
                          {booking.guests}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-light text-gray-900">
                          {booking.total_amount > 0 ? `${booking.total_amount} ₴` : '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 inline-flex text-xs leading-5 font-light rounded-full ${
                              booking.status === 'confirmed'
                                ? 'bg-green-100 text-green-800'
                                : booking.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {booking.status === 'confirmed' ? 'Підтверджено' :
                             booking.status === 'pending' ? 'Очікує' : booking.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {booking.status === 'pending' && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                                className="text-green-600 hover:text-green-700"
                                title="Підтвердити"
                              >
                                <Check size={18} />
                              </button>
                              <button
                                onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                                className="text-red-600 hover:text-red-700"
                                title="Скасувати"
                              >
                                <X size={18} />
                              </button>
                            </div>
                          )}
                          {booking.status === 'confirmed' && (
                            <button
                              onClick={() => updateBookingStatus(booking.id, 'completed')}
                              className="text-amber-600 hover:text-amber-700 font-light text-sm"
                            >
                              Завершити
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
