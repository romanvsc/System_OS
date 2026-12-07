# TP 6B — Ejercicio 2: B) Fecha de un documento único

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se dispone de tres documentos de valor nominal de $ 300, $ 500 y $ 800, con vencimientos el 05/10, 24/11 y el 07/12 respectivamente. Se desea cambiarlos por un único documento de $ 1.595,46. ¿En qué fecha debe producirse para llegar a ese monto? La fecha de la operación es el 15/09. Aplicar usando una tasa de descuento del 6 % anual. Tanto para el descuento comercial como compuesto.

## Datos

- Operación: $$15/09$$ (momento 0)
- d = 0,06 anual
- Documento único: 1.595,46

## Fórmula

$$
n = (1 - \frac{V}{C_n}) \cdot 1/d
$$

$$
n = \frac{\log V - \log C_n}{\log(1 - d)}
$$


## Resolución paso a paso

1. Descuento comercial: valor actual de cada documento V = N·(1 – d·t/365).

|Nominal|Vence|Días|Cálculo|Valor actual|
|---|---|---|---|---|
|300,00|$$05/10$$|20|$$300{,}00 \cdot (1 - 0{,}06 \cdot 20/365)$$|299,01|
|500,00|$$24/11$$|70|$$500{,}00 \cdot (1 - 0{,}06 \cdot 70/365)$$|494,25|
|800,00|$$07/12$$|83|$$800{,}00 \cdot (1 - 0{,}06 \cdot 83/365)$$|789,08|

2. Suma = $$1.582{,}35 = 1.595{,}46 \cdot (1 - 0{,}06 \cdot t/365)$$ → $$t = \frac{1 - 0{,}991780}{0{,}06} \cdot 365 = 50{,}0$$ días

3. $$15/09 + 50$$ días = **04/11**

4. Descuento compuesto: $$V = N \cdot (1 - d)^{t/365}$$.

|Nominal|Vence|Días|Cálculo|Valor actual|
|---|---|---|---|---|
|300,00|$$05/10$$|20|$$300{,}00 \cdot 0{,}94^{20/365}$$|298,98|
|500,00|$$24/11$$|70|$$500{,}00 \cdot 0{,}94^{70/365}$$|494,10|
|800,00|$$07/12$$|83|$$800{,}00 \cdot 0{,}94^{83/365}$$|788,82|

5. Suma = $$1.581{,}91 = 1.595{,}46 \cdot 0{,}94^{t/365}$$ → $$t = \frac{\log(0{,}991507)}{\log 0{,}94} \cdot 365 = 50{,}3$$ días → **04/11**

## Resultado

Comercial: **04/11** (50 días) · Compuesto: **04/11** (50 días).
