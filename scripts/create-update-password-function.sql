-- Crear función para actualizar la contraseña del administrador
CREATE OR REPLACE FUNCTION update_admin_password(admin_email TEXT, new_password TEXT)
RETURNS void AS $$
BEGIN
  UPDATE usuarios
  SET password = new_password
  WHERE email = admin_email AND role = 'admin';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
