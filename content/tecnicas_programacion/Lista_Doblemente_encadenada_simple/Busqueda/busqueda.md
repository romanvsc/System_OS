# Lista doblemente enlazada simple — busqueda

## Enunciado y objetivo

Buscar un valor sin modificar la LDES.

**Objetivo:** Buscar un valor sin modificar la LDES.

## Supuestos y función de las variables

↑C conserva la cabeza, ↑A recorre, DATO es el valor buscado y b = 1 indica coincidencia.

La LDES no es circular y usa `PA` y `PS`. Una cabeza existente se inicializa con su referencia actual y una lista nueva comienza en `NIL`. Se utiliza `New(LDES)` para crear nodos. Desconectar un nodo no libera su memoria; no se inventa una instrucción de liberación.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑C ← cabeza de la LDES existente`; `↑A ← NIL`; `DATO ← 0`; `b ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **Rectángulo:** `↑A ← ↑C`; `b ← 0`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `↑A <> NIL Y b = 0`. Por **Sí**, a la derecha, ejecutá:
  - **Rombo IF:** `↑A.dato = DATO`.
    - **No (izquierda):**
      - **Rectángulo:** `↑A ← ↑A.PS`.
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

Partimos de esta lista y se ingresa `DATO = 20`.

```text
NIL ← [10] ⇄ [20] → NIL
        ▲
        ↑C
```

**Paso 1 — Preparar.** `↑A ← ↑C`, `b ← 0`.

**Paso 2 — Primera vuelta.** 10 no es 20: `↑A ← ↑A.PS`.

```text
NIL ← [10] ⇄ [20] → NIL
               ▲
               ↑A          b = 0
```

**Paso 3 — Segunda vuelta.** 20 coincide: `b ← 1`. Se informa que se encontró.

**Si se busca 30**, ↑A pasa del 20 a NIL con `b = 0` y se informa que no está.

```text
NIL ← [10] ⇄ [20] → NIL
                     ▲
                     ↑A    b = 0
```

Para buscar alcanza con ir por PS; la lista no cambia.

[Ver diagrama SVG](busqueda.svg) · [Ver diagrama PNG](busqueda.png)
