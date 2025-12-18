/*
  # Add comprehensive menus for all restaurants
  
  1. New Content
    - Complete menu items for all 4 restaurants
    - Menu categories: Круасани, Десерти, Напої, etc.
    - Each item includes: name, description, price, and image URL
    - Images sourced from Pexels (free stock photos)
  
  2. Restaurants Covered
    - Potocki Center (18 items)
    - Zarichanska (10 items)
    - Ozerna (10 items)
    - Oazis (8 items)
*/

-- Clear existing menu data
DELETE FROM menu_items;
DELETE FROM menu_categories;

-- Potocki Center Categories
INSERT INTO menu_categories (restaurant_id, name, display_order)
SELECT r.id, cat.name, cat.order_num
FROM restaurants r
CROSS JOIN (
  VALUES 
    ('Круасани', 1),
    ('Сирники', 2),
    ('Млинці', 3),
    ('Тістечка', 4),
    ('Пиріжки', 5),
    ('Напої', 6),
    ('Морозиво', 7)
) cat(name, order_num)
WHERE r.slug = 'potocki-center';

-- Potocki Center Menu Items
INSERT INTO menu_items (category_id, name, description, price, image_url, display_order)
SELECT mc.id, item.name, item.item_desc, item.price, item.image, item.order_num
FROM menu_categories mc
CROSS JOIN (
  VALUES
    ('Круасани', 'ЧОРНИЙ КРУАСАН З ЧЕРВОНОЮ ІКРОЮ', 'чорний круасан з чорнилом каракатиці, вершкове масло з мальдонською сіллю, лососева ікра', 80, 'https://images.pexels.com/photos/5632518/pexels-photo-5632518.jpeg', 1),
    ('Круасани', 'КЛАСИЧНИЙ КРУАСАН', 'хрустке тісто, вершкове масло, хроматичні шари', 45, 'https://images.pexels.com/photos/5632517/pexels-photo-5632517.jpeg', 2),
    ('Круасани', 'ШОКОЛАДНИЙ КРУАСАН', 'круасан з бельгійським темним шоколадом', 50, 'https://images.pexels.com/photos/5632519/pexels-photo-5632519.jpeg', 3),
    ('Сирники', 'СИРНИКИ З ГРЕЦЬКИМ ЙОГУРТОМ', 'м''які сирники зі смітаною та малиновим соусом', 195, 'https://images.pexels.com/photos/2693857/pexels-photo-2693857.jpeg', 1),
    ('Сирники', 'СОЛОНІ СИРНИКИ З ЗЕЛЕННЮ', 'домашні сирники з укропом та петрушкою', 185, 'https://images.pexels.com/photos/2291379/pexels-photo-2291379.jpeg', 2),
    ('Млинці', 'МЛИНЦІ З ФРУКТАМИ', 'класичні млинці з маком, апельсин, ківі, манго, соус полуниця', 290, 'https://images.pexels.com/photos/4827207/pexels-photo-4827207.jpeg', 1),
    ('Млинці', 'МЛИНЦІ З БІЛИМ ШОКОЛАДОМ', 'м''яке тісто млинців, цукрова пудра, білий шоколад', 270, 'https://images.pexels.com/photos/4827241/pexels-photo-4827241.jpeg', 2),
    ('Тістечка', 'ЕКЛЕР З ВАНІЛЛЮ', 'легке тістечко з ванільним кремом та глазур''ю', 85, 'https://images.pexels.com/photos/5632599/pexels-photo-5632599.jpeg', 1),
    ('Тістечка', 'НАПОЛЕОН', 'шарувате тістечко з вершковим кремом', 95, 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg', 2),
    ('Тістечка', 'ОПЕРАТА', 'класичне французьке мигдальне тістечко', 110, 'https://images.pexels.com/photos/5632611/pexels-photo-5632611.jpeg', 3),
    ('Пиріжки', 'ПИРІЖОК З ЯБЛУКОМ', 'домашній пиріжок з карамелізованим яблуком', 65, 'https://images.pexels.com/photos/5632505/pexels-photo-5632505.jpeg', 1),
    ('Пиріжки', 'ПИРІЖОК З ВИШНЕЮ', 'медалі пиріжок з заварним кремом та вишнею', 75, 'https://images.pexels.com/photos/5632512/pexels-photo-5632512.jpeg', 2),
    ('Напої', 'КАПУЧИНО', 'класичний італійський напій з еспресо та молочною піною', 50, 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg', 1),
    ('Напої', 'ЛАТТЕ', 'мякий напій з еспресо, гарячого молока та молочної піни', 55, 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg', 2),
    ('Напої', 'АМЕРИКАНО', 'чорна кава, еспресо розбавлений гарячою водою', 40, 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg', 3),
    ('Морозиво', 'МОРОЗИВО ВАНІЛЬ', 'класичне морозиво з мадагаскарської ванілі', 60, 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg', 1),
    ('Морозиво', 'МОРОЗИВО ШОКОЛАД', 'рекуговане морозиво з бельгійським шоколадом', 65, 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg', 2),
    ('Морозиво', 'МОРОЗИВО ПОЛУНИЦЯ', 'свіже морозиво з натуральною полуницею', 65, 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg', 3)
) item(cat, name, item_desc, price, image, order_num)
WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mc.name = item.cat;

-- Zarichanska Categories
INSERT INTO menu_categories (restaurant_id, name, display_order)
SELECT r.id, cat.name, cat.order_num
FROM restaurants r
CROSS JOIN (
  VALUES
    ('Кексики', 1),
    ('Круасани', 2),
    ('Тістечка', 3),
    ('Десерти', 4),
    ('Напої', 5)
) cat(name, order_num)
WHERE r.slug = 'potocki-zarichanska';

-- Zarichanska Menu Items
INSERT INTO menu_items (category_id, name, description, price, image_url, display_order)
SELECT mc.id, item.name, item.item_desc, item.price, item.image, item.order_num
FROM menu_categories mc
CROSS JOIN (
  VALUES
    ('Кексики', 'КЕКС З ШОКОЛАДОМ', 'традиційний кекс з куском чорного шоколаду', 55, 'https://images.pexels.com/photos/5632509/pexels-photo-5632509.jpeg', 1),
    ('Кексики', 'КЕКС З ЯГОДАМИ', 'ніжний кекс з чорницею та малиною', 60, 'https://images.pexels.com/photos/5632515/pexels-photo-5632515.jpeg', 2),
    ('Круасани', 'КЛАСИЧНИЙ КРУАСАН', 'хрустке французьке тісто з маслом', 45, 'https://images.pexels.com/photos/5632517/pexels-photo-5632517.jpeg', 1),
    ('Круасани', 'МИГДАЛЬНИЙ КРУАСАН', 'круасан з мигдальною пастою та мигдалем', 55, 'https://images.pexels.com/photos/5632520/pexels-photo-5632520.jpeg', 2),
    ('Тістечка', 'МАКАРОНКА ЧЕРВОНА', 'м''яке французьке мигдальне печиво', 40, 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg', 1),
    ('Тістечка', 'ЕКЛЕР КАВОВИЙ', 'еклер з кавовим кремом та глазур''ю', 85, 'https://images.pexels.com/photos/5632599/pexels-photo-5632599.jpeg', 2),
    ('Десерти', 'ЧІЗКЕЙК', 'ніжний чізкейк з печивом та сметаною', 130, 'https://images.pexels.com/photos/5632602/pexels-photo-5632602.jpeg', 1),
    ('Десерти', 'БРАУН', 'щільний та липкий шоколадний квадратик', 75, 'https://images.pexels.com/photos/5632607/pexels-photo-5632607.jpeg', 2),
    ('Напої', 'КАВА АМЕРИКАНО', 'крепкий чорна кава', 40, 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg', 1),
    ('Напої', 'ГАРЯЧИЙ ШОКОЛАД', 'солодкий та кремовий гарячий шоколад', 60, 'https://images.pexels.com/photos/5199062/pexels-photo-5199062.jpeg', 2)
) item(cat, name, item_desc, price, image, order_num)
WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-zarichanska')
  AND mc.name = item.cat;

-- Ozerna Categories
INSERT INTO menu_categories (restaurant_id, name, display_order)
SELECT r.id, cat.name, cat.order_num
FROM restaurants r
CROSS JOIN (
  VALUES
    ('Салати', 1),
    ('Сендвічі', 2),
    ('Тістечка', 3),
    ('Напої', 4),
    ('Морозиво', 5)
) cat(name, order_num)
WHERE r.slug = 'potocki-ozerna';

-- Ozerna Menu Items
INSERT INTO menu_items (category_id, name, description, price, image_url, display_order)
SELECT mc.id, item.name, item.item_desc, item.price, item.image, item.order_num
FROM menu_categories mc
CROSS JOIN (
  VALUES
    ('Салати', 'ГРЕЦЬКИЙ САЛАТ', 'свіжі овочі, фета, оливи, оливкова олія', 120, 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg', 1),
    ('Салати', 'ЦЕЗАР З КУРИЦЕЮ', 'капуста романо, гренки, пармезан, курка', 140, 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg', 2),
    ('Сендвічі', 'СЕНДВІЧ КЛАСИЧНИЙ', 'хліб, маслина, сир, помідор, листя салату', 95, 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg', 1),
    ('Сендвічі', 'СЕНДВІЧ КУРКА', 'курка грил, авокадо, маслина, гірчиця', 115, 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg', 2),
    ('Тістечка', 'ЕКЛЕР', 'легке тістечко з кремом та глазур''ю', 85, 'https://images.pexels.com/photos/5632599/pexels-photo-5632599.jpeg', 1),
    ('Тістечка', 'МУСС ШОКОЛАДНИЙ', 'повітряний шоколадний мусс', 95, 'https://images.pexels.com/photos/5632607/pexels-photo-5632607.jpeg', 2),
    ('Напої', 'КАПУЧИНО', 'кава з молочною піною', 50, 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg', 1),
    ('Напої', 'АПЕЛЬСИНОВИЙ СІК', 'свіжовичавлений апельсиновий сік', 45, 'https://images.pexels.com/photos/3407882/pexels-photo-3407882.jpeg', 2),
    ('Морозиво', 'МОРОЗИВО ВАННІЛЬ', 'класичне морозиво', 60, 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg', 1),
    ('Морозиво', 'МОРОЗИВО ШОКОЛАД', 'морозиво з бельгійським шоколадом', 65, 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg', 2)
) item(cat, name, item_desc, price, image, order_num)
WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-ozerna')
  AND mc.name = item.cat;

-- Oazis Categories
INSERT INTO menu_categories (restaurant_id, name, display_order)
SELECT r.id, cat.name, cat.order_num
FROM restaurants r
CROSS JOIN (
  VALUES
    ('Завтраки', 1),
    ('Десерти', 2),
    ('Напої', 3),
    ('Морозиво', 4)
) cat(name, order_num)
WHERE r.slug = 'potocki-oazis';

-- Oazis Menu Items
INSERT INTO menu_items (category_id, name, description, price, image_url, display_order)
SELECT mc.id, item.name, item.item_desc, item.price, item.image, item.order_num
FROM menu_categories mc
CROSS JOIN (
  VALUES
    ('Завтраки', 'ЯЙЦЯ СКРЕМБЛ', 'розбовтані яйця, хліб з маслом', 95, 'https://images.pexels.com/photos/5737357/pexels-photo-5737357.jpeg', 1),
    ('Завтраки', 'ПАНКЕЙКИ', 'пухкі панкейки з ягодами та сиропом', 130, 'https://images.pexels.com/photos/4827241/pexels-photo-4827241.jpeg', 2),
    ('Десерти', 'ЕКЛЕР ШОКОЛАДНИЙ', 'еклер з шоколадним кремом', 85, 'https://images.pexels.com/photos/5632599/pexels-photo-5632599.jpeg', 1),
    ('Десерти', 'ПАННА КОТТА', 'італійський десерт з вершками та ягодами', 110, 'https://images.pexels.com/photos/5632602/pexels-photo-5632602.jpeg', 2),
    ('Напої', 'ЛАТТЕ', 'кава з молоком і піною', 55, 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg', 1),
    ('Напої', 'ГАРЯЧИЙ ШОКОЛАД', 'крепкий гарячий шоколад', 60, 'https://images.pexels.com/photos/5199062/pexels-photo-5199062.jpeg', 2),
    ('Морозиво', 'МОРОЗИВО ВАННІЛЬ', 'класичне морозиво', 60, 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg', 1),
    ('Морозиво', 'МОРОЗИВО КАРАМЕЛЬ', 'морозиво з карамельним соусом', 70, 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg', 2)
) item(cat, name, item_desc, price, image, order_num)
WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-oazis')
  AND mc.name = item.cat;
