# TP 8A — Ejercicio 11: Cantidad de cuotas de un terreno (adelantada)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una persona compra un terreno de $ 1.800.000 y lo financia con cuotas mensuales adelantadas de $ 215.000. Si la tasa de interés es del 3 % mensual, ¿durante cuántos meses deberá pagar?

## Datos

- $$V = 1.800.000$$
- $$c = 215.000$$
- $$i = 0{,}03$$
- Adelantada

## Fórmula

$$
n = -\log[1 - V \cdot \frac{i}{(c \cdot (1 + i))}] / \log(1 + i)
$$


## Resolución paso a paso

1. $$V \cdot i / [c \cdot (1+i)] = 1.800.000 \cdot \frac{0{,}03}{215.000 \cdot 1{,}03} = 0{,}243847$$

2. $$n = -\frac{\log(1 - 0{,}243847)}{\log 1{,}03} = 9{,}4561$$

## Resultado

Debe pagar durante **9,46 meses: 9 cuotas completas y una cuota 10 menor (o se ajusta la última cuota)**.

> **Nota:** La hoja de fórmulas escribe el mismo despeje como n = log[c·(1+i) / (c·(1+i) – V·i)] / log(1+i); da el mismo resultado.
