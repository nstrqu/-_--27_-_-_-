import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { ArrowRight } from 'lucide-react';

interface Restaurant {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  cover_image: string | null;
  concept: string;
}

export function HomePage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      const { data, error } = await supabase
        .from('restaurants')
        .select('id, name, slug, short_description, cover_image, concept')
        .limit(4);

      if (error) throw error;
      setRestaurants(data || []);
    } catch (error) {
      console.error('Error loading restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const scrollToRestaurants = () => {
    const element = document.getElementById('restaurants');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <div className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-light tracking-wide text-gray-800 mb-6">
            RESERVIO
          </h1>
          <p className="text-xl font-light text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Мережа закладів 'Цукерня' в місті Хмельницький. Зручне бронювання столиків,
            вибір найулюбленішого місця та замовлення страв заздалегідь.
          </p>
          <button
            onClick={scrollToRestaurants}
            className="inline-flex items-center gap-2 bg-amber-600 text-white px-8 py-4 rounded-md hover:bg-amber-700 transition font-light text-lg cursor-pointer"
          >
            Переглянути заклади
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <div id="restaurants" className="max-w-7xl mx-auto px-4 pb-20">
        <h2 className="text-3xl font-light text-center text-gray-800 mb-16">
          Наші заклади
        </h2>

        {loading ? (
          <div className="text-center text-gray-600">Завантаження...</div>
        ) : restaurants.length === 0 ? (
          <div className="text-center text-gray-600">
            <p className="mb-4">Наразі заклади відсутні</p>
            <p className="text-sm text-gray-500">Скоро тут з'являться чудові місця для відвідування</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {restaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition group"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-amber-100 to-amber-200 relative overflow-hidden">
                  {restaurant.cover_image ? (
                    <img
                      src={restaurant.cover_image}
                      alt={restaurant.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-amber-600 text-4xl font-light">
                      {restaurant.name[0]}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-light text-gray-800 mb-2">
                    {restaurant.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2 font-light">
                    {restaurant.short_description || restaurant.concept}
                  </p>
                  <a
                    href={`/restaurant/${restaurant.slug}`}
                    className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-light"
                  >
                    Перейти
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
