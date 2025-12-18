import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { MapPin, Phone, Mail, Clock, ChevronLeft, ChevronRight, X } from 'lucide-react';

interface Restaurant {
  id: string;
  name: string;
  slug: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  concept: string;
  cover_image: string | null;
  opening_hours: any;
}

interface RestaurantImage {
  id: string;
  image_url: string;
  display_order: number;
}

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string | null;
  category_name: string;
}

interface RestaurantPageProps {
  slug: string;
}

export function RestaurantPage({ slug }: RestaurantPageProps) {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [galleryImages, setGalleryImages] = useState<RestaurantImage[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  useEffect(() => {
    loadRestaurantData();
  }, [slug]);

  const loadRestaurantData = async () => {
    try {
      const { data: restaurantData, error: restaurantError } = await supabase
        .from('restaurants')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (restaurantError) throw restaurantError;
      setRestaurant(restaurantData);

      if (restaurantData) {
        const { data: imagesData, error: imagesError } = await supabase
          .from('restaurant_images')
          .select('*')
          .eq('restaurant_id', restaurantData.id)
          .order('display_order');

        if (!imagesError && imagesData && imagesData.length > 0) {
          setGalleryImages(imagesData);
        }

        const { data: menuData, error: menuError } = await supabase
          .from('menu_items')
          .select(`
            id,
            name,
            description,
            price,
            image_url,
            category_id,
            menu_categories!inner(name)
          `)
          .eq('menu_categories.restaurant_id', restaurantData.id)
          .eq('available', true)
          .order('display_order');

        if (menuError) throw menuError;

        const formattedMenu = (menuData || []).map((item: any) => ({
          id: item.id,
          name: item.name,
          description: item.description,
          price: item.price,
          image_url: item.image_url,
          category_name: item.menu_categories.name,
        }));

        setMenuItems(formattedMenu);
      }
    } catch (error) {
      console.error('Error loading restaurant:', error);
    } finally {
      setLoading(false);
    }
  };

  const scrollGallery = (direction: 'left' | 'right') => {
    const container = document.getElementById('gallery-scroll');
    if (container) {
      const scrollAmount = 300;
      const newPosition = direction === 'left' 
        ? scrollPosition - scrollAmount 
        : scrollPosition + scrollAmount;
      
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
      setScrollPosition(newPosition);
    }
  };

  const nextModalImage = () => {
    if (selectedImageIndex !== null && selectedImageIndex < galleryImages.length - 1) {
      setSelectedImageIndex(selectedImageIndex + 1);
    }
  };

  const prevModalImage = () => {
    if (selectedImageIndex !== null && selectedImageIndex > 0) {
      setSelectedImageIndex(selectedImageIndex - 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') prevModalImage();
    if (e.key === 'ArrowRight') nextModalImage();
    if (e.key === 'Escape') setSelectedImageIndex(null);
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

  const groupedMenu = menuItems.reduce((acc, item) => {
    if (!acc[item.category_name]) {
      acc[item.category_name] = [];
    }
    acc[item.category_name].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  return (
    <div className="min-h-screen bg-white">
      {/* Обкладинка */}
      <div className="relative h-96 bg-gradient-to-br from-amber-100 to-amber-200">
        {restaurant.cover_image && (
          <img
            src={restaurant.cover_image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        )}
        
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <h1 className="text-5xl font-light text-white tracking-wide">
            {restaurant.name}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12 mb-16">
          <div className="lg:col-span-2">
            {/* Опис закладу */}
            <h2 className="text-3xl font-light text-gray-800 mb-4">Про заклад</h2>
            <p className="text-gray-600 font-light leading-relaxed mb-6">
              {restaurant.description}
            </p>
            {restaurant.concept && (
              <p className="text-amber-600 font-light italic mb-8">
                {restaurant.concept}
              </p>
            )}

            {/* ГОРИЗОНТАЛЬНА ГАЛЕРЕЯ */}
            {galleryImages.length > 0 && (
              <div className="mt-8">
                <h3 className="text-xl font-light text-gray-800 mb-4">Галерея</h3>
                <div className="relative group">
                  {/* Ліва стрілка */}
                  {galleryImages.length > 4 && (
                    <button
                      onClick={() => scrollGallery('left')}
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label="Попереднє фото"
                    >
                      <ChevronLeft size={20} className="text-gray-800" />
                    </button>
                  )}

                  {/* Скрол контейнер */}
                  <div
                    id="gallery-scroll"
                    className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    {galleryImages.map((image, index) => (
                      <div
                        key={image.id}
                        className="flex-shrink-0 w-32 h-32 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer group/img"
                        onClick={() => setSelectedImageIndex(index)}
                      >
                        <img
                          src={image.image_url}
                          alt={`Фото ${index + 1}`}
                          className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Права стрілка */}
                  {galleryImages.length > 4 && (
                    <button
                      onClick={() => scrollGallery('right')}
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label="Наступне фото"
                    >
                      <ChevronRight size={20} className="text-gray-800" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Контакти */}
          <div className="bg-amber-50 p-8 rounded-lg h-fit">
            <h3 className="text-xl font-light text-gray-800 mb-6">Контакти</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-amber-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700 font-light">{restaurant.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-amber-600 flex-shrink-0" />
                <span className="text-gray-700 font-light">{restaurant.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-amber-600 flex-shrink-0" />
                <span className="text-gray-700 font-light">{restaurant.email}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={20} className="text-amber-600 mt-1 flex-shrink-0" />
                <div className="text-gray-700 font-light">
                  <div>Пн-Пт: 10:00 - 22:00</div>
                  <div>Сб-Нд: 11:00 - 23:00</div>
                </div>
              </div>
            </div>

            <a
              href={`/booking/${restaurant.slug}`}
              className="block w-full bg-amber-600 text-white text-center py-3 rounded-md hover:bg-amber-700 transition font-light mt-8"
            >
              Забронювати столик
            </a>
          </div>
        </div>

        {/* Меню */}
        <div>
          <h2 className="text-3xl font-light text-gray-800 mb-8">Меню</h2>
          {Object.keys(groupedMenu).length === 0 ? (
            <p className="text-gray-600 font-light">Меню скоро буде доступне</p>
          ) : (
            <div className="space-y-12">
              {Object.entries(groupedMenu).map(([category, items]) => (
                <div key={category}>
                  <h3 className="text-2xl font-light text-gray-800 mb-6">{category}</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
                      >
                        {item.image_url ? (
                          <div className="aspect-video bg-gray-100">
                            <img
                              src={item.image_url}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="aspect-video bg-gradient-to-br from-amber-100 to-amber-200" />
                        )}
                        <div className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-light text-gray-800">{item.name}</h4>
                            <span className="text-amber-600 font-light whitespace-nowrap ml-2">
                              {item.price} ₴
                            </span>
                          </div>
                          {item.description && (
                            <p className="text-sm text-gray-600 font-light">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* МОДАЛЬНЕ ВІКНО ДЛЯ ПЕРЕГЛЯДУ ФОТО */}
      {selectedImageIndex !== null && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImageIndex(null)}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          {/* Кнопка закриття */}
          <button
            onClick={() => setSelectedImageIndex(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition z-10"
            aria-label="Закрити"
          >
            <X size={32} />
          </button>

          {/* Ліва стрілка */}
          {selectedImageIndex > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevModalImage();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition bg-black/50 hover:bg-black/70 p-3 rounded-full z-10"
              aria-label="Попереднє фото"
            >
              <ChevronLeft size={32} />
            </button>
          )}

          {/* Фото */}
          <img
            src={galleryImages[selectedImageIndex].image_url}
            alt={`Фото ${selectedImageIndex + 1}`}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Права стрілка */}
          {selectedImageIndex < galleryImages.length - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextModalImage();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition bg-black/50 hover:bg-black/70 p-3 rounded-full z-10"
              aria-label="Наступне фото"
            >
              <ChevronRight size={32} />
            </button>
          )}

          {/* Лічильник */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-full">
            {selectedImageIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </div>
  );
}