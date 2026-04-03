# Gastropolis Frontend

Proyecto Angular 21 con arquitectura hexagonal para la plataforma Gastropolis.

## Instalación y ejecución

```bash
npm install
npm start        # ng serve → http://localhost:4200
npm test         # jest
npm run build    # ng build
npm run lint     # eslint src
```

## Cuentas de prueba (configurar en los microservicios)
- ADMINISTRADOR: admin@gastropolis.com
- PROPIETARIO: owner@gastropolis.com
- EMPLEADO: employee@gastropolis.com
- CLIENTE: Registrarse en /register

## Microservicios necesarios
- ms-usuarios: http://localhost:8083
- ms-plazoleta: http://localhost:8082
- ms-trazabilidad: http://localhost:8084
