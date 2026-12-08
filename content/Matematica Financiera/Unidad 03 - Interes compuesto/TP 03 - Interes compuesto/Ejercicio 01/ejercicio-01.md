# TP 3 — Ejercicio 1: Capital con tasas variables

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

El Sr. NN retiró a los 10 meses $ 40.000. Si el capital fue colocado al 4 % mensual los primeros tres meses, al 5 % mensual los dos subsiguientes y al 8 % mensual el resto, determinar cuánto depositó. Resolver por interés compuesto. (Problema 2 de la primera página)

## Datos

- Monto retirado: $$C_n = 40.000$$ a los 10 meses
- Meses 1 a 3: 4 % mensual
- Meses 4 y 5: 5 % mensual
- Meses 6 a 10 (5 meses): 8 % mensual
- Se busca el capital depositado $$C$$

## Fórmula

$$
C = \frac{C_n}{(1+i_1)^{n_1} \cdot (1+i_2)^{n_2} \cdot (1+i_3)^{n_3}}
$$

## Resolución paso a paso

**1. La idea.** En interés compuesto, cada tramo multiplica el saldo por su factor $$(1+i)^{n}$$. Si la tasa cambia, el capital pasa por los tres tramos uno detrás del otro, así que el factor total es el producto de los tres factores.

**2. Factor de cada tramo.**

$$
1{,}04^{3} = 1{,}124864 \qquad\qquad 1{,}05^{2} = 1{,}1025 \qquad\qquad 1{,}08^{5} = 1{,}469328
$$

**3. Factor total.** Cada peso depositado se convierte en:

$$
1{,}124864 \cdot 1{,}1025 \cdot 1{,}469328 = 1{,}822206
$$

**4. Despejar C.** Si $$C \cdot 1{,}822206 = 40.000$$, el capital es el monto dividido por el factor:

$$
C = \frac{40.000}{1{,}822206} = 21.951{,}42
$$

## Resultado

Depositó **$ 21.951,42**.

## Comprobación

Tramo por tramo:

- Mes 3: $$21.951{,}42 \cdot 1{,}04^{3} = 24.692{,}36$$
- Mes 5: $$24.692{,}36 \cdot 1{,}05^{2} = 27.223{,}33$$
- Mes 10: $$27.223{,}33 \cdot 1{,}08^{5} = 40.000$$ ✓

Coincide con la respuesta de la cátedra (**21.951,42**) ✓.
