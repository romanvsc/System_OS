# TP 8A — Ejercicio 6: Cantidad de depósitos (VF vencida)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Durante cuántos meses se deben realizar depósitos vencidos de $ 25.000 para acumular un valor final de $ 400.000, si la cuenta ofrece una tasa del 2 % mensual?

## Datos

- $$A = 400.000$$
- $$c = 25.000$$
- $$i = 0{,}02$$

## Fórmula

$$
n = \frac{\log(A_n \cdot \frac{i}{C} + 1)}{\log(1 + i)}
$$


## Resolución paso a paso

1. $$A \cdot i/c + 1 = 400.000 \cdot \frac{0{,}02}{25.000} + 1 = 1{,}320000$$

2. $$n = \frac{\log 1{,}320000}{\log 1{,}02} = 14{,}0199$$

## Resultado

Hacen falta **14,02 meses: 14 cuotas completas y una cuota 15 menor (o se ajusta la última cuota)**.
