# TP 7 — Ejercicio 5: Depósitos para el hijo

**Enunciado de la cátedra** (TP 7, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un señor desea que su hijo reciba $ 500.000 al cumplir 21 años. Para ello, realiza depósitos anuales a partir de la fecha de nacimiento, que ganan el 5 % anual. Determinar el importe de cada depósito, sabiendo que no se realizan pagos cuando el hijo cumpla 21 años.

## Datos

- Monto buscado: $$A = 500.000$$ a los 21 años del hijo
- Tasa: $$i = 0{,}05$$ anual
- Depósitos anuales iguales desde el nacimiento (edad 0) hasta los 20 años; a los 21 no se deposita
- Se busca la cuota $$c$$

## Fórmula

$$
c = \frac{A}{1+i} \cdot \frac{i}{(1+i)^{n} - 1}
$$

## Resolución paso a paso

**1. Cuántos depósitos hay.** Uno por año, a las edades 0, 1, 2, …, 20: son $$n = 21$$ depósitos.

**2. Qué tipo de renta es.** Los 500.000 se miden a los 21 años, un año después del último depósito. Cada depósito queda al principio de su año, así que es el valor final de una renta **adelantada**:

$$
A = c \cdot \frac{(1+i)^{n} - 1}{i} \cdot (1+i)
$$

**3. Factor de la renta.** Es lo que se junta depositando $ 1 por año:

$$
\frac{1{,}05^{21} - 1}{0{,}05} \cdot 1{,}05 = \frac{2{,}785963 - 1}{0{,}05} \cdot 1{,}05 = 35{,}7193 \cdot 1{,}05 = 37{,}5052
$$

**4. Despejar c.**

$$
c = \frac{500.000}{37{,}5052} = 13.331{,}48
$$

## Resultado

Cada depósito es de **$ 13.331,48**.

## Comprobación

Deposita en total $$21 \cdot 13.331{,}48 = 279.961$$. El resto, unos 220.000, son intereses ganados ✓. Coincide con la respuesta de la cátedra (**13.331,48**) ✓.
