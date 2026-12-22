# Backend - Simulador de créditos

Requisitos: Java 17+, Maven 3.9+, PostgreSQL.

1. Crear la base: `createdb -U postgres creditos`
2. Si tu usuario o clave no son `postgres`, definir `DB_USER` y `DB_PASSWORD`.
3. Ejecutar: `mvn spring-boot:run` (http://localhost:8080)

Prueba:

    curl -X POST http://localhost:8080/api/simulations -H "Content-Type: application/json" -d '{"clientName":"Juan Pérez","loanAmount":20000000,"interestRate":18,"termMonths":36}'

Nota: la tasa es efectiva anual; la mensual es (1 + EA)^(1/12) - 1.
