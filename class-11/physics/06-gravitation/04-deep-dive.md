# Gravitation — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Which tool for which question?](#1-which-tool-for-which-questio)
2. [Why is there no field inside a shell?](#2-why-is-there-no-field-inside)
3. [The potential inside a solid sphere](#3-the-potential-inside-a-solid)
4. [One gun, many speeds](#4-one-gun-many-speeds)
5. [The satellite paradox](#5-the-satellite-paradox)
6. [From one orbit to another](#6-from-one-orbit-to-another)
7. [Falling as a thin ellipse](#7-falling-as-a-thin-ellipse)
8. [Tides](#8-tides)
9. [How astronomers use gravitation](#9-how-astronomers-use-gravitat)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-which-tool-for-which-questio"></a>
## 1. Which tool for which question?

![1. Which tool for which question?](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| The question asks for | Use |
|---|---|
| force or field of a few bodies | vectors |
| speed after a fall or a climb | energy with $-\dfrac{GMm}r$ |
| speed or period in a circle | gravity = centripetal force |
| speeds at two points of an ellipse | energy **and** angular momentum |
| period of an ellipse or a fall | Kepler 3 with $a$ |
| two bodies that both move | centre of mass, reduced mass |
| a body with a hole | full minus removed |

> [!IMPORTANT]
> Replace $GM$ by $gR^2$. Most answers become short.

</details>

---

<a id="2-why-is-there-no-field-inside"></a>
## 2. Why is there no field inside a shell?

![2. Why is there no field inside a shell?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Stand anywhere inside a thin shell. Look in one direction and in the opposite one with the same narrow cone.

- The far patch is larger: area $\propto r^2$.
- Its pull per kilogram is weaker: $\propto\dfrac1{r^2}$.

Both patches pull equally. They cancel, for every pair of directions.

**So inside a solid sphere** all layers above you do nothing. Below you is the mass $M\dfrac{r^3}{R^3}$:
$$g=\frac G{r^2}\cdot\frac{Mr^3}{R^3}=\frac{GMr}{R^3}$$

> [!NOTE]
> This works only because the force falls exactly with $\dfrac1{r^2}$.

</details>

---

<a id="3-the-potential-inside-a-solid"></a>
## 3. The potential inside a solid sphere

![3. The potential inside a solid sphere](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

From the surface inwards you still go "down":
$$V(r)=-\frac{GM}R-\int_r^R\frac{GMr'}{R^3}dr'=-\frac{GM(3R^2-r^2)}{2R^3}$$

At the centre: $-\dfrac{3GM}{2R}$, that is $1.5$ times the value at the surface.

> [!WARNING]
> Some notes write $V=-\dfrac{GM}{R-d}$ for the depth $d$. That is wrong: it would give $-\infty$ at the centre.

</details>

---

<a id="4-one-gun-many-speeds"></a>
## 4. One gun, many speeds

![4. One gun, many speeds](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A gun on a very high mountain fires horizontally (no air), $v_o=\sqrt{\dfrac{GM}r}$:

| Speed | Path |
|---|---|
| $v\lt v_o$ | ellipse, the start is the **farthest** point (it may hit the ground) |
| $v=v_o$ | circle |
| $v_o\lt v\lt\sqrt2v_o$ | ellipse, the start is the **nearest** point |
| $v=\sqrt2v_o$ | parabola, it just escapes |
| $v\gt\sqrt2v_o$ | hyperbola, it escapes with speed left |

> [!TIP]
> A satellite does not need a "minimum speed". For each circle there is exactly one speed.

</details>

---

<a id="5-the-satellite-paradox"></a>
## 5. The satellite paradox

![5. The satellite paradox](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Thin air brakes a satellite, and it gets **faster**. How?

- $E=-\dfrac{GMm}{2r}$ falls because heat is lost. So $r$ gets smaller.
- $K=\dfrac{GMm}{2r}$ grows.
- $U$ falls by twice as much.

Gravity pulls it down a slightly sloped path. This pull does more work than the air takes away.

> [!NOTE]
> The same rule holds for stars: a gas star that loses energy shrinks and gets **hotter**.

</details>

---

<a id="6-from-one-orbit-to-another"></a>
## 6. From one orbit to another

![6. From one orbit to another](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Going from the circle $r_1$ to the circle $r_2$ with little fuel:

1. Speed up at $r_1$. The circle becomes an ellipse with $a=\dfrac{r_1+r_2}2$.
2. Coast half a turn.
3. Speed up again at $r_2$, because there you are too slow for the circle.

Travel time: half a period of the ellipse, $\pi\sqrt{\dfrac{a^3}{GM}}$.

**Earth to Mars:** $a\approx1.26$ AU, so the trip takes about $\dfrac{1.26^{3/2}}2=0.71$ years, nearly $9$ months.

> [!TIP]
> Going down it is the other way round: brake twice.

</details>

---

<a id="7-falling-as-a-thin-ellipse"></a>
## 7. Falling as a thin ellipse

![7. Falling as a thin ellipse](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

How long does a body fall from rest at the distance $r$ into a point mass?

Do not integrate. The straight line is an ellipse that has become infinitely thin, with $a=\dfrac r2$.
$$t=\frac12\cdot2\pi\sqrt{\frac{(r/2)^3}{GM}}=\frac T{4\sqrt2}$$

$T$ is the period of the circle with the radius $r$.

**Examples:** Earth into the Sun $65$ days, Moon to the Earth $4.8$ days.

</details>

---

<a id="8-tides"></a>
## 8. Tides

![8. Tides](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The Moon pulls the near side of the Earth more strongly than the centre, and the far side less. The difference over the distance $R$:
$$\Delta g\approx\frac{2GM_{Moon}R}{d^3}$$

Two bulges of water arise, one towards the Moon and one on the other side. So there are two high tides in about $25$ hours.

**Moon against Sun:** the Sun pulls the Earth far more strongly than the Moon. But tides go with $\dfrac1{d^3}$, and there the Moon wins by a factor of about $2$.

> [!NOTE]
> Full Moon and new Moon: Sun and Moon work together. The tides are especially high.

</details>

---

<a id="9-how-astronomers-use-gravitat"></a>
## 9. How astronomers use gravitation

![9. How astronomers use gravitation](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Weigh anything that has a moon.** $M=\dfrac{4\pi^2a^3}{GT^2}$ gives the mass of planets, stars and even of black holes.

**The black hole in our galaxy.** The star S2 circles an invisible centre in about $16$ years, with $a\approx1000$ AU. In units of the Sun: $M=\dfrac{a^3}{T^2}\approx\dfrac{10^9}{256}\approx4\times10^6$ Suns.

**Planets of other stars.** A planet makes its star wobble. Jupiter moves the Sun with $12.5$ m/s. Spectrographs can measure even less than $1$ m/s.

**Dark matter.** Far from the centre of a galaxy the speeds should fall like $\dfrac1{\sqrt r}$. They stay nearly the same. So there is much more mass than we can see, or our law needs a change at these scales. Most astronomers think of dark matter.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $r$ from the centre: $R+h$.
- [ ] $mgh$ only for $h\ll R$.
- [ ] $1-\dfrac{2h}R$ only for $h\ll R$.
- [ ] Inside a shell: field $0$, potential not.
- [ ] $E=-K$, not $E=+K$.
- [ ] Orbit: do not forget the kinetic energy.
- [ ] Highest point of a slanted throw: the speed is not zero.
- [ ] $v=\sqrt{GM/r}$ only for circles.
- [ ] Double stars: distance $d$ and radius are different.
- [ ] Per cent of speed ($41$) and of energy ($100$).

</details>

---

