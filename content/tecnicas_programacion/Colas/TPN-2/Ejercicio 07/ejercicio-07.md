# Trabajo práctico 2 — Ejercicio 7

## Enunciado y objetivo

Secuenta con dos estructuras tipo cola a cuyo inicio apuntan ^o y ^t respectivamente. Se
debe generar una tercer cola a cuyo inicio apunta ^E que tendrá los elementos
intercalados de la primer y segunda cola.

**Objetivo:** Intercalar dos colas en una tercera sin modificar las originales.

## Supuestos y variables

↑A y ↑B recorren; ↑E/↑U son primero y último del resultado. Cada iteración copia un elemento de cada cola disponible; al terminar una, se copian los sobrantes. Un fallo deja la cola parcial y se informa.

**Función de las variables:** `↑o` y `↑t` son los primeros originales; `↑A` y `↑B` recorren; `↑E` y `↑U` son los extremos de la nueva cola; `↑P` señala el nuevo nodo; `seguir` detiene la copia ante falta de memoria.

Los nodos de cola tienen `dato` y `PS`, salvo cuando se indiquen otros campos. Los punteros a estructuras existentes se inicializan con sus referencias actuales. La notación de punteros y `New(COLA)` es didáctica: adaptala si la profesora indica otra. Desconectar un nodo y liberar su memoria son acciones distintas; no se inventa una operación de liberación.

## Cómo dibujar el diagrama completo

Dibujá `Inicio` en un óvalo y, debajo, un único rectángulo inicial con todas las asignaciones del primer bloque. Continuá siguiendo los bloques en orden. En cada rombo **No sale por la izquierda y Sí por la derecha**. Una rama sin operaciones saltea los bloques de la otra.

- **Rectángulo:** `↑o ← primero de la primera cola`; `↑t ← primero de la segunda cola`; `↑A ← ↑o`; `↑B ← ↑t`; `↑E ← NIL`; `↑U ← NIL`; `↑P ← NIL`; `seguir ← 1`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `(↑A <> NIL O ↑B <> NIL) Y seguir = 1`. Por **Sí**, a la derecha, ejecutá:
  - **Rombo IF:** `↑A <> NIL`.
    - **No (izquierda):** va directamente a la unión.
    - **Sí (derecha):**
      - **Rectángulo:** `↑P ← New(COLA)`.
      - **Rombo IF:** `↑P <> NIL`.
        - **No (izquierda):**
          - **Documento de salida:** `“No hay lugar; cola incompleta”`.
          - **Rectángulo:** `seguir ← 0`.
        - **Sí (derecha):**
          - **Rectángulo:** `↑P.dato ← ↑A.dato`; `↑P.PS ← NIL`.
          - **Rombo IF:** `↑E = NIL`.
            - **No (izquierda):**
              - **Rectángulo:** `↑U.PS ← ↑P`.
            - **Sí (derecha):**
              - **Rectángulo:** `↑E ← ↑P`.
            - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
          - **Rectángulo:** `↑U ← ↑P`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
      - **Rombo IF:** `seguir = 1`.
        - **No (izquierda):** va directamente a la unión.
        - **Sí (derecha):**
          - **Rectángulo:** `↑A ← ↑A.PS`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - **Rombo IF:** `↑B <> NIL Y seguir = 1`.
    - **No (izquierda):** va directamente a la unión.
    - **Sí (derecha):**
      - **Rectángulo:** `↑P ← New(COLA)`.
      - **Rombo IF:** `↑P <> NIL`.
        - **No (izquierda):**
          - **Documento de salida:** `“No hay lugar; cola incompleta”`.
          - **Rectángulo:** `seguir ← 0`.
        - **Sí (derecha):**
          - **Rectángulo:** `↑P.dato ← ↑B.dato`; `↑P.PS ← NIL`.
          - **Rombo IF:** `↑E = NIL`.
            - **No (izquierda):**
              - **Rectángulo:** `↑U.PS ← ↑P`.
            - **Sí (derecha):**
              - **Rectángulo:** `↑E ← ↑P`.
            - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
          - **Rectángulo:** `↑U ← ↑P`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
      - **Rombo IF:** `seguir = 1`.
        - **No (izquierda):** va directamente a la unión.
        - **Sí (derecha):**
          - **Rectángulo:** `↑B ← ↑B.PS`.
        - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
    - Uní ambas ramas físicamente por debajo de sus bloques y continuá.
  - Al terminar, el segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo y seguí con el próximo bloque.

Conectá la salida del último bloque a un único óvalo `Fin`. Los números de la explicación identifican ejercicios; solo los círculos indicados abajo son conectores dibujados.

## Conectores reales

- Círculo 1: regresa justo antes de `(↑A <> NIL O ↑B <> NIL) Y seguir = 1`.

## Ejemplo paso a paso

Partimos de dos colas. La cola resultado (↑E primero, ↑U último) empieza vacía.

```text
↑o → [1] → [2] → [3] → NIL
↑t → [8] → NIL
↑E → NIL   ↑U → NIL
```

**Paso 1 — Primera vuelta, copiar de ↑A.** Se crea ↑P con 1. La cola resultado está vacía: `↑E ← ↑P`; después `↑U ← ↑P`. ↑A avanza.

```text
↑E → [1] → NIL
      ▲
      ↑U
```

**Paso 2 — Misma vuelta, copiar de ↑B.** Se crea ↑P con 8. Ya hay nodos: `↑U.PS ← ↑P` lo engancha al final y `↑U ← ↑P`. ↑B avanza a NIL.

```text
↑E → [1] → [8] → NIL
            ▲
            ↑U
```

**Paso 3 — Segunda vuelta.** ↑A tiene el 2: se agrega al final. ↑B es NIL: ese IF se saltea.

```text
↑E → [1] → [8] → [2] → NIL
                  ▲
                  ↑U
```

**Paso 4 — Tercera vuelta.** ↑A tiene el 3 (sobrante): se agrega al final. ↑A llega a NIL.

```text
↑E → [1] → [8] → [2] → [3] → NIL
                        ▲
                        ↑U
```

**Paso 5 — Salida.** ↑A y ↑B son NIL: fin.

Como siempre se inserta **por ↑U (el final)**, el orden se mantiene: 1, 8, 2, 3. ↑E no se mueve después del primer nodo. Las colas originales no cambian: se copiaron los datos.

[Ver diagrama SVG](ejercicio-07.svg) · [Ver diagrama PNG](ejercicio-07.png)
