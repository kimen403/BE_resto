-- Insert sample restaurant tables
INSERT INTO "RestaurantTable" (code, capacity, "isActive")
VALUES ('T01', 4, true),
    ('T02', 4, true),
    ('T03', 6, true),
    ('T04', 2, true),
    ('T05', 8, true),
    ('T06', 4, true),
    ('T07', 4, true),
    ('T08', 6, true);
-- Insert sample menu categories
INSERT INTO "MenuCategory" (name, "sortOrder")
VALUES ('Appetizers', 1),
    ('Main Course', 2),
    ('Desserts', 3),
    ('Beverages', 4);
-- Insert sample menu items
INSERT INTO "MenuItem" (
        "categoryId",
        name,
        description,
        price,
        "isActive"
    )
VALUES (
        1,
        'Spring Rolls',
        'Fresh spring rolls with vegetables',
        25000.00,
        true
    ),
    (
        1,
        'Chicken Wings',
        'Crispy chicken wings with special sauce',
        35000.00,
        true
    ),
    (
        2,
        'Nasi Goreng',
        'Indonesian fried rice with chicken',
        45000.00,
        true
    ),
    (
        2,
        'Mie Ayam',
        'Chicken noodle soup',
        40000.00,
        true
    ),
    (
        2,
        'Gado-Gado',
        'Indonesian salad with peanut sauce',
        35000.00,
        true
    ),
    (
        3,
        'Ice Cream',
        'Vanilla ice cream with chocolate sauce',
        20000.00,
        true
    ),
    (
        3,
        'Fruit Salad',
        'Fresh mixed fruit salad',
        25000.00,
        true
    ),
    (4, 'Teh Manis', 'Sweet iced tea', 8000.00, true),
    (4, 'Kopi Hitam', 'Black coffee', 12000.00, true),
    (
        4,
        'Jus Jeruk',
        'Fresh orange juice',
        15000.00,
        true
    );
-- Insert sample users
INSERT INTO "User" ("fullName", role, email, "passwordHash")
VALUES (
        'Admin User',
        'admin',
        'admin@wlmenu.com',
        '$2b$10$DpOCJqcKqCz1nKGYwB8rXO1V5Yc9vLlkB2.w3JzLHjF2nLz4rQeKu'
    ),
    -- password: admin123
    (
        'Chef John',
        'chef',
        'chef@wlmenu.com',
        '$2b$10$DpOCJqcKqCz1nKGYwB8rXO1V5Yc9vLlkB2.w3JzLHjF2nLz4rQeKu'
    ),
    -- password: admin123
    (
        'Waiter Anna',
        'waiter',
        'waiter@wlmenu.com',
        '$2b$10$DpOCJqcKqCz1nKGYwB8rXO1V5Yc9vLlkB2.w3JzLHjF2nLz4rQeKu'
    );
-- password: admin123