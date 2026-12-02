# Lista simple circular — insercion principio

## Enunciado y objetivo

Insertar un dato al principio.

**Objetivo:** Insertar un dato al principio.

## Supuestos y función de las variables

↑C es la cabeza; ↑U busca el último; ↑P es el nodo nuevo y DATO es el ingreso. Si estaba vacía, el nuevo nodo apunta a sí mismo.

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
        - **Rectángulo:** `↑P.PS ← ↑C`; `↑U.PS ← ↑P`; `↑C ← ↑P`.
      - **Sí (derecha):**
        - **Rectángulo:** `↑P.PS ← ↑P`; `↑C ← ↑P`.
      - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.
  - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `↑U.PS <> ↑C`.

## Ejemplo paso a paso

Partimos de esta circular y se ingresa `DATO = 5`.

```text
↑C → [10] → [20]
       ▲      │
       └──────┘
```

**Paso 1 — Crear y buscar el último.** Se crea ↑P con 5. ↑U recorre hasta el nodo cuyo PS es ↑C: el 20. Hace falta porque el último tiene que apuntar al nuevo primero.

```text
              ↑U
              ▼
↑C → [10] → [20]
       ▲      │
       └──────┘            ↑P → [5]  (suelto)
```

**Paso 2 — Enlazar.**
- `↑P.PS ← ↑C`: el 5 apunta al 10.
- `↑U.PS ← ↑P`: el 20 ahora apunta al 5 (el círculo pasa por el nuevo).
- `↑C ← ↑P`: la cabeza es el 5.

```text
↑C → [5] → [10] → [20]
      ▲             │
      └─────────────┘
```

Comparado con insertar al final, la única diferencia es el último paso: acá **sí** se mueve la cabeza.

**Lista vacía:** `↑P.PS ← ↑P` y `↑C ← ↑P`.

[Ver diagrama SVG](insercion_principio.svg) · [Ver diagrama PNG](insercion_principio.png)
