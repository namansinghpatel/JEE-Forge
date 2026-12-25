# Electric Charges and Fields — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [Coulomb and Newton: the same form](#2-coulomb-and-newton-the-same)
3. [Why the shell has no field inside](#3-why-the-shell-has-no-field-i)
4. [Cutting into pieces without mistakes](#4-cutting-into-pieces-without)
5. [A hole is a negative body](#5-a-hole-is-a-negative-body)
6. [Dipole at any angle](#6-dipole-at-any-angle)
7. [Inside a conductor: why zero?](#7-inside-a-conductor-why-zero)
8. [How exact is "endless"?](#8-how-exact-is-endless)
9. [Electric fields in the sky](#9-electric-fields-in-the-sky)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. What is asked: **force** on a charge, **field** at a point, or **flux**?
2. Draw the point. Draw one arrow for every charge.
3. Which parts cancel? (symmetry)
4. Choose the tool:

| Situation | Tool |
|---|---|
| a few point charges | add the vectors |
| ring, arc, finite wire | cut into $dq$ |
| ball, long wire, large sheet | Gauss |
| flux through a part of a surface | symmetry or cone |
| "in balance" | all forces zero, and check stable or not |

> [!IMPORTANT]
> Gauss's law is always **true**, but it gives $E$ only with a ball, cylinder or plane symmetry.

</details>

---

<a id="2-coulomb-and-newton-the-same"></a>
## 2. Coulomb and Newton: the same form

![2. Coulomb and Newton: the same form](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Electric | Gravitation |
|---|---|---|
| force | $\dfrac{kq_1q_2}{r^2}$ | $\dfrac{Gm_1m_2}{r^2}$ |
| sign | attract or repel | only attract |
| shield | yes, with metal | no |
| strength (two protons) | $10^{36}$ | $1$ |

So every result of Class 11 gravitation can be used again: hollow ball, solid ball, tunnel, ring. Replace $GM$ by $kQ$.

**Then why does gravitation rule the sky?** Stars and planets are neutral: $+$ and $-$ cancel almost exactly. Mass never cancels.

> [!TIP]
> Gauss for gravitation: $\oint\vec g\cdot d\vec A=-4\pi Gm_{in}$.

</details>

---

<a id="3-why-the-shell-has-no-field-i"></a>
## 3. Why the shell has no field inside

![3. Why the shell has no field inside](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Stand anywhere inside the hollow ball. Look through a narrow double cone to both sides.

- the near piece is at the distance $r_1$, its area is $\propto r_1^2$
- the far piece is at the distance $r_2$, its area is $\propto r_2^2$
- the force goes like $\dfrac1{r^2}$

So both pieces pull or push **equally** and cancel. This works only for exactly $\dfrac1{r^2}$.

> [!NOTE]
> Turned round: Cavendish and later experiments found no charge inside. So the exponent is $2$, with an error smaller than $10^{-15}$. That is one of the most exact tests in physics.

</details>

---

<a id="4-cutting-into-pieces-without"></a>
## 4. Cutting into pieces without mistakes

![4. Cutting into pieces without mistakes](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Example: half ring**, $\lambda$, $R$.

1. Piece at the angle $\theta$: $dq=\lambda R\thinspace d\theta$.
2. Its field: $dE=\dfrac{k\lambda R\thinspace d\theta}{R^2}$.
3. Symmetry: only the part $\sin\theta$ along the axis stays.
4. Add: $E=\dfrac{k\lambda}R\displaystyle\int_0^\pi\sin\theta\thinspace d\theta=\dfrac{2k\lambda}R$.

**Short cut for a straight wire:** it gives at the point P the same field as the arc with the radius $d$ (centre P) between the same two rays, with the same $\lambda$.

> [!TIP]
> Check every result far away: it must become $\dfrac{kQ}{r^2}$.

</details>

---

<a id="5-a-hole-is-a-negative-body"></a>
## 5. A hole is a negative body

![5. A hole is a negative body](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

"Body with a hole" = "full body" + "small body with opposite charge".

- ring with a gap $dl$: field in the centre $\dfrac{k\lambda\thinspace dl}{R^2}$, towards the gap (for positive charge)
- sheet with a round hole, on the axis: $\dfrac\sigma{2\varepsilon_0}\cdot\dfrac x{\sqrt{x^2+R^2}}$
- ball with a hole: see section 15 of the concepts
- regular polygon with equal charges, one missing: $\dfrac{kq}{r^2}$, **towards** the empty corner

> [!TIP]
> Whenever the drawing is "nearly symmetric", first think of the symmetric one.

</details>

---

<a id="6-dipole-at-any-angle"></a>
## 6. Dipole at any angle

![6. Dipole at any angle](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Split $\vec p$ into a part along $\vec r$ ($p\cos\theta$) and one across ($p\sin\theta$). For the first the point is on the axis, for the second in the middle plane:
$$E=\frac{kp}{r^3}\sqrt{4\cos^2\theta+\sin^2\theta}=\frac{kp}{r^3}\sqrt{1+3\cos^2\theta}$$

| $\theta$ | $E$ in $\dfrac{kp}{r^3}$ | Direction |
|---|---|---|
| $0^\circ$ | $2$ | along $\vec p$ |
| $54.7^\circ$ | $1.41$ | at right angles to $\vec p$ |
| $90^\circ$ | $1$ | against $\vec p$ |

> [!NOTE]
> A family: point charge $\dfrac1{r^2}$, dipole $\dfrac1{r^3}$, four charges in a square with changing signs $\dfrac1{r^4}$.

</details>

---

<a id="7-inside-a-conductor-why-zero"></a>
## 7. Inside a conductor: why zero?

![7. Inside a conductor: why zero?](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If there were a field inside, the free electrons would move. They move until there is none. In a metal this takes far less than a billionth of a second.

What follows:

1. $E=0$ inside
2. so by Gauss no extra charge inside: all of it sits on the surface
3. $\vec E$ is at right angles to the surface
4. directly outside $E=\dfrac\sigma{\varepsilon_0}$
5. $\sigma$ is large at sharp points: lightning rod

> [!TIP]
> A car is a safe place in a thunderstorm because of the metal around you, not because of the rubber tyres.

</details>

---

<a id="8-how-exact-is-endless"></a>
## 8. How exact is "endless"?

![8. How exact is "endless"?](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A real sheet is not endless. Disc with the radius $R$, at the distance $x$:

| $\dfrac xR$ | $E$ compared with $\dfrac\sigma{2\varepsilon_0}$ |
|---|---|
| $0.01$ | $99\thinspace \%$ |
| $0.1$ | $90\thinspace \%$ |
| $1$ | $29\thinspace \%$ |
| $10$ | $0.5\thinspace \%$, nearly a point charge |

For a wire of the length $L$ at the distance $d$ from its middle: factor $\dfrac{L}{\sqrt{L^2+4d^2}}$. For $L=10d$: $98\thinspace \%$.

> [!NOTE]
> "Large" always means: large compared with the distance.

</details>

---

<a id="9-electric-fields-in-the-sky"></a>
## 9. Electric fields in the sky

![9. Electric fields in the sky](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**The Earth** carries about $-5\times10^5$ C. Near the ground the field in fair weather is about $100$ N/C, directed downwards. Thunderstorms recharge it all the time.

**Dust on the Moon.** Sunlight knocks electrons out of the dust, so the ground becomes positive. Very fine grains are pushed up and float. A faint glow over the horizon, seen by early space probes, is explained in this way.

**Rings of Saturn.** Dark "spokes" run over the bright rings: probably fine charged dust that is lifted by electric forces.

**Particles from the Sun.** The solar wind consists of protons and electrons, together neutral. If only a few more electrons than protons left, the Sun would soon be so positive that it would hold them back. This keeps the wind neutral.

**Stars** hold together by gravitation although the electric force is $10^{36}$ times stronger: because they are neutral.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Forces are vectors. Do not add the numbers.
- [ ] Zero place for opposite charges: outside, near the smaller one.
- [ ] $\vec p$ from $-$ to $+$. Field lines from $+$ to $-$.
- [ ] Dipole $\dfrac1{r^3}$, not $\dfrac1{r^2}$.
- [ ] Flux: angle to the normal, not to the plane.
- [ ] Gauss: field from all charges, flux only from the inner ones.
- [ ] Sheet $\dfrac\sigma{2\varepsilon_0}$, conductor $\dfrac\sigma{\varepsilon_0}$.
- [ ] Solid insulating ball: inside $E\propto r$. Metal ball: inside $0$.
- [ ] Electron: force against the field.
- [ ] $d$ and $2a$: read which one is given.

</details>

---

