# Lista simplemente enlazada — recorrido

## Enunciado y objetivo

Recorrer y mostrar los nodos.

**Objetivo:** Recorrer y mostrar los nodos.

## Supuestos y función de las variables

↑C conserva la cabeza y ↑A recorre. Si la lista está vacía no se muestran datos.

Se usan nodos con `dato` y `PS`. Una cabeza existente se inicializa con su referencia actual; `NIL` indica ausencia de nodo. `New(LES)` es la sintaxis acordada para crear nodos. La notación deberá ajustarse si la profesora enseña otra. Desconectar un nodo no libera su memoria; no se inventa una instrucción para liberarla.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y debajo un **único rectángulo inicial** con las asignaciones del primer bloque. Después seguí los bloques en orden. En todos los rombos **No sale por la izquierda y Sí por la derecha**. Una rama vacía saltea los bloques de la otra.

- **Rectángulo:** `↑C ← cabeza de la lista existente`; `↑A ← ↑C`.
- **WHILE, círculo 1:** poné el primer círculo 1 antes del rombo `↑A <> NIL`. Por **Sí**, a la derecha, ejecutá:
  - **Documento de salida:** `↑A.dato`.
  - **Rectángulo:** `↑A ← ↑A.PS`.
  - Al terminar, el segundo círculo 1 retorna al primero. Por **No**, a la izquierda, salí del ciclo hacia el siguiente bloque.

Desde la salida del último bloque conectá un único óvalo `Fin`. Los números de esta explicación no son conectores; los conectores reales se indican a continuación.

## Conectores reales

- Círculo 1: regresa justo antes de `↑A <> NIL`.

## Ejemplo paso a paso

Partimos de esta lista:

```text
↑C → [10] → [20] → NIL
```

**Paso 1 — Rectángulo inicial.** `↑A ← ↑C`. ↑C queda fijo en la cabeza; el que se mueve es ↑A.

```text
↑C → [10] → [20] → NIL
       ▲
       ↑A
```

**Paso 2 — Primera vuelta.** `↑A <> NIL`: se muestra **10** y `↑A ← ↑A.PS`.

```text
↑C → [10] → [20] → NIL
              ▲
              ↑A
```

**Paso 3 — Segunda vuelta.** Se muestra **20** y ↑A pasa a NIL.

```text
↑C → [10] → [20] → NIL
                    ▲
                    ↑A
```

**Paso 4 — Salida.** `↑A <> NIL` es No: fin.

Si se recorriera moviendo ↑C, se perdería la cabeza de la lista. Por eso se usa un auxiliar.

[Ver diagrama SVG](recorrido.svg) · [Ver diagrama PNG](recorrido.png)
