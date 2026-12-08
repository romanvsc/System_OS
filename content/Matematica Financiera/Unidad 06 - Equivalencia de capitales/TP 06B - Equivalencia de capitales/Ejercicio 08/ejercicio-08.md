# TP 6B — Ejercicio 8: H) Fecha de un documento de $ 25.299,65

**Enunciado de la cátedra** (TP 6B, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Se dispone de tres documentos de valor nominal de $ 3.200, $ 5.200 y $ 8.300, con vencimientos en enero, febrero y marzo respectivamente. Se desea cambiarlos por un único documento de $ 25.299,65. ¿En qué fecha debe producirse para llegar a ese monto? La fecha de la operación es enero. Aplicar usando una tasa de descuento del 6 % anual. Tanto para el descuento compuesto.

## Datos

- Documentos: $ 3.200 (enero), $ 5.200 (febrero) y $ 8.300 (marzo); suman 16.700
- Documento nuevo: $ 25.299,65, vencimiento desconocido
- Fecha de la operación: enero (momento 0)
- Tasa de descuento: $$d = 0{,}06$$ anual, compuesto

## Fórmula

$$
n = \frac{\log V - \log C_n}{\log(1 - d)}
$$

**La idea.** Se cambia un grupo de pagos por uno solo sin que nadie gane ni pierda. Como los pagos vencen en fechas distintas, se llevan todos a una misma fecha (la *fecha focal*) y ahí se plantea: lo que valen los pagos viejos = lo que vale el pago nuevo. Los pagos que vencen antes de la fecha focal se *capitalizan* (crecen). Los que vencen después se *actualizan* (se descuentan).

## Resolución paso a paso

**1. Fecha focal: enero.** Solo se dan meses: k meses son $$\tfrac{k}{12}$$ años.

**2. Valor actual de cada documento.** Con $$V = N \cdot 0{,}94^{k/12}$$. El de enero vence en la fecha focal y no se descuenta:

|Nominal|Vence|Meses|Cálculo|Valor en enero|
|---|---|---|---|---|
|3.200,00|enero|0|$$3.200{,}00 \cdot 0{,}94^{0/12}$$|3.200,00|
|5.200,00|febrero|1|$$5.200{,}00 \cdot 0{,}94^{1/12}$$|5.173,26|
|8.300,00|marzo|2|$$8.300{,}00 \cdot 0{,}94^{2/12}$$|8.214,85|

$$
3.200 + 5.173{,}26 + 8.214{,}85 = 16.588{,}10
$$

**3. Plantear la equivalencia.** El documento nuevo, descontado n años, tiene que valer 16.588,10:

$$
25.299{,}65 \cdot 0{,}94^{n} = 16.588{,}10 \quad\Rightarrow\quad 0{,}94^{n} = \frac{16.588{,}10}{25.299{,}65} = 0{,}655665
$$

**4. Despejar n con logaritmos.**

$$
n = \frac{\log 0{,}655665}{\log 0{,}94} = 6{,}82 \text{ años} = 6{,}82 \cdot 12 = 81{,}9 \text{ meses}
$$

## Resultado

El documento único vence **6,82 años** después de enero (unos 82 meses).

## Comprobación

$$25.299{,}65 \cdot 0{,}94^{6{,}8219} = 16.588{,}10$$ ✓. El TP no trae respuestas de la cátedra.

> **Nota:** El documento nuevo ($ 25.299,65) supera mucho a la suma de los tres ($ 16.700), así que el vencimiento queda casi 7 años después. Puede haber un error en el importe del enunciado: consultalo.
