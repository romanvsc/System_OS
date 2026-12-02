# Colas: teoría básica

## ¿Qué es una cola?

Una **cola** guarda elementos siguiendo la regla **FIFO** (*First In, First Out*): el primero que entra es el primero que sale. Es como una fila para comprar entradas: quien llegó primero es atendido primero y quien llega se agrega al final.

```text
↑C → [10] → [20] → [30] → NIL
                   ↑A (recorrió hasta el último)
```

Aquí 10 es el primero en salir y 30 es el último que ingresó. Si agregamos 40, queda después de 30. Si quitamos el primero, sale 10 y 20 pasa a ser el primero.

## Representación de los ejemplos

Suponemos una cola de nodos enlazados: cada nodo guarda `dato` y `PS`, un enlace al siguiente. Como en clase, usamos tres punteros:

- `↑C`: la cabeza de la cola (o el nombre que dé el enunciado). Nunca se mueve para recorrer.
- `↑A ← ↑C`: el auxiliar que se mueve. Para insertar, avanza con `↑A ← ↑A.PS` mientras `↑A.PS <> NIL` y queda parado en el último nodo.
- `↑M ← ↑A`: el auxiliar que pide espacio con `↑M ← New(COLA)` para crear el nodo nuevo.

- **Cola vacía:** `↑C = NIL`; no hay último que buscar.
- **Un solo nodo:** `↑C` apunta a él y su `PS` es `NIL`; `↑A` ya está en el último.
- **Varios nodos:** `↑A` recorre desde `↑C` hasta el nodo cuyo `PS` es `NIL`.

El campo de un nodo se consulta solo si el puntero que lo señala no es `NIL`: por eso el recorrido de `↑A` va dentro de `IF ↑C <> NIL`.

## Operaciones básicas

- **Insertar al final:** llevar `↑A` hasta el último, pedir `↑M ← New(COLA)` y verificar `↑M <> NIL`. Cargar `↑M.dato` y poner `↑M.PS ← NIL`. Si `↑C = NIL`, la cabeza pasa a ser el nuevo (`↑C ← ↑M`); si no, el último lo enlaza (`↑A.PS ← ↑M`). Finalmente `↑A ← ↑M`, así `↑A` queda en el nuevo último. Si no hay memoria, se informa y la cola no cambia. [Ver ejemplo](Insercion/insercion.md).
- **Extraer el primero:** si la cola no está vacía, guardar el primero en `↑A ← ↑C`, avanzar la cabeza con `↑C ← ↑C.PS`, mostrar `↑A.dato` y desconectarlo con `↑A.PS ← NIL`. Si era el único nodo, `↑C` queda en `NIL` sola. [Ver ejemplo](Extraccion/extraccion.md).
- **Consultar el primero:** comprobar que el primero no sea `NIL` y mostrar su dato sin modificar la cola; si está vacía, informarlo.
- **Buscar:** con esta representación puede recorrerse mediante un puntero auxiliar, sin cambiar los enlaces ni los extremos. Si solo se permiten operaciones FIFO en clase, habrá que adaptar el procedimiento usando las operaciones enseñadas. [Ver ejemplo](Busqueda/busqueda.md).

Para quitar un valor que no es el primero, los ejercicios de este práctico usan una cola auxiliar: se van retirando nodos del frente y agregando al final de la auxiliar, salvo la primera coincidencia. Así se conserva el orden de los demás. Desconectar un nodo no es lo mismo que liberar su memoria.

## Cola y pila

En una **cola** se inserta al final y se extrae del primero: FIFO. En una **pila** se inserta y se extrae por el tope: LIFO, el último en entrar es el primero en salir.

La representación y `New(COLA)` se usan como supuestos didácticos; se ajustarán si los ejemplos de la profesora usan una sintaxis distinta.
