# TP 2 — Ejercicio 6: Capital con plazo en días

**Enunciado de la cátedra** (TP 2, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Hallar el capital que en 120 días produjo un interés de $ 3.000 si la tasa fue del 5,5 % anual.

## Datos

- Interés: $$I = 3.000$$
- Tasa: $$i = 0{,}055$$ anual (5,5 %)
- Plazo: 120 días
- Se busca el capital $$C$$

## Fórmula

$$
C = \frac{I}{i \cdot n}
$$

## Resolución paso a paso

**1. **El plazo tiene que estar en la misma unidad que la tasa.** La tasa es anual y el plazo está en días, así que los días se pasan a años dividiendo por 365 (año civil, como usa la cátedra).** $$n = \tfrac{120}{365}$$ años.

**2. Calcular cuánto gana cada peso en 120 días.**

$$
i \cdot n = 0{,}055 \cdot \frac{120}{365} = 0{,}018082
$$

Cada peso gana 0,018 (1,8 %) en ese plazo.

**3. Despejar C.** De $$I = C \cdot i \cdot n$$:

$$
C = \frac{I}{i \cdot n} = \frac{3.000}{0{,}018082} = 165.909{,}09
$$

## Resultado

El capital es **$ 165.909,09**.

## Comprobación

$$165.909{,}09 \cdot 0{,}055 \cdot \tfrac{120}{365} = 3.000{,}00$$ ✓. Coincide con la respuesta de la cátedra (**165.909,09**) ✓.
