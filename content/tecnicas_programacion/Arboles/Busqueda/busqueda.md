# Árboles — busqueda

## Enunciado y objetivo

Buscar un valor en un árbol binario de búsqueda.

**Objetivo:** Buscar un valor en un árbol binario de búsqueda.

## Supuestos y función de las variables

Se supone que menores están a la izquierda y mayores a la derecha, sin repetidos. ↑R conserva raíz, ↑A recorre, ↑N conserva el padre, DATO es el valor y b = 1 indica hallazgo.

La notación de árboles se supone didácticamente: un nodo binario tiene `dato`, `IZQ` y `DER`; un nodo general tiene `HIJO` y `HERMANO`, más el dato indicado. Una pila auxiliar enlazada usa `↑H` o `↑G` como tope y nodos con `ref` (referencia al nodo del árbol) y `PS`; cuando se guarda un nivel, también usa `nivel`. `New(ARBOL)` y `New(PILA)` son supuestos, no sintaxis atribuida a la profesora. Desconectar un nodo auxiliar no libera su memoria; no se inventa una instrucción de liberación.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑R ← raíz del árbol de búsqueda existente`; `↑A ← NIL`; `↑N ← NIL`; `DATO ← 0`; `b ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **Rectángulo:** `↑A ← ↑R`; `↑N ← NIL`; `b ← 0`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `↑A <> NIL Y b = 0`. Por **Sí**, a la derecha, ejecutá:
  - **Rombo IF:** `DATO = ↑A.dato`.
    - **No (izquierda):**
      - **Rectángulo:** `↑N ← ↑A`.
      - **Rombo IF:** `DATO < ↑A.dato`.
        - **No (izquierda):**
          - **Rectángulo:** `↑A ← ↑A.DER`.
        - **Sí (derecha):**
          - **Rectángulo:** `↑A ← ↑A.IZQ`.
        - Uní las ramas físicamente debajo de sus bloques antes de continuar.
    - **Sí (derecha):**
      - **Rectángulo:** `b ← 1`.
    - Uní las ramas físicamente debajo de sus bloques antes de continuar.
  - El segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el bloque siguiente.
- **Rombo IF:** `b = 1`.
  - **No (izquierda):**
    - **Documento de salida:** `“Dato no encontrado”`.
  - **Sí (derecha):**
    - **Documento de salida:** `“Dato encontrado”`.
  - Uní las ramas físicamente debajo de sus bloques antes de continuar.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `↑A <> NIL Y b = 0`.

## Ejemplo paso a paso

Partimos de este árbol de búsqueda (menores a la izquierda, mayores a la derecha) y se ingresa `DATO = 6`.

```text
       8
      / \
     3   10
      \
       6
```

**Paso 1 — ↑A en 8.** 6 no es 8. `↑N ← ↑A`. 6 < 8: `↑A ← ↑A.IZQ`. Todo el subárbol derecho (10) queda descartado sin mirarlo.

```text
      [8] ← ↑N
      / \
    (3)  10        ↑A en 3
      \
       6
```

**Paso 2 — ↑A en 3.** `↑N ← 3`. 6 > 3: `↑A ← ↑A.DER`.

**Paso 3 — ↑A en 6.** Coincide: `b ← 1`.

```text
       8
      / \
     3   10
      \
      (6)          ↑A en 6, ↑N en 3, b = 1
```

**Paso 4 — Salida.** `b = 1`: se informa que se encontró. Se revisaron 3 nodos, no los 4: en cada nodo se elige un solo lado.

**Si no existe** (por ejemplo 7): 8 → 3 → 6 → `6.DER` es NIL. ↑A llega a NIL con `b = 0`, y ↑N queda en el 6, justo el lugar donde se insertaría.

El árbol no cambia.

[Ver diagrama SVG](busqueda.svg) · [Ver diagrama PNG](busqueda.png)
