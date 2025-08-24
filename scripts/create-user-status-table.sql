-- Crear tabla para manejar el estado en línea de los usuarios
CREATE TABLE IF NOT EXISTS user_status (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  online BOOLEAN NOT NULL DEFAULT FALSE,
  last_seen TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  typing_in_project UUID REFERENCES proyectos(id) ON DELETE SET NULL
);

-- Función para actualizar el estado de conexión
CREATE OR REPLACE FUNCTION update_user_status()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE user_status 
  SET last_seen = NOW()
  WHERE user_id = NEW.user_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para actualizar last_seen cuando cambia el estado online
CREATE TRIGGER update_last_seen
AFTER UPDATE OF online ON user_status
FOR EACH ROW
EXECUTE FUNCTION update_user_status();
