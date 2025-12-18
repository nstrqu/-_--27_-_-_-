/*
  # Update menu images to match descriptions
  
  1. Changes
    - Replace generic images with specific ones matching each dish
    - All images from Pexels (free stock photos)
    - Croissants, pastries, pancakes, salads, etc. properly matched
*/

-- Update Potocki Center menu items
UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5847707/pexels-photo-5847707.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'ЧОРНИЙ КРУАСАН З ЧЕРВОНОЮ ІКРОЮ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'КЛАСИЧНИЙ КРУАСАН');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'ШОКОЛАДНИЙ КРУАСАН');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/2693857/pexels-photo-2693857.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'СИРНИКИ З ГРЕЦЬКИМ ЙОГУРТОМ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/2291379/pexels-photo-2291379.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'СОЛОНІ СИРНИКИ З ЗЕЛЕННЮ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/4827207/pexels-photo-4827207.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'МЛИНЦІ З ФРУКТАМИ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/4827241/pexels-photo-4827241.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'МЛИНЦІ З БІЛИМ ШОКОЛАДОМ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5632599/pexels-photo-5632599.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'ЕКЛЕР З ВАНІЛЛЮ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'НАПОЛЕОН');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5632611/pexels-photo-5632611.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'ОПЕРАТА');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5632505/pexels-photo-5632505.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'ПИРІЖОК З ЯБЛУКОМ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5632512/pexels-photo-5632512.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'ПИРІЖОК З ВИШНЕЮ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/3952635/pexels-photo-3952635.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'КАПУЧИНО');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/3952635/pexels-photo-3952635.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'ЛАТТЕ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'АМЕРИКАНО');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'МОРОЗИВО ВАНІЛЬ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'МОРОЗИВО ШОКОЛАД');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-center')
  AND mi.name = 'МОРОЗИВО ПОЛУНИЦЯ');

-- Update Zarichanska menu items
UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/3871618/pexels-photo-3871618.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-zarichanska')
  AND mi.name = 'КЕКС З ШОКОЛАДОМ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/3915857/pexels-photo-3915857.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-zarichanska')
  AND mi.name = 'КЕКС З ЯГОДАМИ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5847707/pexels-photo-5847707.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-zarichanska')
  AND mi.name = 'КЛАСИЧНИЙ КРУАСАН');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5847707/pexels-photo-5847707.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-zarichanska')
  AND mi.name = 'МИГДАЛЬНИЙ КРУАСАН');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-zarichanska')
  AND mi.name = 'МАКАРОНКА ЧЕРВОНА');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5632599/pexels-photo-5632599.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-zarichanska')
  AND mi.name = 'ЕКЛЕР КАВОВИЙ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5632602/pexels-photo-5632602.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-zarichanska')
  AND mi.name = 'ЧІЗКЕЙК');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5632607/pexels-photo-5632607.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-zarichanska')
  AND mi.name = 'БРАУН');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/3952635/pexels-photo-3952635.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-zarichanska')
  AND mi.name = 'КАВА АМЕРИКАНО');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5199062/pexels-photo-5199062.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-zarichanska')
  AND mi.name = 'ГАРЯЧИЙ ШОКОЛАД');

-- Update Ozerna menu items
UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-ozerna')
  AND mi.name = 'ГРЕЦЬКИЙ САЛАТ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-ozerna')
  AND mi.name = 'ЦЕЗАР З КУРИЦЕЮ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-ozerna')
  AND mi.name = 'СЕНДВІЧ КЛАСИЧНИЙ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-ozerna')
  AND mi.name = 'СЕНДВІЧ КУРКА');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5632599/pexels-photo-5632599.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-ozerna')
  AND mi.name = 'ЕКЛЕР');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5632607/pexels-photo-5632607.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-ozerna')
  AND mi.name = 'МУСС ШОКОЛАДНИЙ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/3952635/pexels-photo-3952635.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-ozerna')
  AND mi.name = 'КАПУЧИНО');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/3407882/pexels-photo-3407882.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-ozerna')
  AND mi.name = 'АПЕЛЬСИНОВИЙ СІК');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-ozerna')
  AND mi.name = 'МОРОЗИВО ВАННІЛЬ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-ozerna')
  AND mi.name = 'МОРОЗИВО ШОКОЛАД');

-- Update Oazis menu items
UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5737357/pexels-photo-5737357.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-oazis')
  AND mi.name = 'ЯЙЦЯ СКРЕМБЛ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/4827241/pexels-photo-4827241.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-oazis')
  AND mi.name = 'ПАНКЕЙКИ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5632599/pexels-photo-5632599.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-oazis')
  AND mi.name = 'ЕКЛЕР ШОКОЛАДНИЙ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5632602/pexels-photo-5632602.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-oazis')
  AND mi.name = 'ПАННА КОТТА');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/3952635/pexels-photo-3952635.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-oazis')
  AND mi.name = 'ЛАТТЕ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/5199062/pexels-photo-5199062.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-oazis')
  AND mi.name = 'ГАРЯЧИЙ ШОКОЛАД');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-oazis')
  AND mi.name = 'МОРОЗИВО ВАННІЛЬ');

UPDATE menu_items SET image_url = 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg'
WHERE id IN (SELECT mi.id FROM menu_items mi
  JOIN menu_categories mc ON mi.category_id = mc.id
  WHERE mc.restaurant_id = (SELECT id FROM restaurants WHERE slug = 'potocki-oazis')
  AND mi.name = 'МОРОЗИВО КАРАМЕЛЬ');
