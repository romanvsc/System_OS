# Colas — extraccion

## Enunciado y objetivo

Extraer y mostrar el primero de una cola existente.

**Objetivo:** Extraer y mostrar el primero de una cola existente.

## Supuestos y variables

↑C señala la cabeza de la cola; se extrae siempre el primero. No se usa puntero al último.

**Función de las variables:** `↑C` es la cabeza y `↑A` queda señalando el nodo que sale.

Los nodos de cola tienen `dato` y `PS`, salvo cuando se indiquen otros campos. Los punteros a estructuras existentes se inicializan con sus referencias actuales. La notación de punteros y `New(COLA)` es didáctica: adaptala si la profesora indica otra. Desconectar un nodo y liberar su memoria son acciones distintas; no se inventa una operación de liberación.

## Cómo dibujar el diagrama completo

Dibujá `Inicio` en un óvalo y, debajo, un único rectángulo inicial con todas las asignaciones del primer bloque. Continuá siguiendo los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama sin operaciones saltea los bloques de la otra.

- **Rectángulo:** `↑C ← primero de la cola existente`; `↑A ← ↑C`.
- **Rombo IF:** `↑C <> NIL`.
  - **No (izquierda):**
    - **Documento de salida:** `“Cola vacía”`.
  - **Sí (derecha):**
    - **Rectángulo:** `↑C ← ↑C.PS`.
    - **Documento de salida:** `↑A.dato`.
    - **Rectángulo:** `↑A.PS ← NIL`.
  - Uní ambas ramas físicamente por debajo de sus bloques y continuá.

Conectá la salida del último bloque a un único óvalo `Fin`. Los números de la explicación identifican ejercicios; solo los círculos indicados abajo son conectores dibujados.

## Conectores reales

No hay conectores numerados.

## Ejemplo paso a paso

Partimos de esta cola. En una cola **se saca por adelante**: sale el primero que entró.

```text
↑C → [10] → [20] → NIL
```

**Paso 1 — Rectángulo inicial.** `↑A ← ↑C`: ↑A señala el nodo que va a salir.

```text
↑C → [10] → [20] → NIL
       ▲
       ↑A
```

**Paso 2 — ¿Hay algo?** `↑C <> NIL` es Sí.

**Paso 3 — Adelantar la cabeza.** `↑C ← ↑C.PS`: la cabeza pasa al 20. ↑A sigue en el 10, así no se pierde.

```text
↑A → [10] ─┐
           ▼
     ↑C → [20] → NIL
```

**Paso 4 — Mostrar y desconectar.** Se muestra `↑A.dato`: **10**. Después `↑A.PS ← NIL`.

```text
↑C → [20] → NIL
↑A → [10] → NIL     (extraído)
```

**Un solo nodo:** su PS es NIL, así que ↑C queda en NIL y la cola queda vacía.

**Cola vacía:** se muestra "Cola vacía" y no se toca ningún campo.

[Ver diagrama SVG](extraccion.svg) · [Ver diagrama PNG](extraccion.png)
