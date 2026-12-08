# TP 8 — Ejercicio 17: Valor final de una renta vencida

**Enunciado de la cátedra** (TP 8, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Calcula la cantidad total que tendremos si pagamos al final de cada año una anualidad de 1.500 euros durante 10 años, al 8 % anual.

## Datos

- Cuota: $$c = 1.500$$ euros, al **final** de cada año (renta vencida)
- Cantidad de cuotas: $$n = 10$$
- Tasa: $$i = 0{,}08$$ anual (8 %)
- Se busca lo acumulado al final: el valor final $$A$$

## Fórmula

$$
A = c \cdot \frac{(1+i)^{n} - 1}{i}
$$

## Resolución paso a paso

**1. Qué tipo de renta es.** Se paga al final de cada año y se pregunta cuánto hay al final: es el valor final de una renta vencida. La última cuota se deposita justo al final y no llega a ganar interés.

**2. Factor de la renta.** Es lo que se junta depositando 1 euro por año:

$$
\frac{1{,}08^{10} - 1}{0{,}08} = \frac{2{,}158925 - 1}{0{,}08} = 14{,}486562
$$

**3. Multiplicar por la cuota.**

$$
A = 1.500 \cdot 14{,}486562 = 21.729{,}84
$$

## Resultado

Se acumulan **21.729,84 euros**.

## Comprobación

Se depositan $$10 \cdot 1.500 = 15.000$$; el resto, 6.729,84, son intereses ✓. Coincide con la respuesta de la cátedra (**21.729,84**) ✓.
