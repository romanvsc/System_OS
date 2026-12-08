# TP 8A — Ejercicio 8: Saldo de un fondo (VF adelantada)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una empresa deposita $ 85.000 al inicio de cada mes en un fondo de inversión que rinde el 2 % mensual. ¿Cuál será el saldo acumulado (valor final) al término de 12 meses?

## Datos

- Cuota: $$c = 85.000$$, al **inicio** de cada mes (adelantada)
- Cantidad de cuotas: $$n = 12$$
- Tasa: $$i = 0{,}02$$ mensual (2 %)
- Se busca el saldo al término de los 12 meses: el valor final $$A$$

## Fórmula

$$
A = c \cdot \frac{(1+i)^{n} - 1}{i} \cdot (1 + i)
$$

**Recordatorio.** $$V$$ es lo que valen hoy todas las cuotas juntas y $$A$$ lo que valen al final. $$v^{n} = \dfrac{1}{(1+i)^{n}}$$. En una renta **vencida** las cuotas van al final de cada período; en una **adelantada**, al principio, y por eso sus fórmulas llevan un $$(1+i)$$ de más.

## Resolución paso a paso

**1. Qué tipo de renta es.** Depósitos al inicio de cada mes, medidos al final del mes 12: valor final de una renta adelantada. Cada depósito gana un mes más de interés que en la vencida.

**2. Factor vencido.**

$$
\frac{1{,}02^{12} - 1}{0{,}02} = \frac{1{,}268242 - 1}{0{,}02} = 13{,}412090
$$

**3. Pasar a adelantada y multiplicar por la cuota.**

$$
A = 85.000 \cdot 13{,}412090 \cdot 1{,}02 = 1.162.828{,}18
$$

## Resultado

El saldo será de **$ 1.162.828,18**.

## Comprobación

Se depositan $$12 \cdot 85.000 = 1.020.000$$; los 142.828 restantes son intereses ✓. El TP solo trae la respuesta del ejercicio 1.
