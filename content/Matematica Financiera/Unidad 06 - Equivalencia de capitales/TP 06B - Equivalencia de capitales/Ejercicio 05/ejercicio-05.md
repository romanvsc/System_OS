# TP 6B — Ejercicio 5: E) Fecha de un documento de $ 4.000

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se dispone de tres documentos de valor nominal de $ 1.300, $ 1.000 y $ 1.000, con vencimientos el 05/05, 24/06 y el 07/08 respectivamente. Se desea cambiarlos por un único documento de $ 4.000. ¿En qué fecha debe producirse para llegar a ese monto? La fecha de la operación es el 15/04. Aplicar usando una tasa de descuento del 8 % anual. Tanto para el descuento simple como compuesto.

## Datos

- Operación: $$15/04$$
- d = 0,08 anual
- Documento único: 4.000 (los tres suman 3.300)

## Fórmula

$$
n = (1 - \frac{V}{C_n}) \cdot 1/d
$$

$$
n = \frac{\log V - \log C_n}{\log(1 - d)}
$$


## Resolución paso a paso

1. Descuento comercial: $$V = N \cdot (1 - 0{,}08 \cdot t/365)$$.

|Nominal|Vence|Días|Valor actual|
|---|---|---|---|
|1.300,00|$$05/05$$|20|1.294,30|
|1.000,00|$$24/06$$|70|984,66|
|1.000,00|$$07/08$$|114|975,01|

2. Suma = $$3.253{,}97 = 4.000 \cdot (1 - 0{,}08 \cdot t/365)$$ → $$t = \frac{1 - 0{,}813493}{0{,}08} \cdot 365 = 850{,}9$$ días ≈ 2,33 años

3. Descuento compuesto: $$V = N \cdot 0{,}92^{t/365}$$.

|Nominal|Vence|Días|Valor actual|
|---|---|---|---|
|1.300,00|$$05/05$$|20|1.294,07|
|1.000,00|$$24/06$$|70|984,14|
|1.000,00|$$07/08$$|114|974,29|

4. Suma = $$3.252{,}50 = 4.000 \cdot 0{,}92^{t/365}$$ → $$t = 905{,}6$$ días ≈ 2,48 años

## Resultado

Comercial: a los **851 días** del 15/04 (14/08 (2 años después)). Compuesto: a los **906 días** (08/10 (2 años después)).

> **Nota:** El documento único ($ 4.000) es mucho mayor que la suma de los tres ($ 3.300), por eso el vencimiento queda más de dos años después. Revisá con el profesor si el importe es correcto.
