# Modelo 4: práctica B

Este examen no es de la cátedra: está armado para practicar, con el mismo estilo. Intentá resolverlo con los enunciados solos. Las resoluciones empiezan después del ejercicio 5.

En los pasos escribo los factores con 6 decimales, pero los resultados usan todos los de la calculadora. Si cargás los redondeados, te puede dar unos centavos de diferencia.

## Enunciados

1. Sofía deposita $ 9.000 al principio de cada mes durante 24 meses, al 1,8 % mensual. Determine el valor final y los intereses ganados. ¿Cuántos depósitos necesitaría para juntar al menos $ 400.000?
2. Una empresa tiene dos rentas vencidas, al 2 % mensual. La primera es de 10 cuotas de $ 15.000 y empieza en el mes 1. La segunda es de 8 cuotas de $ 22.000 y la primera cuota se paga en el mes 4. Determine el valor de las dos juntas al momento 5.
3. Se desea sustituir tres pagos de $ 60.000, $ 80.000 y $ 45.000, que vencen el 10/03, el 25/04 y el 30/06 de 2026, por un único pago el 15/05. La fecha de la operación es el 01/03 y la tasa es del 30 % anual vencida. Calcule el pago único con interés simple y con interés compuesto.
4. Un capital de $ 250.000 se coloca a interés compuesto al 2 % mensual. A los 6 meses se retiran $ 80.000 y el resto sigue 8 meses más, al 2,5 % mensual. Determine el monto final y los intereses ganados.
5. Una fundación quiere entregar un premio de $ 40.000 por mes, para siempre. La tasa es del 1,6 % mensual. ¿Cuánto tiene que depositar hoy si el primer premio se entrega dentro de un mes? ¿Y si se entrega hoy? Si solo tuviera $ 2.000.000, ¿qué tasa necesitaría para pagar el mismo premio dentro de un mes?

## Ejercicio 1: ahorro con cuotas adelantadas

**Datos.** $$c = 9.000$$, $$n = 24$$, $$i = 0{,}018$$ mensual. Los depósitos se hacen al principio del mes, así que son adelantados.

**1. Valor final.**

$$
\begin{gathered}
A_n = c \cdot \frac{(1+i)^n - 1}{i} \cdot (1+i) \\[0.7em]
1{,}018^{24} = 1{,}534429 \\[0.7em]
A_{24} = 9.000 \cdot \frac{1{,}534429 - 1}{0{,}018} \cdot 1{,}018 \\[0.7em]
\begin{aligned}
A_{24} &= 9.000 \cdot 29{,}690475 \cdot 1{,}018 \\[0.7em]
 &= 272.024{,}13
\end{aligned}
\end{gathered}
$$

**2. Intereses ganados.** Lo que juntó menos lo que depositó:

$$
\begin{aligned}
I &= 272.024{,}13 - 24 \cdot 9.000 \\[0.7em]
 &= 272.024{,}13 - 216.000 \\[0.7em]
 &= 56.024{,}13
\end{aligned}
$$

**3. Cuántos depósitos para llegar a $ 400.000.**

$$
\begin{gathered}
\begin{aligned}
\frac{A_n \cdot i}{c \cdot (1+i)} &= \frac{400.000 \cdot 0{,}018}{9.000 \cdot 1{,}018} \\[0.7em]
 &= \frac{7.200}{9.162} \\[0.7em]
 &= 0{,}785855
\end{aligned} \\[0.7em]
n = \frac{\log 1{,}785855}{\log 1{,}018} = \frac{0{,}251846}{0{,}007748} = 32{,}5
\end{gathered}
$$

No se puede hacer medio depósito. Con 32 no llega, así que necesita 33.

**Resultado: $ 272.024,13 de valor final, $ 56.024,13 de intereses y 33 depósitos para juntar $ 400.000.**

**Comprobación.** Con 32 depósitos junta $ 391.837,96 y con 33 junta $ 408.053,04 ✓

## Ejercicio 2: dos rentas, una de ellas diferida

**Cómo lo encaro.** Llevo las dos rentas al momento 0, las sumo y muevo el total al momento 5.

**1. Primera renta: 10 cuotas de $ 15.000 desde el mes 1.**

$$
\begin{aligned}
15.000 \cdot \frac{1 - 1{,}02^{-10}}{0{,}02} &= 15.000 \cdot 8{,}982585 \\[0.7em]
 &= 134.738{,}78
\end{aligned}
$$

**2. Segunda renta: 8 cuotas de $ 22.000 desde el mes 4.** La fórmula da el valor un mes antes de la primera cuota, o sea en el momento 3. Está diferida 3 meses:

$$
\begin{gathered}
\begin{aligned}
22.000 \cdot \frac{1 - 1{,}02^{-8}}{0{,}02} &= 22.000 \cdot 7{,}325481 \\[0.7em]
 &= 161.160{,}59
\end{aligned} \\[0.7em]
\begin{aligned}
\frac{161.160{,}59}{1{,}02^3} &= \frac{161.160{,}59}{1{,}061208} \\[0.7em]
 &= 151.865{,}22
\end{aligned}
\end{gathered}
$$

**3. Sumar en el momento 0.** $$134.738{,}78 + 151.865{,}22 = 286.604{,}00$$

**4. Llevar al momento 5.**

$$
\begin{aligned}
V_5 &= 286.604{,}00 \cdot 1{,}02^5 \\[0.7em]
 &= 286.604{,}00 \cdot 1{,}104081 \\[0.7em]
 &= 316.433{,}97
\end{aligned}
$$

**Resultado: las dos rentas juntas valen $ 316.433,97 en el momento 5.**

**Comprobación.** Llevando cada cuota por separado al momento 5 y sumando, da $ 316.433,97 ✓

> **Ojo.** La primera cuota está en el mes 4, pero el diferimiento es 3. La fórmula de la renta vencida siempre da el valor un período antes de la primera cuota.

## Ejercicio 3: pago único con fechas exactas

**1. Contar los días desde el 01/03.** El año es de 365 días.

| Pago | Fecha | Días |
|---|---|---|
| $ 60.000 | 10/03 | 9 |
| $ 80.000 | 25/04 | 55 |
| $ 45.000 | 30/06 | 121 |
| $$X$$ | 15/05 | 75 |

Por ejemplo, al 25/04 hay 30 días que faltan para el 31/03 más 25 de abril: 55.

**2. Interés simple: traer todo a la fecha de la operación.** Se divide por $$(1 + i \cdot n)$$, con los días sobre 365:

$$
\begin{gathered}
\begin{aligned}
\frac{60.000}{1 + 0{,}30 \cdot \frac{9}{365}} &= \frac{60.000}{1{,}007397} \\[0.7em]
 &= 59.559{,}42
\end{aligned} \\[0.7em]
\begin{aligned}
\frac{80.000}{1 + 0{,}30 \cdot \frac{55}{365}} &= \frac{80.000}{1{,}045205} \\[0.7em]
 &= 76.539{,}97
\end{aligned} \\[0.7em]
\begin{aligned}
\frac{45.000}{1 + 0{,}30 \cdot \frac{121}{365}} &= \frac{45.000}{1{,}099452} \\[0.7em]
 &= 40.929{,}48
\end{aligned}
\end{gathered}
$$

Suman $ 177.028,88 (sin redondear cada término).

**3. Interés simple: despejar el pago único.**

$$
\begin{gathered}
\frac{X}{1 + 0{,}30 \cdot \frac{75}{365}} = 177.028{,}88 \\[0.7em]
\begin{aligned}
X &= 177.028{,}88 \cdot 1{,}061644 \\[0.7em]
 &= 187.941{,}62
\end{aligned}
\end{gathered}
$$

**4. Interés compuesto: llevar todo directo al 15/05.** En compuesto se puede comparar en cualquier fecha, y en la del pago único la $$X$$ ya queda despejada. El exponente son los días que se mueve cada pago:

$$
\begin{gathered}
\begin{aligned}
60.000 \cdot 1{,}30^{66/365} &= 60.000 \cdot 1{,}048585 \\[0.7em]
 &= 62.915{,}07
\end{aligned} \\[0.7em]
\begin{aligned}
80.000 \cdot 1{,}30^{20/365} &= 80.000 \cdot 1{,}014480 \\[0.7em]
 &= 81.158{,}40
\end{aligned} \\[0.7em]
\begin{aligned}
45.000 \cdot 1{,}30^{-46/365} &= 45.000 \cdot 0{,}967476 \\[0.7em]
 &= 43.536{,}40
\end{aligned}
\end{gathered}
$$

El exponente del tercero es negativo porque vence 46 días después del 15/05 y hay que traerlo hacia atrás.

$$
\begin{aligned}
X &= 62.915{,}07 + 81.158{,}40 + 43.536{,}40 \\[0.7em]
 &= 187.609{,}87
\end{aligned}
$$

**Resultado: $ 187.941,62 con interés simple y $ 187.609,87 con interés compuesto.**

**Comprobación.** Los tres pagos suman $ 185.000. El pago único da un poco más, porque los dos más grandes se postergan ✓

## Ejercicio 4: capital con un retiro en el medio

**Cómo lo encaro.** Voy tramo por tramo: capitalizo hasta el retiro, resto lo que se saca y sigo con lo que queda.

**1. Primeros 6 meses, al 2 %.**

$$
\begin{aligned}
250.000 \cdot 1{,}02^6 &= 250.000 \cdot 1{,}126162 \\[0.7em]
 &= 281.540{,}60
\end{aligned}
$$

**2. Restar el retiro.** $$281.540{,}60 - 80.000 = 201.540{,}60$$

**3. Los 8 meses siguientes, al 2,5 %.**

$$
\begin{aligned}
&201.540{,}60 \cdot 1{,}025^8 \\[0.7em]
&= 201.540{,}60 \cdot 1{,}218403 \\[0.7em]
&= 245.557{,}65
\end{aligned}
$$

**4. Intereses ganados.** Al monto final le sumo lo que retiró, porque también fue suyo, y le resto lo que puso:

$$
\begin{aligned}
I &= 245.557{,}65 + 80.000 - 250.000 \\[0.7em]
 &= 75.557{,}65
\end{aligned}
$$

**Resultado: monto final de $ 245.557,65 e intereses por $ 75.557,65.** Si no redondeás en el medio, la calculadora da un centavo más en los dos.

**Comprobación.** Intereses de cada tramo: $$281.540{,}60 - 250.000 = 31.540{,}60$$ y $$245.557{,}65 - 201.540{,}60 = 44.017{,}05$$. Suman $ 75.557,65 ✓

## Ejercicio 5: renta perpetua

**La idea.** Para pagar siempre lo mismo sin que se termine la plata, cada mes hay que entregar solo los intereses y no tocar el capital.

**1. Primer premio dentro de un mes (perpetua vencida).**

$$
V = \frac{c}{i} = \frac{40.000}{0{,}016} = 2.500.000
$$

**2. Primer premio hoy (perpetua adelantada).** Es la misma fórmula por $$(1 + i)$$:

$$
\begin{aligned}
V &= \frac{c}{i} \cdot (1 + i) \\[0.7em]
 &= 2.500.000 \cdot 1{,}016 \\[0.7em]
 &= 2.540.000
\end{aligned}
$$

Son $ 40.000 más, justo el premio que se entrega ese mismo día.

**3. Tasa necesaria con $ 2.000.000.** Despejo la tasa de la fórmula vencida:

$$
i = \frac{c}{V} = \frac{40.000}{2.000.000} = 0{,}02
$$

**Resultado: $ 2.500.000 si empieza en un mes, $ 2.540.000 si empieza hoy, y una tasa del 2 % mensual con $ 2.000.000.**

**Comprobación.** $$2.500.000 \cdot 0{,}016 = 40.000$$ ✓
