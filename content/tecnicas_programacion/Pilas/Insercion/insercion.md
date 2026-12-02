# Inserción en una pila enlazada

## Objetivo y supuesto

Ingresar un dato e insertarlo en el tope de una pila existente, que puede estar vacía. Suponemos nodos con campos `dato` y `PS`, y usamos `New(PILA)` como notación didáctica para crear un nodo de pila; si la profesora enseña otro tipo o sintaxis, se adapta. `↑C` es el tope, `↑P` el nodo nuevo y `DATO` el valor ingresado.

## Cómo dibujar el diagrama completo

Los números siguientes solo identifican pasos de esta explicación; **no son conectores dibujados**. Todas las ramas Sí salen a la derecha y las No a la izquierda.

1. Dibujá un óvalo con `Inicio`.
2. Debajo, un único rectángulo inicial con `↑C ← tope de la pila existente`, `↑P ← NIL` y `DATO ← 0`. No reemplaces el tope existente por `NIL`.
3. Dibujá un paralelogramo con `DATO` y después un rectángulo con `↑P ← New(PILA)`.
4. Dibujá un rombo con `↑P <> NIL`. Por **Sí**, a la derecha, dibujá un rectángulo con `↑P.dato ← DATO`, `↑P.PS ← ↑C` y `↑C ← ↑P`, en ese orden. El enlace conserva el tope anterior antes de actualizarlo.
5. Por **No**, a la izquierda, dibujá una salida con forma de documento que diga `“No hay lugar”`. Esta rama saltea todas las operaciones sobre el nodo nuevo.
6. Uní físicamente ambas ramas debajo de sus bloques y conectá la unión con un único óvalo `Fin`.

No hay ciclos ni conectores numerados.

## Ejemplo paso a paso

Partimos de esta pila y se ingresa `DATO = 30`.

```text
↑C → [20] → [10] → NIL
```

**Paso 1 — Crear el nodo.** `↑P ← New(PILA)`. `↑P <> NIL` es Sí. `↑P.dato ← 30`. El nodo todavía está suelto.

```text
↑P → [30]               (suelto)
↑C → [20] → [10] → NIL
```

**Paso 2 — Enlazar.** `↑P.PS ← ↑C`: el nuevo apunta al tope actual. La pila todavía no cambió.

```text
↑P → [30] ─┐
           ▼
     ↑C → [20] → [10] → NIL
```

**Paso 3 — Mover el tope.** `↑C ← ↑P`: el nuevo pasa a ser el tope.

```text
↑C → [30] → [20] → [10] → NIL
       ▲
       ↑P
```

> El orden importa: si se hiciera `↑C ← ↑P` primero, `↑P.PS ← ↑C` haría que el nodo se apunte a sí mismo y se perderían el 20 y el 10.

**Pila vacía:** ↑C es NIL, así que `↑P.PS ← NIL` y queda `↑C → [30] → NIL`.

**Sin memoria:** `↑P = NIL`: se muestra "No hay lugar" y la pila queda igual.

[Diagrama SVG](insercion.svg) · [Diagrama PNG](insercion.png)
