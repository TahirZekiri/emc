INSERT INTO countries (name, continent) VALUES
    ('North Macedonia', 'Europe'),
    ('Serbia',          'Europe'),
    ('Croatia',         'Europe'),
    ('Greece',          'Europe'),
    ('Germany',         'Europe'),
    ('Italy',           'Europe'),
    ('Thailand',        'Asia'),
    ('United States',   'North America');

INSERT INTO hosts (created_at, updated_at, name, surname, country_id) VALUES
    (NOW(), NOW(), 'Aleksandar', 'Petrov',    1),
    (NOW(), NOW(), 'Marija',     'Stojanovic', 2),
    (NOW(), NOW(), 'Ivan',       'Horvat',    3),
    (NOW(), NOW(), 'Elena',      'Papadaki',  4),
    (NOW(), NOW(), 'Klaus',      'Müller',    5);

INSERT INTO accommodations (created_at, updated_at, name, category, condition, is_rented, host_id, num_rooms) VALUES
    (NOW(), NOW(), 'Cozy Room in Skopje Center',  'ROOM',      'GOOD', FALSE, 1, 1),
    (NOW(), NOW(), 'Modern Flat in Novi Sad',      'FLAT',      'GOOD', FALSE, 2, 2),
    (NOW(), NOW(), 'Seaside House in Dubrovnik',   'HOUSE',     'GOOD', TRUE,  3, 4),
    (NOW(), NOW(), 'Athens City Apartment',        'APARTMENT', 'GOOD', FALSE, 4, 3),
    (NOW(), NOW(), 'Munich Boutique Hotel',        'HOTEL',     'GOOD', FALSE, 5, 20),
    (NOW(), NOW(), 'Old Motel on Highway A1',      'MOTEL',     'BAD',  FALSE, 1, 6),
    (NOW(), NOW(), 'Ohrid Lake View Apartment',    'APARTMENT', 'GOOD', FALSE, 1, 2),
    (NOW(), NOW(), 'Dilapidated Rooms in Veles',   'ROOM',      'BAD',  FALSE, 2, 3);
