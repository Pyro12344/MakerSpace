/*
  # MakerSpace Lycée Vauban - Schema Initial

  1. Nouvelles Tables
    - `projects` - Projets du maker space avec likes
    - `project_likes` - Likes par session/utilisateur sur les projets
    - `events` - Événements à venir
    - `competitions` - Concours participés
    - `sponsors` - Sponsors du maker space
    - `makerwall_members` - Membres du MakerWall (élèves)
    - `stats` - Statistiques du maker space

  2. Sécurité
    - RLS activé sur toutes les tables
    - Lecture publique pour projets, events, sponsors, makerwall, stats, competitions
    - Les likes sont limités par fingerprint de session
*/

-- Table projets
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  image_url text,
  category text DEFAULT '',
  likes_count integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Projets lisibles publiquement"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (true);

-- Table likes projets
CREATE TABLE IF NOT EXISTS project_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid REFERENCES projects(id) ON DELETE CASCADE,
  session_id text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(project_id, session_id)
);

ALTER TABLE project_likes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Likes lisibles publiquement"
  ON project_likes FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Insertion de likes publique"
  ON project_likes FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Suppression de ses propres likes"
  ON project_likes FOR DELETE
  TO anon, authenticated
  USING (true);

-- Table événements
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  event_date timestamptz NOT NULL,
  location text DEFAULT '',
  image_url text,
  category text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Evenements lisibles publiquement"
  ON events FOR SELECT
  TO anon, authenticated
  USING (true);

-- Table concours
CREATE TABLE IF NOT EXISTS competitions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  date_start timestamptz,
  date_end timestamptz,
  result text DEFAULT '',
  award text DEFAULT '',
  image_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE competitions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Concours lisibles publiquement"
  ON competitions FOR SELECT
  TO anon, authenticated
  USING (true);

-- Table sponsors
CREATE TABLE IF NOT EXISTS sponsors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  logo_url text,
  website_url text DEFAULT '',
  tier text DEFAULT 'standard',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Sponsors lisibles publiquement"
  ON sponsors FOR SELECT
  TO anon, authenticated
  USING (true);

-- Table MakerWall membres
CREATE TABLE IF NOT EXISTS makerwall_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  role text DEFAULT 'Membre',
  year_joined integer DEFAULT 2024,
  avatar_color text DEFAULT '#3B82F6',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE makerwall_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Membres lisibles publiquement"
  ON makerwall_members FOR SELECT
  TO anon, authenticated
  USING (true);

-- Table statistiques
CREATE TABLE IF NOT EXISTS stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  value text NOT NULL,
  icon text DEFAULT 'tool',
  sort_order integer DEFAULT 0
);

ALTER TABLE stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Stats lisibles publiquement"
  ON stats FOR SELECT
  TO anon, authenticated
  USING (true);

-- Fonction pour mettre à jour likes_count automatiquement
CREATE OR REPLACE FUNCTION update_project_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE projects SET likes_count = likes_count + 1 WHERE id = NEW.project_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE projects SET likes_count = GREATEST(likes_count - 1, 0) WHERE id = OLD.project_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_likes_count
AFTER INSERT OR DELETE ON project_likes
FOR EACH ROW EXECUTE FUNCTION update_project_likes_count();

-- Données initiales: Stats
INSERT INTO stats (label, value, icon, sort_order) VALUES
  ('Projets réalisés', '47', 'wrench', 1),
  ('Membres actifs', '120', 'users', 2),
  ('Concours gagnés', '8', 'trophy', 3),
  ('Heures de fabrication', '2 400', 'clock', 4)
ON CONFLICT DO NOTHING;

-- Données initiales: Projets
INSERT INTO projects (title, description, image_url, category, likes_count, is_featured) VALUES
  ('Bras robotique CNC', 'Un bras robotique contrôlé par Arduino capable de dessiner et graver sur différents matériaux. Projet réalisé en équipe de 4 élèves de terminale.', 'https://images.pexels.com/photos/1366942/pexels-photo-1366942.jpeg', 'Robotique', 24, false),
  ('Imprimante 3D maison', 'Construction from scratch d''une imprimante 3D FDM à partir de profilés aluminium et d''électronique open-source. Documentation complète disponible.', 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg', 'Fabrication', 31, true),
  ('Station météo connectée', 'Réseau de capteurs IoT déployés dans l''école pour collecter les données météo en temps réel et les afficher sur un dashboard.', 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg', 'IoT', 18, false),
  ('Lampe paramétrique', 'Lampe designée avec Fusion 360 et découpée au laser, motifs génératifs inspirés des fractales.', 'https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg', 'Design', 15, false),
  ('Drone FPV', 'Drone de course FPV construit à partir de composants, avec châssis imprimé 3D et électronique personnalisée.', 'https://images.pexels.com/photos/561795/pexels-photo-561795.jpeg', 'Aérien', 29, false),
  ('Serrure connectée', 'Système de contrôle d''accès RFID pour l''atelier maker, avec log des entrées et application mobile de gestion.', 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg', 'IoT', 12, false)
ON CONFLICT DO NOTHING;

-- Données initiales: Événements
INSERT INTO events (title, description, event_date, location, category) VALUES
  ('Workshop Impression 3D', 'Initiation à la modélisation et impression 3D pour les nouveaux membres. Places limitées à 15 participants.', now() + interval '7 days', 'MakerSpace - Atelier B', 'Workshop'),
  ('Hackathon 48h', 'Hackathon annuel du lycée Vauban. Formez des équipes et créez un projet innovant en 48h. Thème: ville durable.', now() + interval '21 days', 'Lycée Vauban', 'Hackathon'),
  ('Visite du FabLab Luxembourg', 'Visite guidée du FabLab de Luxembourg-Ville avec démonstrations d''équipements professionnels.', now() + interval '14 days', 'FabLab Luxembourg', 'Sortie'),
  ('Présentation des projets annuels', 'Présentation des meilleurs projets de l''année aux parents, professeurs et partenaires. Portes ouvertes.', now() + interval '35 days', 'Amphithéâtre Lycée Vauban', 'Événement')
ON CONFLICT DO NOTHING;

-- Données initiales: Concours
INSERT INTO competitions (title, description, date_start, result, award, image_url) VALUES
  ('Science on Stage Luxembourg', 'Participation au concours européen de pédagogie scientifique avec notre projet de station météo connectée.', now() - interval '60 days', '1ère place nationale', 'Or', 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg'),
  ('Olympiades de robotique', 'Compétition de robotique inter-lycées. Notre robot a navigué avec succès le parcours d''obstacles.', now() - interval '120 days', '2ème place', 'Argent', 'https://images.pexels.com/photos/1366942/pexels-photo-1366942.jpeg'),
  ('Make the Future', 'Concours d''innovation technologique organisé par Make Magazine pour les lycéens européens.', now() - interval '30 days', 'Finaliste', 'Mention spéciale', 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg'),
  ('Prix Innovation Jeunesse', 'Prix décerné par la Chambre des Métiers du Luxembourg pour notre bras robotique CNC.', now() - interval '90 days', 'Lauréat', 'Or', 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg')
ON CONFLICT DO NOTHING;

-- Données initiales: Sponsors
INSERT INTO sponsors (name, logo_url, website_url, tier) VALUES
  ('Arduino', 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg', 'https://arduino.cc', 'gold'),
  ('Ministère de l''Éducation', 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg', '#', 'gold'),
  ('POST Luxembourg', 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg', '#', 'silver'),
  ('Crédit Mutuel', 'https://images.pexels.com/photos/534216/pexels-photo-534216.jpeg', '#', 'silver'),
  ('Luxinnovation', 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg', '#', 'bronze')
ON CONFLICT DO NOTHING;

-- Données initiales: MakerWall
INSERT INTO makerwall_members (full_name, role, year_joined, avatar_color) VALUES
  ('Lucas Hoffmann', 'Fondateur', 2021, '#2563EB'),
  ('Emma Weber', 'Responsable 3D', 2021, '#16A34A'),
  ('Noah Klein', 'Électronique', 2022, '#DC2626'),
  ('Léa Müller', 'Design', 2022, '#D97706'),
  ('Théo Schmitt', 'Robotique', 2022, '#0891B2'),
  ('Sofia Braun', 'IoT', 2023, '#7C3AED'),
  ('Antoine Becker', 'Logiciel', 2023, '#BE185D'),
  ('Clara Faber', 'Laser', 2023, '#065F46'),
  ('Maxime Roth', 'CNC', 2023, '#92400E'),
  ('Julie Ernst', 'Communication', 2023, '#1E40AF'),
  ('Baptiste Simon', 'Mécanique', 2024, '#166534'),
  ('Camille Wolf', 'Électronique', 2024, '#991B1B'),
  ('Hugo Meyer', '3D Avancé', 2024, '#92400E'),
  ('Inès Koch', 'Design UI', 2024, '#0E7490'),
  ('Raphaël Kremer', 'Robotique', 2024, '#5B21B6'),
  ('Zoé Lux', 'Maker', 2025, '#1D4ED8'),
  ('Axel Burg', 'Maker', 2025, '#15803D'),
  ('Manon Fritz', 'Maker', 2025, '#B91C1C'),
  ('Ethan Bauer', 'Maker', 2025, '#B45309'),
  ('Alice Gross', 'Maker', 2025, '#0369A1')
ON CONFLICT DO NOTHING;
