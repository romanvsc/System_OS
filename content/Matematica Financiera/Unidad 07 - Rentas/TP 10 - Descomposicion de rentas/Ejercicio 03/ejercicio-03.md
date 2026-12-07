# TP 10 — Ejercicio 3: C) Valor actual de 20 cuotas con pagos extra

**Enunciado de la cátedra** (TP 10, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Tenemos una renta variable de 20 cuotas. La tasa de interés es el 1,50 % mensual. Determinar el valor actual. (Detalle de cuotas y pagos adicionales en el enunciado del TP.)

## Datos

- i = 0,015 mensual
- Pagos adicionales en los momentos 4, 8 y 12
- Las cuotas 15 a 18 no figuran en el enunciado: se toman como no pagadas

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
|Cuotas 1–4|8.000,00|4|0|$$8.000{,}00 \cdot (1 - v^4)/0{,}015$$|30.835,08|
|Cuotas 5–9|14.000,00|5|4|$$14.000{,}00 \cdot (1 - v^5)/0{,}015 \cdot 1/(1+i)^4$$|63.085,86|
|Cuotas 10–14|18.000,00|5|9|$$18.000{,}00 \cdot (1 - v^5)/0{,}015 \cdot 1/(1+i)^9$$|75.291,56|
|Cuota 19|20.000,00|1|18|$$20.000{,}00 \cdot (1 - v^1)/0{,}015 \cdot 1/(1+i)^18$$|15.072,15|
|Cuota 20|21.000,00|1|19|$$21.000{,}00 \cdot (1 - v^1)/0{,}015 \cdot 1/(1+i)^19$$|15.591,88|
|Pago adicional (momento 4)|6.000,00|1|–|$$6.000{,}00/(1+i)^4$$|5.653,11|
|Pago adicional (momento 8)|9.000,00|1|–|$$9.000{,}00/(1+i)^8$$|7.989,40|
|Pago adicional (momento 12)|10.000,00|1|–|$$10.000{,}00/(1+i)^12$$|8.363,87|

2. Valor actual = 221.882,90

## Resultado

El valor actual es **$ 221.882,90**.
