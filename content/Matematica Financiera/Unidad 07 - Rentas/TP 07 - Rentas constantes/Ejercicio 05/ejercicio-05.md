# TP 7 — Ejercicio 5: Depósitos para el hijo

**Enunciado de la cátedra** (TP 7, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un señor desea que su hijo reciba $ 500.000 al cumplir 21 años. Para ello, realiza depósitos anuales a partir de la fecha de nacimiento, que ganan el 5 % anual. Determinar el importe de cada depósito, sabiendo que no se realizan pagos cuando el hijo cumpla 21 años.

## Datos

- A = 500.000 a los 21 años
- i = 0,05 anual
- Depósitos a los 0, 1, …, 20 años: $$n = 21$$

## Fórmula

$$
C = A_n/(1+i) \cdot i/[(1+i)^{n} - 1]
$$


## Resolución paso a paso

1. Los depósitos van de los 0 a los 20 años (21 depósitos) y el monto se mide a los 21, un período después del último: es el valor final de una renta adelantada.

2. $$[(1{,}05)^{21} - 1]/0{,}05 \cdot 1{,}05 = 37{,}5052$$

3. $$c = \frac{500.000}{37{,}5052} = 13.331{,}48$$

## Resultado

Cada depósito es de **$ 13.331,48**.

## Comprobación

La respuesta de la cátedra es **13.331,48** y el cálculo da **$ 13.331,48**: coincide ✓.
