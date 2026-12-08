# TP 8A — Ejercicio 2: Monto de un ahorro (VF vencida)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Un ahorro mensual de $ 30.000 se deposita al final de cada mes en una cuenta que rinde una tasa del 2,5 % mensual. ¿Qué monto total se habrá acumulado al cabo de 24 meses?

## Datos

- Cuota: $$c = 30.000$$, al **final** de cada mes (vencida)
- Cantidad de cuotas: $$n = 24$$
- Tasa: $$i = 0{,}025$$ mensual (2,5 %)
- Se busca lo acumulado: el valor final $$A$$

## Fórmula

$$
A = c \cdot \frac{(1+i)^{n} - 1}{i}
$$

**Recordatorio.** $$V$$ es lo que valen hoy todas las cuotas juntas y $$A$$ lo que valen al final. $$v^{n} = \dfrac{1}{(1+i)^{n}}$$. En una renta **vencida** las cuotas van al final de cada período; en una **adelantada**, al principio, y por eso sus fórmulas llevan un $$(1+i)$$ de más.

## Resolución paso a paso

**1. Qué tipo de renta es.** Depósitos al final de cada mes, medidos al final del mes 24: valor final de una renta vencida.

**2. Factor de la renta.**

$$
\frac{1{,}025^{24} - 1}{0{,}025} = \frac{1{,}808726 - 1}{0{,}025} = 32{,}349038
$$

**3. Multiplicar por la cuota.**

$$
A = 30.000 \cdot 32{,}349038 = 970.471{,}14
$$

## Resultado

Se acumulan **$ 970.471,14**.

## Comprobación

Se depositan $$24 \cdot 30.000 = 720.000$$; los 250.471 restantes son intereses ganados ✓. El TP solo trae la respuesta del ejercicio 1.
