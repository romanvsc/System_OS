# Colas — insercion

## Enunciado y objetivo

Insertar al final de una cola existente.

**Objetivo:** Insertar al final de una cola existente.

## Supuestos y variables

↑C señala la cabeza de la cola. No hay puntero al último: para insertar, ↑A arranca en ↑C y avanza hasta el nodo cuyo `PS` es `NIL`. La cola puede estar vacía.

**Función de las variables:** `↑C` es la cabeza; `↑A` recorre hasta el último; `↑M` es el auxiliar con el que se pide espacio para el nodo nuevo; `DATO` es el valor ingresado.

Los nodos de cola tienen `dato` y `PS`, salvo cuando se indiquen otros campos. Los punteros a estructuras existentes se inicializan con sus referencias actuales. La notación de punteros y `New(COLA)` es didáctica: adaptala si la profesora indica otra. Desconectar un nodo y liberar su memoria son acciones distintas; no se inventa una operación de liberación.

## Cómo dibujar el diagrama completo

Dibujá `Inicio` en un óvalo y, debajo, un único rectángulo inicial con todas las asignaciones del primer bloque. Continuá siguiendo los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama sin operaciones saltea los bloques de la otra.

- **Rectángulo:** `↑C ← primero de la cola existente`; `↑A ← ↑C`; `↑M ← ↑A`; `DATO ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **Rombo IF:** `↑C <> NIL`.
  - **No (izquierda):** va directamente a la unión.
  - **Sí (derecha):**
    - **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `↑A.PS <> NIL`. Por **Sí**, a la derecha, ejecutá:
      - **Rectángulo:** `↑A ← ↑A.PS`.
      - Al terminar, el segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.
  - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
- **Rectángulo:** `↑M ← New(COLA)`.
- **Rombo IF:** `↑M <> NIL`.
  - **No (izquierda):**
    - **Documento de salida:** `“No hay lugar”`.
  - **Sí (derecha):**
    - **Rectángulo:** `↑M.dato ← DATO`; `↑M.PS ← NIL`.
    - **Rombo IF:** `↑C = NIL`.
      - **No (izquierda):**
        - **Rectángulo:** `↑A.PS ← ↑M`.
      - **Sí (derecha):**
        - **Rectángulo:** `↑C ← ↑M`.
      - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
    - **Rectángulo:** `↑A ← ↑M`.
  - Uní ambas ramas físicamente por debajo de sus bloques y continuá.

Conectá la salida del último bloque a un único óvalo `Fin`. Los números de la explicación identifican ejercicios; solo los círculos indicados abajo son conectores dibujados.

## Conectores reales

- Círculo 1: vuelve justo antes del rombo `↑A.PS <> NIL`.

## Ejemplo paso a paso

Partimos de esta cola y se ingresa `DATO = 30`. En una cola **se inserta por el final**.

```text
↑C → [10] → [20] → NIL
```

**Paso 1 — Rectángulo inicial.** `↑A ← ↑C` y `↑M ← ↑A`: los tres punteros arrancan en la cabeza.

```text
↑C → [10] → [20] → NIL
       ▲
       ↑A ↑M
```

**Paso 2 — Llegar al último (círculo 1).** La cola no está vacía. Mientras `↑A.PS <> NIL`, ↑A avanza. Se pregunta por el **siguiente** para que ↑A se detenga sobre el último y no se pase a NIL.

```text
↑C → [10] → [20] → NIL
              ▲
              ↑A      ↑A.PS = NIL → se detiene
```

**Paso 3 — Pedir espacio.** `↑M ← New(COLA)`: ↑M deja de señalar la cabeza y pasa a un nodo nuevo. `↑M <> NIL` es Sí: `↑M.dato ← 30`, `↑M.PS ← NIL`.

```text
↑M → [30] → NIL     (suelto)
```

**Paso 4 — Enganchar.** `↑C = NIL` es No: `↑A.PS ← ↑M`. Después `↑A ← ↑M`: ↑A queda en el nuevo último.

```text
↑C → [10] → [20] → [30] → NIL
                     ▲
                     ↑A ↑M
```

↑C no se mueve: el primero sigue siendo el 10.

**Cola vacía:** ↑C es NIL, así que no se recorre (el IF del principio saltea el ciclo, porque `↑A.PS` no existe). Por **Sí** se hace `↑C ← ↑M` y después `↑A ← ↑M`.

```text
↑C → [30] → NIL
```

**Sin memoria:** `↑M = NIL`: se muestra "No hay lugar" y la cola queda igual.

[Ver diagrama SVG](insercion.svg) · [Ver diagrama PNG](insercion.png)
