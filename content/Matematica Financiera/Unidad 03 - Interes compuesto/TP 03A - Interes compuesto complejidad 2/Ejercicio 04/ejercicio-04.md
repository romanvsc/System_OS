# TP 3A — Ejercicio 4: Depósito para dos retiros

**Enunciado de la cátedra** (TP 3A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Qué suma debe depositarse en una entidad que reconoce el 3,5 % anual de interés compuesto para tener derecho a retirar $ 100.000 dentro de 3 años, y un monto igual a la misma suma inicial dentro de 10 años?

## Datos

- Depósito hoy: $$X$$ (desconocido)
- Retiro de $ 100.000 en el año 3
- Retiro de $$X$$ (igual al depósito) en el año 10
- Tasa: $$i = 0{,}035$$ anual, interés compuesto

## Fórmula

$$
C_n = C \cdot (1 + i)^{n}
$$

## Resolución paso a paso

**1. La idea.** Lo que se deposita hoy tiene que alcanzar justo para los dos retiros. Para comparar plata de momentos distintos, se lleva todo al mismo momento: hoy (momento 0).

**2. Traer cada retiro a hoy.** Despejando C de $$C_n = C \cdot (1+i)^{n}$$ queda $$C = \frac{C_n}{(1+i)^{n}}$$. Un retiro futuro vale hoy su importe dividido por $$(1+i)^{n}$$:

$$
\text{retiro del año 3:}\quad \frac{100.000}{1{,}035^{3}} = \frac{100.000}{1{,}108718} = 90.194{,}27
$$

$$
\text{retiro del año 10:}\quad \frac{X}{1{,}035^{10}} = \frac{X}{1{,}410599} = 0{,}708919\,X
$$

**3. Plantear la igualdad.** El depósito de hoy es igual a lo que valen hoy los dos retiros:

$$
X = 90.194{,}27 + 0{,}708919\,X
$$

**4. Despejar X.** Se pasan las X a un mismo lado:

$$
X - 0{,}708919\,X = 90.194{,}27 \quad\Rightarrow\quad 0{,}291081\,X = 90.194{,}27
$$

$$
X = \frac{90.194{,}27}{0{,}291081} = 309.859{,}50
$$

## Resultado

Hay que depositar **$ 309.859,50**.

## Comprobación

Se sigue la plata en el tiempo:

- Al año 3 el depósito vale $$309.859{,}50 \cdot 1{,}035^{3} = 343.546{,}77$$. Se retiran 100.000 y quedan $$243.546{,}77$$.
- Eso crece 7 años más: $$243.546{,}77 \cdot 1{,}035^{7} = 309.859{,}50$$. En el año 10 hay exactamente lo depositado ✓.

Coincide con la respuesta de la cátedra (**309.859,50**) ✓.
