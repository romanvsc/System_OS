# TP 10 — Ejercicio 1: A) Valor actual de la renta variable

**Enunciado de la cátedra** (TP 10, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber el valor actual de una renta variable temporaria que consta de 12 pagos mensuales. La tasa de interés es el 3 % mensual. (Detalle de cuotas en el enunciado del TP.)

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
|Cuotas 1–3|6.500,00|3|0|$$6.500{,}00 \cdot (1 - v^3)/0{,}030$$|18.385,97|
|Cuota 4|7.000,00|1|3|$$7.000{,}00 \cdot (1 - v^1)/0{,}030 \cdot 1/(1+i)^3$$|6.219,41|
|Cuota 5|7.000,00|1|4|$$7.000{,}00 \cdot (1 - v^1)/0{,}030 \cdot 1/(1+i)^4$$|6.038,26|
|Cuotas 6–8|8.000,00|3|5|$$8.000{,}00 \cdot (1 - v^3)/0{,}030 \cdot 1/(1+i)^5$$|19.519,88|
|Cuotas 9–12|9.000,00|4|8|$$9.000{,}00 \cdot (1 - v^4)/0{,}030 \cdot 1/(1+i)^8$$|26.408,81|

2. Valor actual = 76.572,33

## Resultado

El valor actual es **$ 76.572,33**.
