# TP 3 — Ejercicio 14: Plazo (II.9.12)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una inversión de $ 10.000 permitió obtener $ 42.680,90 de monto, colocado al 4 % de interés mensual compuesto. Calcular cuánto tiempo se mantuvo la inversión.

## Datos

- Capital: $$C = 10.000$$
- Monto: $$C_n = 42.680{,}90$$
- Tasa: $$i = 0{,}04$$ mensual (4 %)
- Se busca el plazo $$n$$

## Fórmula

$$
n = \frac{\log C_n - \log C}{\log(1 + i)}
$$

**De dónde sale la fórmula de n.** En $$C_n = C \cdot (1+i)^{n}$$ la incógnita está en el exponente. Se aplica logaritmo a los dos lados y se usan dos propiedades: el logaritmo de un producto es la suma de los logaritmos, y $$\log(a^{n}) = n \cdot \log a$$. Queda $$\log C_n = \log C + n \cdot \log(1+i)$$, y de ahí se despeja n.

## Resolución paso a paso

**1. Reemplazar.**

$$
n = \frac{\log 42.680{,}90 - \log 10.000}{\log 1{,}04} = \frac{4{,}630234 - 4}{0{,}017033} = \frac{0{,}630234}{0{,}017033} = 37
$$

Como la tasa es mensual, n sale en meses.

## Resultado

La inversión duró **37 meses**.

## Comprobación

$$10.000 \cdot 1{,}04^{37} = 42.680{,}90$$ ✓. Coincide con la respuesta de la cátedra (**37 meses**) ✓.
