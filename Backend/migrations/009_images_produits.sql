-- Migration : images des produits de la boutique (médaillons pixel art au style du GUI du serveur, servis par le
-- frontend : Frontend/Public/images/boutique/<slug>.png, générés par dev/visuels-boutique.py du dépôt du serveur).
-- À jouer une seule fois sur la DB MariaDB prod, après 008.

UPDATE products SET image_url = CONCAT('/images/boutique/', slug, '.png')
WHERE slug IN ('vip', 'vipplus', 'valopass', 'cle-royale', 'cle-royale-x3');
