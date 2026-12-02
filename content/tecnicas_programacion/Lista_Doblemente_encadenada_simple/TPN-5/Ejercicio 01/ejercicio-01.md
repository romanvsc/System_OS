# Trabajo práctico 5 — Ejercicio 1

## Enunciado y objetivo

Agregar un dato leído por teclado a una estructura tipo lista doblemente encadenada simple.

**Objetivo:** Agregar un valor al final.

## Supuestos y función de las variables

Se elige insertar al final. ↑C es cabeza; ↑A recorre, ↑F conserva el último, ↑P crea el nodo y DATO es el valor ingresado.

La LDES no es circular y usa `PA` y `PS`. Una cabeza existente se inicializa con su referencia actual y una lista nueva comienza en `NIL`. Se utiliza `New(LDES)` para crear nodos. Desconectar un nodo no libera su memoria; no se inventa una instrucción de liberación.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑C ← cabeza de la LDES existente`; `↑A ← NIL`; `↑F ← NIL`; `↑P ← NIL`; `DATO ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **Rectángulo:** `↑A ← ↑C`; `↑F ← NIL`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `↑A <> NIL`. Por **Sí**, a la derecha, ejecutá:
  - **Rectángulo:** `↑F ← ↑A`; `↑A ← ↑A.PS`.
  - El segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el bloque siguiente.
- **Rectángulo:** `↑P ← New(LDES)`.
- **Rombo IF:** `↑P <> NIL`.
  - **No (izquierda):**
    - **Documento de salida:** `“No hay lugar”`.
  - **Sí (derecha):**
    - **Rectángulo:** `↑P.dato ← DATO`; `↑P.PA ← ↑F`; `↑P.PS ← NIL`.
    - **Rombo IF:** `↑C = NIL`.
      - **No (izquierda):**
        - **Rectángulo:** `↑F.PS ← ↑P`.
      - **Sí (derecha):**
        - **Rectángulo:** `↑C ← ↑P`.
      - Uní las ramas físicamente debajo de sus bloques antes de continuar.
    - **Rectángulo:** `↑F ← ↑P`.
  - Uní las ramas físicamente debajo de sus bloques antes de continuar.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `↑A <> NIL`.

## Ejemplo paso a paso

Partimos de esta lista doble (cada nodo apunta al siguiente con PS y al anterior con PA) y se ingresa `DATO = 3`.

```text
NIL ← [1] ⇄ [2] → NIL
       ▲
       ↑C
```

**Paso 1 — Buscar el último (círculo 1).** ↑A recorre hasta NIL y ↑F queda un paso atrás, en el último.

```text
NIL ← [1] ⇄ [2] → NIL
       ▲     ▲     ▲
       ↑C    ↑F    ↑A
```

**Paso 2 — Crear el nodo.** `↑P ← New(LDES)`. Se cargan sus enlaces: `↑P.PA ← ↑F` (su anterior es el 2) y `↑P.PS ← NIL` (va a ser el último). Todavía el 2 no sabe que existe.

```text
NIL ← [1] ⇄ [2] → NIL
             ▲
             └──── [3] → NIL     (↑P: ya apunta hacia atrás al 2)
```

**Paso 3 — Enlazar hacia adelante.** `↑C = NIL` es No: `↑F.PS ← ↑P`. Ahora el 2 apunta al 3: el enlace es doble.

```text
NIL ← [1] ⇄ [2] ⇄ [3] → NIL
       ▲     ▲     ▲
       ↑C    ↑F    ↑P
```

**Paso 4 — Mover ↑F.** `↑F ← ↑P`: ↑F queda en el nuevo último.

**Lista vacía:** ↑F queda en NIL, así que `↑P.PA ← NIL` es correcto; por **Sí** se hace `↑C ← ↑P` y queda `NIL ← [3] → NIL`.

En una lista doble hay que actualizar **los dos sentidos**: PA del nuevo y PS del anterior.

[Ver diagrama SVG](ejercicio-01.svg) · [Ver diagrama PNG](ejercicio-01.png)
