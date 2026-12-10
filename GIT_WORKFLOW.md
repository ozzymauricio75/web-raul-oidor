# Git Workflow – Web Raúl Oidor

**Proyecto:** Sitio web profesional Raúl Oidor  
**Repositorio:** `ozzymauricio75/web-raul-oidor`  
**Rama principal:** `main`  
**Rama de integración:** `develop`

## 1. Objetivo

Establecer un flujo de trabajo controlado para gestionar el código fuente, mantener la trazabilidad de los cambios y proteger la estabilidad del proyecto.

## 2. Estrategia de ramas

- `main`: contiene exclusivamente versiones estables y aprobadas.
- `develop`: rama de integración de cambios.
- `feature/nombre-funcionalidad`: desarrollo de nuevas funcionalidades.
- `fix/nombre-correccion`: corrección de errores.

## 3. Reglas obligatorias

1. Nunca trabajar directamente sobre `main`.
2. No realizar cambios directamente sobre `main` ni `develop` sin autorización.
3. Crear una rama `feature/*` o `fix/*` para cada actividad de desarrollo.
4. Integrar los cambios de funcionalidades en `develop` mediante Pull Request.
5. Integrar cambios de `develop` en `main` únicamente después de la revisión y aprobación de Raúl Oidor.
6. No ejecutar comandos destructivos de Git sin autorización.
7. No sobrescribir cambios existentes ni descartar trabajo sin autorización.
8. Mantener el repositorio sincronizado con GitHub.

## 4. Convenciones de commits

Utilizar mensajes descriptivos siguiendo Conventional Commits:

- `feat:` nueva funcionalidad.
- `fix:` corrección.
- `docs:` documentación.
- `style:` formato y estilos sin cambios funcionales.
- `refactor:` reorganización del código.
- `test:` pruebas.
- `chore:` mantenimiento y configuración.

Ejemplos:

- `docs: add project git workflow`
- `feat: create personal website homepage`
- `fix: correct mobile navigation`

## 5. Pull Requests

Cada Pull Request debe incluir:

- Objetivo del cambio.
- Descripción de los archivos modificados.
- Pruebas realizadas.
- Evidencias de verificación.
- Riesgos o consideraciones pendientes.

## 6. Seguridad

- Nunca subir contraseñas, tokens, claves API ni secretos.
- Utilizar variables de entorno.
- Mantener los archivos `.env` fuera del repositorio.
- Revisar los cambios antes de realizar cualquier commit o push.

## 7. Responsabilidades

**Raúl Oidor:**

- Director del proyecto.
- Aprueba cambios de alcance y decisiones importantes.
- Revisa y autoriza integraciones a `main`.

**OpenCode:**

- Apoya la implementación y verificación.
- Respeta las ramas y convenciones establecidas.
- Documenta decisiones técnicas relevantes.
- No publica versiones estables sin aprobación.

## 8. Restricción de GitHub

El repositorio es privado y actualmente no dispone de aplicación efectiva de reglas automáticas de protección de ramas.

Por tanto, las reglas de este documento constituyen el procedimiento operativo obligatorio del proyecto. No deben considerarse bloqueos técnicos impuestos por GitHub.