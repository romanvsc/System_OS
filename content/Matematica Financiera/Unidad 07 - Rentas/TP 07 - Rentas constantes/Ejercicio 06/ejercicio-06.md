# TP 7 — Ejercicio 6: Cuota de un préstamo a 10 años

**Enunciado de la cátedra** (TP 7, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Calcular la cuota mensual vencida que cancela un préstamo de $ 1.800.000 en 10 años. Interés: tasa nominal anual del 8 %, con capitalización mensual. Trabajar con año civil, de 365 días.

## Datos

- $$V = 1.800.000$$
- $$n = 120$$ meses
- TNA 8 %, capitalización mensual, año de 365 días

## Fórmula

$$
C = V \cdot \frac{i}{1 - v^{n}}
$$


## Resolución paso a paso

1. Tasa mensual con año civil: $$i = 0{,}08 \cdot 30/365 = 0{,}0065753$$

2. $$c = 1.800.000 \cdot \frac{0{,}0065753}{(1 - (1 + 0{,}0065753)^{-120})} = 21.734{,}87$$

## Resultado

La cuota es de **$ 21.734,87**.

## Comprobación

La respuesta de la cátedra es **21.734,87** y el cálculo da **$ 21.734,87**: coincide ✓.

> **Nota:** Con i = 0,08/12 (año comercial) la cuota daría 21.839,05; el enunciado pide año civil: mes de 30 días sobre 365.
