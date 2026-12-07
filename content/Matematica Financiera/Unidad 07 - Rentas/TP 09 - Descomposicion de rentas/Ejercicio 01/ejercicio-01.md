# TP 9 — Ejercicio 1: A) Valor actual de 9 cuotas variables

**Enunciado de la cátedra** (TP 9, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber el valor actual de una renta variable temporaria que consta de 9 cuotas. La tasa de interés es el 2 % mensual. a) Las tres primeras cuotas de $ 5.000; b) las tres siguientes de $ 6.000; c) las últimas tres de $ 8.000.

## Datos

- i = 0,02 mensual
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
|Cuotas 1–3|5.000,00|3|0|$$5.000{,}00 \cdot (1 - v^3)/0{,}020$$|14.419,42|
|Cuotas 4–6|6.000,00|3|3|$$6.000{,}00 \cdot (1 - v^3)/0{,}020 \cdot 1/(1+i)^3$$|16.305,29|
|Cuotas 7–9|8.000,00|3|6|$$8.000{,}00 \cdot (1 - v^3)/0{,}020 \cdot 1/(1+i)^6$$|20.486,45|

2. Valor actual = 51.211,15

## Resultado

El valor actual es **$ 51.211,15**.
