-- Migration : la Royale devient la seule caisse de la boutique (fragments d'armures et gros lots), la Guerre et le
-- Dragon ne se gagnent plus qu'en jeu ; ValoPass premium en vente pour la saison en cours (permission LuckPerms
-- retirée à tous par le script de nouvelle saison du serveur). Décidé avec Enzo le 04/12.
-- À jouer une seule fois sur la DB MariaDB prod, après 007.

UPDATE products SET active = 0 WHERE slug IN ('cle-guerre', 'cle-dragon', 'box-fragments');

UPDATE products
SET price_ecus = 300,
    description = 'Ouvre la Caisse royale au spawn : fragments des armures (Souverain, Samouraï, Chevalier, Paladin), masque aztèque, netherite, gros lots, spawner à blaze.',
    active = 1, sort_order = 50
WHERE slug = 'cle-royale';

INSERT IGNORE INTO products (slug, name, description, category, price_ecus, command_template, active, sort_order, one_time, upgrade_from) VALUES
  ('cle-royale-x3', '3 clés royales', 'Trois clés de la Caisse royale, moins chères qu''à l''unité.', 'kits', 800,
   'crazycrates give physical royale 3 {joueur}', 1, 51, 0, NULL);

UPDATE products
SET price_ecus = 350,
    description = 'Débloque les récompenses premium du ValoPass pour la saison en cours, y compris celles des paliers déjà atteints.',
    command_template = 'lp user {uuid} permission set battlepass.premium true',
    active = 1, one_time = 0, sort_order = 40
WHERE slug = 'valopass';
