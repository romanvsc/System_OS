# Trabajo práctico 1 — Ejercicio 2

## Enunciado

Se cuenta con una pila a cuyo inicio apunta ↑Y, se ingresan por teclado pares de valores, contiene nombre y edad de pacientes del doctor Francis. El fin viene dado por un cero.

## Supuestos y variables

La edad 0 termina el ingreso; ese par no se inserta. Cada nodo contiene `nombre`, `edad` y `PS`. `New(PILA)` es una notación didáctica.

↑Y es el tope; ↑P es el nodo nuevo; seguir = 0 detiene la carga por falta de memoria.

Se usa una pila enlazada con campo `PS`. Los punteros a pilas existentes se inicializan con su tope actual; `NIL` representa ausencia de nodo. La notación es didáctica y deberá adaptarse si la profesora indica otra para pilas.

## Cómo dibujar el diagrama completo

Dibujá un óvalo `Inicio` y, debajo, **un único rectángulo inicial** con las asignaciones del primer bloque. Después seguí las instrucciones en orden. En todos los rombos, **No sale a la izquierda y Sí a la derecha**; las ramas vacías se dibujan como líneas que saltean los bloques de la otra rama.

- **Rectángulo:** `↑Y ← tope de pila existente`; `↑P ← NIL`; `NOMBRE ← ""`; `EDAD ← 0`; `seguir ← 1`.
- **Paralelogramo de entrada:** `NOMBRE, EDAD`.
- **WHILE, círculo 1:** colocar el primer círculo 1 justo antes del rombo `EDAD <> 0 Y seguir = 1`. Por **Sí**, a la derecha, ejecutar el cuerpo:
  - **Rectángulo:** `↑P ← New(PILA)`.
  - **Rombo IF:** `↑P <> NIL`.
    - **No (izquierda):**
      - **Documento de salida:** `“No hay lugar”`.
      - **Rectángulo:** `seguir ← 0`.
    - **Sí (derecha):**
      - **Rectángulo:** `↑P.nombre ← NOMBRE`; `↑P.edad ← EDAD`; `↑P.PS ← ↑Y`; `↑Y ← ↑P`.
    - Unir físicamente las dos ramas por debajo de sus operaciones y continuar con el siguiente bloque.
  - **Rombo IF:** `seguir = 1`.
    - **No (izquierda):** seguir directamente hasta la unión.
    - **Sí (derecha):**
      - **Paralelogramo de entrada:** `NOMBRE, EDAD`.
    - Unir físicamente las dos ramas por debajo de sus operaciones y continuar con el siguiente bloque.
  - Al terminar el cuerpo, llegar al segundo círculo 1, que retorna al primero. Por **No**, a la izquierda del rombo, salir del ciclo hacia el siguiente bloque.

Desde la salida del último bloque, conectá un único óvalo `Fin`. Los números que identifican ejercicios o pasos de esta explicación no son conectores.

## Conectores reales

- Círculo 1: vuelve justo antes del rombo `EDAD <> 0 Y seguir = 1`.

## Ejemplo paso a paso

Partimos de una pila que ya tiene un paciente, y se ingresan `Ana, 20`, después `Luis, 35` y por último una edad 0.

```text
↑Y → [Eva, 50] → NIL
```

**Paso 1 — Rectángulo inicial y primera entrada.** ↑Y queda en el tope actual, ↑P en NIL. Se ingresa `NOMBRE = Ana`, `EDAD = 20`. Como `EDAD <> 0` y `seguir = 1`, se entra al ciclo.

**Paso 2 — Crear el nodo.** `↑P ← New(PILA)` crea un nodo suelto, todavía fuera de la pila. `↑P <> NIL` es Sí, así que se cargan los datos.

```text
↑P → [Ana, 20]          (suelto, todavía no está en la pila)

↑Y → [Eva, 50] → NIL
```

**Paso 3 — Enlazar el nodo.** `↑P.PS ← ↑Y` hace que el nodo nuevo apunte al tope actual. La pila todavía no cambió: ↑Y sigue en Eva.

```text
↑P → [Ana, 20] ─┐
                ▼
      ↑Y → [Eva, 50] → NIL
```

**Paso 4 — Mover el tope.** `↑Y ← ↑P`: el tope pasa a ser el nodo nuevo. Ahora Ana está arriba de Eva.

```text
↑Y → [Ana, 20] → [Eva, 50] → NIL
      ▲
      ↑P
```

> El orden importa: si se hiciera `↑Y ← ↑P` antes de `↑P.PS ← ↑Y`, el nodo nuevo apuntaría a sí mismo y se perdería Eva.

**Paso 5 — Siguiente entrada: Luis, 35.** Como `seguir = 1`, se lee otro par y se vuelve al rombo por el círculo 1. Se repiten los pasos 2 a 4: Luis se crea, apunta a Ana, y el tope pasa a Luis.

```text
↑Y → [Luis, 35] → [Ana, 20] → [Eva, 50] → NIL
```

**Paso 6 — Edad 0.** Se lee una edad 0: `EDAD <> 0` es No y se sale del ciclo hacia `Fin`. Ese par no se inserta.

Resultado: el último que entró (Luis) quedó en el tope. Eso es LIFO: el último en entrar es el primero que va a salir.

**¿Y si no hay memoria?** Si en el paso 2 `↑P = NIL`, se muestra "No hay lugar", `seguir ← 0`, no se toca ningún enlace y la pila queda como estaba. Como `seguir = 0`, no se lee otro par y el ciclo termina.

Desconectar un nodo no libera su memoria; si se debe liberar, hay que usar la operación enseñada en clase.

[Ver SVG](ejercicio-02.svg) · [Ver PNG](ejercicio-02.png)
