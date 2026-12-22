# Simulador de Créditos Personales

Aplicación web para simular un crédito de consumo con amortización francesa, guardar la simulación y consultar el histórico.

**Stack:** Angular 21, Java 17+ con Spring Boot 3 y PostgreSQL.

## Prerrequisitos

- Node.js 22.12 o superior
- JDK 17 o superior
- Maven 3.9 o superior
- PostgreSQL (probado con la versión 17)

## 1. Base de datos

Crear una base llamada `creditos` (desde pgAdmin o con `psql`):

```sql
CREATE DATABASE creditos;
```

La tabla `simulations` se crea al iniciar el backend. El script equivalente está en `backend/db/schema.sql`.

La conexión se configura en `backend/src/main/resources/application.yml`. El usuario y la clave se leen de las variables `DB_USER` y `DB_PASSWORD` (por defecto, `postgres`).

## 2. Backend (puerto 8080)

PowerShell:

```powershell
cd backend
$env:DB_PASSWORD='tu_clave'
mvn spring-boot:run
```

En Linux o macOS: `DB_PASSWORD=tu_clave mvn spring-boot:run`

## 3. Frontend (puerto 4200)

En otra terminal:

```bash
cd frontend
npm install
npm start
```

Abrir http://localhost:4200

## API

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/simulations/calculate` | Calcula el plan de pagos sin guardar |
| POST | `/api/simulations` | Guarda una simulación |
| GET | `/api/simulations?clientName=&from=&to=` | Lista con filtros por nombre y fechas (`AAAA-MM-DD`) |
| GET | `/api/simulations/{id}` | Consulta una simulación |
| PUT | `/api/simulations/{id}` | Actualiza una simulación |
| DELETE | `/api/simulations/{id}` | Elimina una simulación |

## Decisiones de cálculo

- La tasa ingresada es **efectiva anual**. La tasa mensual es `(1 + EA)^(1/12) - 1`, no `EA / 12`.
- Para 20.000.000 al 18% EA y 36 meses, la cuota es 709.735,61. El JSON de ejemplo del enunciado (723.500) se aproxima al resultado de usar `EA / 12`.
- El backend recalcula la cuota y los totales; no confía en los valores enviados por el cliente.
- La última cuota absorbe las diferencias de redondeo para que el saldo termine en 0.

## Estructura

- `backend/`: capas controller, service, repository, dto, entity y manejo de excepciones.
- `frontend/`: componentes de simulación, tabla de amortización, histórico y servicio HTTP.
