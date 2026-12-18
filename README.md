# Pica Boricua v16 — COPIA DE PRUEBA (Fase 3)

Copia temporal de la v16 de Pica Boricua para probarla en el iPhone de René
antes de cualquier publicación real. **No es el sitio de producción**
(ese sigue siendo https://picaboricua.com/, v15.3).

Regenerada el 2026-12-18 desde la v16 **rehecha por la decisión E1**
(el cliente ya no invoca el cierre de semana del torneo en ninguna
parte; caché `pica-boricua-v20`).

Difiere de la v16 de trabajo solo en esto:

1. **Torneo sin escrituras:** `submit_points` está bloqueado en el código
   (marcado «COPIA DE PRUEBA»); ningún punto de esta prueba llega a
   Supabase. La tabla del torneo se sigue leyendo. El cierre de semana
   **ya no necesita bloqueo**: la v16 rehecha no lo invoca en ninguna
   parte, ni en producción ni aquí.
2. **GoatCounter neutralizado:** no se carga el script de conteo, para no
   contaminar las métricas reales.
3. **Activos binarios desde producción:** el logo, los sonidos y los iconos
   se cargan desde https://picaboricua.com/ (archivos idénticos, con CORS
   abierto) porque este repo publica solo archivos de texto a través del
   conector de GitHub, que no admite binarios.

Este repo se puede borrar cuando la Fase 3 termine.
