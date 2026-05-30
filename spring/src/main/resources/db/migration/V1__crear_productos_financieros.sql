CREATE TABLE productos_financieros (
    id VARCHAR(10) NOT NULL,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(200) NOT NULL,
    logo VARCHAR(500) NOT NULL,
    date_release DATE NOT NULL,
    date_revision DATE NOT NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NULL,
    PRIMARY KEY (id)
);

INSERT INTO productos_financieros (id, name, description, logo, date_release, date_revision, created_at) VALUES
('trj-crd', 'Tarjetas de Credito', 'Tarjeta de consumo bajo modalidad de credito', 'https://placehold.co/96x96?text=TC', CURRENT_DATE + INTERVAL '15' DAY, CURRENT_DATE + INTERVAL '1' YEAR + INTERVAL '15' DAY, CURRENT_TIMESTAMP),
('cta-ah', 'Cuenta de Ahorros', 'Producto financiero para administrar ahorros personales', 'https://placehold.co/96x96?text=CA', CURRENT_DATE + INTERVAL '30' DAY, CURRENT_DATE + INTERVAL '1' YEAR + INTERVAL '30' DAY, CURRENT_TIMESTAMP),
('inv-plz', 'Inversion a Plazo', 'Producto de inversion con rendimiento pactado al vencimiento', 'https://placehold.co/96x96?text=IP', CURRENT_DATE + INTERVAL '45' DAY, CURRENT_DATE + INTERVAL '1' YEAR + INTERVAL '45' DAY, CURRENT_TIMESTAMP);
