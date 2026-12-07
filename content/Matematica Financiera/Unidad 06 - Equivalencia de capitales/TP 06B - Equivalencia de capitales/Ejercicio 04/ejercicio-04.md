# TP 6B — Ejercicio 4: D) Pago único el 31/07 (descuento comercial y compuesto)

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se desea sustituir el pago de cuatro capitales de $ 1.200, $ 1.500, $ 850 y $ 1.000, con vencimiento los días 24/6, 25/07, 15/08 y 25/09 por un único capital con vencimiento el 31/07. ¿Cuál será el valor de ese pago único, si se aplica una tasa del 7 % anual? Fecha de la operación 30/4. Calcular usando descuento comercial y compuesto.

## Datos

- d = 0,07 anual
- Operación: $$30/04$$ (momento 0)
- Pago único: 31/07 = día 92

## Fórmula

$$
V = C_n \cdot (1 - d \cdot n)
$$

$$
V = C_n \cdot (1 - d)^{n}
$$


## Resolución paso a paso

1. Descuento comercial, valuación al 30/04: $$V = N \cdot (1 - 0{,}07 \cdot t/365)$$.

|Nominal|Vence|Días|Valor actual|
|---|---|---|---|
|1.200,00|$$24/06$$|55|1.187,34|
|1.500,00|$$25/07$$|86|1.475,26|
|850,00|$$15/08$$|107|832,56|
|1.000,00|$$25/09$$|148|971,62|

2. Suma = $$4.466{,}78 = X \cdot (1 - 0{,}07 \cdot 92/365)$$ → $$X = \frac{4.466{,}78}{0{,}982356} = 4.547{,}00$$

3. Descuento compuesto: $$V = N \cdot 0{,}93^{t/365}$$.

|Nominal|Vence|Días|Valor actual|
|---|---|---|---|
|1.200,00|$$24/06$$|55|1.186,95|
|1.500,00|$$25/07$$|86|1.474,57|
|850,00|$$15/08$$|107|832,11|
|1.000,00|$$25/09$$|148|971,00|

4. Suma = $$4.464{,}63 = X \cdot 0{,}93^{92/365}$$ → $$X = 4.547{,}05$$

## Resultado

Comercial: **$ 4.547,00** · Compuesto: **$ 4.547,05**.
