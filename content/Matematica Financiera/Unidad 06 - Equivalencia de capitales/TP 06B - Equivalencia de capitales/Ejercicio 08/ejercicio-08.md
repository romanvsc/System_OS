# TP 6B — Ejercicio 8: H) Fecha de un documento de $ 25.299,65

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se dispone de tres documentos de valor nominal de $ 3.200, $ 5.200 y $ 8.300, con vencimientos en enero, febrero y marzo respectivamente. Se desea cambiarlos por un único documento de $ 25.299,65. ¿En qué fecha debe producirse para llegar a ese monto? La fecha de la operación es enero. Aplicar usando una tasa de descuento del 6 % anual. Tanto para el descuento compuesto.

## Datos

- Operación: enero (momento 0)
- d = 0,06 anual compuesto
- Plazos en meses (n = meses/12)

## Fórmula

$$
n = \frac{\log V - \log C_n}{\log(1 - d)}
$$


## Resolución paso a paso

|Nominal|Vence|Meses|Cálculo|Valor en enero|
|---|---|---|---|---|
|3.200,00|enero|0|$$3.200{,}00 \cdot 0{,}94^{0/12}$$|3.200,00|
|5.200,00|febrero|1|$$5.200{,}00 \cdot 0{,}94^{1/12}$$|5.173,26|
|8.300,00|marzo|2|$$8.300{,}00 \cdot 0{,}94^{2/12}$$|8.214,85|

1. Suma = $$16.588{,}10 = 25.299{,}65 \cdot 0{,}94^{n}$$

2. $$n = \frac{\log(0{,}655665)}{\log 0{,}94} = 6{,}8219$$ años = 81,9 meses

## Resultado

El documento único vence **6,82 años** después de enero (unos 82 meses).

> **Nota:** El documento único ($ 25.299,65) supera mucho a la suma de los tres ($ 16.700), así que el vencimiento queda casi 7 años después. Puede haber un error en el importe del enunciado: consultalo.
