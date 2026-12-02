# Lista doblemente enlazada circular — eliminacion

## Enunciado y objetivo

Eliminar la primera coincidencia.

**Objetivo:** Eliminar la primera coincidencia.

## Supuestos y función de las variables

↑C es cabeza; ↑A busca el nodo; ↑N y ↑S conservan anterior y siguiente; DATO es el buscado; b indica coincidencia y detener cierra el recorrido. Si es el único nodo, la cabeza queda NIL.

Una cabeza existente se inicializa con su referencia actual y una lista nueva comienza en `NIL`. En este práctico LDEC y LDESC nombran la misma estructura. Los nodos LDESC usan `PA` y `PS`. Desconectar un nodo no libera su memoria; no se inventa una instrucción de liberación.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑C ← cabeza de la LDESC existente`; `↑A ← NIL`; `↑N ← NIL`; `↑S ← NIL`; `DATO ← 0`; `b ← 0`; `detener ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **Rectángulo:** `b ← 0`; `detener ← 0`.
- **Rombo IF:** `↑C <> NIL`.
  - **No (izquierda):** va directamente a la unión.
  - **Sí (derecha):**
    - **Rectángulo:** `↑A ← ↑C`.
    - **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `detener = 0`. Por **Sí**, a la derecha, ejecutá:
      - **Rombo IF:** `↑A.dato = DATO`.
        - **No (izquierda):**
          - **Rectángulo:** `↑A ← ↑A.PS`.
          - **Rombo IF:** `↑A = ↑C`.
            - **No (izquierda):** va directamente a la unión.
            - **Sí (derecha):**
              - **Rectángulo:** `detener ← 1`.
            - Uní las ramas físicamente debajo de sus bloques antes de continuar.
        - **Sí (derecha):**
          - **Rectángulo:** `b ← 1`; `detener ← 1`.
        - Uní las ramas físicamente debajo de sus bloques antes de continuar.
      - El segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el bloque siguiente.
  - Uní las ramas físicamente debajo de sus bloques antes de continuar.
- **Rombo IF:** `b = 1`.
  - **No (izquierda):**
    - **Documento de salida:** `“Dato no encontrado”`.
  - **Sí (derecha):**
    - **Rombo IF:** `↑A.PS = ↑A`.
      - **No (izquierda):**
        - **Rectángulo:** `↑N ← ↑A.PA`; `↑S ← ↑A.PS`; `↑N.PS ← ↑S`; `↑S.PA ← ↑N`.
        - **Rombo IF:** `↑A = ↑C`.
          - **No (izquierda):** va directamente a la unión.
          - **Sí (derecha):**
            - **Rectángulo:** `↑C ← ↑S`.
          - Uní las ramas físicamente debajo de sus bloques antes de continuar.
      - **Sí (derecha):**
        - **Rectángulo:** `↑C ← NIL`.
      - Uní las ramas físicamente debajo de sus bloques antes de continuar.
    - **Rectángulo:** `↑A.PA ← NIL`; `↑A.PS ← NIL`.
    - **Documento de salida:** `“Dato eliminado”`.
  - Uní las ramas físicamente debajo de sus bloques antes de continuar.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `detener = 0`.

## Ejemplo paso a paso

Partimos de esta doble circular y se ingresa `DATO = 10` (la cabeza).

```text
↑C → [10] ⇄ [20] ⇄ [30]
       ▲             ▲
       └─── PS/PA ───┘
```

**Paso 1 — Buscar.** ↑A arranca en ↑C y el 10 coincide: `b ← 1`, `detener ← 1`.

**Paso 2 — Vecinos.** No es el único. `↑N ← ↑A.PA` (el 30, porque el anterior del primero es el último) y `↑S ← ↑A.PS` (el 20).

```text
       ↑A     ↑S     ↑N
       ▼      ▼      ▼
↑C → [10] ⇄ [20] ⇄ [30]
       ▲             ▲
       └─── PS/PA ───┘
```

**Paso 3 — Saltear en los dos sentidos.** `↑N.PS ← ↑S` (el 30 apunta adelante al 20) y `↑S.PA ← ↑N` (el 20 apunta atrás al 30). Como `↑A = ↑C`, `↑C ← ↑S`.

```text
↑C → [20] ⇄ [30]
       ▲      ▲
       └PS/PA─┘
```

**Paso 4 — Desconectar.** `↑A.PA ← NIL`, `↑A.PS ← NIL`: el 10 queda suelto.

**Un solo nodo** (`↑A.PS = ↑A`): `↑C ← NIL`. **Si no existe**, ↑A da la vuelta completa con `b = 0` y no se toca nada.

[Ver diagrama SVG](eliminacion.svg) · [Ver diagrama PNG](eliminacion.png)
