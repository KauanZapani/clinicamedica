-- ============================================================
-- Clínica de Cirurgia Plástica — Schema do Banco de Dados
-- ============================================================

-- Tabela de Clientes
CREATE TABLE IF NOT EXISTS clients (
  id          SERIAL PRIMARY KEY,
  name        TEXT    NOT NULL,
  email       TEXT    NOT NULL,
  phone       TEXT    NOT NULL,
  cpf         TEXT    NOT NULL UNIQUE,
  birth_date  TEXT,
  address     TEXT,
  notes       TEXT,
  created_at  TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Tabela de Serviços
CREATE TABLE IF NOT EXISTS services (
  id                SERIAL PRIMARY KEY,
  name              TEXT             NOT NULL,
  description       TEXT             NOT NULL,
  price             NUMERIC(10, 2)   NOT NULL,
  duration_minutes  INTEGER          NOT NULL,
  category          TEXT             NOT NULL,
  active            BOOLEAN          DEFAULT TRUE NOT NULL
);

-- Tabela de Agendamentos
CREATE TABLE IF NOT EXISTS appointments (
  id            SERIAL PRIMARY KEY,
  client_id     INTEGER   NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  service_id    INTEGER   NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  scheduled_at  TIMESTAMP NOT NULL,
  status        TEXT      NOT NULL DEFAULT 'pendente',
  notes         TEXT,
  created_at    TIMESTAMP DEFAULT NOW() NOT NULL
);

-- ============================================================
-- Dados de Exemplo
-- ============================================================

INSERT INTO clients (name, email, phone, cpf, birth_date, address, notes) VALUES
  ('Ana Beatriz Santos',   'ana.santos@email.com',      '(11) 99999-1111', '123.456.789-00', '1985-03-15', 'Rua das Flores, 123 - São Paulo, SP',     'Paciente de longa data'),
  ('Carlos Eduardo Lima',  'carlos.lima@email.com',     '(11) 98888-2222', '234.567.890-11', '1990-07-22', 'Av. Paulista, 456 - São Paulo, SP',        'Interesse em rinoplastia'),
  ('Fernanda Oliveira',    'fernanda.oliveira@email.com','(21) 97777-3333', '345.678.901-22', '1978-11-08', 'Rua Copacabana, 789 - Rio de Janeiro, RJ', NULL),
  ('Roberto Machado',      'roberto.machado@email.com', '(11) 96666-4444', '456.789.012-33', '1965-05-30', 'Rua Augusta, 321 - São Paulo, SP',         'Retornar para avaliação'),
  ('Juliana Costa',        'juliana.costa@email.com',   '(51) 95555-5555', '567.890.123-44', '1992-09-14', 'Av. Ipiranga, 654 - Porto Alegre, RS',     NULL)
ON CONFLICT (cpf) DO NOTHING;

INSERT INTO services (name, description, price, duration_minutes, category, active) VALUES
  ('Rinoplastia',                   'Cirurgia de remodelação do nariz',                         12000.00, 180, 'Cirurgia Facial',              TRUE),
  ('Lipoaspiração',                 'Remoção cirúrgica de gordura localizada',                   8500.00, 150, 'Cirurgia Corporal',            TRUE),
  ('Abdominoplastia',               'Retirada de excesso de pele do abdômen',                    9800.00, 210, 'Cirurgia Corporal',            TRUE),
  ('Blefaroplastia',                'Cirurgia de rejuvenescimento das pálpebras',                 6500.00,  90, 'Cirurgia Facial',              TRUE),
  ('Mamoplastia de Aumento',        'Aumento de volume das mamas com implante',                 11000.00, 150, 'Cirurgia Mamária',             TRUE),
  ('Mamoplastia Redutora',          'Redução e remodelação das mamas',                          10500.00, 180, 'Cirurgia Mamária',             TRUE),
  ('Lifting Facial',                'Rejuvenescimento facial com tração dos tecidos',            15000.00, 240, 'Cirurgia Facial',              TRUE),
  ('Consulta de Avaliação',         'Consulta inicial para planejamento cirúrgico',                350.00,  60, 'Consultas',                   TRUE),
  ('Revisão Pós-Operatória',        'Consulta de acompanhamento pós-cirúrgico',                   200.00,  30, 'Consultas',                   TRUE),
  ('Toxina Botulínica (Botox)',     'Aplicação de botox para redução de rugas',                  1200.00,  30, 'Procedimentos Não Cirúrgicos', TRUE);
