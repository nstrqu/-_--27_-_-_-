import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { AuthModal } from '../components/AuthModal';
import { FloorPlan } from '../components/FloorPlan';
import { ArrowLeft, Check } from 'lucide-react';

interface RestaurantTable {
  id: string;
  table_number: number;
  capacity: number;
  position_x: number;
  position_y: number;
  width: number;
  height: number;
  features: string[];
}

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category_name: string;
}

interface BookingPageProps {
  restaurantSlug: string;
}

export function BookingPage({ restaurantSlug }: BookingPageProps) {
  const { user } = useAuth();
  const [restaurant, setRestaurant] = useState<any>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [selectedTable, setSelectedTable] = useState<RestaurantTable | null>(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [comment, setComment] = useState('');
  const [showPreOrder, setShowPreOrder] = useState(false);
  const [preOrderItems, setPreOrderItems] = useState<Record<string, number>>({});
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [restaurantSlug]);

  const loadData = async () => {
    try {
      const { data: restaurantData } = await supabase
        .from('restaurants')
        .select('*')
        .eq('slug', restaurantSlug)
        .maybeSingle();

      if (restaurantData) {
        setRestaurant(restaurantData);

        const { data: menuData } = await supabase
          .from('menu_items')
          .select(`
            id,
            name,
            price,
            menu_categories!inner(name, restaurant_id)
          `)
          .eq('menu_categories.restaurant_id', restaurantData.id)
          .eq('available', true);

        setMenuItems((menuData || []).map((item: any) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          category_name: item.menu_categories.name,
        })));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTableSelect = (table: RestaurantTable) => {
    setSelectedTable(table);
    setGuests(table.capacity);
  };

  const handlePreOrderToggle = (itemId: string) => {
    setPreOrderItems(prev => {
      const newItems = { ...prev };
      if (newItems[itemId]) {
        newItems[itemId]++;
      } else {
        newItems[itemId] = 1;
      }
      return newItems;
    });
  };

  const handlePreOrderDecrease = (itemId: string) => {
    setPreOrderItems(prev => {
      const newItems = { ...prev };
      if (newItems[itemId] > 1) {
        newItems[itemId]--;
      } else {
        delete newItems[itemId];
      }
      return newItems;
    });
  };

  const calculateTotal = () => {
    return Object.entries(preOrderItems).reduce((total, [itemId, quantity]) => {
      const item = menuItems.find(m => m.id === itemId);
      return total + (item?.price || 0) * quantity;
    }, 0);
  };

  // Замініть ці дві функції в BookingPage.tsx:

const isBookingTimeAllowed = () => {
  if (!bookingTime || !bookingDate) return true;
  if (!restaurant?.opening_hours) return true;

  try {
    const selectedDate = new Date(bookingDate);
    const dayIndex = selectedDate.getDay();
    const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayName = dayNames[dayIndex];
    
    const dayHours = restaurant.opening_hours[dayName];

    // Перевірка чи є дані для цього дня
    if (!dayHours) return false; // Заклад закритий

    // ВИПРАВЛЕНО: Підтримка обох форматів
    let openTime, closeTime;
    
    if (Array.isArray(dayHours)) {
      // Старий формат: ["08:00", "22:00"]
      [openTime, closeTime] = dayHours;
    } else if (typeof dayHours === 'object' && dayHours.open && dayHours.close) {
      // Новий формат: {open: "08:00", close: "22:00"}
      openTime = dayHours.open;
      closeTime = dayHours.close;
    } else {
      return false; // Невідомий формат
    }

    // Перевірка чи заклад не закритий
    if (!openTime || !closeTime) return false;

    // Порівняння часу
    const bookingTimeNum = parseInt(bookingTime.replace(':', ''));
    const openTimeNum = parseInt(openTime.replace(':', ''));
    const closeTimeNum = parseInt(closeTime.replace(':', ''));

    return bookingTimeNum >= openTimeNum && bookingTimeNum < closeTimeNum;
  } catch (error) {
    console.error('Error checking time:', error);
    return true;
  }
};

const getTimeRestrictionMessage = () => {
  if (!restaurant?.opening_hours) return 'Години роботи не вказані';

  try {
    const selectedDate = new Date(bookingDate || new Date());
    const dayIndex = selectedDate.getDay();
    const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayName = dayNames[dayIndex];
    
    const dayHours = restaurant.opening_hours[dayName];

    if (!dayHours) {
      return 'Заклад закрито на цей день';
    }

    // ВИПРАВЛЕНО: Підтримка обох форматів
    let openTime, closeTime;
    
    if (Array.isArray(dayHours)) {
      [openTime, closeTime] = dayHours;
    } else if (typeof dayHours === 'object' && dayHours.open && dayHours.close) {
      openTime = dayHours.open;
      closeTime = dayHours.close;
    } else {
      return 'Невідомий формат годин роботи';
    }

    if (!openTime || !closeTime) {
      return 'Заклад закрито на цей день';
    }

    return `Бронювання доступно: ${openTime} - ${closeTime}`;
  } catch (error) {
    console.error('Error getting message:', error);
    return 'Помилка перевірки часу';
  }
};


const handleBooking = async () => {
  if (!user) {
    setShowAuthModal(true);
    return;
  }

  if (!selectedTable || !bookingDate || !bookingTime) {
    alert('Будь ласка, оберіть столик, дату та час');
    return;
  }

  if (!isBookingTimeAllowed()) {
    alert(`Бронювання неможливе. ${getTimeRestrictionMessage()}`);
    return;
  }

  try {
    // Спочатку отримаємо restaurant_id зі selectedTable
    const { data: tableData, error: tableError } = await supabase
      .from('tables')
      .select('restaurant_id')
      .eq('id', selectedTable.id)
      .single();

    if (tableError) throw tableError;

    // Створюємо бронювання в таблиці bookings
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .insert({
        user_id: user.id,
        restaurant_id: tableData.restaurant_id,
        table_id: selectedTable.id,
        booking_date: bookingDate,
        booking_time: bookingTime,
        duration_hours: 2,
        guests: guests,
        comment: comment,
        status: 'confirmed',
        payment_status: 'none',
        total_amount: calculateTotal(),
      })
      .select()
      .single();

      
    if (bookingError) throw bookingError;

    // Якщо є попереднє замовлення - додаємо booking_items
    if (Object.keys(preOrderItems).length > 0 && booking) {
      const bookingItems = Object.entries(preOrderItems).map(([itemId, quantity]) => {
        const item = menuItems.find(m => m.id === itemId);
        return {
          booking_id: booking.id,
          menu_item_id: itemId,
          quantity: quantity,
          price_at_booking: item?.price || 0,
        };
      });

      const { error: itemsError } = await supabase
        .from('booking_items')
        .insert(bookingItems);

      if (itemsError) throw itemsError;
    }

    setBookingSuccess(true);
  } catch (error) {
    console.error('Error creating booking:', error);
    alert('Помилка при створенні бронювання');
  }
};

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Завантаження...</div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Заклад не знайдено</div>
      </div>
    );
  }

  if (bookingSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-md text-center">
          <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-green-600" />
          </div>
          <h2 className="text-3xl font-light text-gray-800 mb-4">
            Бронювання підтверджено!
          </h2>
          <p className="text-gray-600 font-light mb-8">
            Деталі бронювання відправлено на вашу електронну пошту
          </p>
          <div className="space-y-3">
            <a
              href="/profile"
              className="block w-full bg-amber-600 text-white py-3 rounded-md hover:bg-amber-700 transition font-light"
            >
              Переглянути бронювання
            </a>
            <a
              href="/"
              className="block w-full border border-gray-300 text-gray-700 py-3 rounded-md hover:bg-gray-50 transition font-light"
            >
              На головну
            </a>
          </div>
        </div>
      </div>
    );
  }

  const groupedMenu = menuItems.reduce((acc, item) => {
    if (!acc[item.category_name]) {
      acc[item.category_name] = [];
    }
    acc[item.category_name].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  return (
    <>
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <a
            href={`/restaurant/${restaurantSlug}`}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
          >
            <ArrowLeft size={20} />
            <span className="font-light">Назад до закладу</span>
          </a>

          <h1 className="text-4xl font-light text-gray-800 mb-8">
            Бронювання в {restaurant.name}
          </h1>

          <div className="grid lg:grid-cols-3 gap-8 pb-32 lg:pb-8">
            <div className="lg:col-span-2">
              {!selectedTable ? (
                <>
                  <h2 className="text-2xl font-light text-gray-800 mb-6">
                    Оберіть столик на плані залу
                  </h2>
                  {restaurant && (
                    <FloorPlan
                      restaurantId={restaurant.id}
                      selectedDate={bookingDate}
                      selectedTime={bookingTime}
                      onTableSelect={handleTableSelect}
                    />
                  )}
                </>
              ) : (
                <div className="space-y-6">
                  <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-light text-gray-800 mb-2">
                          Обрано столик {selectedTable.table_number}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {selectedTable.capacity} місць
                          {selectedTable.features && selectedTable.features.length > 0 && (
                            <> • {selectedTable.features.join(', ')}</>
                          )}
                        </p>
                      </div>
                      <button
                        onClick={() => setSelectedTable(null)}
                        className="text-sm text-amber-600 hover:text-amber-700 font-light"
                      >
                        Змінити
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-light text-gray-800 mb-4">
                      Деталі бронювання
                    </h3>
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-light text-gray-700 mb-2">
                            Дата
                          </label>
                          <input
                            type="date"
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-light text-gray-700 mb-2">
                            Час
                          </label>
                          <input
                            type="time"
                            value={bookingTime}
                            onChange={(e) => setBookingTime(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                          />
                          {bookingDate && bookingTime && restaurant?.opening_hours && (
  <p className="text-xs text-gray-500 mt-1">
    {getTimeRestrictionMessage()}
  </p>
)}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-light text-gray-700 mb-2">
                          Кількість гостей
                        </label>
                        <input
                          type="number"
                          value={guests}
                          onChange={(e) => setGuests(parseInt(e.target.value))}
                          min="1"
                          max={selectedTable.capacity}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-light text-gray-700 mb-2">
                          Коментар (опціонально)
                        </label>
                        <textarea
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          rows={3}
                          placeholder="Наприклад: біля вікна, день народження..."
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                    </div>
                  </div>

                  {!showPreOrder && (
                    <button
                      onClick={() => setShowPreOrder(true)}
                      className="w-full border-2 border-dashed border-gray-300 text-gray-600 py-3 rounded-md hover:border-amber-500 hover:text-amber-600 transition font-light"
                    >
                      Бажаєте зробити попереднє замовлення?
                    </button>
                  )}

                  {showPreOrder && (
                    <div>
                      <h3 className="text-xl font-light text-gray-800 mb-4">
                        Попереднє замовлення
                      </h3>
                      <div className="space-y-6">
                        {Object.entries(groupedMenu).map(([category, items]) => (
                          <div key={category}>
                            <h4 className="font-light text-gray-700 mb-3">{category}</h4>
                            <div className="space-y-2">
                              {items.map((item) => (
                                <div
                                  key={item.id}
                                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                >
                                  <div className="flex-1">
                                    <div className="font-light text-gray-800">{item.name}</div>
                                    <div className="text-sm text-amber-600">{item.price} ₴</div>
                                  </div>
                                  {preOrderItems[item.id] ? (
                                    <div className="flex items-center gap-3">
                                      <button
                                        onClick={() => handlePreOrderDecrease(item.id)}
                                        className="w-8 h-8 bg-gray-300 rounded hover:bg-gray-400"
                                      >
                                        -
                                      </button>
                                      <span className="w-8 text-center">{preOrderItems[item.id]}</span>
                                      <button
                                        onClick={() => handlePreOrderToggle(item.id)}
                                        className="w-8 h-8 bg-amber-600 text-white rounded hover:bg-amber-700"
                                      >
                                        +
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      onClick={() => handlePreOrderToggle(item.id)}
                                      className="px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-700 font-light text-sm"
                                    >
                                      Додати
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-amber-50 p-6 rounded-lg lg:sticky lg:top-8">
                <h3 className="text-xl font-light text-gray-800 mb-4">
                  Підсумок
                </h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 font-light">Заклад:</span>
                    <span className="font-light">{restaurant.name}</span>
                  </div>
                  {selectedTable && (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 font-light">Столик:</span>
                        <span className="font-light">{selectedTable.table_number}</span>
                      </div>
                      {bookingDate && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 font-light">Дата:</span>
                          <span className="font-light">{bookingDate}</span>
                        </div>
                      )}
                      {bookingTime && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 font-light">Час:</span>
                          <span className="font-light">{bookingTime}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600 font-light">Гостей:</span>
                        <span className="font-light">{guests}</span>
                      </div>
                    </>
                  )}
                  {Object.keys(preOrderItems).length > 0 && (
                    <>
                      <div className="border-t border-gray-300 pt-3 mt-3">
                        <div className="text-sm font-light text-gray-700 mb-2">
                          Попереднє замовлення:
                        </div>
                        {Object.entries(preOrderItems).map(([itemId, quantity]) => {
                          const item = menuItems.find(m => m.id === itemId);
                          return (
                            <div key={itemId} className="flex justify-between text-sm mb-1">
                              <span className="text-gray-600 font-light">
                                {item?.name} x{quantity}
                              </span>
                              <span className="font-light">
                                {(item?.price || 0) * quantity} ₴
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex justify-between font-light border-t border-gray-300 pt-3">
                        <span>Сума:</span>
                        <span className="text-amber-600">{calculateTotal()} ₴</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="space-y-3">
                  {bookingTime && bookingDate && !isBookingTimeAllowed() && (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-md text-sm">
                      {getTimeRestrictionMessage()}
                    </div>
                  )}
                  <button
  onClick={handleBooking}
  disabled={!selectedTable || !bookingDate || !bookingTime || !isBookingTimeAllowed()}
  className="w-full bg-amber-600 text-white py-3 rounded-md hover:bg-amber-700 transition font-light disabled:opacity-50 disabled:cursor-not-allowed"
>
  Підтвердити бронювання
</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode="signup"
      />
    </>
  );
}