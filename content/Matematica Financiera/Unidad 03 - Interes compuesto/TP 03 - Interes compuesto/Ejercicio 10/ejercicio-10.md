# TP 3 — Ejercicio 10: Intereses iguales al triple del capital (II.9.8)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Calcule en cuánto tiempo los intereses que genera un capital alcanzan a ser el triple del mismo, con una tasa de interés del 4 % mensual de interés compuesto.

## Datos

- Los intereses tienen que ser el triple del capital: $$I = 3C$$
- Tasa: $$i = 0{,}04$$ mensual (4 %)
- Se busca el plazo $$n$$

## Fórmula

$$
n = \frac{\log C_n - \log C}{\log(1 + i)}
$$

## Resolución paso a paso

**1. Pasar de intereses a monto.** El monto es capital más intereses:

$$
C_n = C + 3C = 4C
$$

El capital se tiene que cuadruplicar.

**2. Plantear.** Con $$C_n = C \cdot (1+i)^{n}$$, la C se cancela, así que no hace falta conocer el capital:

$$
C \cdot 1{,}04^{n} = 4C \quad\Rightarrow\quad 1{,}04^{n} = 4
$$

**3. Despejar n con logaritmos.**

$$
n = \frac{\log 4}{\log 1{,}04} = \frac{0{,}602060}{0{,}017033} = 35{,}35 \text{ meses}
$$

## Resultado

Hacen falta **35,35 meses**.

## Comprobación

$$1{,}04^{35{,}35} = 4{,}00$$ ✓. Coincide con la respuesta de la cátedra (**35,35**) ✓.
