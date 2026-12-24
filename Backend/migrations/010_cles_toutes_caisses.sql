-- Migration : une clé en vente par caisse du spawn, sauf celle de vote, de plus en plus chère, et des prix relevés pour que payer
-- ne remplace pas le jeu (demandé par Enzo le 24/12/2026). Les grades ne bougent pas : ils ne donnent rien au combat.
-- À jouer une seule fois sur la DB MariaDB prod, après 009, une fois les lots de la caisse boutique posés sur le serveur.

INSERT IGNORE INTO products (slug, name, description, category, price_ecus, command_template, active, sort_order, one_time, upgrade_from) VALUES
  ('cle-boutique', 'Clé de la boutique', '', 'kits', 900, 'crazycrates give physical boutique 1 {joueur}', 1, 55, 0, NULL);

UPDATE products SET price_ecus = 200, active = 1, sort_order = 51,
    description = 'Ouvre la Caisse de guerre au spawn : argent, Lame de guerre, pommes dorées, totem, parchemins. Se gagne aussi en jeu.'
WHERE slug = 'cle-guerre';
UPDATE products SET price_ecus = 400, active = 1, sort_order = 52,
    description = 'Ouvre la Caisse du dragon au spawn : argent, netherite, spawners, marteau, un fragment d''armure rare. Se gagne aussi en jeu.'
WHERE slug = 'cle-dragon';
UPDATE products SET price_ecus = 600, sort_order = 53 WHERE slug = 'cle-royale';
UPDATE products SET price_ecus = 1700, sort_order = 54 WHERE slug = 'cle-royale-x3';
UPDATE products SET price_ecus = 900, active = 1, sort_order = 55,
    description = 'Ouvre la Caisse de la boutique au spawn : œufs de pets, fragments d''armures, Visière creuse, spawners, parchemins et outils rares.'
WHERE slug = 'cle-boutique';
UPDATE products SET price_ecus = 500 WHERE slug = 'valopass';

UPDATE products SET image_url = CONCAT('/images/boutique/', slug, '.png')
WHERE slug IN ('cle-guerre', 'cle-dragon', 'cle-boutique');
