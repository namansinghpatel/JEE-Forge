# Chemical Kinetics — Concepts

> **Class 12 · Chemistry · Chapter 3** — rate, order, integrated laws, half-life, Arrhenius equation, collisions, mechanisms
> **Prerequisites:** logarithms and $e^x$, simple integration, gas laws ($p\propto$ concentration), energy diagram of a reaction (Class 11, Ch 5)
> **JEE weightage:** High: one or two questions in every JEE Main paper (first order, half-life, Arrhenius). In Advanced: gas pressure, parallel and consecutive reactions, mechanisms, graphs.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Rate of a reaction](#1-rate-of-a-reaction)
2. [Rate law and order](#2-rate-law-and-order)
3. [Finding the order from start rates](#3-finding-the-order-from-start)
4. [Order and molecularity](#4-order-and-molecularity)
5. [Zero order](#5-zero-order)
6. [First order](#6-first-order)
7. [Second order](#7-second-order)
8. [Which graph is straight?](#8-which-graph-is-straight)
9. [First order with gases and with titration](#9-first-order-with-gases-and-w)
10. [Pseudo first order](#10-pseudo-first-order)
11. [Temperature: Arrhenius](#11-temperature-arrhenius)
12. [Collisions and catalyst](#12-collisions-and-catalyst)

**Advanced (JEE Main & Advanced depth):**

13. [Parallel reactions](#13-parallel-reactions)
14. [One after the other](#14-one-after-the-other)
15. [Reversible first order](#15-reversible-first-order)
16. [Order $n$ in general](#16-order-in-general)
17. [Rate law from a mechanism](#17-rate-law-from-a-mechanism)
18. [Surface and light](#18-surface-and-light)
19. [🔭 Go deeper: which problem trains which idea](#19-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Chemical Kinetics concept map](./assets/cards/c0.webp)

---

<a id="1-rate-of-a-reaction"></a>
## 1. Rate of a reaction

![1. Rate of a reaction](./assets/cards/c1.webp)

🎬 **Moving picture.** The slope of the tangent is the rate. It falls because less and less is left.

![Moving picture: tangent](./assets/anim/tangent.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $\mathrm{aA+bB\to cC+dD}$:
$$\boxed{r=-\frac1a\frac{d[A]}{dt}=-\frac1b\frac{d[B]}{dt}=\frac1c\frac{d[C]}{dt}=\frac1d\frac{d[D]}{dt}}$$

- **average** rate: slope of the line through two points
- **instantaneous** rate: slope of the tangent
- unit: $\mathrm{mol\thinspace L^{-1}s^{-1}}$, for gases also $\mathrm{atm\thinspace s^{-1}}$

> [!WARNING]
> $\mathrm{2N_2O_5\to4NO_2+O_2}$: $\mathrm{NO_2}$ appears **twice** as fast as $\mathrm{N_2O_5}$ disappears.

</details>

---

<a id="2-rate-law-and-order"></a>
## 2. Rate law and order

![2. Rate law and order](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{r=k[A]^x[B]^y\qquad\text{order}=x+y}$$

- $x,y$ come from the **experiment**, not from the equation
- they can be $0$, fractions, for single substances even negative
- $k$ depends on temperature and catalyst, not on concentrations

**Unit of $k$:** $\mathrm{(mol\thinspace L^{-1})^{1-n}\thinspace s^{-1}}$

| Order $n$ | Unit of $k$ |
|---|---|
| $0$ | $\mathrm{mol\thinspace L^{-1}s^{-1}}$ |
| $1$ | $\mathrm{s^{-1}}$ |
| $2$ | $\mathrm{L\thinspace mol^{-1}s^{-1}}$ |

</details>

---

<a id="3-finding-the-order-from-start"></a>
## 3. Finding the order from start rates

![3. Finding the order from start rates](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Compare two experiments in which only **one** concentration changes.
$$\boxed{\frac{r_2}{r_1}=\left(\frac{[A]_2}{[A]_1}\right)^x}$$

| $[A]$ doubled, rate | Order in A |
|---|---|
| the same | $0$ |
| times $2$ | $1$ |
| times $4$ | $2$ |
| times $8$ | $3$ |
| half | $-1$ |

</details>

---

<a id="4-order-and-molecularity"></a>
## 4. Order and molecularity

![4. Order and molecularity](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| | Order | Molecularity |
|---|---|---|
| is | sum of the powers in the rate law | number of particles that meet in **one step** |
| from | experiment | the mechanism |
| values | $0$, fraction, negative too | $1,2$, rarely $3$ |
| for | every reaction with such a rate law | only elementary steps |

For an **elementary** step both are equal.

> [!TIP]
> A reaction in several steps is as fast as its **slowest** step.

</details>

---

<a id="5-zero-order"></a>
## 5. Zero order

![5. Zero order](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{[A]=[A]_0-kt\qquad t_{1/2}=\frac{[A]_0}{2k}}$$

- rate constant until all is used up: $t_{100\%}=\dfrac{[A]_0}k$
- a hot surface that is full: $\mathrm{NH_3}$ on platinum at high pressure, HI on gold
- some reactions started by light: $\mathrm{H_2+Cl_2}$ over water

</details>

---

<a id="6-first-order"></a>
## 6. First order

![6. First order](./assets/cards/c6.webp)

🎬 **Moving picture.** First order: in each half-life half of what is left disappears.

![Moving picture: half](./assets/anim/half.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{[A]=[A]_0e^{-kt}\qquad k=\frac{2.303}t\log\frac{[A]_0}{[A]}\qquad t_{1/2}=\frac{0.693}k}$$

- half-life **does not depend** on the start concentration
- after $n$ half-lives: $[A]=\dfrac{[A]_0}{2^n}$

| Used up | $50\%$ | $75\%$ | $87.5\%$ | $90\%$ | $99\%$ | $99.9\%$ |
|---|---|---|---|---|---|---|
| time in $t_{1/2}$ | $1$ | $2$ | $3$ | $3.32$ | $6.64$ | $10$ |

> [!TIP]
> $t_{99.9\%}=10\thinspace t_{1/2}$ and $t_{99\%}=2\thinspace t_{90\%}$.

</details>

---

<a id="7-second-order"></a>
## 7. Second order

![7. Second order](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $r=k[A]^2$:
$$\boxed{\frac1{[A]}=\frac1{[A]_0}+kt\qquad t_{1/2}=\frac1{k[A]_0}}$$

Here $k$ belongs to $-\dfrac{d[A]}{dt}$.

> [!WARNING]
> For $\mathrm{2A\to P}$ with $r=-\frac12\frac{d[A]}{dt}=k[A]$, A falls with $k_A=2k$. Then $t_{1/2}=\dfrac{0.693}{2k}$.

</details>

---

<a id="8-which-graph-is-straight"></a>
## 8. Which graph is straight?

![8. Which graph is straight?](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Order | Straight line | Slope | $t_{1/2}\propto$ |
|---|---|---|---|
| $0$ | $[A]$ against $t$ | $-k$ | $[A]_0$ |
| $1$ | $\ln[A]$ against $t$ | $-k$ | constant |
| $2$ | $\dfrac1{[A]}$ against $t$ | $+k$ | $\dfrac1{[A]_0}$ |

With $\log[A]$ the slope of the first order is $-\dfrac k{2.303}$.

</details>

---

<a id="9-first-order-with-gases-and-w"></a>
## 9. First order with gases and with titration

![9. First order with gases and with titration](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$k=\dfrac{2.303}t\log\dfrac{\text{A at start}}{\text{A left}}$: any quantity **proportional** to A will do.

**Gas** $\mathrm{A\to B+C}$, only A at the start, total pressure $p_t$:
$$\boxed{k=\frac{2.303}t\log\frac{p_0}{2p_0-p_t}}$$

In general: $\dfrac{\text{A at start}}{\text{A left}}=\dfrac{V_\infty-V_0}{V_\infty-V_t}$ (volume, pressure, angle of rotation).

> [!WARNING]
> $\mathrm{2N_2O_5\to4NO_2+O_2}$: $p_t=p_0+3x$ with $2x$ used up. Write the table first.

</details>

---

<a id="10-pseudo-first-order"></a>
## 10. Pseudo first order

![10. Pseudo first order](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

One partner is there in great excess: its concentration stays constant and goes into $k$.
$$r=k[\mathrm{ester}][\mathrm{H_2O}]=k'[\mathrm{ester}]$$

- ester or cane sugar with much water and a little acid
- order $1$, molecularity $2$

**Cane sugar** turns light to the right, the products together to the left: **inversion**.

</details>

---

<a id="11-temperature-arrhenius"></a>
## 11. Temperature: Arrhenius

![11. Temperature: Arrhenius](./assets/cards/c11.webp)

🎬 **Moving picture.** Warmer: more molecules have the energy to get over the hill.

![Moving picture: hill](./assets/anim/hill.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{k=A\thinspace e^{-E_a/RT}\qquad\log\frac{k_2}{k_1}=\frac{E_a}{2.303R}\left(\frac1{T_1}-\frac1{T_2}\right)}$$

- $E_a$ activation energy, $A$ frequency factor (same unit as $k$)
- $\ln k$ against $\frac1T$: slope $-\dfrac{E_a}R$
- $e^{-E_a/RT}$: share of the collisions with enough energy
- **temperature coefficient:** $\dfrac{k_{T+10}}{k_T}\approx2$ to $3$

> [!WARNING]
> $T$ in kelvin, $E_a$ in joule with $R=8.314$.

</details>

---

<a id="12-collisions-and-catalyst"></a>
## 12. Collisions and catalyst

![12. Collisions and catalyst](./assets/cards/c12.webp)

🎬 **Moving picture.** Only the collision with enough energy and the right direction makes the product.

![Moving picture: collide](./assets/anim/collide.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$r=P\thinspace Z\thinspace e^{-E_a/RT}$$

$Z$ number of collisions, $P$ share with the right **direction**.

$$\boxed{E_a(\text{forward})-E_a(\text{back})=\Delta H}$$

A **catalyst** opens another way with smaller $E_a$. It speeds up both directions equally. $\Delta H$, $\Delta G$ and $K$ stay.
$$\frac{k_{cat}}k=e^{\Delta E/RT}\quad(\text{same }A)$$

> [!NOTE]
> Threshold energy = $E_a$ plus the energy the molecules already have.

</details>

---

<a id="13-parallel-reactions"></a>
## 13. Parallel reactions

![13. Parallel reactions](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A goes to B with $k_1$ and to C with $k_2$ (both first order):
$$\boxed{k=k_1+k_2\qquad\frac{[B]}{[C]}=\frac{k_1}{k_2}\qquad E_a=\frac{k_1E_1+k_2E_2}{k_1+k_2}}$$

Share of B: $\dfrac{k_1}{k_1+k_2}$. Half-lives: $\dfrac1t=\dfrac1{t_1}+\dfrac1{t_2}$.

</details>

---

<a id="14-one-after-the-other"></a>
## 14. One after the other

![14. One after the other](./assets/cards/c14.webp)

🎬 **Moving picture.** A to B to C. B grows, reaches a top and falls again.

![Moving picture: chain](./assets/anim/chain.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\mathrm{A\overset{k_1}\to B\overset{k_2}\to C}$

$$[B]=\frac{k_1[A]_0}{k_2-k_1}\left(e^{-k_1t}-e^{-k_2t}\right)$$

$$\boxed{t_{max}=\frac{\ln(k_1/k_2)}{k_1-k_2}}$$

$k_2\gg k_1$: B stays tiny, the first step decides.

</details>

---

<a id="15-reversible-first-order"></a>
## 15. Reversible first order

![15. Reversible first order](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\mathrm{A\rightleftharpoons B}$ with $k_f$ and $k_b$, only A at the start:
$$\boxed{K=\frac{k_f}{k_b}\qquad k_f+k_b=\frac1t\ln\frac{x_e}{x_e-x}}$$

$x_e$: used up at equilibrium. The way **to the equilibrium** is first order with $k_f+k_b$.

</details>

---

<a id="16-order-in-general"></a>
## 16. Order $n$ in general

![16. Order n in general](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

For $-\dfrac{d[A]}{dt}=k[A]^n$, $n\ne1$:
$$\boxed{kt=\frac1{n-1}\left(\frac1{[A]^{n-1}}-\frac1{[A]_0^{n-1}}\right)\qquad t_{1/2}\propto\frac1{[A]_0^{\thinspace n-1}}}$$

$$n=1+\frac{\log(t_1/t_2)}{\log(a_2/a_1)}$$

$t_1,t_2$ half-lives for the starts $a_1,a_2$.

</details>

---

<a id="17-rate-law-from-a-mechanism"></a>
## 17. Rate law from a mechanism

![17. Rate law from a mechanism](./assets/cards/c17.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. The slow step gives the rate.
2. An intermediate must not stay in the result.
3. Fast equilibrium before it: $[\text{intermediate}]$ from $K$.
4. Or **steady state**: formed = used up.

**Example:** $\mathrm{2NO\rightleftharpoons N_2O_2}$ (fast, $K$), $\mathrm{N_2O_2+O_2\to2NO_2}$ (slow): $r=kK[\mathrm{NO}]^2[\mathrm{O_2}]$.

$E_a$ of $k'=kK$: $E_a+\Delta H$ of the equilibrium. This can make a reaction **slower** when it is warm.

</details>

---

<a id="18-surface-and-light"></a>
## 18. Surface and light

![18. Surface and light](./assets/cards/c18.webp)

🎬 **Moving picture.** More gas, but the places on the surface are full. The rate stops growing.

![Moving picture: surface](./assets/anim/surface.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Surface** (one gas, Langmuir): $r=\dfrac{k\thinspace b\thinspace p}{1+b\thinspace p}$

- small $p$: first order
- large $p$: zero order, the surface is full

**Enzyme** (Michaelis and Menten): $r=\dfrac{r_{max}[S]}{K_m+[S]}$. At $[S]=K_m$: half the top rate.

**Light:** quantum yield $\phi=\dfrac{\text{molecules reacted}}{\text{photons absorbed}}$. $\mathrm{H_2+Cl_2}$: up to $10^6$ (chain).

</details>

---

<a id="19-go-deeper-which-problem-trai"></a>
## 19. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Rate of a reaction | [B1](./02-solved-numericals.md#b1--average-rate), [B2](./02-solved-numericals.md#b2--who-is-faster), [P1](./03-practice.md#p1--mind-the-coefficient), [P2](./03-practice.md#p2--compare) | [P16](./03-practice.md#p16--ammonia) | [P31](./03-practice.md#p31--oxygen-from-no) |
| Rate law, order, unit | [B3](./02-solved-numericals.md#b3--read-the-order), [B4](./02-solved-numericals.md#b4--order-from-the-unit), [P3](./03-practice.md#p3--halve-and-double), [P4](./03-practice.md#p4--unit-of-third-order) | [M1](./02-solved-numericals.md#m1--make-it-bigger), [P17](./03-practice.md#p17--gas-in-half-the-volume) | [A1](./02-solved-numericals.md#a1--doubling-both), [P32](./03-practice.md#p32--constant-sum) |
| Start rates | [B5](./02-solved-numericals.md#b5--tripled), [P5](./03-practice.md#p5--one-table-line) | [M2](./02-solved-numericals.md#m2--table-of-rates), [P18](./03-practice.md#p18--table-of-three) | [A2](./02-solved-numericals.md#a2--order-minus-one) |
| Order and molecularity | [B6](./02-solved-numericals.md#b6--one-step), [P6](./03-practice.md#p6--true-or-false) |  |  |
| Zero order | [B7](./02-solved-numericals.md#b7--constant-speed), [P7](./03-practice.md#p7--candle) | [M3](./02-solved-numericals.md#m3--zero-order-on-platinum), [P19](./03-practice.md#p19--until-the-end) | [P33](./03-practice.md#p33--two-orders-one-half-life) |
| First order, half-life | [B8](./02-solved-numericals.md#b8--half-life), [B9](./02-solved-numericals.md#b9--one-sixteenth), [B10](./02-solved-numericals.md#b10--five-grams-to-three), [P8](./03-practice.md#p8--three-quarters), [P9](./03-practice.md#p9--iodine-131) | [M4](./02-solved-numericals.md#m4--ninety-and-ninety-nine), [M5](./02-solved-numericals.md#m5--thirty-percent), [P20](./03-practice.md#p20--sixty-percent), [P21](./03-practice.md#p21--old-wood) | [A3](./02-solved-numericals.md#a3--two-substances-race), [P34](./03-practice.md#p34--equal-amounts) |
| Second order | [B11](./02-solved-numericals.md#b11--second-order), [P10](./03-practice.md#p10--second-order-by-unit) | [M6](./02-solved-numericals.md#m6--dimer), [P22](./03-practice.md#p22--second-order-time) | [P35](./03-practice.md#p35--equal-partners) |
| Graphs | [B12](./02-solved-numericals.md#b12--straight-line), [P11](./03-practice.md#p11--slope) | [M7](./02-solved-numericals.md#m7--which-order) | [A4](./02-solved-numericals.md#a4--read-the-graphs) |
| Gas pressure, titration |  | [M8](./02-solved-numericals.md#m8--pressure-rises), [M9](./02-solved-numericals.md#m9--titration-of-an-ester), [P23](./03-practice.md#p23--azo-compound), [P24](./03-practice.md#p24--oxygen-from-peroxide) | [A5](./02-solved-numericals.md#a5--pressure-with-coefficients), [A6](./02-solved-numericals.md#a6--gas-with-an-end-value), [P36](./03-practice.md#p36--three-from-one), [P37](./03-practice.md#p37--time-for-a-pressure) |
| Pseudo first order | [B13](./02-solved-numericals.md#b13--water-in-excess), [P12](./03-practice.md#p12--excess) | [P25](./03-practice.md#p25--real-constant) | [A7](./02-solved-numericals.md#a7--sugar-turns-the-light) |
| Arrhenius | [B14](./02-solved-numericals.md#b14--doubling), [P13](./03-practice.md#p13--slope-of-arrhenius) | [M10](./02-solved-numericals.md#m10--two-temperatures), [M11](./02-solved-numericals.md#m11--same-rate-lower-temperature), [P26](./03-practice.md#p26--four-times-faster), [P27](./03-practice.md#p27--constant-at-700-k) | [A8](./02-solved-numericals.md#a8--crossing-lines), [P38](./03-practice.md#p38--boiling-an-egg), [P39](./03-practice.md#p39--sum-of-two-terms) |
| Collisions, catalyst | [B15](./02-solved-numericals.md#b15--forward-and-back), [P14](./03-practice.md#p14--catalyst-quiz), [P15](./03-practice.md#p15--why-powder) | [M12](./02-solved-numericals.md#m12--share-above-the-hill), [P28](./03-practice.md#p28--enzyme) | [P40](./03-practice.md#p40--two-hills) |
| Parallel |  | [M13](./02-solved-numericals.md#m13--two-ways-at-once), [P29](./03-practice.md#p29--three-products) | [A9](./02-solved-numericals.md#a9--selective-by-temperature), [P41](./03-practice.md#p41--mean-barrier) |
| Consecutive |  |  | [A10](./02-solved-numericals.md#a10--top-of-the-intermediate), [P42](./03-practice.md#p42--intermediate) |
| Reversible |  | [M14](./02-solved-numericals.md#m14--both-directions) | [A11](./02-solved-numericals.md#a11--equilibrium-from-rates), [P43](./03-practice.md#p43--back-reaction) |
| Order $n$ |  | [M15](./02-solved-numericals.md#m15--half-lives-and-start-pressure), [P30](./03-practice.md#p30--order-from-two-halves) | [A12](./02-solved-numericals.md#a12--order-three-halves) |
| Mechanism |  |  | [A13](./02-solved-numericals.md#a13--fast-equilibrium-first), [A14](./02-solved-numericals.md#a14--steady-state), [P44](./03-practice.md#p44--slower-when-warm) |
| Surface and light |  |  | [A15](./02-solved-numericals.md#a15--full-surface), [P45](./03-practice.md#p45--photons) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c20.webp)

> $r=-\frac1a\frac{d[A]}{dt}=k[A]^x[B]^y$. Zero: $[A]=[A]_0-kt$, $t_{1/2}=\frac{[A]_0}{2k}$. First: $k=\frac{2.303}t\log\frac{[A]_0}{[A]}$, $t_{1/2}=\frac{0.693}k$. Second: $\frac1{[A]}=\frac1{[A]_0}+kt$. $k=Ae^{-E_a/RT}$, $\log\frac{k_2}{k_1}=\frac{E_a}{2.303R}\left(\frac1{T_1}-\frac1{T_2}\right)$. Parallel: $k=k_1+k_2$. The slowest step decides.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
