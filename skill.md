# Plan de Ejecución: Completar Deber 5

## Fase 1: Configuración de Dependencias UI
- [ ] Instalar dependencias de `tamagui`, `@tamagui/config`, y configurar `babel.config.js`.
- [ ] Configurar el `TamaguiProvider` en `app/_layout.tsx`.
- [ ] Instalar `lottie-react-native` y añadir una animación básica de bienvenida en `LoginPage.tsx`.

## Fase 2: Integración de Google OAuth
- [ ] Instalar `@supabase/auth-ui-react` o el paquete de Google Sign-In adecuado para Expo.
- [ ] Crear la función `signInWithGoogle` en `src/features/auth/model/`.
- [ ] Añadir el botón "Continuar con Google" en `LoginPage.tsx` y probar el flujo de redirección hacia `/home`.

## Fase 3: Desarrollo del CRUD (Trabajos de Integración Curricular)
- [ ] Crear la tabla `trabajos_titulacion` en Supabase SQL Editor con políticas RLS (Row Level Security).
- [ ] Crear el modelo y tipos en `src/entities/trabajo/model/types.ts`.
- [ ] Crear hooks de TanStack Query para el CRUD (`useGetTrabajos`, `useCreateTrabajo`, `useUpdateTrabajo`, `useDeleteTrabajo`) en `src/features/trabajos/model/`.
- [ ] Desarrollar la pantalla del listado de proyectos (leer y eliminar) utilizando `tamagui`.
- [ ] Desarrollar el modal o pantalla para crear/editar registros.

## Fase 4: Perfil y Refactorización
- [ ] Crear `src/features/profile/model/useChangePassword.ts` usando Supabase Auth.
- [ ] Añadir una sección o pantalla de Perfil en la app para ejecutar el cambio de contraseña.
- [ ] Refactorizar componentes compartidos (`Button`, `Input`) para usar `tamagui` si el tiempo lo permite, garantizando un diseño profesional.