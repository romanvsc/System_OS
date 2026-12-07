# TP 9 — Ejercicio 6: F) Valor actual de 20 cuotas con pagos adicionales

**Enunciado de la cátedra** (TP 9, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Tenemos una renta variable de 20 cuotas. La tasa de interés es el 2 % mensual. Determinar el valor actual. a) La 1–5 por $ 8.000; b) la 6–10 por $ 14.000; c) la 11–15 por $ 18.000; d) la 16–20 por $ 20.000; e) además, al momento 5, 10 y 15 se pagan en cada mes un monto adicional de $ 9.500.

## Datos

- i = 0,02 mensual
- Pagos adicionales de 9.500 en los momentos 5, 10 y 15

## Fórmula

$$
V = c \cdot (1 - v^{n})/i \cdot 1/(1+i)^{t}
$$

$$
A_n = V_{x} \cdot (1 + i)^{t}
$$


## Resolución paso a paso

1. Método de la cátedra (descomposición): cada tramo de cuotas iguales es una renta vencida; se calcula su valor actual un período antes de su primera cuota y se lo trae al momento 0 con 1/(1+i)ᵗ, donde t = cantidad de períodos que está diferido. Los pagos sueltos se actualizan con 1/(1+i)ᵐ.

|Bloque|Cuota|Cant.|Diferido t|Cálculo|Valor en 0|
|---|---|---|---|---|---|
|Cuotas 1–5|8.000,00|5|0|$$8.000{,}00 \cdot (1 - v^5)/0{,}020$$|37.707,68|
|Cuotas 6–10|14.000,00|5|5|$$14.000{,}00 \cdot (1 - v^5)/0{,}020 \cdot 1/(1+i)^5$$|59.767,76|
|Cuotas 11–15|18.000,00|5|10|$$18.000{,}00 \cdot (1 - v^5)/0{,}020 \cdot 1/(1+i)^10$$|69.600,21|
|Cuotas 16–20|20.000,00|5|15|$$20.000{,}00 \cdot (1 - v^5)/0{,}020 \cdot 1/(1+i)^15$$|70.043,40|
|Pago adicional (momento 5)|9.500,00|1|–|$$9.500{,}00/(1+i)^5$$|8.604,44|
|Pago adicional (momento 10)|9.500,00|1|–|$$9.500{,}00/(1+i)^10$$|7.793,31|
|Pago adicional (momento 15)|9.500,00|1|–|$$9.500{,}00/(1+i)^15$$|7.058,64|

2. Valor actual = 260.575,43

## Resultado

El valor actual es **$ 260.575,43**.
