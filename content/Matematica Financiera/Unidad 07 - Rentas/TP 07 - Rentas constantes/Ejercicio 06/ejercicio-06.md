# TP 7 — Ejercicio 6: Cuota de un préstamo a 10 años

**Enunciado de la cátedra** (TP 7, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Calcular la cuota mensual vencida que cancela un préstamo de $ 1.800.000 en 10 años. Interés: tasa nominal anual del 8 %, con capitalización mensual. Trabajar con año civil, de 365 días.

## Datos

- Préstamo: $$V = 1.800.000$$
- Plazo: 10 años de cuotas mensuales vencidas, $$n = 120$$
- Tasa: TNA 8 %, capitalización mensual, año civil (365 días)
- Se busca la cuota $$c$$

## Fórmula

$$
c = V \cdot \frac{i}{1 - v^{n}}
$$

## Resolución paso a paso

**1. Tasa mensual con año civil.** La TNA se reparte en proporción a los días: un mes de 30 días es $$\tfrac{30}{365}$$ del año.

$$
i = 0{,}08 \cdot \frac{30}{365} = 0{,}0065753
$$

**2. Por qué se despeja c así.** El préstamo es el valor actual de las 120 cuotas: $$V = c \cdot \frac{1 - v^{n}}{i}$$. Se pasa la fracción dividiendo, que es lo mismo que multiplicar por su inversa.

**3. Calcular $$v^{n}$$.**

$$
v^{120} = 1{,}0065753^{-120} = 0{,}455455 \qquad\qquad 1 - v^{120} = 0{,}544545
$$

**4. Cuota.**

$$
c = 1.800.000 \cdot \frac{0{,}0065753}{0{,}544545} = 21.734{,}87
$$

## Resultado

La cuota es de **$ 21.734,87**.

## Comprobación

En total se pagan $$120 \cdot 21.734{,}87 = 2.608.184$$, o sea 808.184 de intereses sobre 1.800.000 en 10 años ✓. Coincide con la respuesta de la cátedra (**21.734,87**) ✓.

> **Nota:** Con $$i = 0{,}08 / 12$$ (año comercial) la cuota daría 21.838,97. El enunciado pide año civil: mes de 30 días sobre 365.
