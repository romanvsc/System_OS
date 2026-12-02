# Trabajo práctico 1 — Ejercicio 6

## Enunciado

Se cuenta con dos pilas a cuyos inicios apuntan las variables ↑U y ↑I, se deben intercalar los elementos de ambas en una tercer pila a cuyo inicio apuntará ↑O. Es decir, el primer elemento de ↑U, el primer elemento de ↑I y así sucesivamente.

## Supuestos y variables

Desde el tope del resultado se pide U1, I1, U2, I2 y luego sobrantes. Se copian datos y los originales se conservan. `New(PILA)` es didáctico. Si falla una reserva, se informa y se devuelve solo la parte ya copiada, en orden, como resultado incompleto.

↑A y ↑B recorren los originales; ↑H es pila auxiliar; ↑O es el resultado; ↑P crea o mueve nodos; seguir indica si se pudo seguir reservando memoria.

Se usa una pila enlazada con campo `PS`. Los punteros a pilas existentes se inicializan con su tope actual; `NIL` representa ausencia de nodo. La notación es didáctica y deberá adaptarse si la profesora indica otra para pilas.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y, debajo, **un único rectángulo inicial** con las asignaciones del primer bloque. Después seguí las instrucciones en orden. En todos los rombos, **No sale a la izquierda y Sí a la derecha**; las ramas vacías se dibujan como líneas que saltean los bloques de la otra rama.

- **Rectángulo:** `↑U ← tope de primera pila`; `↑I ← tope de segunda pila`; `↑A ← ↑U`; `↑B ← ↑I`; `↑O ← NIL`; `↑H ← NIL`; `↑P ← NIL`; `seguir ← 1`.
- **WHILE, círculo 1:** colocar el primer círculo 1 justo antes del rombo `(↑A <> NIL O ↑B <> NIL) Y seguir = 1`. Por **Sí**, a la derecha, ejecutar el cuerpo:
  - **Rombo IF:** `↑A <> NIL`.
    - **No (izquierda):** seguir directamente hasta la unión.
    - **Sí (derecha):**
      - **Rectángulo:** `↑P ← New(PILA)`.
      - **Rombo IF:** `↑P <> NIL`.
        - **No (izquierda):**
          - **Documento de salida:** `“No hay lugar; resultado incompleto”`.
          - **Rectángulo:** `seguir ← 0`.
        - **Sí (derecha):**
          - **Rectángulo:** `↑P.dato ← ↑A.dato`; `↑P.PS ← ↑H`; `↑H ← ↑P`; `↑A ← ↑A.PS`.
        - Unir físicamente las dos ramas por debajo de sus operaciones y continuar con el siguiente bloque.
    - Unir físicamente las dos ramas por debajo de sus operaciones y continuar con el siguiente bloque.
  - **Rombo IF:** `↑B <> NIL Y seguir = 1`.
    - **No (izquierda):** seguir directamente hasta la unión.
    - **Sí (derecha):**
      - **Rectángulo:** `↑P ← New(PILA)`.
      - **Rombo IF:** `↑P <> NIL`.
        - **No (izquierda):**
          - **Documento de salida:** `“No hay lugar; resultado incompleto”`.
          - **Rectángulo:** `seguir ← 0`.
        - **Sí (derecha):**
          - **Rectángulo:** `↑P.dato ← ↑B.dato`; `↑P.PS ← ↑H`; `↑H ← ↑P`; `↑B ← ↑B.PS`.
        - Unir físicamente las dos ramas por debajo de sus operaciones y continuar con el siguiente bloque.
    - Unir físicamente las dos ramas por debajo de sus operaciones y continuar con el siguiente bloque.
  - Al terminar el cuerpo, llegar al segundo círculo 1, que retorna al primero. Por **No**, a la izquierda del rombo, salir del ciclo hacia el siguiente bloque.
- **WHILE, círculo 2:** colocar el primer círculo 2 justo antes del rombo `↑H <> NIL`. Por **Sí**, a la derecha, ejecutar el cuerpo:
  - **Rectángulo:** `↑P ← ↑H`; `↑H ← ↑H.PS`; `↑P.PS ← ↑O`; `↑O ← ↑P`.
  - Al terminar el cuerpo, llegar al segundo círculo 2, que retorna al primero. Por **No**, a la izquierda del rombo, salir del ciclo hacia el siguiente bloque.

Desde la salida del último bloque, conectá un único óvalo `Fin`. Los números que identifican ejercicios o pasos de esta explicación no son conectores.

## Conectores reales

- Círculo 1: vuelve justo antes del rombo `(↑A <> NIL O ↑B <> NIL) Y seguir = 1`.
- Círculo 2: vuelve justo antes del rombo `↑H <> NIL`.

## Ejemplo paso a paso

Partimos de dos pilas. La pila resultado ↑O y la auxiliar ↑H empiezan vacías.

```text
↑U → [1] → [2] → NIL
↑I → [8] → NIL
↑H → NIL
↑O → NIL
```

**¿Por qué una pila auxiliar ↑H?** En una pila solo se inserta arriba. Si copiáramos 1, 8, 2 directamente en ↑O, quedaría al revés (2 arriba). Por eso primero se apilan en ↑H (queda invertido) y después se pasan de ↑H a ↑O, que los vuelve a invertir y quedan en el orden pedido.

**Paso 1 — Primera vuelta del ciclo 1, copiar de U.** ↑A está en el 1. Se crea ↑P, se copia el 1, `↑P.PS ← ↑H` y `↑H ← ↑P`. ↑A baja al 2.

```text
↑U → [1] → [2] → NIL
            ▲
            ↑A
↑H → [1] → NIL
```

**Paso 2 — Misma vuelta, copiar de I.** ↑B está en el 8. Se crea otro nodo con 8 y se apila en ↑H. ↑B baja a NIL.

```text
↑I → [8] → NIL
            ▲
            ↑B
↑H → [8] → [1] → NIL
```

**Paso 3 — Segunda vuelta del ciclo 1.** ↑A todavía tiene el 2: se copia y se apila en ↑H. ↑A baja a NIL. ↑B ya es NIL, así que ese IF se saltea (es el sobrante de la pila más larga).

```text
↑H → [2] → [8] → [1] → NIL
```

Ahora ↑A y ↑B son NIL: se sale del ciclo 1.

**Paso 4 — Ciclo 2, pasar de ↑H a ↑O (primera vuelta).** `↑P ← ↑H` toma el nodo de arriba, `↑H ← ↑H.PS` baja el tope de H, `↑P.PS ← ↑O` lo engancha sobre O y `↑O ← ↑P` lo hace tope. **No se crean nodos**: se mueven.

```text
↑H → [8] → [1] → NIL
↑O → [2] → NIL
```

**Paso 5 — Segunda vuelta.** Se mueve el 8.

```text
↑H → [1] → NIL
↑O → [8] → [2] → NIL
```

**Paso 6 — Tercera vuelta.** Se mueve el 1. ↑H queda en NIL y se sale del ciclo 2.

```text
↑H → NIL
↑O → [1] → [8] → [2] → NIL
```

Resultado: desde el tope, **1 (de U), 8 (de I), 2 (sobrante de U)**. Las pilas ↑U y ↑I quedan igual, porque se copiaron los datos y solo se movieron ↑A y ↑B.

Desconectar un nodo no libera su memoria; si se debe liberar, hay que usar la operación enseñada en clase.

[Ver SVG](ejercicio-06.svg) · [Ver PNG](ejercicio-06.png)
