# TP 8 — Ejercicio 18: Valor final de una renta adelantada

**Enunciado de la cátedra** (TP 8, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una persona ingresa en un banco, al principio de cada año, 400 euros, durante 6 años. Calcula el dinero que habrá acumulado al final del sexto año sabiendo que el banco le da un 5 % de interés anual.

## Datos

- Cuota: $$c = 400$$ euros, al **principio** de cada año (renta adelantada)
- Cantidad de cuotas: $$n = 6$$
- Tasa: $$i = 0{,}05$$ anual (5 %)
- Se busca lo acumulado al final del sexto año

## Fórmula

$$
A = c \cdot \frac{(1+i)^{n} - 1}{i} \cdot (1 + i)
$$

## Resolución paso a paso

**1. Qué tipo de renta es.** Se deposita al principio de cada año y se mide al final del sexto: es el valor final de una renta adelantada. Cada depósito gana un año más de interés que en la vencida, por eso se multiplica por $$(1+i)$$.

**2. Factor vencido.**

$$
\frac{1{,}05^{6} - 1}{0{,}05} = \frac{1{,}340096 - 1}{0{,}05} = 6{,}801913
$$

**3. Pasar a adelantada y multiplicar por la cuota.**

$$
A = 400 \cdot 6{,}801913 \cdot 1{,}05 = 2.856{,}80
$$

## Resultado

Habrá acumulado **2.856,80 euros**.

## Comprobación

Depositó $$6 \cdot 400 = 2.400$$; el resto, 456,80, son intereses ✓. Coincide con la respuesta de la cátedra (**2.856,80**) ✓.
