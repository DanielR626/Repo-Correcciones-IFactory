-- =====================================================
-- MAINTENANCE MANAGEMENT SYSTEM - DATABASE SCHEMA
-- All tables and columns in ENGLISH
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- TABLE: persons
-- Base table for all human entities (clients, technicians)
-- =====================================================
CREATE TABLE IF NOT EXISTS persons (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    document_number VARCHAR(50) UNIQUE NOT NULL,
    document_type VARCHAR(20) NOT NULL,
    phone VARCHAR(20),
    address VARCHAR(200),
    email VARCHAR(150) UNIQUE NOT NULL,
    person_type VARCHAR(20) NOT NULL, -- 'client', 'technician', 'admin', etc.
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- TABLE: clients
-- Client information (references persons)
-- =====================================================
CREATE TABLE IF NOT EXISTS clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id INTEGER NOT NULL REFERENCES persons(id) ON DELETE CASCADE,
    client_code VARCHAR(50) UNIQUE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'active', -- 'active', 'inactive', 'suspended'
    observations TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- TABLE: technicians
-- Technician information (references persons)
-- =====================================================
CREATE TABLE IF NOT EXISTS technicians (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    person_id INTEGER NOT NULL REFERENCES persons(id) ON DELETE CASCADE,
    specialty VARCHAR(100) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'available', -- 'available', 'busy', 'on_leave', 'inactive'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- TABLE: maintenance_orders
-- Main table for maintenance work orders
-- =====================================================
CREATE TABLE IF NOT EXISTS maintenance_orders (
    id SERIAL PRIMARY KEY,
    client_id UUID NOT NULL REFERENCES clients(id) ON DELETE RESTRICT,
    technician_id UUID REFERENCES technicians(id) ON DELETE SET NULL,
    equipment_type VARCHAR(100) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    serial_number VARCHAR(100) NOT NULL,
    failure_description TEXT NOT NULL,
    state VARCHAR(30) NOT NULL DEFAULT 'received', -- 'received', 'in_progress', 'waiting_parts', 'completed', 'delivered', 'cancelled'
    priority VARCHAR(20) NOT NULL DEFAULT 'normal', -- 'low', 'normal', 'high', 'urgent'
    received_at TIMESTAMP,
    assigned_at TIMESTAMP,
    estimated_delivery_at TIMESTAMP,
    delivered_at TIMESTAMP,
    observations TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- TABLE: quotes
-- Quotes/budgets for maintenance orders
-- =====================================================
CREATE TABLE IF NOT EXISTS quotes (
    id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES maintenance_orders(id) ON DELETE CASCADE,
    quote_number VARCHAR(50) UNIQUE NOT NULL,
    details JSONB NOT NULL, -- Array of items: [{ item: string, quantity: number, price: number }]
    subtotal DECIMAL(12,2) NOT NULL,
    vat DECIMAL(12,2) NOT NULL,
    total DECIMAL(12,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending', -- 'pending', 'approved', 'rejected', 'expired'
    generated_at TIMESTAMP,
    responded_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- INDEXES for better query performance
-- =====================================================

-- Persons indexes
CREATE INDEX idx_persons_email ON persons(email);
CREATE INDEX idx_persons_document_number ON persons(document_number);
CREATE INDEX idx_persons_person_type ON persons(person_type);

-- Clients indexes
CREATE INDEX idx_clients_person_id ON clients(person_id);
CREATE INDEX idx_clients_client_code ON clients(client_code);
CREATE INDEX idx_clients_status ON clients(status);

-- Technicians indexes
CREATE INDEX idx_technicians_person_id ON technicians(person_id);
CREATE INDEX idx_technicians_status ON technicians(status);

-- Maintenance Orders indexes
CREATE INDEX idx_maintenance_orders_client_id ON maintenance_orders(client_id);
CREATE INDEX idx_maintenance_orders_technician_id ON maintenance_orders(technician_id);
CREATE INDEX idx_maintenance_orders_state ON maintenance_orders(state);
CREATE INDEX idx_maintenance_orders_priority ON maintenance_orders(priority);
CREATE INDEX idx_maintenance_orders_created_at ON maintenance_orders(created_at);

-- Quotes indexes
CREATE INDEX idx_quotes_order_id ON quotes(order_id);
CREATE INDEX idx_quotes_quote_number ON quotes(quote_number);
CREATE INDEX idx_quotes_status ON quotes(status);

-- =====================================================
-- TRIGGERS for updated_at timestamps
-- =====================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_persons_updated_at BEFORE UPDATE ON persons
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_clients_updated_at BEFORE UPDATE ON clients
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_technicians_updated_at BEFORE UPDATE ON technicians
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_maintenance_orders_updated_at BEFORE UPDATE ON maintenance_orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_quotes_updated_at BEFORE UPDATE ON quotes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- SAMPLE DATA (Optional - for testing)
-- =====================================================

-- Insert sample persons
INSERT INTO persons (name, document_number, document_type, phone, address, email, person_type) VALUES
('John Doe', '12345678', 'DNI', '+1234567890', '123 Main St', 'john.doe@example.com', 'client'),
('Jane Smith', '87654321', 'DNI', '+0987654321', '456 Oak Ave', 'jane.smith@example.com', 'technician'),
('Bob Johnson', '11223344', 'DNI', '+1122334455', '789 Pine Rd', 'bob.johnson@example.com', 'client');

-- Insert sample clients
INSERT INTO clients (person_id, client_code, status) VALUES
((SELECT id FROM persons WHERE email = 'john.doe@example.com'), 'CLI-001', 'active'),
((SELECT id FROM persons WHERE email = 'bob.johnson@example.com'), 'CLI-002', 'active');

-- Insert sample technicians
INSERT INTO technicians (person_id, specialty, status) VALUES
((SELECT id FROM persons WHERE email = 'jane.smith@example.com'), 'Electronics', 'available');

-- =====================================================
-- COMMENTS
-- =====================================================

COMMENT ON TABLE persons IS 'Base table for all human entities in the system';
COMMENT ON TABLE clients IS 'Client information referencing persons table';
COMMENT ON TABLE technicians IS 'Technician information referencing persons table';
COMMENT ON TABLE maintenance_orders IS 'Work orders for equipment maintenance';
COMMENT ON TABLE quotes IS 'Quotes/budgets for maintenance orders';
