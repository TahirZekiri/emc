CREATE VIEW accommodation_summary AS
SELECT a.id,
       a.name,
       a.category,
       a.num_rooms,
       a.available_rooms,
       (h.name || ' ' || h.surname) AS host_full_name,
       c.name                        AS country_name
FROM accommodations a
         JOIN hosts h ON a.host_id = h.id
         JOIN countries c ON h.country_id = c.id;
