-- Script para crear un usuario administrador directamente en la base de datos
-- Este script debe ejecutarse manualmente por los desarrolladores

-- Verificar si la tabla usuarios existe
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'usuarios') THEN
        CREATE TABLE usuarios (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            email VARCHAR(255) UNIQUE NOT NULL,
            first_name VARCHAR(100) NOT NULL,
            last_name VARCHAR(100) NOT NULL,
            password VARCHAR(255) NOT NULL,
            role VARCHAR(20) NOT NULL CHECK (role IN ('cliente', 'disenador', 'admin')),
            specialty VARCHAR(100),
            portfolio VARCHAR(255),
            company VARCHAR(255),
            created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
    END IF;
END
$$;

-- Crear un usuario administrador
-- La contraseña es 'admin123' hasheada con bcrypt
INSERT INTO usuarios (email, first_name, last_name, password, role)
VALUES (
    'admin@arttendesign.com', 
    'Administrador', 
    'ArttenDesign', 
    '$2a$10$XdJo8mVz7U3GS.qUa3KzWeIl/jYVvzIZHMqxT4rxnJUL0YnY3E0Uy', 
    'admin'
)
ON CONFLICT (email) 
DO UPDATE SET 
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    password = EXCLUDED.password;

-- Mensaje de confirmación
DO $$
BEGIN
    RAISE NOTICE 'Usuario administrador creado o actualizado con éxito.';
    RAISE NOTICE 'Email: admin@arttendesign.com';
    RAISE NOTICE 'Contraseña: admin123';
END
$$;
