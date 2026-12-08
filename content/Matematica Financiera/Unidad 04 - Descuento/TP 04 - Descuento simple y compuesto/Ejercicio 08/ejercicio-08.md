# TP 4 — Ejercicio 8: Tasa trimestral de descuento compuesto

**Enunciado de la cátedra** (TP 4, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Dado un documento de valor nominal $ 7.291, cuyo valor actual, 4 trimestres antes de su vencimiento, es de $ 5.000, calcular su tasa trimestral de descuento compuesto y el descuento acumulado.

## Datos

- Valor nominal: $$C_n = 7.291$$
- Valor actual: $$V = 5.000$$
- Plazo: $$n = 4$$ trimestres
- Descuento compuesto; se busca la tasa trimestral $$d$$ y el descuento $$D$$

## Fórmula

$$
d = 1 - \left(\frac{V}{C_n}\right)^{1/n}
$$

## Resolución paso a paso

**1. De dónde sale la fórmula.** De $$V = C_n \cdot (1-d)^{n}$$ se pasa $$C_n$$ dividiendo: $$(1-d)^{n} = \tfrac{V}{C_n}$$. Se toma la raíz n-ésima, $$1 - d = \left(\tfrac{V}{C_n}\right)^{1/n}$$, y se despeja d.

**2. Qué parte queda en total.**

$$
\frac{V}{C_n} = \frac{5.000}{7.291} = 0{,}685777
$$

**3. Repartirlo en 4 trimestres.** Se toma la raíz cuarta:

$$
1 - d = 0{,}685777^{1/4} = 0{,}91 \quad\Rightarrow\quad d = 1 - 0{,}91 = 0{,}09
$$

Cada trimestre se descuenta el 9 % de lo que queda.

**4. Descuento total.**

$$
D = 7.291 - 5.000 = 2.291
$$

## Resultado

Tasa **0,09 trimestral** (9 %); descuento **$ 2.291**.

## Comprobación

$$7.291 \cdot 0{,}91^{4} = 5.000$$ ✓. Coincide con la respuesta de la cátedra (**0,09 y 2.291**) ✓.
