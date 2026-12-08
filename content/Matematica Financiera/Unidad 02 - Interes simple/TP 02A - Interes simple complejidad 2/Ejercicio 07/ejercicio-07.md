# TP 2A — Ejercicio 7: Pagar al contado o en un año

**Enunciado de la cátedra** (TP 2A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una persona puede comprar una moto pagando $ 19.500 al contado o bien pagando $ 20.800 dentro de un año. Aunque dispone ahora del dinero para pagar al contado, duda entre hacerlo o invertirlo al 10 % anual. Determinar qué alternativa es la más ventajosa.

## Datos

- Contado: $ 19.500 hoy
- Financiado: $ 20.800 dentro de 1 año
- Se puede invertir al 10 % anual (interés simple)

## Fórmula

$$
C_n = C \cdot (1 + i \cdot n)
$$


## Resolución paso a paso

**1. La idea.** No se pueden comparar $ 19.500 de hoy con $ 20.800 de dentro de un año: la plata de hoy puede ganar interés. Hay que llevar las dos opciones al mismo momento.

**2. Llevar el contado al año.** Si en vez de pagar al contado invierte los $ 19.500 un año al 10 %:

$$
C_n = 19.500 \cdot (1 + 0{,}10 \cdot 1) = 19.500 \cdot 1{,}10 = 21.450
$$

**3. Comparar en el año.** Dentro de un año tiene $ 21.450 y tiene que pagar $ 20.800:

$$
21.450 - 20.800 = 650
$$

Le sobran $ 650, así que conviene financiar.

## Resultado

Conviene **la segunda opción**: invertir el dinero y pagar $ 20.800 dentro de un año. Gana $ 650,00.

## Comprobación

La otra forma es traer los $ 20.800 a hoy, despejando C de $$C_n = C \cdot (1 + i \cdot n)$$:

$$
C = \frac{20.800}{1{,}10} = 18.909{,}09
$$

Hoy, pagar en un año equivale a pagar $ 18.909,09, menos que los $ 19.500 del contado ✓.

Coincide con la respuesta de la cátedra (**la segunda**) ✓.
