# TP 3 — Ejercicio 8: Monto a partir del interés (II.9.6)

**Enunciado de la cátedra** (TP 3, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

El interés producido por un capital colocado durante 15 meses al 4 % mensual de interés compuesto fue de $ 16.018,87. Determinar el monto.

## Datos

- Interés: $$I = 16.018{,}87$$
- Tasa: $$i = 0{,}04$$ mensual (4 %)
- Plazo: $$n = 15$$ meses
- Se busca el monto $$C_n$$

## Fórmula

$$
C = \frac{I}{(1 + i)^{n} - 1} \qquad\qquad C_n = C + I
$$

## Resolución paso a paso

**1. La idea.** Para el monto hace falta el capital, que no se conoce. Primero se calcula C a partir del interés, igual que en el ejercicio 7, y después se le suma el interés.

**2. Lo que gana cada peso en 15 meses.**

$$
1{,}04^{15} - 1 = 1{,}800944 - 1 = 0{,}800944
$$

**3. Despejar C.**

$$
C = \frac{16.018{,}87}{0{,}800944} = 20.000
$$

**4. Monto.** Es el capital más el interés:

$$
C_n = 20.000 + 16.018{,}87 = 36.018{,}87
$$

## Resultado

El monto es **$ 36.018,87**.

## Comprobación

$$20.000 \cdot 1{,}04^{15} = 36.018{,}87$$ ✓. Coincide con la respuesta de la cátedra (**36.018,87**) ✓.
