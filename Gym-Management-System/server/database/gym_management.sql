-- =============================================================
-- Gym Management System Database Schema
-- Database Name: gym_management
-- MySQL Version: 8.x
-- =============================================================

CREATE DATABASE IF NOT EXISTS gym_management
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE gym_management;

-- =============================================================
-- 1. admins
-- =============================================================
CREATE TABLE IF NOT EXISTS admins (
    admin_id INT NOT NULL AUTO_INCREMENT,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (admin_id)
) ENGINE=InnoDB;

-- =============================================================
-- 2. trainers
-- =============================================================
CREATE TABLE IF NOT EXISTS trainers (
    trainer_id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(150) NOT NULL,
    specialization VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    salary DECIMAL(10,2) NOT NULL,
    joining_date DATE NOT NULL,
    PRIMARY KEY (trainer_id)
) ENGINE=InnoDB;

-- =============================================================
-- 3. memberships
-- =============================================================
CREATE TABLE IF NOT EXISTS memberships (
    membership_id INT NOT NULL AUTO_INCREMENT,
    membership_name VARCHAR(100) NOT NULL,
    duration INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (membership_id)
) ENGINE=InnoDB;

-- =============================================================
-- 4. members
-- One membership can have many members
-- One trainer can have many members
-- =============================================================
CREATE TABLE IF NOT EXISTS members (
    member_id INT NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(150) NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    address TEXT NOT NULL,
    date_of_birth DATE NOT NULL,
    join_date DATE NOT NULL,
    membership_id INT NOT NULL,
    trainer_id INT NOT NULL,
    status ENUM('Active', 'Inactive', 'Pending') NOT NULL DEFAULT 'Active',
    PRIMARY KEY (member_id),
    CONSTRAINT fk_members_membership
        FOREIGN KEY (membership_id) REFERENCES memberships(membership_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT fk_members_trainer
        FOREIGN KEY (trainer_id) REFERENCES trainers(trainer_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    INDEX idx_members_membership_id (membership_id),
    INDEX idx_members_trainer_id (trainer_id),
    INDEX idx_members_status (status)
) ENGINE=InnoDB;

-- =============================================================
-- 5. payments
-- One member can have many payments
-- =============================================================
CREATE TABLE IF NOT EXISTS payments (
    payment_id INT NOT NULL AUTO_INCREMENT,
    member_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method ENUM('Cash', 'Card', 'Bank Transfer', 'Online') NOT NULL,
    payment_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Paid', 'Pending', 'Failed') NOT NULL DEFAULT 'Paid',
    PRIMARY KEY (payment_id),
    CONSTRAINT fk_payments_member
        FOREIGN KEY (member_id) REFERENCES members(member_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    INDEX idx_payments_member_id (member_id),
    INDEX idx_payments_status (status)
) ENGINE=InnoDB;

-- =============================================================
-- 6. workout_schedules
-- One member can have many workout schedules
-- One trainer can have many workout schedules
-- =============================================================
CREATE TABLE IF NOT EXISTS workout_schedules (
    schedule_id INT NOT NULL AUTO_INCREMENT,
    member_id INT NOT NULL,
    trainer_id INT NOT NULL,
    exercise_name VARCHAR(150) NOT NULL,
    day VARCHAR(20) NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    PRIMARY KEY (schedule_id),
    CONSTRAINT fk_workout_member
        FOREIGN KEY (member_id) REFERENCES members(member_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    CONSTRAINT fk_workout_trainer
        FOREIGN KEY (trainer_id) REFERENCES trainers(trainer_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    INDEX idx_workout_member_id (member_id),
    INDEX idx_workout_trainer_id (trainer_id),
    INDEX idx_workout_day (day)
) ENGINE=InnoDB;

-- =============================================================
-- Optional sample data (safe to keep commented for production start)
-- =============================================================

-- INSERT INTO admins (username, email, password)
-- VALUES ('admin', 'admin@gym.com', '$2b$10$examplehash');

-- =============================================================
-- Notes
-- =============================================================
-- 1. All foreign key relationships are enforced by MySQL InnoDB.
-- 2. The schema is prepared for MVC REST API development.
-- 3. You can use this file in MySQL Workbench or run it through the MySQL CLI.
