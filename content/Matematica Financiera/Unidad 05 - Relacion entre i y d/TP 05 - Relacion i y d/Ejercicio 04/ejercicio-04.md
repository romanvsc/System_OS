# TP 5 — Ejercicio 4: Tasa de descuento y tasa de interés equivalente (IV.4.2)

**Enunciado de la cátedra** (TP 5, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una obligación de $ 2.000 tuvo un descuento de $ 118,36 por 90 días. ¿Cuál es la tasa anual de descuento comercial? ¿A qué tasa anual de interés simple es equivalente?

## Datos

- Valor nominal: $$C_n = 2.000$$
- Descuento: $$D = 118{,}36$$
- Plazo: 90 días
- Se busca la tasa anual de descuento $$d$$ y la tasa de interés simple equivalente $$i$$

## Fórmula

$$
d = \frac{D}{C_n \cdot n} \qquad\qquad i = \frac{d}{1 - d \cdot n}
$$

## Resolución paso a paso

**1. Plazo en años.** $$n = \tfrac{90}{365}$$.

**2. Tasa de descuento.** Se despeja d de $$D = C_n \cdot d \cdot n$$:

$$
d = \frac{118{,}36}{2.000 \cdot \frac{90}{365}} = \frac{118{,}36}{493{,}15} = 0{,}24
$$

**3. Tasa de interés equivalente.** Con la relación del régimen simple:

$$
i = \frac{0{,}24}{1 - 0{,}24 \cdot \frac{90}{365}} = \frac{0{,}24}{1 - 0{,}059178} = \frac{0{,}24}{0{,}940822} = 0{,}2551
$$

## Resultado

Tasa de descuento **d = 0,24 anual** (24 %); tasa de interés equivalente **i = 0,2551 anual** (25,51 %).

## Comprobación

Se cobran $$2.000 - 118{,}36 = 1.881{,}64$$. El interés de 118,36 sobre ese valor en 90 días da $$\tfrac{118{,}36}{1.881{,}64 \cdot 90/365} = 0{,}2551$$ ✓. Coincide con la respuesta de la cátedra (**d = 0,24; i = 0,2551**) ✓.
