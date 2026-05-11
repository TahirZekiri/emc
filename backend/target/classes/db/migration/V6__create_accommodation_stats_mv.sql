CREATE MATERIALIZED VIEW accommodation_stats AS
SELECT category,
       COUNT(*)                            AS total_accommodations,
       SUM(num_rooms)                      AS total_rooms,
       ROUND(AVG(num_rooms)::NUMERIC, 2)   AS avg_rooms
FROM accommodations
GROUP BY category;
