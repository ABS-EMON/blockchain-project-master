CREATE DATABASE IF NOT EXISTS authenticity_products;

USE authenticity_products;

CREATE TABLE IF NOT EXISTS blockchain_products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(255),
    description TEXT,
    category VARCHAR(100),
    brand VARCHAR(100),
    price DECIMAL(10, 2),
    weight VARCHAR(50),
    product_img VARCHAR(255),
    origin VARCHAR(100),
    barcode TEXT,
    serial_number VARCHAR(100) UNIQUE,
    sell_status ENUM('available', 'sold') DEFAULT 'available',
    manufacturing_date DATE,
    expiration_date DATE,
    vendor_name VARCHAR(100) DEFAULT 'vendor name',
    vendor_code VARCHAR(100) DEFAULT 'vendor code',
    vendor_address VARCHAR(255) DEFAULT 'vendor address',
    vendor_phone VARCHAR(20) DEFAULT 'contact number',
    compliance_certificate VARCHAR(255) DEFAULT 'compliance certificate',
    safety_info VARCHAR(255) DEFAULT 'safety info',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
