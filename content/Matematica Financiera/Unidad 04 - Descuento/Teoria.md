# Descuento: teoría

En el descuento se parte del **valor futuro** (valor nominal, el que figura en el documento: pagaré o cheque) y se calcula cuánto se recibe hoy. La diferencia entre el valor nominal y lo que se recibe es el descuento.

- El **interés** se calcula a partir del valor presente.
- El **descuento** aplica una tasa de descuento **d** sobre el valor futuro.

## Descuento comercial (régimen simple)

La tasa se aplica siempre sobre el valor nominal. También se llama interés adelantado.

| Busco | Fórmula |
|---|---|
| Descuento | D = Cn · d · n   o   D = Cn – V |
| Valor actual | V = Cn · (1 – d · n) |
| Tasa | d = (1 – V/Cn) · 1/n   o   d = D / (Cn · n) |
| Plazo | n = (1 – V/Cn) · 1/d   o   n = D / (Cn · d) |
| Valor nominal | Cn = V / (1 – d · n)   o   Cn = D / (d · n) |

- Factor de actualización: (1 – d·n). Factor de capitalización: (1 – d·n)⁻¹.

Ejemplo: documento de $ 10.000 a 3 meses al 1 % mensual → D = 300 y V = 9.700.

## Descuento compuesto

El descuento de cada período se calcula sobre el valor al final de ese período (mirando el tiempo desde el futuro hacia el presente).

| Busco | Fórmula |
|---|---|
| Valor actual | V = Cn · (1 – d)ⁿ |
| Valor nominal | Cn = V / (1 – d)ⁿ |
| Tasa | d = 1 – (V / Cn)^(1/n) |
| Plazo | n = (log V – log Cn) / log(1 – d) |
| Descuento | D = Cn – V |

- Factor de actualización: (1 – d)ⁿ. Factor de capitalización: (1 – d)⁻ⁿ.

Mismo ejemplo con descuento compuesto: descuentos de 100, 99 y 98,01 → V = 9.702,99. Para n > 1 el valor actual es mayor que con descuento comercial, porque el descuento de cada período es decreciente.

## Adecuación del plazo a la tasa

Igual que en el interés: tasa y plazo en la misma unidad; con días y tasa anual, n = días/365.

## Tasa adelantada o vencida

Si el enunciado dice "tasa adelantada", es una tasa de descuento. Si dice "vencida", es una tasa de interés y se actualiza con 1/(1 + i·n) o 1/(1 + i)ⁿ.
