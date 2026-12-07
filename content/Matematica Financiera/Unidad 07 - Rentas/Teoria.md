# Rentas: teoría

Una **renta** es una sucesión de pagos (o cobros), iguales o distintos. Los pagos se llaman cuotas o términos; el tiempo entre dos cuotas es el **período de pago**; el tiempo total es el **plazo**. "Valuar una renta" es calcular su valor en una fecha (época de valuación).

## Clasificación

- Por duración: **temporarias** ($$n$$ cuotas) o **perpetuas** (infinitas).
- Por condición: **ciertas** o **inciertas** (dependen de un hecho aleatorio, como un seguro).
- Por las cuotas: **constantes** o **variables**.
- Por el momento de pago: **vencidas** (al final de cada período, las más comunes) o **adelantadas** (al principio, como un alquiler).
- Por el momento de valuación: **inmediatas** (en 0 o en 1), **diferidas** (antes de 0) o **anticipadas** (después de 1; si coincide con la última cuota o un período después, se llama **imposición**).
- Por la frecuencia: **periódicas** (pagos y capitalizaciones coinciden) o **fraccionadas**.

## Factor de actualización colectivo

En lugar de actualizar cuota por cuota, se usa la suma de una progresión geométrica. Con $$v = \dfrac{1}{1+i}$$:

$$
V = c\,v + c\,v^2 + \dots + c\,v^n = c \cdot \frac{1 - v^n}{i}
$$

## Fórmulas (hoja de la cátedra)

### ¿Qué significa cada letra?

| Letra | Nombre | Qué es | Ejemplo |
|---|---|---|---|
| $$c$$ | Cuota | El importe de cada pago (todos iguales en una renta constante). | $ 520,13 |
| $$n$$ | Cantidad de cuotas | Cuántos pagos tiene la renta. | 3 cuotas → $$3$$ |
| $$i$$ | Tasa del período | Tasa efectiva en tanto por uno, en la misma unidad que el período de pago. | 2 % mensual → $$0{,}02$$ |
| $$v$$ | Factor de actualización de un período | $$v = \dfrac{1}{1+i}$$: trae un peso un período hacia atrás. $$v^n$$ lo trae $$n$$ períodos. | $$\dfrac{1}{1{,}02}$$ |
| $$V$$ o $$V_{(0)}$$ | Valor actual | Lo que valen todas las cuotas juntas **hoy** (momento 0). Ej.: el monto de un préstamo. | $ 1.500 |
| $$A_n$$ o $$A_{(n)}$$ | Valor final (imposición) | Lo que valen todas las cuotas juntas **al final**, en la fecha de la última cuota. Ej.: lo ahorrado. | |
| $$t$$ | Diferimiento | Períodos que hay que esperar antes de que empiece la renta (o que se mueve un valor en el tiempo). | |
| $$V_x$$ | Valor en una fecha $$x$$ | El valor de la renta calculado en una fecha que no es la 0. | |
| $$c_b$$, $$k_b$$, $$t_b$$ | Datos de cada bloque | En rentas variables: cuota, cantidad de cuotas y diferimiento del bloque $$b$$. | |
| $$P_m$$ | Pago suelto | Un pago aislado que vence en el período $$m$$. | |
| TNA | Tasa nominal anual | La tasa anual "de cartel" que después se divide para sacar la del período. | |
| $$t_{(p)}$$, $$I_{(p-1,p)}$$ | Amortización e interés de la cuota $$p$$ | En amortización: la parte de la cuota que devuelve capital y la que paga interés. (Acá $$t$$ no es diferimiento.) | |

**Rentas vencidas**

$$
V = c \cdot \frac{1 - v^n}{i}
\qquad\qquad
A_n = c \cdot \frac{(1 + i)^n - 1}{i}
$$

$$
c = \frac{V \cdot i}{1 - v^n}
\qquad
c = \frac{A_n \cdot i}{(1 + i)^n - 1}
\qquad
n = \frac{-\log\left(1 - \frac{V \cdot i}{c}\right)}{\log(1 + i)}
\qquad
n = \frac{\log\left(\frac{A_n \cdot i}{c} + 1\right)}{\log(1 + i)}
$$

**Rentas adelantadas** (cada cuota se paga un período antes: se multiplica por $$(1+i)$$)

$$
V = c \cdot \frac{1 - v^n}{i} \cdot (1 + i)
\qquad\qquad
A_n = c \cdot \frac{(1 + i)^n - 1}{i} \cdot (1 + i)
$$

$$
c = \frac{V \cdot i}{1 - v^n} \cdot \frac{1}{1 + i}
\qquad
c = \frac{A_n}{1 + i} \cdot \frac{i}{(1 + i)^n - 1}
\qquad
n = \frac{\log\left(\frac{A_n \cdot i}{(1 + i) \cdot c} + 1\right)}{\log(1 + i)}
$$

**Renta diferida** $$t$$ períodos y movimiento de valores en el tiempo:

$$
V = c \cdot \frac{1 - v^n}{i} \cdot \frac{1}{(1 + i)^t}
\qquad
V_0 = \frac{V_x}{(1 + i)^t}
$$

$$
A_n = V_x \cdot (1 + i)^t
\qquad
V_{(0)} \cdot (1 + i)^n = A_{(n)}
$$

**Intereses**: pagados $$= n \cdot c - V$$ · ganados $$= A_n - n \cdot c$$.

## Rentas perpetuas

$$
\text{vencida: } V = \frac{c}{i}
\qquad
c = V \cdot i
\qquad
i = \frac{c}{V}
\qquad\qquad
\text{adelantada: } V = \frac{c}{i} \cdot (1 + i)
$$

## Ejemplo del apunte

Préstamo de $ 1.500 en tres cuotas a 30, 60 y 90 días al 2 % mensual:

$$
c = \frac{1.500 \cdot 0{,}02}{1 - 1{,}02^{-3}} = 520{,}13
$$

## Rentas variables: descomposición

Cuando las cuotas cambian por tramos, se separa la renta en bloques de cuotas iguales. Cada bloque es una renta vencida que se valúa un período antes de su primera cuota y se trae al momento 0; los pagos sueltos se actualizan uno por uno:

$$
V_{(0)} = \sum_{\text{bloques}} c_b \cdot \frac{1 - v^{k_b}}{i} \cdot \frac{1}{(1 + i)^{t_b}} + \sum_{\text{pagos sueltos}} \frac{P_m}{(1 + i)^m}
\qquad
A_{(n)} = V_{(0)} \cdot (1 + i)^n
$$

## Tasa mensual con año civil

Si el enunciado pide año civil (365 días) con una TNA y capitalización mensual:

$$
i_{\text{mensual}} = \text{TNA} \cdot \frac{30}{365}
$$

Si la tasa anual se divide por 12, se está usando el año comercial.

## Sistemas de amortización (introducción)

Una cuota tiene una parte de interés y una de amortización:

$$
c_{(p)} = t_{(p)} + I_{(p-1,\,p)}
\qquad
I_{(p-1,\,p)} = V_{(p-1)} \cdot i
$$

- **Francés**: cuota constante, amortización creciente.
- **Alemán**: amortización constante $$t = V/n$$, cuota decreciente.
- **Americano**: solo intereses en cada cuota y todo el capital al final.
