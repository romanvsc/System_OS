# Trabajo práctico 2 — Ejercicio 4

## Enunciado y objetivo

Secuenta con una estructura tipo pila a cuyo inicio apunta ^T, cardada con valores
numéricos se deben ingresar los elementos impares de la pila a una estructura tipo cola a
cuyo inicio apunta ^R.

**Objetivo:** Copiar los valores impares de la pila a una cola nueva.

## Supuestos y variables

Los valores se suponen enteros; MOD 2 <> 0 incluye impares negativos. La pila no se modifica y la cola ↑R empieza vacía. Si falla una reserva se informa y queda una copia parcial.

**Función de las variables:** `↑T` conserva el tope de la pila y `↑S` la recorre; `↑R` es la cabeza de la cola nueva y `↑A` queda en su último; `↑M` pide espacio para cada nodo nuevo; `seguir` detiene el recorrido ante falta de memoria.

Los nodos de cola tienen `dato` y `PS`, salvo cuando se indiquen otros campos. Los punteros a estructuras existentes se inicializan con sus referencias actuales. La notación de punteros y `New(COLA)` es didáctica: adaptala si la profesora indica otra. Desconectar un nodo y liberar su memoria son acciones distintas; no se inventa una operación de liberación.

## Cómo dibujar el diagrama completo

Dibujá `Inicio` en un óvalo y, debajo, un único rectángulo inicial con todas las asignaciones del primer bloque. Continuá siguiendo los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama sin operaciones saltea los bloques de la otra.

- **Rectángulo:** `↑T ← tope de la pila existente`; `↑S ← ↑T`; `↑R ← NIL`; `↑A ← ↑R`; `↑M ← ↑A`; `seguir ← 1`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `↑S <> NIL Y seguir = 1`. Por **Sí**, a la derecha, ejecutá:
  - **Rombo IF:** `↑S.dato MOD 2 <> 0`.
    - **No (izquierda):** va directamente a la unión.
    - **Sí (derecha):**
      - **Rectángulo:** `↑M ← New(COLA)`.
      - **Rombo IF:** `↑M <> NIL`.
        - **No (izquierda):**
          - **Documento de salida:** `“No hay lugar; cola incompleta”`.
          - **Rectángulo:** `seguir ← 0`.
        - **Sí (derecha):**
          - **Rectángulo:** `↑M.dato ← ↑S.dato`; `↑M.PS ← NIL`.
          - **Rombo IF:** `↑R = NIL`.
            - **No (izquierda):**
              - **Rectángulo:** `↑A.PS ← ↑M`.
            - **Sí (derecha):**
              - **Rectángulo:** `↑R ← ↑M`.
            - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
          - **Rectángulo:** `↑A ← ↑M`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - **Rectángulo:** `↑S ← ↑S.PS`.
  - Al terminar, el segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.

Conectá la salida del último bloque a un único óvalo `Fin`. Los números de la explicación identifican ejercicios; solo los círculos indicados abajo son conectores dibujados.

## Conectores reales

- Círculo 1: vuelve justo antes del rombo `↑S <> NIL Y seguir = 1`.

## Ejemplo paso a paso

Partimos de esta pila. La cola nueva empieza vacía: ↑R, ↑A y ↑M en NIL.

```text
↑T → [3] → [4] → [5] → NIL      (pila)
↑R → NIL                        (cola)
```

**Paso 1 — ↑S en el 3 (impar).** `↑M ← New(COLA)`, `↑M.dato ← 3`, `↑M.PS ← NIL`. La cola está vacía (`↑R = NIL`): `↑R ← ↑M`. Después `↑A ← ↑M`. ↑S baja.

```text
↑T → [3] → [4] → [5] → NIL
            ▲
            ↑S
↑R → [3] → NIL
      ▲
      ↑A
```

**Paso 2 — ↑S en el 4 (par).** No se hace nada. ↑S baja.

**Paso 3 — ↑S en el 5 (impar).** Se pide otro nodo con 5. La cola ya no está vacía: `↑A.PS ← ↑M` lo engancha detrás del 3. Después `↑A ← ↑M`. ↑S llega a NIL.

```text
↑R → [3] → [5] → NIL
            ▲
            ↑A
```

**Paso 4 — Salida.** `↑S <> NIL` es No: fin.

Como la cola se arma desde cero, ↑A siempre está en el último: no hace falta recorrerla para agregar. Los impares quedan en el orden en que se leyeron desde el tope. La pila no cambia: se copiaron los datos.

[Ver diagrama SVG](ejercicio-04.svg) · [Ver diagrama PNG](ejercicio-04.png)
