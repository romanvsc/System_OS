# Árboles — recorrido ird

## Enunciado y objetivo

Mostrar los datos de un árbol binario en orden IRD.

**Objetivo:** Mostrar los datos de un árbol binario en orden IRD.

## Supuestos y función de las variables

↑R conserva la raíz; ↑A recorre; ↑H es el tope de una pila auxiliar de referencias y ↑P crea o retira un nodo de esa pila. seguir = 0 detiene ante falta de memoria. Cada nodo auxiliar tiene ref y PS.

La notación de árboles se supone didácticamente: un nodo binario tiene `dato`, `IZQ` y `DER`; un nodo general tiene `HIJO` y `HERMANO`, más el dato indicado. Una pila auxiliar enlazada usa `↑H` o `↑G` como tope y nodos con `ref` (referencia al nodo del árbol) y `PS`; cuando se guarda un nivel, también usa `nivel`. `New(ARBOL)` y `New(PILA)` son supuestos, no sintaxis atribuida a la profesora. Desconectar un nodo auxiliar no libera su memoria; no se inventa una instrucción de liberación.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑R ← raíz del árbol binario existente`; `↑A ← ↑R`; `↑H ← NIL`; `↑P ← NIL`; `seguir ← 1`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `(↑A <> NIL O ↑H <> NIL) Y seguir = 1`. Por **Sí**, a la derecha, ejecutá:
  - **Rombo IF:** `↑A <> NIL`.
    - **No (izquierda):**
      - **Rectángulo:** `↑P ← ↑H`; `↑H ← ↑P.PS`; `↑A ← ↑P.ref`; `↑P.ref ← NIL`; `↑P.PS ← NIL`.
      - **Documento de salida:** `↑A.dato`.
      - **Rectángulo:** `↑A ← ↑A.DER`.
    - **Sí (derecha):**
      - **Rectángulo:** `↑P ← New(PILA)`.
      - **Rombo IF:** `↑P <> NIL`.
        - **No (izquierda):**
          - **Documento de salida:** `“No hay lugar; recorrido incompleto”`.
          - **Rectángulo:** `seguir ← 0`.
        - **Sí (derecha):**
          - **Rectángulo:** `↑P.ref ← ↑A`; `↑P.PS ← ↑H`; `↑H ← ↑P`.
        - Uní las ramas físicamente debajo de sus bloques antes de continuar.
      - **Rombo IF:** `seguir = 1`.
        - **No (izquierda):** va directamente a la unión.
        - **Sí (derecha):**
          - **Rectángulo:** `↑A ← ↑A.IZQ`.
        - Uní las ramas físicamente debajo de sus bloques antes de continuar.
    - Uní las ramas físicamente debajo de sus bloques antes de continuar.
  - El segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el bloque siguiente.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `(↑A <> NIL O ↑H <> NIL) Y seguir = 1`.

## Ejemplo paso a paso

Partimos de este árbol:

```text
       8
      / \
     3   5
```

IRD: primero el subárbol **I**zquierdo, después la **R**aíz, después el **D**erecho. La pila ↑H guarda los nodos por los que se pasó bajando a la izquierda y que todavía falta mostrar.

| Paso | ↑A antes | Qué pasa | Pila ↑H después | Se muestra |
|---|---|---|---|---|
| 1 | 8 | se apila el 8, `↑A ← 8.IZQ` | `[8]` | |
| 2 | 3 | se apila el 3, `↑A ← 3.IZQ` (NIL) | `[3] → [8]` | |
| 3 | NIL | se desapila el 3, se muestra, `↑A ← 3.DER` (NIL) | `[8]` | **3** |
| 4 | NIL | se desapila el 8, se muestra, `↑A ← 8.DER` | vacía | **8** |
| 5 | 5 | se apila el 5, `↑A ← 5.IZQ` (NIL) | `[5]` | |
| 6 | NIL | se desapila el 5, se muestra, `↑A ← 5.DER` (NIL) | vacía | **5** |

Después del paso 6, ↑A es NIL y la pila está vacía: termina.

Estado en el paso 2, cuando ↑A llegó al fondo izquierdo:

```text
      (8)            (n) = apilado, pendiente de mostrar
      / \
    (3)  5

↑H → [3] → [8] → NIL        ↑A = NIL
```

Se muestran **3, 8, 5**. IRD no los ordena: solo en un árbol de búsqueda IRD da los datos de menor a mayor. La pila guarda referencias; el árbol no cambia.

[Ver diagrama SVG](recorrido_ird.svg) · [Ver diagrama PNG](recorrido_ird.png)
