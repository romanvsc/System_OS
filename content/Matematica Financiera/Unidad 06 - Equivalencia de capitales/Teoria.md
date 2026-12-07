# Equivalencia de capitales: teoría

Dos sumas de dinero disponibles en fechas distintas son **equivalentes** si, llevadas a una misma fecha con la misma tasa, valen lo mismo. La equivalencia permite **reemplazar pagos** y **prorrogar vencimientos**.

## Ejemplo del apunte (compuesto)

$ 1.102,50 en la fecha 2 y $ 1.215,51 en la fecha 4, al 5 % mensual compuesto, valen $ 1.000 en la fecha 0:

$$
\frac{1.102{,}50}{1{,}05^2} = \frac{1.215{,}51}{1{,}05^4} = 1.000
$$

## Cómo se plantea

1. Se elige una **fecha de valuación** (fecha focal).
2. Se lleva cada capital a esa fecha: si vence antes se **capitaliza**, si vence después se **actualiza**.
3. Se iguala lo que se debe con lo que se propone pagar y se despeja la incógnita (importe, fecha o tasa).

Se puede usar cualquiera de los factores vistos: interés simple o compuesto, descuento comercial o compuesto.

## Ejemplo: tres pagos iguales (interés simple)

Deuda de $ 1.000 en tres pagos iguales a 2, 4 y 6 meses, al 4 % mensual simple:

$$
1.000 = \frac{x}{1 + 0{,}04 \cdot 2} + \frac{x}{1 + 0{,}04 \cdot 4} + \frac{x}{1 + 0{,}04 \cdot 6}
\quad\Longrightarrow\quad x = 385{,}44
$$

## Observación importante: la fecha focal

- **Régimen simple**: dos capitales equivalentes en una fecha **dejan de serlo** si se cambia la fecha. Por eso la cátedra valúa en la fecha de la operación (momento 0). Si el enunciado no la da, hay que declarar qué fecha se usó.
- **Régimen compuesto**: si son equivalentes en una fecha, lo son en **cualquier** fecha. Se puede valuar donde sea más cómodo (por ejemplo, en la fecha del pago único).

Ejemplo compuesto, al 4 %:

$$
1.000 \cdot 1{,}04 = \frac{1.081{,}60}{1{,}04} = \frac{1.124{,}86}{1{,}04^2} = 1.040
$$

## Incógnitas típicas

**Pago único** $$X$$ en la fecha $$t_X$$:

$$
X \cdot f(t_X) = \sum_k N_k \cdot f(t_k)
$$

### ¿Qué significa cada letra?

| Letra | Qué es |
|---|---|
| $$X$$ | El pago único (o la cuota nueva) que se busca. |
| $$t_X$$ | La fecha en que se hace ese pago $$X$$. |
| $$N_k$$ | El valor nominal de cada documento o pago original; $$k$$ es su número (1.°, 2.°, 3.°…). |
| $$t_k$$ | La fecha de vencimiento de cada pago original. |
| $$f$$ | El factor del régimen elegido, que lleva cada importe a la fecha focal: por ejemplo $$\dfrac{1}{(1+i)^t}$$ o $$(1 - d \cdot t)$$. |
| $$\sum$$ | "Sumatoria": sumar el término para todos los pagos. |
| $$V_k$$ | El valor actual de cada pago original. |
| $$n$$ | El plazo del vencimiento común que se busca. |
| $$d$$, $$i$$ | Tasa de descuento o de interés, en tanto por uno. |

**Vencimiento común**:

$$
\text{comercial: } n = \frac{1 - \sum V_k / X}{d}
\qquad\qquad
\text{compuesto: } n = \frac{\log\left(\sum V_k / X\right)}{\log(1 - d)}
$$

**Fechas**: se cuentan los días exactos (año de 365 días) desde la fecha de la operación.
