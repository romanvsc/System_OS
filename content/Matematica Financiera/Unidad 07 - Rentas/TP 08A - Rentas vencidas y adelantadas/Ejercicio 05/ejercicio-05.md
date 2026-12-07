# TP 8A — Ejercicio 5: Cantidad de cuotas de una deuda (vencida)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una deuda de $ 500.000 se cancela mediante el pago de cuotas mensuales vencidas de $ 62.100 cada una. Si la tasa de interés es del 3,5 % mensual, ¿durante cuántos meses se deben realizar los pagos?

## Datos

- $$V = 500.000$$
- $$c = 62.100$$
- $$i = 0{,}035$$

## Fórmula

$$
n = -\frac{\log(1 - V \cdot \frac{i}{c})}{\log(1 + i)}
$$


## Resolución paso a paso

1. $$V \cdot i/c = 500.000 \cdot \frac{0{,}035}{62.100} = 0{,}281804$$

2. $$n = -\frac{\log(1 - 0{,}281804)}{\log 1{,}035} = 9{,}6220$$

## Resultado

Hay que pagar durante **9,62 meses: 9 cuotas completas y una cuota 10 menor (o se ajusta la última cuota)**.
