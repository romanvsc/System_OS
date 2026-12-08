# TP 2A — Ejercicio 3: Capital repartido en dos plazos

**Enunciado de la cátedra** (TP 2A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un capital de $ 50.000 fue distribuido en dos inversiones realizadas a 35 y 60 días. La tasa nominal anual de interés pactada fue del 26 %, y el interés total obtenido fue de $ 1.602,75. Determinar el importe de cada inversión.

## Datos

- Capital total: $ 50.000, repartido en dos inversiones
- Plazos: 35 días y 60 días
- Tasa: TNA 26 % ($$i = 0{,}26$$ anual), año de 365 días
- Interés total: $ 1.602,75

## Fórmula

$$
I = C \cdot i \cdot n \qquad\qquad C_n = C \cdot (1 + i \cdot n)
$$

## Resolución paso a paso

**1. Ponerle nombre a lo que no sabemos.** Llamamos $$x$$ al capital invertido a 35 días e $$y$$ al invertido a 60 días:

$$
x + y = 50.000
$$

**2. El plazo tiene que estar en años.** La tasa es anual, así que los días se pasan a años dividiendo por 365: 35 días son $$\tfrac{35}{365}$$ de año y 60 días son $$\tfrac{60}{365}$$.

**3. Los dos intereses suman 1.602,75.** Con $$I = C \cdot i \cdot n$$ para cada inversión:

$$
x \cdot 0{,}26 \cdot \frac{35}{365} + y \cdot 0{,}26 \cdot \frac{60}{365} = 1.602{,}75
$$

**4. Sacar los decimales.** Las dos partes tienen $$\tfrac{0{,}26}{365}$$, así que se multiplica todo por $$\tfrac{365}{0{,}26}$$:

$$
35\,x + 60\,y = 1.602{,}75 \cdot \frac{365}{0{,}26} = 2.250.014{,}42
$$

**5. Reemplazar x.** De la ecuación del paso 1 sale $$x = 50.000 - y$$:

$$
35 \cdot (50.000 - y) + 60\,y = 2.250.014{,}42
$$

$$
1.750.000 - 35\,y + 60\,y = 2.250.014{,}42
$$

$$
25\,y = 2.250.014{,}42 - 1.750.000 = 500.014{,}42 \quad\Rightarrow\quad y = \frac{500.014{,}42}{25} = 20.000{,}58
$$

**6. Calcular x.**

$$
x = 50.000 - 20.000{,}58 = 29.999{,}42
$$

## Resultado

**$ 30.000 a 35 días** y **$ 20.000 a 60 días** (el cálculo exacto da $ 29.999,42 y $ 20.000,58; ver la nota).

## Comprobación

Con los importes redondeados:

$$
30.000 \cdot 0{,}26 \cdot \frac{35}{365} + 20.000 \cdot 0{,}26 \cdot \frac{60}{365} = 747{,}95 + 854{,}79 = 1.602{,}74
$$

Da prácticamente el interés del enunciado ✓. Coincide con la respuesta de la cátedra (**20.000 y 30.000**) ✓.

> **Nota:** La diferencia de $ 0,58 aparece porque el enunciado da el interés redondeado a centavos (1.602,75 en vez de 1.602,74). Al multiplicar por $$\tfrac{365}{0{,}26}$$ y dividir por 25, ese centavo se agranda. Los importes que buscaba la cátedra son 30.000 y 20.000. La respuesta de la cátedra no dice a qué plazo va cada uno: el cálculo muestra que $ 30.000 van a 35 días y $ 20.000 a 60 días.
