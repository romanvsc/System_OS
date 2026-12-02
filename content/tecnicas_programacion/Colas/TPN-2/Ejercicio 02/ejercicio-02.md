# Trabajo práctico 2 — Ejercicio 2

## Enunciado y objetivo

Secuenta con una estructura tipo cola a cuyo inicio apunta ^F. El operador ingresa por
teclado un número el cuál debe ser borrado en caso de no poder hacerlo se debe imprimir
el mensaje correspondiente.

**Objetivo:** Eliminar la primera coincidencia y mantener el orden.

## Supuestos y variables

Se retira la primera coincidencia y se conserva el orden del resto. Como en una cola solo se saca por adelante, se sacan todos los nodos y se pasan a una cola auxiliar, salvo el que se borra.

**Función de las variables:** `↑F` es la cabeza de la cola; `↑H` es la cabeza de la auxiliar y `↑A` recorre hasta quedar en su último; `↑P` es el nodo que se saca; `↑Q` guarda el retirado; `DATO` es el buscado y `b` indica si ya se retiró.

Los nodos de cola tienen `dato` y `PS`, salvo cuando se indiquen otros campos. Los punteros a estructuras existentes se inicializan con sus referencias actuales. La notación de punteros y `New(COLA)` es didáctica: adaptala si la profesora indica otra. Desconectar un nodo y liberar su memoria son acciones distintas; no se inventa una operación de liberación.

## Cómo dibujar el diagrama completo

Dibujá `Inicio` en un óvalo y, debajo, un único rectángulo inicial con todas las asignaciones del primer bloque. Continuá siguiendo los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama sin operaciones saltea los bloques de la otra.

- **Rectángulo:** `↑F ← primero de la cola existente`; `↑A ← NIL`; `↑H ← NIL`; `↑P ← NIL`; `↑Q ← NIL`; `DATO ← 0`; `b ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `↑F <> NIL`. Por **Sí**, a la derecha, ejecutá:
  - **Rectángulo:** `↑P ← ↑F`; `↑F ← ↑P.PS`; `↑P.PS ← NIL`.
  - **Rombo IF:** `↑P.dato = DATO Y b = 0`.
    - **No (izquierda):**
      - **Rombo IF:** `↑H = NIL`.
        - **No (izquierda):**
          - **Rectángulo:** `↑A.PS ← ↑P`.
        - **Sí (derecha):**
          - **Rectángulo:** `↑H ← ↑P`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
      - **Rectángulo:** `↑A ← ↑P`.
    - **Sí (derecha):**
      - **Rectángulo:** `↑Q ← ↑P`; `b ← 1`.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - Al terminar, el segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.
- **Rectángulo:** `↑F ← ↑H`; `↑H ← NIL`.
- **Rombo IF:** `b = 0`.
  - **No (izquierda):** va directamente a la unión.
  - **Sí (derecha):**
    - **Documento de salida:** `“Elemento no encontrado; no se puede borrar”`.
  - Uní ambas ramas físicamente por debajo de sus bloques y continuá.

Conectá la salida del último bloque a un único óvalo `Fin`. Los números de la explicación identifican ejercicios; solo los círculos indicados abajo son conectores dibujados.

## Conectores reales

- Círculo 1: vuelve justo antes del rombo `↑F <> NIL`.

## Ejemplo paso a paso

Partimos de esta cola y se ingresa `DATO = 5`. La auxiliar (↑H cabeza, ↑A en su último) empieza vacía.

```text
↑F → [3] → [5] → [7] → NIL
↑H → NIL
```

**Paso 1 — Sacar el 3 (círculo 1).** `↑P ← ↑F`, `↑F ← ↑P.PS`, `↑P.PS ← NIL`: el 3 queda suelto. No es el 5 y la auxiliar está vacía: `↑H ← ↑P`. Después `↑A ← ↑P`.

```text
↑F → [5] → [7] → NIL
↑H → [3] → NIL
      ▲
      ↑A
```

**Paso 2 — Sacar el 5.** Es el buscado y `b = 0`: `↑Q ← ↑P`, `b ← 1`. No pasa a la auxiliar.

```text
↑F → [7] → NIL
↑H → [3] → NIL
↑Q → [5] → NIL     (retirado)        b = 1
```

**Paso 3 — Sacar el 7.** No se borra (b ya es 1). La auxiliar no está vacía: `↑A.PS ← ↑P` lo engancha detrás del 3 y `↑A ← ↑P`. ↑F queda en NIL y termina el ciclo.

```text
↑F → NIL
↑H → [3] → [7] → NIL
            ▲
            ↑A
```

**Paso 4 — Devolver la cola.** `↑F ← ↑H` y `↑H ← NIL`. Como `b = 1`, no hay mensaje.

```text
↑F → [3] → [7] → NIL
```

El orden se conserva (3 antes que 7) porque siempre se agrega al final de la auxiliar, donde está ↑A. **Si el número no existe**, todos los nodos pasan a la auxiliar, la cola queda igual y se muestra "Elemento no encontrado; no se puede borrar".

[Ver diagrama SVG](ejercicio-02.svg) · [Ver diagrama PNG](ejercicio-02.png)
