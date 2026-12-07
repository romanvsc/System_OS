# TP 6B — Ejercicio 6: F) Pago único el 15/05 (descuento compuesto)

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de cuatro capitales de $ 10.000, $ 20.000, $ 25.000 y $ 30.000 con vencimiento los días 24/03, 15/04, 22/05 y 25/06 por un único pago el día 15/05. La fecha de la operación es el 01/03. ¿Cuál será el valor de ese pago único si se aplica una tasa de interés adelantado del 4 % simple? Calcular para el método compuesto.

## Datos

- d = 0,04 anual (tasa adelantada = tasa de descuento)
- Operación: $$01/03$$
- Pago único: 15/05 = día 75

## Fórmula

$$
V = C_n \cdot (1 - d)^{n}
$$


## Resolución paso a paso

1. "Interés adelantado" es una tasa de descuento; la consigna pide el método compuesto: $$V = N \cdot (1 - d)^{t/365}$$.

|Nominal|Vence|Días|Cálculo|Valor al 01/03|
|---|---|---|---|---|
|10.000,00|$$24/03$$|23|$$10.000{,}00 \cdot 0{,}96^{23/365}$$|9.974,31|
|20.000,00|$$15/04$$|45|$$20.000{,}00 \cdot 0{,}96^{45/365}$$|19.899,60|
|25.000,00|$$22/05$$|82|$$25.000{,}00 \cdot 0{,}96^{82/365}$$|24.771,77|
|30.000,00|$$25/06$$|116|$$30.000{,}00 \cdot 0{,}96^{116/365}$$|29.613,31|

2. Suma = $$84.258{,}99 = X \cdot 0{,}96^{75/365}$$ → $$X = 84.968{,}73$$

## Resultado

El pago único es de **$ 84.968,73**.
