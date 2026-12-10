# Modelo 6: trece ejercicios de finales

Lista de ejercicios que se tomaron en finales, copiada a mano. Intentá resolverlos con los enunciados solos. Las resoluciones empiezan después del ejercicio 13. Los ejercicios 2, 5, 7 y 8 son los mismos del Modelo 2, así que acá va la resolución corta.

En los pasos escribo los factores con 6 decimales, pero los resultados usan todos los de la calculadora. Si cargás los redondeados, te puede dar unos centavos de diferencia.

## Enunciados

1. La empresa "Invierte Bien" solicita un préstamo a pagar en 30 cuotas vencidas. Las cuotas son de $ 21.000, a una tasa del 2 % mensual. Determine el valor actual del mismo y el valor de los intereses perdidos. Si se pide el préstamo a 40 meses, ¿cuál sería el valor final? ¿Cuál sería el valor actual otorgado?
2. Hermenegildo quiere obtener la suma de $ 560.938,04 depositando $ 11.000 mensuales en forma adelantada, a una tasa del 2 %. Determine el tiempo necesario para juntar dicho monto y los intereses ganados. Si se depositaran 2 cuotas más, ¿cuál sería el valor final?
3. La empresa "Que Fácil es Matemática S.R.L." dispone de 3 documentos de valor nominal de $ 4.000, $ 4.100 y $ 4.200, con vencimientos dentro de 5, 7 y 9 meses respectivamente. Se desea cambiarlos por un único documento a vencer a los 6 meses de la fecha de operación. Determine su valor usando una tasa de descuento simple del 1,24 % mensual. La fecha de operación es el mes 3.
4. Heriberto Casilindo tiene un capital y lo desea invertir en un banco para ganar intereses, por el método compuesto, iguales al doble del capital. El tiempo invertido es de 4 años. Determine la tasa para ganar ese interés.
5. La sociedad "Cada vez más fácil el examen S.A." tiene 2 capitales: uno de $ 150.000, que se invierte al 2 % de interés compuesto, y otro de $ 90.000, invertido al 3,5 % de interés compuesto. Desea saber en qué momento ambos capitales se igualan.
6. El interés producido por un capital colocado durante 15 meses al 4 % mensual de interés compuesto fue de $ 16.018,87. Determinar el monto. (R: $ 36.018,87)
7. Jacinto Estigarribia tiene que pagar un préstamo. Le cobran una tasa del 2 % mensual, de manera vencida. Determinar el valor actual.
   - a) Las cuotas 1, 2 y 3 por $ 12.000
   - b) Las cuotas 4, 5 y 6 por $ 15.000
   - c) Un pago adicional al momento 2 por $ 15.000
   - d) Un pago adicional al momento 5 por $ 15.000
8. Tengo un capital de $ 4.500. Deseo invertirlo durante 15 meses a una tasa de interés vencido del 3 %. Deseo saber el monto reunido mediante un régimen compuesto y un régimen simple.
9. La sociedad "Cada vez más fácil el examen" desea sustituir el pago de tres capitales de $ 5.200, $ 6.200 y $ 7.200, con vencimiento en marzo, abril y octubre de 2022, por un único capital con vencimiento en julio de 2022. ¿Cuál será el valor de ese pago único si se aplica una tasa del 1,021 % mensual? Calcule por el método de interés compuesto. La fecha de la operación es el mes 2.
10. La firma "Primer regalo S.A." invierte 2 capitales, uno de $ 120.000 al 5 % mensual y el segundo de $ 200.000 al 3 % mensual, ambos a interés compuesto. Determine el tiempo necesario, en meses, para que ambos montos se igualen.
11. La firma "Segundo regalo S.A." posee dos documentos, uno de $ 120.000 con fecha de mayo y otro de fecha agosto, cuyo valor es $ 130.000. Si llevamos ambos documentos a fecha julio, a una tasa del 3 % mensual de interés simple, determine el valor equivalente. La fecha base es febrero de ese año.
12. La firma "Tercer regalo S.A." necesita calcular el valor actual de una renta de 10 cuotas mensuales. La tasa es del 1,75 % mensual. Las primeras cuotas son por $ 12.000 (meses 1, 2, 3 y 4) y las seis restantes por $ 15.000.
13. Dos personas concurren a un banco y depositan entre ambas $ 120.000 por 10 meses. Una de las inversiones se realizó al 6 % y la otra al 7 % mensual, y entre ambas se pudo retirar la suma total de $ 195.000. Calcular el capital y el monto de cada inversión. (R: $ 90.000 y $ 30.000; $ 144.000 y $ 51.000)

## Ejercicio 1: préstamo a 30 y a 40 cuotas

**Datos.** $$c = 21.000$$, $$i = 0{,}02$$ mensual, cuotas vencidas.

**1. Valor actual con 30 cuotas.**

$$
\begin{gathered}
V = c \cdot \frac{1 - v^n}{i} \\[0.7em]
v^{30} = \frac{1}{1{,}02^{30}} = 0{,}552071 \\[0.7em]
V = 21.000 \cdot \frac{1 - 0{,}552071}{0{,}02} \\[0.7em]
\begin{aligned}
V &= 21.000 \cdot 22{,}396456 \\[0.7em]
 &= 470.325{,}57
\end{aligned}
\end{gathered}
$$

**2. Intereses perdidos.** Son los que paga: 30 cuotas de 21.000 suman 630.000, menos lo que le prestaron.

$$
\begin{aligned}
I &= 630.000 - 470.325{,}57 \\[0.7em]
 &= 159.674{,}43
\end{aligned}
$$

**3. Valor final con 40 cuotas.**

$$
\begin{gathered}
A_n = c \cdot \frac{(1+i)^n - 1}{i} \\[0.7em]
1{,}02^{40} = 2{,}208040 \\[0.7em]
A_{40} = 21.000 \cdot \frac{2{,}208040 - 1}{0{,}02} \\[0.7em]
\begin{aligned}
A_{40} &= 21.000 \cdot 60{,}401983 \\[0.7em]
 &= 1.268.441{,}65
\end{aligned}
\end{gathered}
$$

**4. Valor actual con 40 cuotas.**

$$
\begin{gathered}
v^{40} = \frac{1}{1{,}02^{40}} = 0{,}452890 \\[0.7em]
V = 21.000 \cdot \frac{1 - 0{,}452890}{0{,}02} \\[0.7em]
\begin{aligned}
V &= 21.000 \cdot 27{,}355479 \\[0.7em]
 &= 574.465{,}06
\end{aligned}
\end{gathered}
$$

**Resultado: con 30 cuotas le prestan $ 470.325,57 y paga $ 159.674,43 de intereses. Con 40 cuotas, el valor final es $ 1.268.441,65 y el valor actual $ 574.465,06.**

**Comprobación.** El valor actual llevado 40 meses adelante tiene que dar el valor final: $$574.465{,}064 \cdot 2{,}208040 = 1.268.441{,}65$$ (redondeando) ✓

## Ejercicio 2: cuántas cuotas adelantadas hacen falta

Es el ejercicio 1 del Modelo 2, donde está el despeje completo. Son depósitos adelantados y busco $$n$$:

$$
\begin{gathered}
n = \frac{\log\left(\dfrac{A_n \cdot i}{c \cdot (1+i)} + 1\right)}{\log(1+i)} \\[0.7em]
\frac{560.938{,}04 \cdot 0{,}02}{11.000 \cdot 1{,}02} = 0{,}999890 \\[0.7em]
n = \frac{\log 1{,}999890}{\log 1{,}02} = 35
\end{gathered}
$$

Los intereses son lo que juntó menos lo que puso, que son 35 cuotas de 11.000:

$$
\begin{aligned}
I &= 560.938{,}04 - 385.000 \\[0.7em]
 &= 175.938{,}04
\end{aligned}
$$

Con dos cuotas más son 37:

$$
\begin{aligned}
A_{37} &= 11.000 \cdot \frac{1{,}02^{37} - 1}{0{,}02} \cdot 1{,}02 \\[0.7em]
 &= 606.264{,}34
\end{aligned}
$$

**Resultado: 35 meses, $ 175.938,04 de intereses y $ 606.264,34 con dos cuotas más.**

## Ejercicio 3: cambiar tres documentos por uno

Es igual al ejercicio 3 del Modelo 2, con otros importes.

**1. Contar los meses desde la operación (mes 3).** Los vencimientos en los meses 5, 7 y 9 quedan a 2, 4 y 6 meses. El documento nuevo vence a los 6 meses de la operación.

**2. Traer cada documento a la fecha de operación,** multiplicando por $$(1 - d \cdot n)$$:

$$
\begin{gathered}
\begin{aligned}
4.000 \cdot (1 - 0{,}0124 \cdot 2) &= 4.000 \cdot 0{,}9752 \\[0.7em]
 &= 3.900{,}80
\end{aligned} \\[0.7em]
\begin{aligned}
4.100 \cdot (1 - 0{,}0124 \cdot 4) &= 4.100 \cdot 0{,}9504 \\[0.7em]
 &= 3.896{,}64
\end{aligned} \\[0.7em]
\begin{aligned}
4.200 \cdot (1 - 0{,}0124 \cdot 6) &= 4.200 \cdot 0{,}9256 \\[0.7em]
 &= 3.887{,}52
\end{aligned}
\end{gathered}
$$

Suman $ 11.684,96.

**3. Igualar con el documento nuevo y despejar.**

$$
\begin{gathered}
X \cdot (1 - 0{,}0124 \cdot 6) = 11.684{,}96 \\[0.7em]
X = \frac{11.684{,}96}{0{,}9256} = 12.624{,}20
\end{gathered}
$$

**Resultado: el documento único es de $ 12.624,20.**

**Comprobación.** $$12.624{,}20 \cdot 0{,}9256 = 11.684{,}96$$ ✓

> **Hay otra lectura posible.** Si los 5, 7 y 9 meses se cuentan desde la operación, los plazos son 5, 7 y 9 y el documento da $ 12.129,86. En el examen, escribí cuál usaste.

## Ejercicio 4: tasa para ganar el doble del capital

**La idea.** Gana un **interés** igual al doble del capital. Entonces el monto es el capital más el doble, o sea el **triple**:

$$
C_n = C + 2 \cdot C = 3 \cdot C
$$

**1. Reemplazar en la fórmula del monto.** El capital se cancela:

$$
\begin{gathered}
3 \cdot C = C \cdot (1 + i)^4 \\[0.7em]
3 = (1 + i)^4
\end{gathered}
$$

**2. Despejar la tasa.** Saco la raíz cuarta y resto 1:

$$
i = 3^{1/4} - 1 = 1{,}316074 - 1 = 0{,}316074
$$

**Resultado: 31,61 % anual.** Como los 4 años son 48 meses, la tasa mensual equivalente es $$3^{1/48} - 1 = 0{,}023152$$, o sea 2,32 % mensual.

**Comprobación.** Con $ 1.000: $$1.000 \cdot 1{,}316074^4 = 3.000$$. Son 1.000 de capital y 2.000 de interés ✓

> **Ojo.** Si pusiera 2 en lugar de 3, estaría calculando la tasa para que el capital se duplique. Ahí el interés sería igual al capital, no al doble.

## Ejercicio 5: cuándo se igualan dos capitales a interés compuesto

Es el ejercicio 4 del Modelo 2. Tomo las tasas como mensuales.

$$
\begin{gathered}
150.000 \cdot 1{,}02^n = 90.000 \cdot 1{,}035^n \\[0.7em]
\frac{150.000}{90.000} = \left(\frac{1{,}035}{1{,}02}\right)^n \\[0.7em]
n = \frac{\log 1{,}666667}{\log 1{,}014706} = 34{,}99
\end{gathered}
$$

**Resultado: 34,99 meses, prácticamente 35.**

## Ejercicio 6: monto a partir del interés

**Qué me piden.** El monto. Me dan el interés, el plazo y la tasa, pero me falta el capital.

**1. Buscar el capital.** Despejo de la fórmula del interés compuesto:

$$
\begin{gathered}
I = C \cdot \left[(1 + i)^n - 1\right] \\[0.7em]
C = \frac{I}{(1 + i)^n - 1} \\[0.7em]
1{,}04^{15} = 1{,}800944 \\[0.7em]
C = \frac{16.018{,}87}{0{,}800944} = 20.000
\end{gathered}
$$

**2. Sumar el interés.**

$$
\begin{aligned}
C_n &= C + I \\[0.7em]
 &= 20.000 + 16.018{,}87 \\[0.7em]
 &= 36.018{,}87
\end{aligned}
$$

**Resultado: $ 36.018,87, igual que la respuesta dada ✓**

En la hoja el interés está tachado y parece decir 16.048,87. Con la respuesta dada, el número correcto es 16.018,87.

## Ejercicio 7: renta variable con pagos adicionales

Es el ejercicio 2 del Modelo 2, donde está cada paso explicado. Se trae todo al momento 0:

$$
\begin{gathered}
\text{a) } 12.000 \cdot \frac{1 - 1{,}02^{-3}}{0{,}02} = 34.606{,}60 \\[0.7em]
\text{b) } 15.000 \cdot \frac{1 - 1{,}02^{-3}}{0{,}02} \cdot \frac{1}{1{,}02^3} \\[0.7em]
= 40.763{,}21 \\[0.7em]
\text{c) } \frac{15.000}{1{,}02^2} = 14.417{,}53 \\[0.7em]
\text{d) } \frac{15.000}{1{,}02^5} = 13.585{,}96
\end{gathered}
$$

**Resultado: la suma es $ 103.373,31.**

## Ejercicio 8: el mismo capital en compuesto y en simple

Es el ejercicio 5 del Modelo 2. Tomo la tasa como mensual.

$$
\begin{gathered}
\text{Compuesto: } 4.500 \cdot 1{,}03^{15} = 7.010{,}85 \\[0.7em]
\text{Simple: } 4.500 \cdot (1 + 0{,}03 \cdot 15) \\[0.7em]
= 6.525
\end{gathered}
$$

**Resultado: $ 7.010,85 con interés compuesto y $ 6.525 con interés simple.**

## Ejercicio 9: pago único con interés compuesto

**Cómo lo encaro.** En interés compuesto puedo comparar en cualquier fecha. Elijo julio, la del pago único, y así no tengo que despejar.

**1. Ver cuántos meses se mueve cada capital.**

| Capital | Vence | Hasta julio |
|---|---|---|
| $ 5.200 | marzo | 4 meses hacia adelante |
| $ 6.200 | abril | 3 meses hacia adelante |
| $ 7.200 | octubre | 3 meses hacia atrás |

**2. Llevar cada uno a julio.** La tasa es $$i = 0{,}01021$$:

$$
\begin{gathered}
\begin{aligned}
5.200 \cdot 1{,}01021^4 &= 5.200 \cdot 1{,}041470 \\[0.7em]
 &= 5.415{,}64
\end{aligned} \\[0.7em]
\begin{aligned}
6.200 \cdot 1{,}01021^3 &= 6.200 \cdot 1{,}030944 \\[0.7em]
 &= 6.391{,}85
\end{aligned} \\[0.7em]
\frac{7.200}{1{,}01021^3} = \frac{7.200}{1{,}030944} = 6.983{,}89
\end{gathered}
$$

**3. Sumar.**

$$
\begin{aligned}
X &= 5.415{,}64 + 6.391{,}85 + 6.983{,}89 \\[0.7em]
 &= 18.791{,}38
\end{aligned}
$$

Sin redondear cada término da $ 18.791,39.

**Resultado: el pago único es de $ 18.791,39.**

**Comprobación.** Trayendo todo primero al mes 2 (febrero), que es la fecha de la operación, y llevándolo después a julio, da lo mismo ✓

> **La tasa está dudosa en la hoja.** Se lee "1021 %", sin coma, y la tomé como 1,021 %. Si fuera 2,021 %, el resultado sería $ 18.997,37.

## Ejercicio 10: cuándo se igualan dos montos a interés compuesto

**1. Igualar los montos.**

$$
120.000 \cdot 1{,}05^n = 200.000 \cdot 1{,}03^n
$$

**2. Dejar los números de un lado y las potencias del otro.** Como tienen el mismo exponente, se juntan:

$$
\begin{gathered}
\frac{200.000}{120.000} = \left(\frac{1{,}05}{1{,}03}\right)^n \\[0.7em]
1{,}666667 = 1{,}019417^n
\end{gathered}
$$

**3. Bajar el exponente con logaritmos.**

$$
n = \frac{\log 1{,}666667}{\log 1{,}019417} = \frac{0{,}221849}{0{,}008352} = 26{,}56
$$

**Resultado: 26,56 meses, unos 26 meses y medio.**

**Comprobación.** A los 26 meses el primero todavía es menor ($ 426.680,72 contra $ 431.318,25). A los 27 ya lo pasó ($ 448.014,76 contra $ 444.257,80) ✓

## Ejercicio 11: valor equivalente con interés simple

**1. Contar los meses desde la fecha base (febrero = 0).** Mayo es 3, agosto es 6 y julio es 5.

**2. Traer cada documento a febrero.** Es interés simple, así que se divide por $$(1 + i \cdot n)$$:

$$
\begin{gathered}
\begin{aligned}
\frac{120.000}{1 + 0{,}03 \cdot 3} &= \frac{120.000}{1{,}09} \\[0.7em]
 &= 110.091{,}74
\end{aligned} \\[0.7em]
\begin{aligned}
\frac{130.000}{1 + 0{,}03 \cdot 6} &= \frac{130.000}{1{,}18} \\[0.7em]
 &= 110.169{,}49
\end{aligned}
\end{gathered}
$$

Suman $ 220.261,23.

**3. Llevar la suma a julio.** Son 5 meses desde febrero, así que multiplico por $$(1 + i \cdot n)$$:

$$
\begin{gathered}
X = 220.261{,}23 \cdot (1 + 0{,}03 \cdot 5) \\[0.7em]
\begin{aligned}
X &= 220.261{,}23 \cdot 1{,}15 \\[0.7em]
 &= 253.300{,}41
\end{aligned}
\end{gathered}
$$

Sin redondear en el medio da $ 253.300,42.

**Resultado: $ 253.300,42 en julio.**

**Comprobación.** $$\dfrac{253.300{,}42}{1{,}15} = 220.261{,}23$$ ✓

> **Ojo.** Hay que pasar por febrero. Si llevás los documentos directo a julio, en interés simple da otro número.

## Ejercicio 12: renta con dos importes de cuota

**1. Bloque de 4 cuotas de $ 12.000 (meses 1 a 4).**

$$
\begin{aligned}
&12.000 \cdot \frac{1 - 1{,}0175^{-4}}{0{,}0175} \\[0.7em]
 &= 12.000 \cdot 3{,}830943 \\[0.7em]
 &= 45.971{,}31
\end{aligned}
$$

**2. Bloque de 6 cuotas de $ 15.000 (meses 5 a 10).** La fórmula da el valor en el momento 4, un mes antes de la primera cuota del bloque. De ahí lo traigo 4 meses:

$$
\begin{gathered}
\begin{aligned}
&15.000 \cdot \frac{1 - 1{,}0175^{-6}}{0{,}0175} \\[0.7em]
 &= 15.000 \cdot 5{,}648998 \\[0.7em]
 &= 84.734{,}96
\end{aligned} \\[0.7em]
\frac{84.734{,}96}{1{,}0175^4} = \frac{84.734{,}96}{1{,}071859} = 79.054{,}21
\end{gathered}
$$

**3. Sumar.**

$$
\begin{aligned}
V &= 45.971{,}31 + 79.054{,}21 \\[0.7em]
 &= 125.025{,}52
\end{aligned}
$$

**Resultado: el valor actual es $ 125.025,52.**

**Comprobación.** Trayendo las diez cuotas de a una y sumando, da $ 125.025,52 ✓

> **Dos cosas dudosas en la hoja.** Dice "las primeras dos cuotas", pero enumera los meses 1, 2, 3 y 4: son cuatro, porque con las seis restantes completan las 10. El segundo importe no se lee bien y lo tomé como $ 15.000. Si fuera otro, cambiá ese número en el paso 2.

## Ejercicio 13: dos inversiones a distinta tasa

**Qué me piden.** Cuánto puso cada persona y cuánto retiró. El enunciado no dice el régimen; lo tomo como interés simple, porque así da la respuesta de la hoja.

**1. Poner todo en función de una sola incógnita.** Si la primera persona deposita $$x$$, la segunda deposita lo que falta para 120.000, que es $$120.000 - x$$.

**2. Calcular el factor de cada una a 10 meses.**

$$
\begin{gathered}
\text{Al 6 \%: } 1 + 0{,}06 \cdot 10 = 1{,}60 \\[0.7em]
\text{Al 7 \%: } 1 + 0{,}07 \cdot 10 = 1{,}70
\end{gathered}
$$

**3. Los dos montos suman 195.000.**

$$
\begin{gathered}
1{,}60 \cdot x + 1{,}70 \cdot (120.000 - x) \\[0.7em]
= 195.000 \\[0.7em]
1{,}60 \cdot x + 204.000 - 1{,}70 \cdot x \\[0.7em]
= 195.000 \\[0.7em]
204.000 - 195.000 = 0{,}10 \cdot x \\[0.7em]
x = \frac{9.000}{0{,}10} = 90.000
\end{gathered}
$$

La segunda persona depositó $$120.000 - 90.000 = 30.000$$.

**4. Monto de cada una.**

$$
\begin{gathered}
90.000 \cdot 1{,}60 = 144.000 \\[0.7em]
30.000 \cdot 1{,}70 = 51.000
\end{gathered}
$$

**Resultado: $ 90.000 al 6 %, que dan $ 144.000, y $ 30.000 al 7 %, que dan $ 51.000. Coincide con la respuesta dada ✓**

**Comprobación.** $$144.000 + 51.000 = 195.000$$ ✓
