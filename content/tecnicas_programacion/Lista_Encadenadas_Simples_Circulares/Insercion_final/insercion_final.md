# Lista simple circular — insercion final

## Enunciado y objetivo

Insertar un dato al final.

**Objetivo:** Insertar un dato al final.

## Supuestos y función de las variables

↑C es la cabeza; ↑U busca el último; ↑P es el nodo nuevo; DATO es el ingreso. La cabeza solo cambia si la lista estaba vacía.

Se supone una lista simple circular con `PS`. Una cabeza existente se inicializa con su referencia actual y una lista nueva comienza en `NIL`. En este práctico LEC y LESC nombran la misma estructura. Se utiliza `New(LESC)` para crear nodos; la notación se ajustará si la profesora indica otra. Desconectar un nodo no libera su memoria y no se inventa la instrucción para liberarla.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En todos los rombos **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑C ← cabeza de la LEC existente`; `↑U ← NIL`; `↑P ← NIL`; `DATO ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **Rectángulo:** `↑P ← New(LESC)`.
- **Rombo IF:** `↑P <> NIL`.
  - **No (izquierda):**
    - **Documento de salida:** `“No hay lugar”`.
  - **Sí (derecha):**
    - **Rectángulo:** `↑P.dato ← DATO`.
    - **Rombo IF:** `↑C = NIL`.
      - **No (izquierda):**
        - **Rectángulo:** `↑U ← ↑C`.
        - **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `↑U.PS <> ↑C`. Por **Sí**, a la derecha, ejecutá:
          - **Rectángulo:** `↑U ← ↑U.PS`.
          - Al terminar, el segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el siguiente bloque.
        - **Rectángulo:** `↑P.PS ← ↑C`; `↑U.PS ← ↑P`.
      - **Sí (derecha):**
        - **Rectángulo:** `↑P.PS ← ↑P`; `↑C ← ↑P`.
      - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.
  - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `↑U.PS <> ↑C`.

## Ejemplo paso a paso

Partimos de esta circular y se ingresa `DATO = 30`.

```text
↑C → [10] → [20]
       ▲      │
       └──────┘
```

**Paso 1 — Crear.** `↑P ← New(LESC)`, `↑P.dato ← 30`.

**Paso 2 — Buscar el último (círculo 1).** `↑U ← ↑C` y avanza mientras `↑U.PS <> ↑C`. Se detiene en el 20, porque su PS es la cabeza.

```text
              ↑U
              ▼
↑C → [10] → [20]
       ▲      │
       └──────┘            ↑P → [30]  (suelto)
```

**Paso 3 — Enlazar.**
- `↑P.PS ← ↑C`: el 30 apunta a la cabeza (va a cerrar el círculo).
- `↑U.PS ← ↑P`: el 20 deja de apuntar al 10 y apunta al 30.

```text
↑C → [10] → [20] → [30]
       ▲             │
       └─────────────┘
```

↑C no cambia: el nuevo queda al final.

**Lista vacía:** `↑P.PS ← ↑P` (se apunta a sí mismo) y `↑C ← ↑P`.

```text
↑C → [30]
       ▲ │
       └─┘
```

[Ver diagrama SVG](insercion_final.svg) · [Ver diagrama PNG](insercion_final.png)
