# Colas — extraccion

## Enunciado y objetivo

Extraer y mostrar el primero de una cola existente.

**Objetivo:** Extraer y mostrar el primero de una cola existente.

## Supuestos y variables

↑C y ↑U señalan el primero y el último. Desconectar el nodo no libera su memoria.

**Función de las variables:** `↑C` y `↑U` son los extremos; `↑P` conserva el nodo extraído.

Los nodos de cola tienen `dato` y `PS`, salvo cuando se indiquen otros campos. Los punteros a estructuras existentes se inicializan con sus referencias actuales. La notación de punteros y `New(COLA)` es didáctica: adaptala si la profesora indica otra. Desconectar un nodo y liberar su memoria son acciones distintas; no se inventa una operación de liberación.

## Cómo dibujar el diagrama completo

Dibujá `Inicio` en un óvalo y, debajo, un único rectángulo inicial con todas las asignaciones del primer bloque. Continuá siguiendo los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama sin operaciones saltea los bloques de la otra.

- **Rectángulo:** `↑C ← primero de la cola existente`; `↑U ← último de la cola existente`; `↑P ← NIL`.
- **Rombo IF:** `↑C <> NIL`.
  - **No (izquierda):**
    - **Documento de salida:** `“Cola vacía”`.
  - **Sí (derecha):**
    - **Rectángulo:** `↑P ← ↑C`; `↑C ← ↑C.PS`.
    - **Rombo IF:** `↑C = NIL`.
      - **No (izquierda):** va directamente a la unión.
      - **Sí (derecha):**
        - **Rectángulo:** `↑U ← NIL`.
      - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
    - **Documento de salida:** `↑P.dato`.
    - **Rectángulo:** `↑P.PS ← NIL`.
  - Uní ambas ramas físicamente por debajo de sus bloques y continuá.

Conectá la salida del último bloque a un único óvalo `Fin`. Los números de la explicación identifican ejercicios; solo los círculos indicados abajo son conectores dibujados.

## Conectores reales

No hay conectores numerados.

## Ejemplo paso a paso

Partimos de esta cola. En una cola **se saca por adelante** (el primero que entró).

```text
↑C → [10] → [20] → NIL
              ▲
              ↑U
```

**Paso 1 — ¿Hay algo?** `↑C <> NIL` es Sí.

**Paso 2 — Sacar el primero.** `↑P ← ↑C` guarda el nodo que sale; `↑C ← ↑C.PS` adelanta el primero al 20.

```text
↑P → [10] ─┐
           ▼
     ↑C → [20] → NIL
            ▲
            ↑U
```

**Paso 3 — ¿Quedó vacía?** `↑C = NIL` es No: ↑U no cambia.

**Paso 4 — Mostrar y desconectar.** Se muestra **10** y `↑P.PS ← NIL`.

```text
↑C → [20] → NIL
       ▲
       ↑U
↑P → [10] → NIL     (extraído)
```

**Un solo nodo:** al hacer `↑C ← ↑C.PS`, ↑C queda en NIL. Como `↑C = NIL` es Sí, también `↑U ← NIL`; si no, ↑U seguiría apuntando a un nodo que ya salió.

**Cola vacía:** se muestra "Cola vacía" y no se toca nada.

[Ver diagrama SVG](extraccion.svg) · [Ver diagrama PNG](extraccion.png)
