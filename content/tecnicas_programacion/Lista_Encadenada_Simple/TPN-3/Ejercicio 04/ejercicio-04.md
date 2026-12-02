# Trabajo práctico 3 — Ejercicio 4

## Enunciado y objetivo

Se ingresa un elemento por teclado. Se debe verificar que exista en una estructura LES. En caso de existir eliminarlo; en caso de no existir imprimir el mensaje correspondiente.

**Objetivo:** Buscar y borrar la primera coincidencia.

## Supuestos y función de las variables

↑C es la cabeza; ↑A señala la coincidencia; ↑N el anterior; DATO es el valor ingresado y b indica si se encontró.

Se usan nodos con `dato` y `PS`. Una cabeza existente se inicializa con su referencia actual; `NIL` indica ausencia de nodo. `New(LES)` es la sintaxis acordada para crear nodos. La notación deberá ajustarse si la profesora enseña otra. Desconectar un nodo no libera su memoria; no se inventa una instrucción para liberarla.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En todos los rombos **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑C ← cabeza de la lista existente`; `↑A ← NIL`; `↑N ← NIL`; `DATO ← 0`; `b ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **Rectángulo:** `↑A ← ↑C`; `↑N ← NIL`; `b ← 0`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `↑A <> NIL Y b = 0`. Por **Sí**, a la derecha, ejecutá:
  - **Rombo IF:** `↑A.dato = DATO`.
    - **No (izquierda):**
      - **Rectángulo:** `↑N ← ↑A`; `↑A ← ↑A.PS`.
    - **Sí (derecha):**
      - **Rectángulo:** `b ← 1`.
    - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.
  - Al terminar, el segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el siguiente bloque.
- **Rombo IF:** `b = 1`.
  - **No (izquierda):**
    - **Documento de salida:** `“Elemento no encontrado”`.
  - **Sí (derecha):**
    - **Rombo IF:** `↑N = NIL`.
      - **No (izquierda):**
        - **Rectángulo:** `↑N.PS ← ↑A.PS`.
      - **Sí (derecha):**
        - **Rectángulo:** `↑C ← ↑A.PS`.
      - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.
    - **Rectángulo:** `↑A.PS ← NIL`.
    - **Documento de salida:** `“Elemento eliminado”`.
  - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `↑A <> NIL Y b = 0`.

## Ejemplo paso a paso

Partimos de esta lista y se ingresa `DATO = 2`.

```text
↑C → [1] → [2] → [3] → NIL
```

**Paso 1 — Buscar (círculo 1).** ↑A avanza y ↑N lo sigue un nodo atrás, hasta encontrar el 2 (`b ← 1`).

```text
↑C → [1] → [2] → [3] → NIL
      ▲     ▲
      ↑N    ↑A               b = 1
```

**Paso 2 — Saltear el nodo.** `b = 1` Sí. `↑N = NIL` es No (el 2 no es el primero), entonces `↑N.PS ← ↑A.PS`: el 1 pasa a apuntar al 3.

```text
↑C → [1] ─────────→ [3] → NIL
            [2] ───┘
             ▲
             ↑A
```

**Paso 3 — Desconectar.** `↑A.PS ← NIL`. El 2 queda suelto. Se muestra "Elemento eliminado".

```text
↑C → [1] → [3] → NIL
↑A → [2] → NIL      (suelto)
```

**Si se borra el primero** (`DATO = 1`): ↑A lo encuentra enseguida y ↑N sigue en NIL. Por **Sí** se hace `↑C ← ↑A.PS`: la cabeza pasa al 2.

```text
↑N → NIL
↑C ──────→ [2] → [3] → NIL
↑A → [1] ─┘
```

Después `↑A.PS ← NIL` y queda `↑C → [2] → [3] → NIL`.

**Si no existe**, ↑A llega a NIL con `b = 0`: "Elemento no encontrado" y la lista no se toca.

[Ver diagrama SVG](ejercicio-04.svg) · [Ver diagrama PNG](ejercicio-04.png)
