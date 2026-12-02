# Trabajo práctico 2 — Ejercicio 8

## Enunciado y objetivo

Secuenta con una cola a cuyo inicio apunta ^u. Se ingresa por teclado dos pares de
valores que indican acción , dato.
Las acciones posibles son insertar, borrar, buscar .
Por ejemplo el par insertar 5 significa que se debe insertar el 5 en la estructura. Tener
presente las restricciones que posee este tipo de estructuras, en caso de no ser posible la
acción informar al usuario con un mensaje.

**Objetivo:** Procesar exactamente dos acciones sobre una cola.

## Supuestos y variables

Se adopta 1 insertar, 2 buscar y 3 borrar. Para insertar, ↑A recorre desde la cabeza hasta el último. Para borrar se sacan los nodos por adelante y se pasan a una cola auxiliar en orden, omitiendo la primera coincidencia; después se restaura la cola.

**Función de las variables:** `↑u` es la cabeza; `↑A` recorre (hasta el último al insertar, buscando al buscar, y como último de la auxiliar al borrar); `↑M` pide espacio para el nodo nuevo; `↑H` es la cabeza de la auxiliar; `↑P` es el nodo que se saca y `↑Q` el retirado; `b` indica coincidencia y `pares` cuenta los pares procesados.

Los nodos de cola tienen `dato` y `PS`, salvo cuando se indiquen otros campos. Los punteros a estructuras existentes se inicializan con sus referencias actuales. La notación de punteros y `New(COLA)` es didáctica: adaptala si la profesora indica otra. Desconectar un nodo y liberar su memoria son acciones distintas; no se inventa una operación de liberación.

## Cómo dibujar el diagrama completo

Dibujá `Inicio` en un óvalo y, debajo, un único rectángulo inicial con todas las asignaciones del primer bloque. Continuá siguiendo los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama sin operaciones saltea los bloques de la otra.

- **Rectángulo:** `↑u ← primero de la cola existente`; `↑A ← ↑u`; `↑M ← ↑A`; `↑H ← NIL`; `↑P ← NIL`; `↑Q ← NIL`; `ACCION ← 0`; `DATO ← 0`; `b ← 0`; `pares ← 0`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `pares < 2`. Por **Sí**, a la derecha, ejecutá:
  - **Paralelogramo de entrada:** `ACCION, DATO`.
  - **Rombo IF:** `ACCION = 1`.
    - **No (izquierda):** va directamente a la unión.
    - **Sí (derecha):**
      - **Rectángulo:** `↑A ← ↑u`.
      - **Rombo IF:** `↑u <> NIL`.
        - **No (izquierda):** va directamente a la unión.
        - **Sí (derecha):**
          - **WHILE, círculo 2:** poné el primer círculo 2 antes del rombo `↑A.PS <> NIL`. Por **Sí**, a la derecha, ejecutá:
            - **Rectángulo:** `↑A ← ↑A.PS`.
            - Al terminar, el segundo círculo 2 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
      - **Rectángulo:** `↑M ← New(COLA)`.
      - **Rombo IF:** `↑M <> NIL`.
        - **No (izquierda):**
          - **Documento de salida:** `“No hay lugar”`.
        - **Sí (derecha):**
          - **Rectángulo:** `↑M.dato ← DATO`; `↑M.PS ← NIL`.
          - **Rombo IF:** `↑u = NIL`.
            - **No (izquierda):**
              - **Rectángulo:** `↑A.PS ← ↑M`.
            - **Sí (derecha):**
              - **Rectángulo:** `↑u ← ↑M`.
            - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
          - **Rectángulo:** `↑A ← ↑M`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - **Rombo IF:** `ACCION = 2`.
    - **No (izquierda):** va directamente a la unión.
    - **Sí (derecha):**
      - **Rectángulo:** `↑A ← ↑u`; `b ← 0`.
      - **WHILE, círculo 3:** poné el primer círculo 3 antes del rombo `↑A <> NIL Y b = 0`. Por **Sí**, a la derecha, ejecutá:
        - **Rombo IF:** `↑A.dato = DATO`.
          - **No (izquierda):**
            - **Rectángulo:** `↑A ← ↑A.PS`.
          - **Sí (derecha):**
            - **Rectángulo:** `b ← 1`.
          - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
        - Al terminar, el segundo círculo 3 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.
      - **Rombo IF:** `b = 1`.
        - **No (izquierda):**
          - **Documento de salida:** `“Elemento no encontrado”`.
        - **Sí (derecha):**
          - **Documento de salida:** `“Elemento encontrado”`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - **Rombo IF:** `ACCION = 3`.
    - **No (izquierda):** va directamente a la unión.
    - **Sí (derecha):**
      - **Rectángulo:** `↑H ← NIL`; `↑A ← NIL`; `↑Q ← NIL`; `b ← 0`.
      - **WHILE, círculo 4:** poné el primer círculo 4 antes del rombo `↑u <> NIL`. Por **Sí**, a la derecha, ejecutá:
        - **Rectángulo:** `↑P ← ↑u`; `↑u ← ↑P.PS`; `↑P.PS ← NIL`.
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
        - Al terminar, el segundo círculo 4 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.
      - **Rectángulo:** `↑u ← ↑H`; `↑H ← NIL`.
      - **Rombo IF:** `b = 0`.
        - **No (izquierda):** va directamente a la unión.
        - **Sí (derecha):**
          - **Documento de salida:** `“Elemento no encontrado; no se puede borrar”`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - **Rombo IF:** `ACCION <> 1 Y ACCION <> 2 Y ACCION <> 3`.
    - **No (izquierda):** va directamente a la unión.
    - **Sí (derecha):**
      - **Documento de salida:** `“Acción inválida”`.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - **Rectángulo:** `pares ← pares + 1`.
  - Al terminar, el segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.

Conectá la salida del último bloque a un único óvalo `Fin`. Los números de la explicación identifican ejercicios; solo los círculos indicados abajo son conectores dibujados.

## Conectores reales

- Círculo 1: vuelve justo antes del rombo `pares < 2`.
- Círculo 2: vuelve justo antes del rombo `↑A.PS <> NIL`.
- Círculo 3: vuelve justo antes del rombo `↑A <> NIL Y b = 0`.
- Círculo 4: vuelve justo antes del rombo `↑u <> NIL`.

## Ejemplo paso a paso

Acciones: 1 = insertar, 2 = buscar, 3 = borrar. Partimos de esta cola y se ingresan `(3, 2)` y `(1, 5)`.

```text
↑u → [1] → [2] → NIL
```

**Primer par: borrar el 2.** En una cola solo se saca por adelante, así que se sacan todos y se pasan a una auxiliar (↑H cabeza, ↑A en su último), salvo el que se borra.

**Paso 1 — Sacar el 1 (círculo 4).** `↑P ← ↑u`, `↑u ← ↑P.PS`, `↑P.PS ← NIL`. No es el 2: va a la auxiliar vacía (`↑H ← ↑P`) y `↑A ← ↑P`.

```text
↑u → [2] → NIL
↑H → [1] → NIL
      ▲
      ↑A
```

**Paso 2 — Sacar el 2.** Es el buscado: `↑Q ← ↑P`, `b ← 1`. No pasa a la auxiliar. ↑u queda en NIL.

```text
↑u → NIL
↑H → [1] → NIL
↑Q → [2] → NIL    (retirado)
```

**Paso 3 — Devolver.** `↑u ← ↑H`, `↑H ← NIL`.

```text
↑u → [1] → NIL
```

**Segundo par: insertar el 5.**

**Paso 4 — Llegar al último (círculo 2).** `↑A ← ↑u`. La cola no está vacía; `↑A.PS` ya es NIL, así que ↑A se queda en el 1.

**Paso 5 — Pedir espacio y enganchar.** `↑M ← New(COLA)` con 5 y `↑M.PS ← NIL`. `↑u = NIL` es No: `↑A.PS ← ↑M` y `↑A ← ↑M`.

```text
↑u → [1] → [5] → NIL
            ▲
            ↑A
```

`pares` llega a 2 y termina. Se respeta la regla de la cola: se inserta por el final y se saca por adelante.

[Ver diagrama SVG](ejercicio-08.svg) · [Ver diagrama PNG](ejercicio-08.png)
