# TP 8A — Ejercicio 11: Cantidad de cuotas de un terreno (adelantada)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

Una persona compra un terreno de $ 1.800.000 y lo financia con cuotas mensuales adelantadas de $ 215.000. Si la tasa de interés es del 3 % mensual, ¿durante cuántos meses deberá pagar?

## Datos

- Valor del terreno: $$V = 1.800.000$$
- Cuota: $$c = 215.000$$, mensual, **adelantada**
- Tasa: $$i = 0{,}03$$ mensual (3 %)
- Se busca la cantidad de cuotas $$n$$

## Fórmula

$$
n = -\frac{\log\left(1 - \frac{V \cdot i}{c \cdot (1+i)}\right)}{\log(1 + i)}
$$

**De dónde sale.** De $$V = c \cdot \dfrac{1 - v^{n}}{i} \cdot (1+i)$$ se despeja $$v^{n} = 1 - \tfrac{V \cdot i}{c \cdot (1+i)}$$, y se aplica logaritmo como en el ejercicio 5.

## Resolución paso a paso

**1. Calcular la fracción.**

$$
\frac{V \cdot i}{c \cdot (1+i)} = \frac{1.800.000 \cdot 0{,}03}{215.000 \cdot 1{,}03} = \frac{54.000}{221.450} = 0{,}243847
$$

**2. Despejar n.**

$$
n = -\frac{\log(1 - 0{,}243847)}{\log 1{,}03} = -\frac{\log 0{,}756153}{\log 1{,}03} = 9{,}46 \text{ meses}
$$

**3. Qué significa un n con decimales.** No existen fracciones de cuota. Significa que con la parte entera de n no se llega, y con una cuota más se pasa. En la práctica se pagan las cuotas completas y una última cuota más chica, o se ajusta la última.

## Resultado

Debe pagar durante **9,46 meses**: 9 cuotas completas de $ 215.000 y una décima cuota menor.

## Comprobación

Las 9 cuotas adelantadas valen hoy $$215.000 \cdot \tfrac{1 - 1{,}03^{-9}}{0{,}03} \cdot 1{,}03 = 1.724.234$$. Faltan 75.766 de hoy, que en el mes 9 (cuando va la décima cuota) son $$75.766 \cdot 1{,}03^{9} = 98.858$$ ✓. El TP solo trae la respuesta del ejercicio 1.

> **Nota:** La hoja de fórmulas escribe el mismo despeje como $$n = \dfrac{\log\left[\frac{c \cdot (1+i)}{c \cdot (1+i) - V \cdot i}\right]}{\log(1+i)}$$; da el mismo resultado.
