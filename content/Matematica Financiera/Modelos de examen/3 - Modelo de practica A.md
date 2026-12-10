# Modelo 3: práctica A

Este examen no es de la cátedra: está armado para practicar, con el mismo estilo. Intentá resolverlo con los enunciados solos. Las resoluciones empiezan después del ejercicio 5.

En los pasos escribo los factores con 6 decimales, pero los resultados usan todos los de la calculadora. Si cargás los redondeados, te puede dar unos centavos de diferencia.

## Enunciados

1. Marta pide un préstamo de $ 850.000 y lo devuelve en 18 cuotas mensuales iguales, al 3 % mensual. Determine el importe de la cuota si los pagos son vencidos y los intereses que paga en total. ¿De cuánto sería la cuota si los pagos fueran adelantados?
2. Una renta vencida tiene 9 cuotas mensuales, al 2,5 % mensual. Determine su valor actual y su valor al momento 6.
   - a) Las cuotas 1 a 4 por $ 18.000
   - b) Las cuotas 5 a 9 por $ 24.000
   - c) Un pago adicional al momento 3 por $ 10.000
   - d) Un pago adicional al momento 9 por $ 12.000
3. Una empresa tiene tres documentos de $ 50.000, $ 70.000 y $ 90.000, que vencen en abril, junio y septiembre de 2026. Quiere cambiarlos por uno solo de $ 215.681,82. La tasa es del 2 % mensual de descuento simple y la fecha de la operación es febrero de 2026. ¿En qué mes debe vencer el documento nuevo?
4. ¿En cuánto tiempo se triplica un capital colocado al 3 % mensual? Resuelva con interés compuesto y con interés simple.
5. Una firma quiere cobrar hoy un cheque de $ 100.000 que vence en 6 meses. El banco A aplica una tasa adelantada del 4 % mensual y el banco B una tasa vencida del 5 % mensual, ambos en régimen simple. ¿Cuál conviene? Determine la tasa vencida equivalente a la del banco A.

## Ejercicio 1: cuota de un préstamo

**Datos.** $$V = 850.000$$, $$n = 18$$, $$i = 0{,}03$$ mensual. Busco $$c$$.

**1. Despejar la cuota.** En la fórmula del valor actual, la $$i$$ que divide pasa multiplicando y $$1 - v^n$$ pasa dividiendo:

$$
\begin{gathered}
V = c \cdot \frac{1 - v^n}{i} \\[0.7em]
c = \frac{V \cdot i}{1 - v^n}
\end{gathered}
$$

**2. Reemplazar.**

$$
\begin{gathered}
v^{18} = \frac{1}{1{,}03^{18}} = 0{,}587395 \\[0.7em]
\begin{aligned}
c &= \frac{850.000 \cdot 0{,}03}{1 - 0{,}587395} \\[0.7em]
 &= \frac{25.500}{0{,}412605} \\[0.7em]
 &= 61.802{,}39
\end{aligned}
\end{gathered}
$$

**3. Intereses pagados.** Son todo lo que pagó menos lo que le prestaron:

$$
\begin{aligned}
I &= 18 \cdot 61.802{,}39 - 850.000 \\[0.7em]
 &= 1.112.443{,}02 - 850.000 \\[0.7em]
 &= 262.443{,}02
\end{aligned}
$$

**4. Cuota adelantada.** Cada pago se hace un mes antes, así que la cuota es menor. Se divide por $$(1 + i)$$:

$$
c = \frac{61.802{,}39}{1{,}03} = 60.002{,}32
$$

**Resultado: cuota vencida de $ 61.802,39, intereses por $ 262.443,02 y cuota adelantada de $ 60.002,32.**

**Comprobación.** $$61.802{,}39 \cdot \dfrac{0{,}412605}{0{,}03} = 850.000$$ (redondeando) ✓

## Ejercicio 2: renta variable con pagos adicionales

**Cómo lo encaro.** Dos bloques de cuotas iguales y dos pagos sueltos. Llevo todo al momento 0, sumo y al final muevo el total al momento 6.

**1. Bloque a: 4 cuotas de $ 18.000 (meses 1 a 4).**

$$
\begin{aligned}
18.000 \cdot \frac{1 - 1{,}025^{-4}}{0{,}025} &= 18.000 \cdot 3{,}76197 \\[0.7em]
 &= 67.715{,}54
\end{aligned}
$$

**2. Bloque b: 5 cuotas de $ 24.000 (meses 5 a 9).** La fórmula da el valor en el momento 4, un mes antes de la primera cuota del bloque. Después lo traigo 4 meses:

$$
\begin{gathered}
\begin{aligned}
24.000 \cdot \frac{1 - 1{,}025^{-5}}{0{,}025} &= 24.000 \cdot 4{,}64583 \\[0.7em]
 &= 111.499{,}88
\end{aligned} \\[0.7em]
\begin{aligned}
\frac{111.499{,}88}{1{,}025^4} &= \frac{111.499{,}88}{1{,}103813} \\[0.7em]
 &= 101.013{,}39
\end{aligned}
\end{gathered}
$$

**3. Pagos sueltos.**

$$
\begin{gathered}
\frac{10.000}{1{,}025^3} = \frac{10.000}{1{,}076891} = 9.285{,}99 \\[0.7em]
\frac{12.000}{1{,}025^9} = \frac{12.000}{1{,}248863} = 9.608{,}74
\end{gathered}
$$

**4. Sumar.**

$$
\begin{gathered}
\begin{aligned}
V_0 &= 67.715{,}54 + 101.013{,}39 \\[0.7em]
&\quad + 9.285{,}99 + 9.608{,}74
\end{aligned} \\[0.7em]
V_0 = 187.623{,}66
\end{gathered}
$$

**5. Llevar al momento 6.**

$$
\begin{aligned}
V_6 &= 187.623{,}66 \cdot 1{,}025^6 \\[0.7em]
 &= 187.623{,}66 \cdot 1{,}159693 \\[0.7em]
 &= 217.585{,}93
\end{aligned}
$$

**Resultado: valor actual de $ 187.623,66 y valor al momento 6 de $ 217.585,93.**

**Comprobación.** Llevando los once pagos de a uno al momento 6 y sumando, da $ 217.585,93 ✓

## Ejercicio 3: vencimiento de un documento único

**Qué me piden.** Ya sé el importe del documento nuevo. Lo que falta es la fecha.

**1. Contar los meses desde febrero.** Abril es 2, junio es 4 y septiembre es 7.

**2. Traer los tres documentos a febrero.**

$$
\begin{gathered}
\begin{aligned}
50.000 \cdot (1 - 0{,}02 \cdot 2) &= 50.000 \cdot 0{,}96 \\[0.7em]
 &= 48.000
\end{aligned} \\[0.7em]
\begin{aligned}
70.000 \cdot (1 - 0{,}02 \cdot 4) &= 70.000 \cdot 0{,}92 \\[0.7em]
 &= 64.400
\end{aligned} \\[0.7em]
\begin{aligned}
90.000 \cdot (1 - 0{,}02 \cdot 7) &= 90.000 \cdot 0{,}86 \\[0.7em]
 &= 77.400
\end{aligned}
\end{gathered}
$$

Suman $$48.000 + 64.400 + 77.400 = 189.800$$.

**3. Igualar con el documento nuevo y despejar $$n$$.**

$$
\begin{gathered}
215.681{,}82 \cdot (1 - 0{,}02 \cdot n) \\[0.7em]
= 189.800 \\[0.7em]
1 - 0{,}02 \cdot n = \frac{189.800}{215.681{,}82} = 0{,}88 \\[0.7em]
0{,}02 \cdot n = 1 - 0{,}88 = 0{,}12 \\[0.7em]
n = \frac{0{,}12}{0{,}02} = 6
\end{gathered}
$$

**Resultado: vence 6 meses después de febrero, en agosto de 2026.**

**Comprobación.** $$215.681{,}82 \cdot (1 - 0{,}02 \cdot 6) = 215.681{,}82 \cdot 0{,}88 = 189.800$$ ✓

## Ejercicio 4: en cuánto tiempo se triplica un capital

**La idea.** Triplicarse significa que el monto es $$3 \cdot C$$. El capital se cancela, así que no hace falta saberlo.

**1. Interés compuesto.**

$$
\begin{gathered}
3 \cdot C = C \cdot 1{,}03^n \\[0.7em]
3 = 1{,}03^n \\[0.7em]
n = \frac{\log 3}{\log 1{,}03} = \frac{0{,}477121}{0{,}012837} = 37{,}17
\end{gathered}
$$

**2. Interés simple.**

$$
\begin{gathered}
3 \cdot C = C \cdot (1 + 0{,}03 \cdot n) \\[0.7em]
3 - 1 = 0{,}03 \cdot n \\[0.7em]
n = \frac{2}{0{,}03} = 66{,}67
\end{gathered}
$$

**Resultado: 37,17 meses con interés compuesto y 66,67 meses con interés simple.** Si solo se cuentan meses enteros, hay que esperar 38 y 67.

**Comprobación.** $$1{,}03^{37} = 2{,}985$$ todavía no llega a 3, y $$1{,}03^{38} = 3{,}075$$ ya lo pasa ✓

> **Ojo.** Triplicar el capital no es lo mismo que ganar un interés igual al triple. Si el monto es el triple, el interés es el doble del capital.

## Ejercicio 5: comparar una tasa adelantada con una vencida

**1. Banco A: tasa adelantada.** Es una tasa de descuento $$d$$, se aplica sobre el valor del cheque:

$$
\begin{aligned}
V &= 100.000 \cdot (1 - 0{,}04 \cdot 6) \\[0.7em]
 &= 100.000 \cdot 0{,}76 \\[0.7em]
 &= 76.000
\end{aligned}
$$

**2. Banco B: tasa vencida.** Es una tasa de interés $$i$$, así que traigo el cheque dividiendo:

$$
\begin{aligned}
V &= \frac{100.000}{1 + 0{,}05 \cdot 6} \\[0.7em]
 &= \frac{100.000}{1{,}30} \\[0.7em]
 &= 76.923{,}08
\end{aligned}
$$

**3. Pasar la tasa del banco A a vencida.**

$$
\begin{aligned}
i &= \frac{d}{1 - d \cdot n} \\[0.7em]
 &= \frac{0{,}04}{1 - 0{,}04 \cdot 6} \\[0.7em]
 &= \frac{0{,}04}{0{,}76} \\[0.7em]
 &= 0{,}0526
\end{aligned}
$$

**Resultado: conviene el banco B, que entrega $ 923,08 más.** El 4 % adelantado del banco A equivale a un 5,26 % vencido, más caro que el 5 % del banco B.

**Comprobación.** Con la tasa equivalente: $$\dfrac{100.000}{1 + 0{,}052632 \cdot 6} = 76.000$$, lo mismo que entrega el banco A ✓

> **Ojo.** El 4 % parece más barato que el 5 %, pero las dos tasas se aplican sobre importes distintos. Hay que pasarlas al mismo tipo antes de comparar.
