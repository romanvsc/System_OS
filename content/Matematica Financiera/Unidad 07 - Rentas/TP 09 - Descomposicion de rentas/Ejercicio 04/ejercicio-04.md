# TP 9 — Ejercicio 4: D) Valor actual de 12 cuotas variables

**Enunciado de la cátedra** (TP 9, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea saber el valor actual de una renta variable de 12 cuotas. La tasa de interés es el 2 % mensual. a) La 1–2 a $ 8.000; b) las 3–5 a $ 9.000; c) la 6–9 a $ 10.000; d) la 10–12 a $ 15.000.

## Datos

- i = 0,02 mensual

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
|Cuotas 1–2|8.000,00|2|0|$$8.000{,}00 \cdot (1 - v^2)/0{,}020$$|15.532,49|
|Cuotas 3–5|9.000,00|3|2|$$9.000{,}00 \cdot (1 - v^3)/0{,}020 \cdot 1/(1+i)^2$$|24.947,09|
|Cuotas 6–9|10.000,00|4|5|$$10.000{,}00 \cdot (1 - v^4)/0{,}020 \cdot 1/(1+i)^5$$|34.487,77|
|Cuotas 10–12|15.000,00|3|9|$$15.000{,}00 \cdot (1 - v^3)/0{,}020 \cdot 1/(1+i)^9$$|36.196,57|

2. Valor actual = 111.163,91

## Resultado

El valor actual es **$ 111.163,91**.
