-- Crear tabla whitelist si no existe
CREATE TABLE IF NOT EXISTS whitelist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('cliente', 'disenador', 'admin')),
  used BOOLEAN DEFAULT FALSE,
  invited_by VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(email, role)
);

-- Añadir algunos emails de prueba a la whitelist
INSERT INTO whitelist (email, role, used, invited_by)
VALUES 
  ('cliente@ejemplo.com', 'cliente', false, 'system'),
  ('disenador@ejemplo.com', 'disenador', false, 'system'),
  ('admin@arttendesign.com', 'admin', false, 'system')
ON CONFLICT (email, role) DO NOTHING;

-- Crear índice para búsquedas rápidas
CREATE INDEX IF NOT EXISTS idx_whitelist_email ON whitelist(email);
CREATE INDEX IF NOT EXISTS idx_whitelist_role ON whitelist(role);
