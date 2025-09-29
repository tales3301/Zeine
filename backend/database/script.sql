SELECT * FROM doctors ORDER BY id;
SELECT COUNT(*) as total_medicos FROM doctors;
SELECT 
    c.name as categoria,
    COUNT(d.id) as quantidade
FROM categories c
LEFT JOIN doctors d ON c.id = d.category_id
GROUP BY c.id, c.name
ORDER BY c.id;