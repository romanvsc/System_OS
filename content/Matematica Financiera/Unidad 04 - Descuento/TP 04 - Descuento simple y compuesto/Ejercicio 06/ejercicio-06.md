# TP 4 — Ejercicio 6: Plazo de un documento

**Enunciado de la cátedra** (TP 4, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Calcular dentro de cuántos días vence un documento firmado de $ 4.500 si, por descontarlo al 17 % anual adelantado, me entregan hoy $ 4.384,73 (descuento comercial).

## Datos

- Valor nominal: $$C_n = 4.500$$
- Valor actual cobrado: $$V = 4.384{,}73$$
- Tasa de descuento: $$d = 0{,}17$$ anual adelantada (17 %)
- Se busca el plazo en días

## Fórmula

$$
n = \left(1 - \frac{V}{C_n}\right) \cdot \frac{1}{d}
$$

## Resolución paso a paso

**1. De dónde sale la fórmula.** De $$V = C_n \cdot (1 - d \cdot n)$$ se pasa $$C_n$$ dividiendo: $$\tfrac{V}{C_n} = 1 - d \cdot n$$. Entonces $$d \cdot n = 1 - \tfrac{V}{C_n}$$, y se pasa d dividiendo.

**2. Qué parte se descontó.**

$$
1 - \frac{V}{C_n} = 1 - \frac{4.384{,}73}{4.500} = 1 - 0{,}974384 = 0{,}025616
$$

Se descontó el 2,56 % del nominal.

**3. Despejar n.** Como la tasa es anual, n sale en años:

$$
n = \frac{0{,}025616}{0{,}17} = 0{,}150680 \text{ años}
$$

**4. Pasar a días.**

$$
0{,}150680 \cdot 365 = 55 \text{ días}
$$

## Resultado

Vence en **55 días**.

## Comprobación

$$4.500 \cdot \left(1 - 0{,}17 \cdot \tfrac{55}{365}\right) = 4.384{,}73$$ ✓. Coincide con la respuesta de la cátedra (**55 días**) ✓.
