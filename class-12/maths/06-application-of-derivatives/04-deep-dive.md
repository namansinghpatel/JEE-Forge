# Application of Derivatives — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [The line of signs](#2-the-line-of-signs)
3. [Three points where the derivative is zero](#3-three-points-where-the-deriv)
4. [Extrema without a derivative](#4-extrema-without-a-derivative)
5. [The tin and its price](#5-the-tin-and-its-price)
6. [Why light takes the shortest time](#6-why-light-takes-the-shortest)
7. [Newton's way to a root](#7-newton-s-way-to-a-root)
8. [Curves in space](#8-curves-in-space)
9. [Exam traps checklist](#9-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Asked | First step |
|---|---|
| "at which rate" | one equation, differentiate by $t$ |
| tangent through an outside point | point of contact $(t,f(t))$ |
| "is increasing for all $x$" | $f'\ge0$, discriminant |
| "greatest value on $[a,b]$" | critical points **and** ends |
| "number of real roots" | graph with extreme values |
| "prove $f\gt g$" | $h=f-g$, start value, $h'$ |
| nearest point | square of the distance, or normal |
| "at least one root of $f'$" | Rolle |

</details>

---

<a id="2-the-line-of-signs"></a>
## 2. The line of signs

![2. The line of signs](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$f'(x)=x(x-2)^2(x+1)$: zeros $-1,0,2$.

| | $x\lt-1$ | $(-1,0)$ | $(0,2)$ | $x\gt2$ |
|---|---|---|---|---|
| sign of $f'$ | $+$ | $-$ | $+$ | $+$ |
| $f$ | rises | falls | rises | rises |

Maximum at $-1$, minimum at $0$, **nothing** at $2$: an even power does not change the sign.

</details>

---

<a id="3-three-points-where-the-deriv"></a>
## 3. Three points where the derivative is zero

![3. Three points where the derivative is zero](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | $x^3$ | $x^4$ | $-x^4$ |
|---|---|---|---|
| $f'(0)$ | $0$ | $0$ | $0$ |
| $f''(0)$ | $0$ | $0$ | $0$ |
| at $0$ | neither | minimum | maximum |

The second test is silent for all three. The first test decides at once.

</details>

---

<a id="4-extrema-without-a-derivative"></a>
## 4. Extrema without a derivative

![4. Extrema without a derivative](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$f(x)=|x-1|+|x-3|$: slopes $-2,\ 0,\ 2$. Smallest value $2$ on the whole piece $[1,3]$.

$f(x)=x^{2/3}$: cusp at $0$, minimum there, $f'(0)$ does not exist.

> [!WARNING]
> Setting only $f'=0$ misses these points.

</details>

---

<a id="5-the-tin-and-its-price"></a>
## 5. The tin and its price

![5. The tin and its price](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Volume $V$ fixed, closed: $S=2\pi r^2+\dfrac{2V}r$. $S'=0$: $r^3=\dfrac V{2\pi}$, so $h=2r$: as high as wide.

A real tin is higher: lids are cut from squares and the corners are lost. Then $8r^2$ stands instead of $2\pi r^2$, and $\dfrac hr=\dfrac8\pi=2.55$.

</details>

---

<a id="6-why-light-takes-the-shortest"></a>
## 6. Why light takes the shortest time

![6. Why light takes the shortest time](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Light from A (in air) to B (in water) takes the way with the **smallest time**: $T=\dfrac{\sqrt{a^2+x^2}}{v_1}+\dfrac{\sqrt{b^2+(d-x)^2}}{v_2}$. $T'=0$ gives
$$\frac{\sin i}{v_1}=\frac{\sin r}{v_2}$$

This is Snell's law of refraction, found with a derivative.

</details>

---

<a id="7-newton-s-way-to-a-root"></a>
## 7. Newton's way to a root

![7. Newton's way to a root](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Replace the curve by its tangent, again and again:
$$x_{new}=x-\frac{f(x)}{f'(x)}$$

$\sqrt2$ from $x^2-2$, start $1.5$: $1.4167$, then $1.414216$. Two steps, five right digits.

</details>

---

<a id="8-curves-in-space"></a>
## 8. Curves in space

![8. Curves in space](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Fastest at the nearest point:** on an ellipse the distance to the Sun has $\dot r=0$ exactly at the nearest and the farthest point.

**Rocket through the air:** the pressure on the nose is $\frac12\rho v^2$. $\rho$ falls, $v$ grows: the product has a maximum ("max q"), about one minute after the start. Engines are throttled there.

**Telescope:** focusing means finding the maximum of the sharpness. Near the maximum the change is tiny, because $f'=0$: that is why the last bit is hard to see.

</details>

---

<a id="9-exam-traps-checklist"></a>
## 9. Exam traps checklist

![9. Exam traps checklist](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Differentiate first, then put in the numbers.
- [ ] Rate of something that shrinks: minus.
- [ ] Is the point on the curve?
- [ ] Domain first, especially with $\ln$ and roots.
- [ ] Corners are critical points, too.
- [ ] Ends of the interval.
- [ ] $f''=0$ proves nothing.
- [ ] Rising on $\mathbb R$: $D\le0$, not $D\lt0$.
- [ ] Asked: the place or the value?

</details>

---

