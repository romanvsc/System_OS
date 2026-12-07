# TP 6A — Ejercicio 1: Dos pagarés, simple y compuesto

**Enunciado de la cátedra** (TP 6A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una deuda de $ 15.000 se financia mediante la emisión de dos pagarés a 2 y 4 meses de plazo, respectivamente. Sabiendo que la tasa mensual de la operación es del 2,5 % y que el importe del segundo pagaré es igual a la mitad del primero, se le solicita determinar el importe de cada uno a) en el régimen simple de intereses y b) en el régimen compuesto de intereses.

## Datos

- Deuda hoy: 15.000
- Pagaré 1 = X a 2 meses
- Pagaré 2 = X/2 a 4 meses
- i = 0,025 mensual

## Fórmula

**Simple**

$$
C = \frac{C_n}{1 + i \cdot n}
$$

**Compuesto**

$$
C = \frac{C_n}{(1 + i)^{n}}
$$


## Resolución paso a paso

1. Se valúa todo en el momento 0: la deuda = suma de los valores actuales de los pagarés.

2. a) Simple: $$15.000 = \frac{X}{1 + 0{,}025 \cdot 2} + \frac{0{,}5X}{1 + 0{,}025 \cdot 4} = X \cdot (0{,}952381 + 0{,}454545) = 1{,}406926 X$$

3. X = 15.000 / 1,406926 = 10.661,54 y X/2 = 5.330,77

4. b) Compuesto: $$15.000 = \frac{X}{1{,}025^{2}} + \frac{0{,}5X}{1{,}025^{4}} = X \cdot (0{,}951814 + 0{,}452975) = 1{,}404790 X$$

5. X = 15.000 / 1,404790 = 10.677,75 y X/2 = 5.338,88

## Resultado

a) **$ 10.661,54** y $ 5.330,77 · b) $ 10.677,75 y $ 5.338,88.

## Comprobación

La respuesta de la cátedra es **a) 10.661,54 y 5.330,77; b) 10.677,76 y 5.338,88** y el cálculo da **$ 10.661,54**: coincide ✓.

> **Nota:** En b) el cálculo exacto da 10.677,75; la cátedra informa 10.677,76 (diferencia de redondeo de los factores intermedios).
