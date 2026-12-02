# Trabajo práctico 1 — Ejercicio 5

## Enunciado

Se tiene una pila llamada pilon ya cargada con valores a cuyo tope apunta ↑Y. Se lee por teclado un nº, imprimir el contenido de la pila hasta encontrar ese nº, caso contrario informar con un mensaje si el elemento no existe.

## Supuestos y variables

Se muestra también el número coincidente y solo se considera la primera coincidencia desde el tope. Si no aparece se muestran todos y luego el mensaje.

↑A recorre; b = 1 significa que se encontró el número.

Se usa una pila enlazada con campo `PS`. Los punteros a pilas existentes se inicializan con su tope actual; `NIL` representa ausencia de nodo. La notación es didáctica y deberá adaptarse si la profesora indica otra para pilas.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y, debajo, **un único rectángulo inicial** con las asignaciones del primer bloque. Después seguí las instrucciones en orden. En todos los rombos, **No sale a la izquierda y Sí a la derecha**; las ramas vacías se dibujan como líneas que saltean los bloques de la otra rama.

- **Rectángulo:** `↑Y ← tope de pilon existente`; `↑A ← ↑Y`; `DATO ← 0`; `b ← 0`.
- **Paralelogramo de entrada:** `DATO`.
- **WHILE, círculo 1:** colocar el primer círculo 1 justo antes del rombo `↑A <> NIL Y b = 0`. Por **Sí**, a la derecha, ejecutar el cuerpo:
  - **Documento de salida:** `↑A.dato`.
  - **Rombo IF:** `↑A.dato = DATO`.
    - **No (izquierda):**
      - **Rectángulo:** `↑A ← ↑A.PS`.
    - **Sí (derecha):**
      - **Rectángulo:** `b ← 1`.
    - Unir físicamente las dos ramas por debajo de sus operaciones y continuar con el siguiente bloque.
  - Al terminar el cuerpo, llegar al segundo círculo 1, que retorna al primero. Por **No**, a la izquierda del rombo, salir del ciclo hacia el siguiente bloque.
- **Rombo IF:** `b = 0`.
  - **No (izquierda):** seguir directamente hasta la unión.
  - **Sí (derecha):**
    - **Documento de salida:** `“El elemento no existe”`.
  - Unir físicamente las dos ramas por debajo de sus operaciones y continuar con el siguiente bloque.

Desde la salida del último bloque, conectá un único óvalo `Fin`. Los números que identifican ejercicios o pasos de esta explicación no son conectores.

## Conectores reales

- Círculo 1: vuelve justo antes del rombo `↑A <> NIL Y b = 0`.

## Ejemplo paso a paso

Partimos de esta pila y se ingresa `DATO = 5`.

```text
↑Y → [8] → [5] → [2] → NIL
```

**Paso 1 — Rectángulo inicial y entrada.** ↑A arranca en el tope y `b ← 0`.

```text
↑Y → [8] → [5] → [2] → NIL
      ▲
      ↑A                     b = 0
```

**Paso 2 — Primera vuelta.** Se muestra **8**. Como 8 no es 5, por **No** ↑A baja.

```text
↑Y → [8] → [5] → [2] → NIL
            ▲
            ↑A               b = 0
```

**Paso 3 — Segunda vuelta.** Se muestra **5**. Como 5 es el buscado, por **Sí** `b ← 1` y ↑A se queda ahí.

```text
↑Y → [8] → [5] → [2] → NIL
            ▲
            ↑A               b = 1
```

**Paso 4 — Salida.** `b = 0` es falso, se sale del ciclo. En el rombo `b = 0` se va por **No**: no hay mensaje. Se mostraron **8 y 5**; el 2 no se muestra porque está después del encontrado.

**¿Y si no existe?** Con `DATO = 9` se muestran 8, 5 y 2, ↑A llega a NIL con `b = 0` y se muestra "El elemento no existe".

```text
↑Y → [8] → [5] → [2] → NIL
                        ▲
                        ↑A   b = 0
```

La pila no cambia: solo se mueve ↑A.

Desconectar un nodo no libera su memoria; si se debe liberar, hay que usar la operación enseñada en clase.

[Ver SVG](ejercicio-05.svg) · [Ver PNG](ejercicio-05.png)
