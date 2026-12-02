# Lista simple circular — eliminacion

## Enunciado y objetivo

Eliminar la primera coincidencia de una LEC.

**Objetivo:** Eliminar la primera coincidencia de una LEC.

## Supuestos y función de las variables

↑C es cabeza; ↑U busca el último; ↑A recorre y ↑N conserva el anterior; ↑P guarda el retirado; b indica coincidencia y detener corta la búsqueda. Se desengancha el nodo sin inventar una instrucción de liberación.

Se supone una lista simple circular con `PS`. Una cabeza existente se inicializa con su referencia actual y una lista nueva comienza en `NIL`. En este práctico LEC y LESC nombran la misma estructura. Se utiliza `New(LESC)` para crear nodos; la notación se ajustará si la profesora indica otra. Desconectar un nodo no libera su memoria y no se inventa la instrucción para liberarla.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En todos los rombos **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑C ← cabeza de la LEC existente`; `↑U ← NIL`; `↑A ← NIL`; `↑N ← NIL`; `↑P ← NIL`; `DATO ← 0`; `b ← 0`; `detener ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **Rombo IF:** `↑C <> NIL`.
  - **No (izquierda):**
    - **Documento de salida:** `“Dato no encontrado”`.
  - **Sí (derecha):**
    - **Rectángulo:** `↑U ← ↑C`.
    - **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `↑U.PS <> ↑C`. Por **Sí**, a la derecha, ejecutá:
      - **Rectángulo:** `↑U ← ↑U.PS`.
      - Al terminar, el segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el siguiente bloque.
    - **Rectángulo:** `↑A ← ↑C`; `↑N ← ↑U`; `b ← 0`; `detener ← 0`.
    - **WHILE, círculo 2:** poné el primer círculo 2 antes del rombo `detener = 0`. Por **Sí**, a la derecha, ejecutá:
      - **Rombo IF:** `↑A.dato = DATO`.
        - **No (izquierda):**
          - **Rectángulo:** `↑N ← ↑A`; `↑A ← ↑A.PS`.
          - **Rombo IF:** `↑A = ↑C`.
            - **No (izquierda):** va directamente a la unión.
            - **Sí (derecha):**
              - **Rectángulo:** `detener ← 1`.
            - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.
        - **Sí (derecha):**
          - **Rectángulo:** `b ← 1`; `detener ← 1`.
        - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.
      - Al terminar, el segundo círculo 2 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el siguiente bloque.
    - **Rombo IF:** `b = 1`.
      - **No (izquierda):**
        - **Documento de salida:** `“Dato no encontrado”`.
      - **Sí (derecha):**
        - **Rectángulo:** `↑P ← ↑A`.
        - **Rombo IF:** `↑A.PS = ↑A`.
          - **No (izquierda):**
            - **Rectángulo:** `↑N.PS ← ↑A.PS`.
            - **Rombo IF:** `↑A = ↑C`.
              - **No (izquierda):** va directamente a la unión.
              - **Sí (derecha):**
                - **Rectángulo:** `↑C ← ↑A.PS`.
              - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.
          - **Sí (derecha):**
            - **Rectángulo:** `↑C ← NIL`.
          - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.
        - **Rectángulo:** `↑P.PS ← NIL`.
        - **Documento de salida:** `“Dato eliminado”`.
      - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.
  - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `↑U.PS <> ↑C`.
- Círculo 2: regresa justo antes de `detener = 0`.

## Ejemplo paso a paso

Partimos de esta circular y se ingresa `DATO = 10` (la cabeza).

```text
↑C → [10] → [20] → [30]
       ▲             │
       └─────────────┘
```

**Paso 1 — Ubicar el último (círculo 1).** ↑U queda en el 30.

**Paso 2 — Preparar.** `↑A ← ↑C`, `↑N ← ↑U`. En una circular, el anterior del primero es el último: por eso ↑N no empieza en NIL.

```text
       ↑A            ↑N
       ▼             ▼
↑C → [10] → [20] → [30]
       ▲             │
       └─────────────┘
```

**Paso 3 — Buscar (círculo 2).** El 10 coincide enseguida: `b ← 1`, `detener ← 1`.

**Paso 4 — Saltear.** `↑P ← ↑A`. No es el único (`↑A.PS = ↑A` No). `↑N.PS ← ↑A.PS`: el 30 pasa a apuntar al 20. Como `↑A = ↑C`, `↑C ← ↑A.PS`: la cabeza pasa al 20.

```text
↑C → [20] → [30]
       ▲      │
       └──────┘
```

**Paso 5 — Desconectar.** `↑P.PS ← NIL`. Se muestra "Dato eliminado".

```text
↑P → [10] → NIL     (retirado)
```

**Un solo nodo:** su PS es él mismo, entonces `↑C ← NIL` y la lista queda vacía.

**Si no existe**, ↑A da la vuelta completa, vuelve a ↑C con `b = 0` y se muestra "Dato no encontrado".

[Ver diagrama SVG](eliminacion.svg) · [Ver diagrama PNG](eliminacion.png)
