# Trabajo práctico 1 — Ejercicio 4

## Enunciado

Se tiene una pila llamada pilita ya cargada con valores a cuyo tope apunta ↑O. Imprimir el contenido de la pila y la cantidad de elementos de la misma.

## Supuestos y variables

Se muestra cada valor en orden desde el tope; si está vacía, se muestra cantidad 0.

↑O conserva el tope; ↑A recorre; cantidad cuenta los nodos.

Se usa una pila enlazada con campo `PS`. Los punteros a pilas existentes se inicializan con su tope actual; `NIL` representa ausencia de nodo. La notación es didáctica y deberá adaptarse si la profesora indica otra para pilas.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y, debajo, **un único rectángulo inicial** con las asignaciones del primer bloque. Después seguí las instrucciones en orden. En todos los rombos, **No sale a la izquierda y Sí a la derecha**; las ramas vacías se dibujan como líneas que saltean los bloques de la otra rama.

- **Rectángulo:** `↑O ← tope de pilita existente`; `↑A ← ↑O`; `cantidad ← 0`.
- **WHILE, círculo 1:** colocar el primer círculo 1 justo antes del rombo `↑A <> NIL`. Por **Sí**, a la derecha, ejecutar el cuerpo:
  - **Documento de salida:** `↑A.dato`.
  - **Rectángulo:** `cantidad ← cantidad + 1`; `↑A ← ↑A.PS`.
  - Al terminar el cuerpo, llegar al segundo círculo 1, que retorna al primero. Por **No**, a la izquierda del rombo, salir del ciclo hacia el siguiente bloque.
- **Documento de salida:** `cantidad`.

Desde la salida del último bloque, conectá un único óvalo `Fin`. Los números que identifican ejercicios o pasos de esta explicación no son conectores.

## Conectores reales

- Círculo 1: vuelve justo antes del rombo `↑A <> NIL`.

## Ejemplo paso a paso

Partimos de esta pila:

```text
↑O → [7] → [4] → NIL
```

**Paso 1 — Rectángulo inicial.** ↑A arranca en el tope y `cantidad ← 0`.

```text
↑O → [7] → [4] → NIL
      ▲
      ↑A              cantidad = 0
```

**Paso 2 — Primera vuelta.** `↑A <> NIL` es Sí. Se muestra **7**, `cantidad` pasa a 1 y ↑A baja.

```text
↑O → [7] → [4] → NIL
            ▲
            ↑A        cantidad = 1
```

**Paso 3 — Segunda vuelta.** Se muestra **4**, `cantidad` pasa a 2 y ↑A baja a NIL.

```text
↑O → [7] → [4] → NIL
                  ▲
                  ↑A  cantidad = 2
```

**Paso 4 — Salida del ciclo.** `↑A <> NIL` es No. Se muestra `cantidad`: **2**.

**Pila vacía:** si `↑O = NIL`, ↑A también es NIL, no se entra al ciclo y se muestra cantidad 0.

La pila no cambia: ↑O sigue en el 7 y no se tocó ningún enlace.

Desconectar un nodo no libera su memoria; si se debe liberar, hay que usar la operación enseñada en clase.

[Ver SVG](ejercicio-04.svg) · [Ver PNG](ejercicio-04.png)
