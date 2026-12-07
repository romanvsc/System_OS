# TP 11 — Ejercicio 1: A) Valor actual de la renta variable

**Enunciado de la cátedra** (TP 11, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber el valor actual de una renta variable temporaria que consta de 18 pagos mensuales. La tasa de interés es el 3 % mensual. (Detalle de cuotas en el enunciado del TP.)

## Datos

- i = 0,03 mensual
- Renta vencida, valuación en el momento 0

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
|Cuotas 1–4|8.500,00|4|0|$$8.500{,}00 \cdot (1 - v^4)/0{,}030$$|31.595,34|
|Cuota 5|10.000,00|1|4|$$10.000{,}00 \cdot (1 - v^1)/0{,}030 \cdot 1/(1+i)^4$$|8.626,09|
|Cuotas 6–8|11.000,00|3|5|$$11.000{,}00 \cdot (1 - v^3)/0{,}030 \cdot 1/(1+i)^5$$|26.839,84|
|Cuota 9|7.000,00|1|8|$$7.000{,}00 \cdot (1 - v^1)/0{,}030 \cdot 1/(1+i)^8$$|5.364,92|
|Cuotas 10–18|11.000,00|9|9|$$11.000{,}00 \cdot (1 - v^9)/0{,}030 \cdot 1/(1+i)^9$$|65.641,45|

2. Valor actual = 138.067,62

## Resultado

El valor actual es **$ 138.067,62**.
