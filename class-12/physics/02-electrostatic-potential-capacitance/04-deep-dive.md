# Electrostatic Potential and Capacitance — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [Field map and height map](#2-field-map-and-height-map)
3. [Building up a charged ball](#3-building-up-a-charged-ball)
4. [Where does the lost half go?](#4-where-does-the-lost-half-go)
5. [Islands: the sure method](#5-islands-the-sure-method)
6. [The dielectric from inside](#6-the-dielectric-from-inside)
7. [Why the slab is pulled in](#7-why-the-slab-is-pulled-in)
8. [Earthing: a common misunderstanding](#8-earthing-a-common-misunderst)
9. [Potential in the sky](#9-potential-in-the-sky)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Asked | Start with |
|---|---|
| speed of a charge, closest approach | energy: $\dfrac12mv^2+U=$ const. |
| work to move or to build | $q\Delta V$, or sum over the pairs |
| charges on shells or plates | potentials equal or zero, sum of charges |
| voltages in a network | islands: sum of the charges stays |
| "slab in", "plates apart" | what is constant, $Q$ or $V$? |
| heat | battery work minus change of stored energy |

> [!IMPORTANT]
> Potential is a **number**. If a question can be solved with energy, do not add vectors.

</details>

---

<a id="2-field-map-and-height-map"></a>
## 2. Field map and height map

![2. Field map and height map](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Mountain | Electricity |
|---|---|
| height | potential |
| contour lines | equipotential surfaces |
| steepness | field |
| a ball rolls straight down | $+q$ is pushed along $-\dfrac{dV}{dr}$ |
| water flows downhill | current (Chapter 3) |

- positive charge: a mountain. Negative charge: a deep hole
- two equal charges: two peaks with a **saddle** between. There $E=0$, but the potential is not zero
- in empty space there is no real peak and no real hole (Earnshaw, Chapter 1)

> [!TIP]
> Around charges the contour lines are closed curves. Electric field lines never are.

</details>

---

<a id="3-building-up-a-charged-ball"></a>
## 3. Building up a charged ball

![3. Building up a charged ball](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A solid ball grows layer by layer. With radius $r$ it carries $q=Q\dfrac{r^3}{R^3}$. The next layer $dq=\dfrac{3Qr^2}{R^3}dr$ comes from far away:
$$dU=\frac{kq}r\thinspace dq=\frac{3kQ^2r^4}{R^6}dr\quad\Rightarrow\quad U=\frac35\frac{kQ^2}R$$

**Check with the field:** outside $\dfrac{kQ^2}{2R}$, inside $\dfrac{kQ^2}{10R}$. Together $\dfrac35$.

> [!NOTE]
> With $G$ for $k$ this is the energy that is set free when a star is formed from a gas cloud.

</details>

---

<a id="4-where-does-the-lost-half-go"></a>
## 4. Where does the lost half go?

![4. Where does the lost half go?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A capacitor is charged by a battery through a resistor $R$. Battery: $CV^2$. Stored: $\dfrac12CV^2$.

The heat $\displaystyle\int I^2R\thinspace dt=\frac12CV^2$ does not depend on $R$. Small $R$: short and strong current. Large $R$: long and weak.

**Can one lose less?** Yes, by charging in **steps**. In $n$ equal steps the heat is only $\dfrac{CV^2}{2n}$.

> [!TIP]
> Water: if you let water fall from a high tank into a low one, half of the energy is lost by splashing. Lifting it step by step loses less.

</details>

---

<a id="5-islands-the-sure-method"></a>
## 5. Islands: the sure method

![5. Islands: the sure method](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An **island** is a piece of metal that is connected only to capacitor plates. Its total charge cannot change.

**Example:** $C_1=2$ and $C_2=3$ and $C_3=5$ μF meet at one point P. Their other ends are at $10$, $20$ and $0$ V. All were empty before.
$$2(x-10)+3(x-20)+5(x-0)=0\quad\Rightarrow\quad x=8\text{ V}$$

Then all charges follow: $-4$, $-36$, $+40$ μC. Sum $0$.

> [!TIP]
> This always works, also when bridge, symmetry and series fail.

</details>

---

<a id="6-the-dielectric-from-inside"></a>
## 6. The dielectric from inside

![6. The dielectric from inside](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Field picture:** the plates give $E_0=\dfrac\sigma{\varepsilon_0}$. The slab answers with $E_i=\dfrac{\sigma_i}{\varepsilon_0}$ in the opposite direction.
$$E=E_0-E_i=\frac{E_0}K\quad\Rightarrow\quad\sigma_i=\sigma\left(1-\frac1K\right)$$

| Material | $K$ |
|---|---|
| air | $1.0006$ |
| paper | $3$ to $4$ |
| glass, mica | $5$ to $8$ |
| water | $80$ |
| metal (at rest) | like $\infty$ |

**Gauss with a dielectric:** count only the free charge, but write $K$: $\oint K\vec E\cdot d\vec A=\dfrac{q_{free}}{\varepsilon_0}$.

> [!NOTE]
> Too strong a field tears the electrons out: breakdown. Air: about $3\times10^6$ V/m. That is a spark.

</details>

---

<a id="7-why-the-slab-is-pulled-in"></a>
## 7. Why the slab is pulled in

![7. Why the slab is pulled in](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Between the plates the field is straight. At the **edge** it bends. There it pulls the shifted charges of the slab sideways, into the gap.

You need not calculate this edge field. Energy does it:

- battery off: $U=\dfrac{Q^2}{2C}$. $C$ grows, $U$ falls. Nature goes there
- battery on: $\Delta U=+\dfrac12V^2\Delta C$, battery gives $V^2\Delta C$. The rest $\dfrac12V^2\Delta C$ is the work on the slab

Without friction the slab does not stop inside: it shoots through and **swings** to and fro. But not harmonically: the force is constant, like a ball that bounces.

</details>

---

<a id="8-earthing-a-common-misunderst"></a>
## 8. Earthing: a common misunderstanding

![8. Earthing: a common misunderstanding](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

"Earthed" means only $V=0$. The body takes from the earth whatever it needs.

| Case | Charge after earthing |
|---|---|
| single body, nothing near | $0$ |
| ball ($R$) with $+q$ at the distance $d$ from its centre | $-q\dfrac Rd$ |
| outer shell around a charge $q$ | $-q$ (outer surface empty) |
| inner shell ($a$) in a shell ($b$, $Q$) | $-Q\dfrac ab$ |

> [!WARNING]
> Always write the equation $V=0$ with **all** charges. Never simply "charge gone".

</details>

---

<a id="9-potential-in-the-sky"></a>
## 9. Potential in the sky

![9. Potential in the sky](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**A storm cloud and the ground** are a giant capacitor: some km² of area, about $1$ km apart, up to $10^8$ V. One flash carries about $5$ to $20$ C.

**The upper air** is $300\thinspace 000$ V higher than the ground in fair weather. All thunderstorms on Earth together are the battery.

**The Sun is charged.** Electrons are light and fast, some escape. The rest is held back when the Sun has about $+77$ C. Its surface then has nearly $+1000$ V. A tiny charge for such a giant.

**Satellites** fly through hot plasma and can charge up to thousands of volts. Sparks have damaged electronics. So their whole surface is made conducting.

**Fusion in stars:** two protons repel with a potential wall of about $1$ million eV. At $15$ million degrees they have only about $2000$ eV. Quantum mechanics lets a few slip through the wall. That is why the Sun burns slowly, for ten billion years.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Potential: signs, no directions.
- [ ] $V=0$ and $E=0$ are different things.
- [ ] Energy: every pair only once.
- [ ] Both bodies free: momentum as well.
- [ ] Inside a metal ball: $V=\dfrac{kQ}R$, not $0$.
- [ ] Earthed: $V=0$, not $Q=0$.
- [ ] Series: the small capacitor gets the large voltage.
- [ ] Battery on or off? Decide first.
- [ ] Battery gives $QV$, not $\dfrac12QV$.
- [ ] Force between the plates: $\dfrac{\sigma^2}{2\varepsilon_0}A$, half of $QE$.

</details>

---

