# Lista simplemente enlazada — busqueda

## Enunciado y objetivo

Buscar un dato sin modificar la lista.

**Objetivo:** Buscar un dato sin modificar la lista.

## Supuestos y función de las variables

↑C conserva la cabeza, ↑A recorre, ↑N guarda el nodo anterior y b = 1 indica coincidencia; DATO es el valor buscado.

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
    - **Documento de salida:** `“Dato no encontrado”`.
  - **Sí (derecha):**
    - **Documento de salida:** `“Dato encontrado”`.
  - Uní las dos ramas físicamente debajo de sus bloques antes de continuar.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `↑A <> NIL Y b = 0`.

## Ejemplo paso a paso

Partimos de esta lista y se ingresa `DATO = 20`.

```text
↑C → [10] → [20] → [30] → NIL
```

**Paso 1 — Preparar.** `↑A ← ↑C`, `↑N ← NIL`, `b ← 0`. ↑N va a quedar siempre un nodo atrás de ↑A (sirve si después se quiere borrar).

```text
↑N → NIL
↑C → [10] → [20] → [30] → NIL
       ▲
       ↑A                       b = 0
```

**Paso 2 — Primera vuelta.** 10 no es 20: `↑N ← ↑A`, `↑A ← ↑A.PS`.

```text
↑C → [10] → [20] → [30] → NIL
       ▲      ▲
       ↑N     ↑A                b = 0
```

**Paso 3 — Segunda vuelta.** 20 es el buscado: `b ← 1`.

**Paso 4 — Salida.** `b = 1`: se informa que se encontró.

**Si no existe**, ↑A termina en NIL con `b = 0` (y ↑N en el último nodo).

La lista no cambia.

[Ver diagrama SVG](busqueda.svg) · [Ver diagrama PNG](busqueda.png)
