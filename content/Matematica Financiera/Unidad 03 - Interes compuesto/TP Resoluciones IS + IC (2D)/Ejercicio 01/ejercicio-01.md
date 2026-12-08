# TP 2D — Ejercicio 1: Verificación del cuadro II.9.9 (interés compuesto)

**Enunciado de la cátedra** (TP 2D, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Verificar la solución de la cátedra del cuadro II.9.9: completar C, i, n, C(n) e I(0,n) sin decimales.

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$


## Resolución paso a paso

**1. Qué hay que hacer.** Es el mismo cuadro del TP 3, ejercicio 11. La hoja de la cátedra ya trae los resultados; acá se recalcula cada fila para ver si son correctos.

**2. Método para cada fila.**

- **Plazo y tasa en la misma unidad:** 1 año = 12 meses = 6 bimestres = 4 trimestres = 3 cuatrimestres = 2 semestres.
- **Si falta el monto o el interés,** se completa con $$I = C_n - C$$.
- **Fórmula según lo que falta:**
  - Falta $$C_n$$: $$C_n = C \cdot (1+i)^{n}$$
  - Falta $$C$$: $$C = \dfrac{C_n}{(1+i)^{n}}$$
  - Falta $$i$$: $$i = \left(\dfrac{C_n}{C}\right)^{1/n} - 1$$
  - Falta $$n$$: $$n = \dfrac{\log C_n - \log C}{\log(1+i)}$$

**3. El cuadro verificado.**

|Fila|C|i|n|C(n)|I(0,n)|Cómo se obtiene|
|---|---|---|---|---|---|---|
|a)|10.000|0,02 mensual|5|11.041|1.041|Ejemplo: $$10.000 \cdot 1{,}02^{5} = 11.041$$|
|b)|7.000|0,013 mensual|15|8.496|1.496|$$7.000 \cdot 1{,}013^{15} = 8.496$$|
|c)|11.000|0,12 anual|2|13.798|2.798|24 meses = 2 años: $$11.000 \cdot 1{,}12^{2} = 13.798$$|
|d)|5.700|0,01 mensual|18|6.818|1.118|$$6.818 / 1{,}01^{18} = 5.700$$|
|e)|2.000|0,04 bimestral|6|2.531|531|1 año = 6 bimestres: $$2.000 \cdot 1{,}04^{6} = 2.531$$|
|f)|2.000|0,04 semestral|3|2.250|250|$$C_n = 2.000 + 250$$; $$n = \log 1{,}125 / \log 1{,}04 = 3$$|
|g)|2.000|0,038 trimestral|5|2.410|410|$$(2.410 / 2.000)^{1/5} - 1 = 0{,}038$$|
|h)|8.100|0,01 trimestral|19|9.786|1.686|$$(9.786 / 8.100)^{1/19} - 1 = 0{,}01$$|
|i)|5.000|0,02 anual|8|5.858|858|$$C = 5.858 - 858$$; $$(5.858 / 5.000)^{1/8} - 1 = 0{,}02$$|
|j)|3.500|0,015 bimestral|24|5.003|1.503|$$C_n = 3.500 + 1.503$$; $$n = \log 1{,}429429 / \log 1{,}015 = 24$$|
|k)|**15.000**|0,01 mensual|16|17.589|2.589|8 bimestres = 16 meses: $$17.589 / 1{,}01^{16} = 15.000$$ (la hoja dice 15.900)|
|l)|9.500|0,02 cuatrimestral|6|10.699|1.199|2 años = 6 cuatrimestres: $$10.699 / 1{,}02^{6} = 9.500$$|
|m)|4.800|0,05 semestral|8|7.092|2.292|$$C = 7.092 - 2.292$$; $$(7.092 / 4.800)^{1/8} - 1 = 0{,}05$$|

## Resultado

Todos los valores de la hoja se verifican, excepto el de la fila k): el capital correcto es **15.000**, no 15.900.

> **Nota:** Con 15.900, el monto a 16 meses sería $$15.900 \cdot 1{,}01^{16} = 18.644$$ y el interés 2.744. La hoja muestra 17.589 y 2.589, que corresponden a C = 15.000: es un error de tipeo de la hoja.
