# Trabajo práctico 2 — Ejercicio 7

## Enunciado y objetivo

Secuenta con dos estructuras tipo cola a cuyo inicio apuntan ^o y ^t respectivamente. Se
debe generar una tercer cola a cuyo inicio apunta ^E que tendrá los elementos
intercalados de la primer y segunda cola.

**Objetivo:** Intercalar dos colas en una tercera sin modificar las originales.

## Supuestos y variables

Cada vuelta copia un elemento de cada cola disponible; cuando una se termina, se copian los sobrantes de la otra. Las originales no se modifican. Un fallo de memoria deja la cola parcial y se informa.

**Función de las variables:** `↑X` y `↑Y` recorren las colas ↑o y ↑t; `↑E` es la cabeza de la cola nueva y `↑A` queda en su último; `↑M` pide espacio para cada nodo; `seguir` detiene ante falta de memoria.

Los nodos de cola tienen `dato` y `PS`, salvo cuando se indiquen otros campos. Los punteros a estructuras existentes se inicializan con sus referencias actuales. La notación de punteros y `New(COLA)` es didáctica: adaptala si la profesora indica otra. Desconectar un nodo y liberar su memoria son acciones distintas; no se inventa una operación de liberación.

## Cómo dibujar el diagrama completo

Dibujá `Inicio` en un óvalo y, debajo, un único rectángulo inicial con todas las asignaciones del primer bloque. Continuá siguiendo los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama sin operaciones saltea los bloques de la otra.

- **Rectángulo:** `↑o ← primero de la primera cola`; `↑t ← primero de la segunda cola`; `↑X ← ↑o`; `↑Y ← ↑t`; `↑E ← NIL`; `↑A ← ↑E`; `↑M ← ↑A`; `seguir ← 1`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `(↑X <> NIL O ↑Y <> NIL) Y seguir = 1`. Por **Sí**, a la derecha, ejecutá:
  - **Rombo IF:** `↑X <> NIL`.
    - **No (izquierda):** va directamente a la unión.
    - **Sí (derecha):**
      - **Rectángulo:** `↑M ← New(COLA)`.
      - **Rombo IF:** `↑M <> NIL`.
        - **No (izquierda):**
          - **Documento de salida:** `“No hay lugar; cola incompleta”`.
          - **Rectángulo:** `seguir ← 0`.
        - **Sí (derecha):**
          - **Rectángulo:** `↑M.dato ← ↑X.dato`; `↑M.PS ← NIL`.
          - **Rombo IF:** `↑E = NIL`.
            - **No (izquierda):**
              - **Rectángulo:** `↑A.PS ← ↑M`.
            - **Sí (derecha):**
              - **Rectángulo:** `↑E ← ↑M`.
            - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
          - **Rectángulo:** `↑A ← ↑M`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
      - **Rombo IF:** `seguir = 1`.
        - **No (izquierda):** va directamente a la unión.
        - **Sí (derecha):**
          - **Rectángulo:** `↑X ← ↑X.PS`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - **Rombo IF:** `↑Y <> NIL Y seguir = 1`.
    - **No (izquierda):** va directamente a la unión.
    - **Sí (derecha):**
      - **Rectángulo:** `↑M ← New(COLA)`.
      - **Rombo IF:** `↑M <> NIL`.
        - **No (izquierda):**
          - **Documento de salida:** `“No hay lugar; cola incompleta”`.
          - **Rectángulo:** `seguir ← 0`.
        - **Sí (derecha):**
          - **Rectángulo:** `↑M.dato ← ↑Y.dato`; `↑M.PS ← NIL`.
          - **Rombo IF:** `↑E = NIL`.
            - **No (izquierda):**
              - **Rectángulo:** `↑A.PS ← ↑M`.
            - **Sí (derecha):**
              - **Rectángulo:** `↑E ← ↑M`.
            - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
          - **Rectángulo:** `↑A ← ↑M`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
      - **Rombo IF:** `seguir = 1`.
        - **No (izquierda):** va directamente a la unión.
        - **Sí (derecha):**
          - **Rectángulo:** `↑Y ← ↑Y.PS`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - Al terminar, el segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.

Conectá la salida del último bloque a un único óvalo `Fin`. Los números de la explicación identifican ejercicios; solo los círculos indicados abajo son conectores dibujados.

## Conectores reales

- Círculo 1: vuelve justo antes del rombo `(↑X <> NIL O ↑Y <> NIL) Y seguir = 1`.

## Ejemplo paso a paso

Partimos de dos colas. La cola resultado (↑E cabeza, ↑A en su último) empieza vacía.

```text
↑o → [1] → [2] → [3] → NIL
↑t → [8] → NIL
↑E → NIL
```

**Paso 1 — Primera vuelta, copiar de ↑X.** `↑M ← New(COLA)` con 1. La cola resultado está vacía: `↑E ← ↑M`; después `↑A ← ↑M`. ↑X avanza.

```text
↑E → [1] → NIL
      ▲
      ↑A
```

**Paso 2 — Misma vuelta, copiar de ↑Y.** Se pide un nodo con 8. Ya hay nodos: `↑A.PS ← ↑M` lo engancha al final y `↑A ← ↑M`. ↑Y llega a NIL.

```text
↑E → [1] → [8] → NIL
            ▲
            ↑A
```

**Paso 3 — Segunda vuelta.** ↑X tiene el 2: se agrega al final. ↑Y es NIL: ese IF se saltea.

```text
↑E → [1] → [8] → [2] → NIL
                  ▲
                  ↑A
```

**Paso 4 — Tercera vuelta.** ↑X tiene el 3 (sobrante): se agrega al final. ↑X llega a NIL.

```text
↑E → [1] → [8] → [2] → [3] → NIL
                        ▲
                        ↑A
```

**Paso 5 — Salida.** ↑X y ↑Y son NIL: fin.

Como siempre se engancha detrás de ↑A, el orden se mantiene: 1, 8, 2, 3. ↑E no se mueve después del primer nodo. Las colas originales no cambian: se copiaron los datos.

[Ver diagrama SVG](ejercicio-07.svg) · [Ver diagrama PNG](ejercicio-07.png)
