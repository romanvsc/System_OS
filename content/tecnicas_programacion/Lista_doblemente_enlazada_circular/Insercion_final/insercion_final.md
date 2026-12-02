# Lista doblemente enlazada circular — insercion final

## Enunciado y objetivo

Insertar un nodo al final.

**Objetivo:** Insertar un nodo al final.

## Supuestos y función de las variables

↑C es la cabeza; ↑N conserva el último; ↑P es el nuevo nodo y DATO el ingreso. En una lista no vacía se inserta entre último y cabeza sin cambiar ↑C.

Una cabeza existente se inicializa con su referencia actual y una lista nueva comienza en `NIL`. En este práctico LDEC y LDESC nombran la misma estructura. Los nodos LDESC usan `PA` y `PS`. Desconectar un nodo no libera su memoria; no se inventa una instrucción de liberación.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑C ← cabeza de la LDESC existente`; `↑N ← NIL`; `↑P ← NIL`; `DATO ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **Rectángulo:** `↑P ← New(LDESC)`.
- **Rombo IF:** `↑P <> NIL`.
  - **No (izquierda):**
    - **Documento de salida:** `“No hay lugar”`.
  - **Sí (derecha):**
    - **Rectángulo:** `↑P.dato ← DATO`.
    - **Rombo IF:** `↑C = NIL`.
      - **No (izquierda):**
        - **Rectángulo:** `↑N ← ↑C.PA`; `↑P.PA ← ↑N`; `↑P.PS ← ↑C`; `↑N.PS ← ↑P`; `↑C.PA ← ↑P`.
      - **Sí (derecha):**
        - **Rectángulo:** `↑P.PA ← ↑P`; `↑P.PS ← ↑P`; `↑C ← ↑P`.
      - Uní las ramas físicamente debajo de sus bloques antes de continuar.
  - Uní las ramas físicamente debajo de sus bloques antes de continuar.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

No hay conectores numerados.

## Ejemplo paso a paso

Partimos de esta doble circular y se ingresa `DATO = 30`.

```text
↑C → [10] ⇄ [20]
       ▲      ▲
       └PS/PA─┘
```

**Paso 1 — Ubicar el último.** `↑N ← ↑C.PA`: es el 20. En una doble circular no hace falta recorrer.

```text
              ↑N
              ▼
↑C → [10] ⇄ [20]
       ▲      ▲
       └PS/PA─┘            ↑P → [30]  (suelto)
```

**Paso 2 — Los enlaces del nuevo.** `↑P.PA ← ↑N` (atrás al 20) y `↑P.PS ← ↑C` (adelante al 10).

**Paso 3 — Los vecinos lo reconocen.** `↑N.PS ← ↑P` (el 20 apunta adelante al 30) y `↑C.PA ← ↑P` (el 10 apunta atrás al 30).

```text
↑C → [10] ⇄ [20] ⇄ [30]
       ▲             ▲
       └─── PS/PA ───┘
```

↑C no cambia: el 30 quedó entre el último y el primero, o sea, al final.

**Lista vacía:** `↑P.PA ← ↑P`, `↑P.PS ← ↑P`, `↑C ← ↑P`.

[Ver diagrama SVG](insercion_final.svg) · [Ver diagrama PNG](insercion_final.png)
