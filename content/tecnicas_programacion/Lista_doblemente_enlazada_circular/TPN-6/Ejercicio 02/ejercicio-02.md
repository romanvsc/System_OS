# Trabajo práctico 6 — Ejercicio 2

## Enunciado y objetivo

Se cuenta con una estructura tipo LDESC a cuyo inicio apunta ^T, cargada con nombres de un curso de inglés. El operador ingresa nombres los cuales deben ser eliminados de la estructura e insertados en una estructura tipo cola.

**Objetivo:** Transferir todas las coincidencias de cada nombre a una cola nueva.

## Supuestos y función de las variables

Cada nodo de la LDESC y de la cola guarda nombre. ↑T es la cabeza de origen y ↑B la recorre; ↑N/↑S guardan vecinos y ↑P conserva el nodo retirado. La cola nueva sigue la convención de la cátedra: ↑C es su cabeza, ↑A queda en su último y ↑M pide espacio para cada nodo. pendientes cuenta los nodos presentes al iniciar cada búsqueda; transferidos cuenta los copiados y seguir detiene al fallar memoria. Se engancha la copia en la cola antes de retirar el original. El corte es NOMBRE = "fin".

Una cabeza existente se inicializa con su referencia actual y una lista nueva comienza en `NIL`. En este práctico LDEC y LDESC nombran la misma estructura. Los nodos LDESC usan `PA` y `PS`. Desconectar un nodo no libera su memoria; no se inventa una instrucción de liberación.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑T ← cabeza de la LDESC existente`; `↑B ← NIL`; `↑N ← NIL`; `↑S ← NIL`; `↑P ← NIL`; `↑C ← NIL`; `↑A ← ↑C`; `↑M ← ↑A`; `NOMBRE ← ""`; `pendientes ← 0`; `transferidos ← 0`; `seguir ← 1`.
- **Paralelogramo de entrada:** `NOMBRE`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `NOMBRE <> "fin" Y seguir = 1`. Por **Sí**, a la derecha, ejecutá:
  - **Rombo IF:** `↑T <> NIL`.
    - **No (izquierda):**
      - **Documento de salida:** `“Nombre no encontrado”`.
    - **Sí (derecha):**
      - **Rectángulo:** `↑B ← ↑T`; `pendientes ← 1`.
      - **WHILE, círculo 2:** poné el primer círculo 2 antes del rombo `↑B.PS <> ↑T`. Por **Sí**, a la derecha, ejecutá:
        - **Rectángulo:** `↑B ← ↑B.PS`; `pendientes ← pendientes + 1`.
        - Al terminar, el segundo círculo 2 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.
      - **Rectángulo:** `↑B ← ↑T`; `transferidos ← 0`.
      - **WHILE, círculo 3:** poné el primer círculo 3 antes del rombo `pendientes > 0 Y seguir = 1`. Por **Sí**, a la derecha, ejecutá:
        - **Rombo IF:** `↑B.nombre = NOMBRE`.
          - **No (izquierda):**
            - **Rectángulo:** `↑B ← ↑B.PS`.
          - **Sí (derecha):**
            - **Rectángulo:** `↑M ← New(COLA)`.
            - **Rombo IF:** `↑M <> NIL`.
              - **No (izquierda):**
                - **Documento de salida:** `“No hay lugar; transferencia incompleta”`.
                - **Rectángulo:** `seguir ← 0`.
              - **Sí (derecha):**
                - **Rectángulo:** `↑M.nombre ← ↑B.nombre`; `↑M.PS ← NIL`.
                - **Rombo IF:** `↑C = NIL`.
                  - **No (izquierda):**
                    - **Rectángulo:** `↑A.PS ← ↑M`.
                  - **Sí (derecha):**
                    - **Rectángulo:** `↑C ← ↑M`.
                  - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
                - **Rectángulo:** `↑A ← ↑M`; `↑P ← ↑B`.
                - **Rombo IF:** `↑B.PS = ↑B`.
                  - **No (izquierda):**
                    - **Rectángulo:** `↑N ← ↑B.PA`; `↑S ← ↑B.PS`; `↑N.PS ← ↑S`; `↑S.PA ← ↑N`.
                    - **Rombo IF:** `↑B = ↑T`.
                      - **No (izquierda):** va directamente a la unión.
                      - **Sí (derecha):**
                        - **Rectángulo:** `↑T ← ↑S`.
                      - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
                    - **Rectángulo:** `↑B ← ↑S`.
                  - **Sí (derecha):**
                    - **Rectángulo:** `↑T ← NIL`; `↑B ← NIL`.
                  - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
                - **Rectángulo:** `↑P.PA ← NIL`; `↑P.PS ← NIL`; `transferidos ← transferidos + 1`.
              - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
          - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
        - **Rectángulo:** `pendientes ← pendientes - 1`.
        - Al terminar, el segundo círculo 3 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.
      - **Rombo IF:** `seguir = 1`.
        - **No (izquierda):** va directamente a la unión.
        - **Sí (derecha):**
          - **Rombo IF:** `transferidos = 0`.
            - **No (izquierda):**
              - **Documento de salida:** `“Coincidencias transferidas”`; `transferidos`.
            - **Sí (derecha):**
              - **Documento de salida:** `“Nombre no encontrado”`.
            - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - **Rombo IF:** `seguir = 1`.
    - **No (izquierda):** va directamente a la unión.
    - **Sí (derecha):**
      - **Paralelogramo de entrada:** `NOMBRE`.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - Al terminar, el segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: vuelve justo antes del rombo `NOMBRE <> "fin" Y seguir = 1`.
- Círculo 2: vuelve justo antes del rombo `↑B.PS <> ↑T`.
- Círculo 3: vuelve justo antes del rombo `pendientes > 0 Y seguir = 1`.

## Ejemplo paso a paso

Partimos de esta doble circular y de una cola vacía (↑C cabeza, ↑A en su último). Se ingresan `Ana` y después `fin`.

```text
↑T → [Ana] ⇄ [Luis] ⇄ [Eva]
       ▲                ▲
       └──── PS/PA ─────┘
↑C → NIL
```

**Paso 1 — Contar (círculo 2).** ↑B recorre la circular: hay 3 nodos, `pendientes = 3`. ↑B vuelve a ↑T.

**Paso 2 — Ana coincide.** Primero se **copia a la cola** (así, si falta memoria, no se pierde): `↑M ← New(COLA)` con Ana. La cola está vacía: `↑C ← ↑M`; después `↑A ← ↑M`.

```text
↑C → [Ana] → NIL
       ▲
       ↑A
```

**Paso 3 — Retirar de la circular.** `↑P ← ↑B`. No es el único. `↑N ← ↑B.PA` (Eva) y `↑S ← ↑B.PS` (Luis). `↑N.PS ← ↑S` (Eva apunta adelante a Luis) y `↑S.PA ← ↑N` (Luis apunta atrás a Eva). Como era la cabeza, `↑T ← ↑S`. ↑B pasa a Luis.

```text
       ↑B       ↑N
       ▼        ▼
↑T → [Luis] ⇄ [Eva]
       ▲        ▲
       └PS/PA───┘
↑P → [Ana]   (PA y PS en NIL: retirada)
```

**Paso 4 — Luis y Eva.** No coinciden; pendientes llega a 0. Se muestra "Coincidencias transferidas" y 1.

**Paso 5 — `fin`.** Termina.

```text
↑T → [Luis] ⇄ [Eva]       (circular)
↑C → [Ana] → NIL          (cola)
```

Si después se ingresara otro nombre que coincide, su copia se engancha detrás de ↑A, que ya está en el último de la cola. Se cuenta con `pendientes` en lugar de "volver a ↑T", porque ↑T cambia cuando se borra la cabeza.

[Ver diagrama SVG](ejercicio-02.svg) · [Ver diagrama PNG](ejercicio-02.png)
