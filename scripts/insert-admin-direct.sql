-- Insertar un administrador con contraseña "admin123"
-- La contraseña está en texto plano para facilitar el acceso inicial
INSERT INTO usuarios (email, first_name, last_name, password, role)
VALUES (
  'admin@arttendesign.com', 
  'Administrador', 
  'Sistema', 
  'admin123', 
  'admin'
) ON CONFLICT (email) 
DO UPDATE SET password = 'admin123';
