ALTER TABLE accommodations ADD COLUMN available_rooms INTEGER NOT NULL DEFAULT 0;
UPDATE accommodations SET available_rooms = num_rooms;
