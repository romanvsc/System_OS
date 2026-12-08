# TP 8A — Ejercicio 6: Cantidad de depósitos (VF vencida)

**Enunciado de la cátedra** (TP 8A, aula virtual — Prof. Jacobacci). Resolución con las fórmulas de la materia.

## Enunciado

¿Durante cuántos meses se deben realizar depósitos vencidos de $ 25.000 para acumular un valor final de $ 400.000, si la cuenta ofrece una tasa del 2 % mensual?

## Datos

- Valor final buscado: $$A = 400.000$$
- Depósito: $$c = 25.000$$, mensual, vencido
- Tasa: $$i = 0{,}02$$ mensual (2 %)
- Se busca la cantidad de depósitos $$n$$

## Fórmula

$$
n = \frac{\log\left(\frac{A \cdot i}{c} + 1\right)}{\log(1 + i)}
$$

**De dónde sale.** De $$A = c \cdot \dfrac{(1+i)^{n} - 1}{i}$$ se despeja $$(1+i)^{n} = \tfrac{A \cdot i}{c} + 1$$, y se aplica logaritmo para bajar n.

## Resolución paso a paso

**1. Calcular el argumento del logaritmo.**

$$
\frac{400.000 \cdot 0{,}02}{25.000} + 1 = \frac{8.000}{25.000} + 1 = 1{,}32
$$

**2. Despejar n.**

$$
n = \frac{\log 1{,}32}{\log 1{,}02} = \frac{0{,}120574}{0{,}008600} = 14{,}02 \text{ meses}
$$

**3. Qué significa un n con decimales.** No existen fracciones de cuota. Significa que con la parte entera de n no se llega, y con una cuota más se pasa. En la práctica se pagan las cuotas completas y una última cuota más chica, o se ajusta la última.

## Resultado

Hacen falta **14,02 meses**: 14 depósitos completos y un pequeño ajuste.

## Comprobación

Con 14 depósitos se llega a $$25.000 \cdot \tfrac{1{,}02^{14} - 1}{0{,}02} = 399.348$$. Faltan apenas 652 para los 400.000 ✓. El TP solo trae la respuesta del ejercicio 1.
