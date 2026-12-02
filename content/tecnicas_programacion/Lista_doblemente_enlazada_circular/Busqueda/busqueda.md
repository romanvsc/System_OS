# Lista doblemente enlazada circular — busqueda

## Enunciado y objetivo

Buscar sin modificar la lista.

**Objetivo:** Buscar sin modificar la lista.

## Supuestos y función de las variables

↑C conserva la cabeza; ↑A recorre; DATO es el valor; b = 1 indica coincidencia y detener = 1 finaliza. Si se vuelve a la cabeza sin encontrarlo, termina.

Una cabeza existente se inicializa con su referencia actual y una lista nueva comienza en `NIL`. En este práctico LDEC y LDESC nombran la misma estructura. Los nodos LDESC usan `PA` y `PS`. Desconectar un nodo no libera su memoria; no se inventa una instrucción de liberación.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑C ← cabeza de la LDESC existente`; `↑A ← NIL`; `DATO ← 0`; `b ← 0`; `detener ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **Rectángulo:** `b ← 0`; `detener ← 0`.
- **Rombo IF:** `↑C <> NIL`.
  - **No (izquierda):** va directamente a la unión.
  - **Sí (derecha):**
    - **Rectángulo:** `↑A ← ↑C`.
    - **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `detener = 0`. Por **Sí**, a la derecha, ejecutá:
      - **Rombo IF:** `↑A.dato = DATO`.
        - **No (izquierda):**
          - **Rectángulo:** `↑A ← ↑A.PS`.
          - **Rombo IF:** `↑A = ↑C`.
            - **No (izquierda):** va directamente a la unión.
            - **Sí (derecha):**
              - **Rectángulo:** `detener ← 1`.
            - Uní las ramas físicamente debajo de sus bloques antes de continuar.
        - **Sí (derecha):**
          - **Rectángulo:** `b ← 1`; `detener ← 1`.
        - Uní las ramas físicamente debajo de sus bloques antes de continuar.
      - El segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el bloque siguiente.
  - Uní las ramas físicamente debajo de sus bloques antes de continuar.
- **Rombo IF:** `b = 1`.
  - **No (izquierda):**
    - **Documento de salida:** `“Dato no encontrado”`.
  - **Sí (derecha):**
    - **Documento de salida:** `“Dato encontrado”`.
  - Uní las ramas físicamente debajo de sus bloques antes de continuar.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `detener = 0`.

## Ejemplo paso a paso

Partimos de esta doble circular y se ingresa `DATO = 30` (no está).

```text
↑C → [10] ⇄ [20]
       ▲      ▲
       └PS/PA─┘
```

**Paso 1.** No está vacía: `↑A ← ↑C`, `b ← 0`, `detener ← 0`.

**Paso 2.** 10 no es 30: ↑A avanza al 20. ¿Volvió a ↑C? No.

```text
              ↑A
              ▼
↑C → [10] ⇄ [20]
       ▲      ▲
       └PS/PA─┘            b = 0
```

**Paso 3.** 20 no es 30: ↑A avanza y vuelve al 10. `↑A = ↑C`: `detener ← 1`.

**Paso 4.** `b = 1` es No: "no encontrado". Se revisaron los dos nodos una sola vez.

**Buscando 20**, en el paso 3 coincide: `b ← 1` y `detener ← 1` juntos.

[Ver diagrama SVG](busqueda.svg) · [Ver diagrama PNG](busqueda.png)
