# Foris Challenge: Memory Game

Juego de memoria con personajes de Rick & Morty, con autenticación vía JWT.
Monorepo simple con dos proyectos: backend de auth (`auth/`) y frontend del juego (`game/`).

---

## Cómo correr

Requisitos: Node 20+ y npm.

```bash
# 1. Instalar dependencias en root, auth y game
npm run install:all

# 2. Levantar ambos servicios en paralelo
npm run dev
```

Por defecto:

- Backend de auth: `http://localhost:4001`
- Frontend del juego: `http://localhost:5173`

Credenciales: `josafat` / `123456`.

Si necesitas correrlos por separado:

```bash
npm run dev:auth   # solo backend
npm run dev:game   # solo frontend
```

Variables de entorno (ya hay `.env` por defecto):

- `auth/.env` → `PORT`, `JWT_SECRET`
- `game/.env` → `VITE_AUTH_API_URL`

---

## Enfoque de desarrollo

Construí el proyecto en este orden:

1. **Backend de auth**: API REST mínima en Express + JWT, validación con zod.
2. **UI del juego sin auth**: componentes, routing, fetch a Rick & Morty, mecánica de cartas con `useState`.
3. **Login + integración con el backend**: react-hook-form + zod, store de sesión con zustand persistido.
4. **Refactor del juego a máquina de estados** (`useReducer`) cuando la versión con múltiples `useState` empezó a mostrar fricciones (ver más abajo).
5. **Bootstrap de sesión** con `GET /me` para validar el token al cargar la app.

---

## Decisiones técnicas

### Estructura del repo

```
foris-challenge/
├── auth/      → backend Express (JWT)
├── game/      → frontend Vite + React
└── package.json (orquesta ambos con concurrently)
```

Dos proyectos independientes porque tienen ciclos de vida y stacks distintos. `concurrently` en root mantiene la UX de un solo `npm run dev`.

### Backend (`auth/`)

| Decisión | Por qué |
|---|---|
| Express + TypeScript | Stack mínimo, sin frameworks pesados. El alcance es 2 endpoints. |
| JWT firmado con secreto | Stateless, simple de validar. Sin base de datos: usuario hardcodeado. |
| zod para validar payloads | Mismo schema que usaría el frontend (consistencia). |
| `helmet` + `cors` | Defaults razonables aunque no haya datos sensibles. |
| Errores tipados en middleware | `Invalid credentials` → 401, JWT errors → 401, resto → 500. Centralizado en un solo handler. |

Endpoints:

- `POST /login` → `{ username, password }` → `{ token }`
- `GET /me` → header `Authorization: Bearer <token>` → `{ username }`

### Frontend (`game/`)

**Stack:**

| Tecnología | Razón |
|---|---|
| **Vite 8 + React 19 + TypeScript** | DX rápida, HMR instantáneo. React 19 por el compiler. |
| **React Compiler** (babel plugin) | Memoización automática. Quita boilerplate de `useMemo`/`useCallback` en muchos casos. |
| **styled-components** | CSS colocalizado por componente. Los estilos a nivel de componente viven en archivos `*.styled.ts` junto al componente. Solo permanece CSS plano para foundations globales: [reset.css](game/src/reset.css), [main.css](game/src/main.css) (design tokens en CSS variables + box-sizing global) y [App.css](game/src/App.css) (4 líneas del contenedor raíz). |
| **react-router-dom v7** | Routing declarativo estándar. |
| **react-hook-form + zod** | Forms performantes (no re-renders por keystroke) + schema único compartido con el backend conceptualmente. |
| **zustand** (con `persist`) | Store global liviano para sesión. Más simple que Context + reducer cuando el state es trivial. |
| **path aliases (`@/*`)** | Imports legibles, resueltos nativamente por Vite vía `resolve.tsconfigPaths`. |

**Arquitectura por capas** (convención del repo):

```
service  → cliente HTTP puro (fetch, sin React)
facade   → orquesta servicios + estado de UI (custom hooks)
page     → consume facades, render
component → UI sin lógica de negocio
```

Esto mantiene React fuera de la capa de red y permite reemplazar/mockear servicios sin tocar componentes.

**Hooks/abstracciones genéricas:**

- `useServiceCall<Data, Args>` → wrapper genérico para llamadas async. Expone `{ isLoading, error, hasError, call }`. Centraliza el patrón loading/error.
- `useAuthBootstrap` → al cargar la app, si hay token en localStorage llama a `GET /me`. Si responde 401 limpia la sesión; si la red falla deja el token (evita kicks por backend caído).

**Autenticación y persistencia:**

- Token JWT guardado en `localStorage` vía `zustand/persist`. Sobrevive recargas.
- `ProtectedRoute` y `PublicOnlyRoute` son guards mínimos basados en presencia del token.
- La validación real del token se hace **una vez** al cargar la app contra `/me`. El juego en sí no consume endpoints autenticados (solo Rick & Morty pública), así que no hay revalidación continua.

### Máquina de estados del juego (refactor iterativo)

La primera versión del facade del juego (`useGameFacade`) usaba 6 `useState` (`memoryCards`, `visibleCards`, `matchedCardIds`, `isGameStarted`, `isGameStarting`, `turns`). Funcionaba, pero al revisarla aparecieron varios problemas:

1. **Estados imposibles representables**: `isGameStarting && isGameStarted = true` no debería existir, pero el tipo lo permitía.
2. **Transiciones distribuidas**: cada operación (`setup`, `start`) hacía 3–5 `setState` independientes.
3. **`setTimeout` sin cleanup** → React warning latente al desmontar.
4. **Lógica de match dentro de un `useEffect`** con dependencias del array `visibleCards`, difícil de razonar.
5. **Race condition**: doble click en "Jugar" disparaba dos timers concurrentes.

Refactoricé a una FSM con `useReducer`. Estados:

```mermaid
stateDiagram-v2
    [*] --> idle: SETUP
    idle --> revealing: START
    revealing --> playing: REVEAL_COMPLETE (timer 3s)
    playing --> playing: FLIP_CARD / EVALUATE_PAIR
    playing --> finished: EVALUATE_PAIR (matched === total)
    finished --> idle: SETUP
    idle --> idle: SETUP
```

Ventajas concretas:

- Un solo `phase: 'idle' | 'revealing' | 'playing' | 'finished'` reemplaza los 2 booleans.
- Cada acción tiene su guard (`START` solo desde `idle`, `FLIP_CARD` solo desde `playing` y si la carta no está ya volteada/matched, etc.) → race conditions imposibles.
- Los timers viven en dos `useEffect` que escuchan `phase` y `visible.length` y siempre limpian con `clearTimeout` en cleanup.
- El reducer es puro → testeable sin React.
- API pública del hook **no cambió**, los componentes consumidores siguen igual.

### Tooling

- **ESLint** con `typescript-eslint`, `react-hooks` y `react-refresh` (config flat).
- **`eslint-plugin-simple-import-sort`** para mantener el orden de imports consistente: deps externas → `@/*` aliases → relativos → CSS. Auto-corregible con `npm run lint -- --fix`.
- **React Compiler** vía `@vitejs/plugin-react` + `@rolldown/plugin-babel` con `reactCompilerPreset`.

Scripts disponibles en `game/`:

```bash
npm run dev      # vite dev server
npm run build    # tsc -b && vite build
npm run lint     # eslint .
npm run preview  # vite preview del build
```

### Login: manejo de errores

Los mensajes del backend están en inglés (`"Invalid credentials"`, etc.). En la UI no renderizamos `error.message` directamente — derivamos el mensaje del `status`:

- 401 → "Usuario o contraseña incorrectos"
- otros → "No se pudo iniciar sesión. Intenta nuevamente."

Esto evita filtrar strings en inglés al usuario, incluso si el backend cambia sus mensajes.

---

## Fuera de alcance / mejoras

Cosas que dejé fuera deliberadamente para no salir del scope del challenge:

- **Tests**: no agregué Vitest/RTL ni tests del backend. El reducer del juego está aislado de React y sería el primer candidato a testear.
- **Logout en UI**: el flujo de logout existe en el store (`clearSession`), pero no hay botón en `GamePage`.
- **Expiración del JWT**: hoy el backend emite tokens sin `expiresIn`. Para producción agregaría expiración + refresh.
- **Manejo de 401 en runtime**: si el backend invalida el token mientras el usuario juega, no nos enteramos (el juego no hace peticiones autenticadas). Idealmente: interceptor que limpie sesión al primer 401.
- **i18n**: los textos están hardcoded en español.

---

## Estructura del frontend

```
game/src/
├── components/
│   ├── Logo/
│   ├── MemoryCard/
│   ├── ui/            → design system mínimo (Button, Card, TextField, Typography, Paper, Flex)
│   ├── ProtectedRoute.tsx
│   └── PublicOnlyRoute.tsx
├── facades/
│   ├── useAuthFacade.ts
│   ├── useGameFacade.ts          → FSM con useReducer
│   └── useRickAndMortyFacade.ts
├── hooks/
│   ├── useAuthBootstrap.ts
│   └── useServiceCall.ts
├── pages/
│   ├── game/
│   └── login/
├── services/
│   ├── authApi.ts
│   └── rickAndMoryApi.ts
├── stores/
│   └── authStore.ts              → zustand + persist
├── App.tsx
└── main.tsx
```
