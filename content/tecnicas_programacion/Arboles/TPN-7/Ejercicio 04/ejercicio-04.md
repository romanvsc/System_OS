# Trabajo práctico 7 — Ejercicio 4

## Enunciado y objetivo

Se dice que un árbol está balanceado si la cantidad de nodos de la rama izquierda es igual a la cantidad de nodos de la rama derecha. Determinar si el árbol está balanceado.

**Objetivo:** Comparar las cantidades de nodos de ambas ramas de la raíz.

## Supuestos y función de las variables

Se usa exactamente la definición del enunciado: cantidad total del subárbol izquierdo igual a la del derecho de la raíz; no se comprueba una condición de altura ni se repite en cada nodo. ↑R conserva raíz; ↑A recorre; ↑H es pila auxiliar; ↑P crea o retira elementos; izquierda y derecha cuentan; seguir detiene ante fallo. Un árbol vacío tiene dos ramas de 0 nodos.

La notación de árboles se supone didácticamente: un nodo binario tiene `dato`, `IZQ` y `DER`; un nodo general tiene `HIJO` y `HERMANO`, más el dato indicado. Una pila auxiliar enlazada usa `↑H` o `↑G` como tope y nodos con `ref` (referencia al nodo del árbol) y `PS`; cuando se guarda un nivel, también usa `nivel`. `New(ARBOL)` y `New(PILA)` son supuestos, no sintaxis atribuida a la profesora. Desconectar un nodo auxiliar no libera su memoria; no se inventa una instrucción de liberación.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑R ← raíz del árbol binario existente`; `↑A ← NIL`; `↑H ← NIL`; `↑P ← NIL`; `izquierda ← 0`; `derecha ← 0`; `seguir ← 1`.
- **Rombo IF:** `↑R <> NIL`.
  - **No (izquierda):** va directamente a la unión.
  - **Sí (derecha):**
    - **Rectángulo:** `↑A ← ↑R.IZQ`.
    - **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `(↑A <> NIL O ↑H <> NIL) Y seguir = 1`. Por **Sí**, a la derecha, ejecutá:
      - **Rombo IF:** `↑A <> NIL`.
        - **No (izquierda):**
          - **Rectángulo:** `↑P ← ↑H`; `↑H ← ↑P.PS`; `↑A ← ↑P.ref`; `↑P.ref ← NIL`; `↑P.PS ← NIL`.
        - **Sí (derecha):**
          - **Rectángulo:** `izquierda ← izquierda + 1`.
          - **Rombo IF:** `↑A.DER <> NIL`.
            - **No (izquierda):** va directamente a la unión.
            - **Sí (derecha):**
              - **Rectángulo:** `↑P ← New(PILA)`.
              - **Rombo IF:** `↑P <> NIL`.
                - **No (izquierda):**
                  - **Documento de salida:** `“No hay lugar; recorrido incompleto”`.
                  - **Rectángulo:** `seguir ← 0`.
                - **Sí (derecha):**
                  - **Rectángulo:** `↑P.ref ← ↑A.DER`; `↑P.PS ← ↑H`; `↑H ← ↑P`.
                - Uní las ramas físicamente debajo de sus bloques antes de continuar.
            - Uní las ramas físicamente debajo de sus bloques antes de continuar.
          - **Rombo IF:** `seguir = 1`.
            - **No (izquierda):** va directamente a la unión.
            - **Sí (derecha):**
              - **Rectángulo:** `↑A ← ↑A.IZQ`.
            - Uní las ramas físicamente debajo de sus bloques antes de continuar.
        - Uní las ramas físicamente debajo de sus bloques antes de continuar.
      - El segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el bloque siguiente.
    - **Rombo IF:** `seguir = 1`.
      - **No (izquierda):** va directamente a la unión.
      - **Sí (derecha):**
        - **Rectángulo:** `↑A ← ↑R.DER`.
        - **WHILE, círculo 2:** poné el primer círculo 2 antes del rombo `(↑A <> NIL O ↑H <> NIL) Y seguir = 1`. Por **Sí**, a la derecha, ejecutá:
          - **Rombo IF:** `↑A <> NIL`.
            - **No (izquierda):**
              - **Rectángulo:** `↑P ← ↑H`; `↑H ← ↑P.PS`; `↑A ← ↑P.ref`; `↑P.ref ← NIL`; `↑P.PS ← NIL`.
            - **Sí (derecha):**
              - **Rectángulo:** `derecha ← derecha + 1`.
              - **Rombo IF:** `↑A.DER <> NIL`.
                - **No (izquierda):** va directamente a la unión.
                - **Sí (derecha):**
                  - **Rectángulo:** `↑P ← New(PILA)`.
                  - **Rombo IF:** `↑P <> NIL`.
                    - **No (izquierda):**
                      - **Documento de salida:** `“No hay lugar; recorrido incompleto”`.
                      - **Rectángulo:** `seguir ← 0`.
                    - **Sí (derecha):**
                      - **Rectángulo:** `↑P.ref ← ↑A.DER`; `↑P.PS ← ↑H`; `↑H ← ↑P`.
                    - Uní las ramas físicamente debajo de sus bloques antes de continuar.
                - Uní las ramas físicamente debajo de sus bloques antes de continuar.
              - **Rombo IF:** `seguir = 1`.
                - **No (izquierda):** va directamente a la unión.
                - **Sí (derecha):**
                  - **Rectángulo:** `↑A ← ↑A.IZQ`.
                - Uní las ramas físicamente debajo de sus bloques antes de continuar.
            - Uní las ramas físicamente debajo de sus bloques antes de continuar.
          - El segundo círculo 2 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el bloque siguiente.
      - Uní las ramas físicamente debajo de sus bloques antes de continuar.
  - Uní las ramas físicamente debajo de sus bloques antes de continuar.
- **Rombo IF:** `seguir = 1`.
  - **No (izquierda):** va directamente a la unión.
  - **Sí (derecha):**
    - **Rombo IF:** `izquierda = derecha`.
      - **No (izquierda):**
        - **Documento de salida:** `“No está balanceado”`.
      - **Sí (derecha):**
        - **Documento de salida:** `“Está balanceado”`.
      - Uní las ramas físicamente debajo de sus bloques antes de continuar.
  - Uní las ramas físicamente debajo de sus bloques antes de continuar.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `(↑A <> NIL O ↑H <> NIL) Y seguir = 1`.
- Círculo 2: regresa justo antes de `(↑A <> NIL O ↑H <> NIL) Y seguir = 1`.

## Ejemplo paso a paso

Partimos de este árbol:

```text
         8
       /   \
      3     10
       \
        6
   ─────────  ──────
   rama izq.  rama der.
```

Se cuentan por separado los nodos de la rama izquierda (desde `↑R.IZQ`) y los de la rama derecha (desde `↑R.DER`). La raíz no se cuenta en ninguna.

**Rama izquierda (círculo 1).** ↑A arranca en el 3.

- ↑A en 3: `izquierda = 1`. Tiene derecho (6): se apila. `↑A ← 3.IZQ` (NIL).

```text
↑H → [6] → NIL            ↑A = NIL     izquierda 1
```

- ↑A es NIL: se desapila el 6. `izquierda = 2`. Sin hijos: ↑A a NIL.

```text
↑H → NIL                  ↑A = NIL     izquierda 2
```

La pila quedó vacía y ↑A es NIL: termina la rama izquierda.

**Rama derecha (círculo 2).** ↑A arranca en el 10.

- ↑A en 10: `derecha = 1`. Sin hijos: ↑A a NIL y la pila está vacía. Termina.

**Comparación.** `izquierda = derecha` → 2 = 1 es No: se muestra **"No está balanceado"**.

Si se agregara un hijo al 10, las dos ramas tendrían 2 nodos y el árbol estaría balanceado según la definición del enunciado. El árbol no cambia: la pila guarda referencias.

[Ver diagrama SVG](ejercicio-04.svg) · [Ver diagrama PNG](ejercicio-04.png)
