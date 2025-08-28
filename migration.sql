DELETE FROM reservas
WHERE data < date('now');
