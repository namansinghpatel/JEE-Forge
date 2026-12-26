# Thermodynamics — Concepts

> **Class 11 · Physics · Chapter 10** — first law, work of a gas, the four basic processes, cycles, engines, refrigerators, second law and entropy
> **Prerequisites:** gas law and internal energy (Chapter 11, sections 2 and 7), heat (Chapter 9), areas under curves
> **JEE weightage:** Very high: one or two questions in every JEE Main paper, and a regular in Advanced (cycles and efficiency).

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [System, state and zeroth law](#1-system-state-and-zeroth-law)
2. [The first law](#2-the-first-law)
3. [Work of a gas](#3-work-of-a-gas)
4. [Constant volume and constant pressure](#4-constant-volume-and-constant)
5. [Constant temperature](#5-constant-temperature)
6. [Adiabatic: no heat](#6-adiabatic-no-heat)
7. [The four curves together](#7-the-four-curves-together)
8. [Cycles](#8-cycles)
9. [Heat engines](#9-heat-engines)
10. [Refrigerator and heat pump](#10-refrigerator-and-heat-pump)
11. [The second law](#11-the-second-law)

**Advanced (JEE Main & Advanced depth):**

12. [General process: pV to the power n](#12-general-process-pv-to-the-po)
13. [Straight lines and hidden turning points](#13-straight-lines-and-hidden-tu)
14. [Entropy](#14-entropy)
15. [Fast and irreversible changes](#15-fast-and-irreversible-change)
16. [🔭 Go deeper: which problem trains which idea](#16-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Thermodynamics concept map](./assets/cards/c0.webp)

---

<a id="1-system-state-and-zeroth-law"></a>
## 1. System, state and zeroth law

![1. System, state and zeroth law](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**System:** what we look at, mostly a gas in a cylinder.

| | Matter | Energy |
|---|---|---|
| open | yes | yes |
| closed | no | yes |
| isolated | no | no |

**State:** given by $p,V,T$. **State functions** ($U,p,V,T,S$) depend only on the state. $Q$ and $W$ depend on the **way**.

**Zeroth law:** if A and C have the same temperature, and B and C too, then A and B do as well. That is why thermometers work.

</details>

---

<a id="2-the-first-law"></a>
## 2. The first law

![2. The first law](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\Delta U=Q-W}$$

| | Positive | Negative |
|---|---|---|
| $Q$ | heat goes in | heat goes out |
| $W$ | gas expands | gas is compressed |
| $\Delta U$ | gets warmer | gets colder |

(last line: ideal gas)

For an ideal gas **always**, on every way:
$$\boxed{\Delta U=nC_V\Delta T}$$

> [!WARNING]
> Also at constant pressure: $\Delta U=nC_V\Delta T$, not $nC_p\Delta T$.

</details>

---

<a id="3-work-of-a-gas"></a>
## 3. Work of a gas

![3. Work of a gas](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{W=\int p\thinspace dV=\text{area under the curve}}$$

- to the right: positive, to the left: negative
- closed curve: **clockwise** positive, anticlockwise negative

> [!TIP]
> Straight line: mean pressure times $\Delta V$.

</details>

---

<a id="4-constant-volume-and-constant"></a>
## 4. Constant volume and constant pressure

![4. Constant volume and constant pressure](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Constant volume:** $W=0$
$$Q=\Delta U=nC_V\Delta T,\qquad\frac pT=\text{const.}$$

**Constant pressure:** $W=p\Delta V=nR\Delta T$
$$Q=nC_p\Delta T,\qquad\frac VT=\text{const.}$$

$$\boxed{C_p-C_V=R\qquad\gamma=\frac{C_p}{C_V}}$$

| Gas | $C_V$ | $C_p$ | $\gamma$ |
|---|---|---|---|
| monatomic | $\frac32R$ | $\frac52R$ | $\frac53$ |
| diatomic | $\frac52R$ | $\frac72R$ | $\frac75$ |

</details>

---

<a id="5-constant-temperature"></a>
## 5. Constant temperature

![5. Constant temperature](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\Delta U=0$, so $Q=W$:
$$\boxed{W=nRT\ln\frac{V_2}{V_1}=nRT\ln\frac{p_1}{p_2}}$$

- $pV$ is constant
- slow, in good contact with a large bath
- all the heat becomes work, but the gas ends in another state

> [!NOTE]
> Melting and boiling also happen at constant $T$, but there $\Delta U\ne0$. "$\Delta U=0$" is only for ideal gases.

</details>

---

<a id="6-adiabatic-no-heat"></a>
## 6. Adiabatic: no heat

![6. Adiabatic: no heat](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$Q=0$: insulated or very fast.
$$\boxed{pV^\gamma=\text{const.}\qquad TV^{\gamma-1}=\text{const.}\qquad p^{1-\gamma}T^\gamma=\text{const.}}$$

$$\boxed{W=\frac{p_1V_1-p_2V_2}{\gamma-1}=-nC_V\Delta T}$$

- expansion: gets colder, compression: gets hotter
- the three constants are three **different** numbers

> [!WARNING]
> These equations need a **reversible** change. For an expansion into a vacuum or a sudden push they are wrong.

</details>

---

<a id="7-the-four-curves-together"></a>
## 7. The four curves together

![7. The four curves together](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Slope of the isotherm $-\dfrac pV$, of the adiabat $-\gamma\dfrac pV$: **steeper**.

From the same start to the same larger volume:
$$W_{\text{const. }p}\gt W_{\text{const. }T}\gt W_{\text{adiabatic}}\gt W_{\text{const. }V}=0$$

> [!WARNING]
> In a **compression** it is the other way round for isotherm and adiabat: the adiabatic one needs more work.

</details>

---

<a id="8-cycles"></a>
## 8. Cycles

![8. Cycles](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Back to the start: $\Delta U=0$.
$$\boxed{W=Q_{\text{total}}=\text{area inside}}$$

**Plan for every cycle**

1. $p,V,T$ at all corners (use $pV=nRT$).
2. For each part: $\Delta U$, $W$, $Q$ in a table.
3. Sum of $\Delta U$ must be zero. Check!
4. $\eta=\dfrac{W}{\text{sum of the positive }Q}$

> [!TIP]
> $T$ and $U$ are greatest where $pV$ is greatest.

</details>

---

<a id="9-heat-engines"></a>
## 9. Heat engines

![9. Heat engines](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Takes $Q_1$ from the hot side, does work $W$, gives $Q_2$ to the cold side:
$$\boxed{\eta=\frac W{Q_1}=1-\frac{Q_2}{Q_1}}$$

**Carnot engine:** two isotherms and two adiabats, all reversible. It is the best possible one:
$$\boxed{\eta_{\max}=1-\frac{T_2}{T_1}\qquad\frac{Q_2}{Q_1}=\frac{T_2}{T_1}}$$

> [!WARNING]
> Kelvin! And this formula is only for the Carnot engine. All others need $\dfrac W{Q_1}$.

</details>

---

<a id="10-refrigerator-and-heat-pump"></a>
## 10. Refrigerator and heat pump

![10. Refrigerator and heat pump](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An engine running backwards: work goes **in**.

$$\boxed{\beta=\frac{Q_2}W\le\frac{T_2}{T_1-T_2}}$$

**Heat pump** (we want the heat on the warm side): $\dfrac{Q_1}W=\beta+1\le\dfrac{T_1}{T_1-T_2}$.

Carnot engine turned round: $\beta=\dfrac{1-\eta}\eta$.

> [!NOTE]
> A heat pump always gives more heat than the work it needs. A refrigerator can have $\beta$ above or below $1$.

</details>

---

<a id="11-the-second-law"></a>
## 11. The second law

![11. The second law](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Kelvin–Planck:** no engine can turn heat **completely** into work in a cycle.

**Clausius:** heat does not flow from cold to hot **by itself**.

- Work can become heat completely (every brake). The other way is limited.
- **Reversible:** infinitely slow, no friction, no difference of temperature. An ideal, never quite reached.
- **Irreversible:** friction, heat flow from hot to cold, expansion into a vacuum, mixing. All real processes.

> [!TIP]
> First law: you cannot win. Second law: you cannot even draw.

</details>

---

<a id="12-general-process-pv-to-the-po"></a>
## 12. General process: pV to the power n

![12. General process: pV to the power n](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$pV^n=\text{const.}\qquad W=\frac{p_2V_2-p_1V_1}{1-n}$$

Molar heat capacity:
$$\boxed{C=C_V+\frac R{1-n}}$$

| $n$ | Process | $C$ |
|---|---|---|
| $0$ | constant pressure | $C_V+R$ |
| $1$ | constant temperature | no finite value |
| $\gamma$ | adiabatic | $0$ |
| $-1$ | $p\propto V$ | $C_V+\frac R2$ |
| very large | constant volume | $C_V$ |

> [!TIP]
> Given a rule with $T$, for example $V\propto T^2$? Use $pV=nRT$ and write it as $pV^n$ first. For $1\lt n\lt\gamma$ the value of $C$ is negative: in an expansion the gas takes in heat **and** cools.

</details>

---

<a id="13-straight-lines-and-hidden-tu"></a>
## 13. Straight lines and hidden turning points

![13. Straight lines and hidden turning points](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Line $p=a-bV$, falling. On it:

- $T$ is greatest at $V=\dfrac a{2b}$
- heat changes from **in** to **out** at the point where an adiabat touches the line:
$$V=\frac\gamma{\gamma+1}\cdot\frac ab$$

For the efficiency count only the heat **before** this point.

> [!WARNING]
> Between the two points the gas gets colder but still takes in heat.

</details>

---

<a id="14-entropy"></a>
## 14. Entropy

![14. Entropy](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{dS=\frac{dQ_{\text{reversible}}}T}$$

$S$ is a state function. Ideal gas:
$$\Delta S=nC_V\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}$$

- melting, boiling: $\dfrac{mL}T$
- warming: $mc\ln\dfrac{T_2}{T_1}$
- **whole system:** reversible $0$, irreversible $\gt0$

In the $T$–$S$ diagram the Carnot cycle is a **rectangle**, and the area below a curve is the heat.

</details>

---

<a id="15-fast-and-irreversible-change"></a>
## 15. Fast and irreversible changes

![15. Fast and irreversible changes](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Free expansion**, insulated: $Q=W=0$, $T$ stays, $S$ grows.

**Constant outer pressure $p_a$:** $W=p_a\Delta V$, whatever happens inside. Insulated:
$$nC_V(T_2-T_1)=-p_a(V_2-V_1)$$

together with $p_aV_2=nRT_2$ at the end.

**Body with limited heat** (heat capacity $C$): the temperature changes while the engine works. Use $\Delta S_{total}=0$ for the greatest work.

- two equal bodies: $T=\sqrt{T_1T_2}$, $W=C(\sqrt{T_1}-\sqrt{T_2})^2$

> [!TIP]
> A sudden compression makes the gas hotter than a slow one.

</details>

---

<a id="16-go-deeper-which-problem-trai"></a>
## 16. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| First law, signs | [B1](./02-solved-numericals.md#b1--first-law), [B2](./02-solved-numericals.md#b2--signs), [P1](./03-practice.md#p1--signs-again), [P13](./03-practice.md#p13--isothermal) | [M1](./02-solved-numericals.md#m1--two-ways), [P16](./03-practice.md#p16--other-way) | [A4](./02-solved-numericals.md#a4--statements-about-cycles) |
| Work, areas | [B3](./02-solved-numericals.md#b3--constant-pressure), [B14](./02-solved-numericals.md#b14--rectangle), [P2](./03-practice.md#p2--nothing-to-push), [P14](./03-practice.md#p14--slanted-line) | [M4](./02-solved-numericals.md#m4--triangle), [P26](./03-practice.md#p26--work-with-p--kv) | [P31](./03-practice.md#p31--ellipse) |
| Constant V, constant p | [B5](./02-solved-numericals.md#b5--heating-in-a-closed-vessel), [B6](./02-solved-numericals.md#b6--heating-with-a-free-piston), [P3](./03-practice.md#p3--closed-bottle), [P4](./03-practice.md#p4--twice-the-volume) | [M7](./02-solved-numericals.md#m7--two-steps), [M10](./02-solved-numericals.md#m10--boiling-one-gram), [M12](./02-solved-numericals.md#m12--where-does-the-heat-go), [P17](./03-practice.md#p17--700-joules) | [P36](./03-practice.md#p36--matching-what-is-zero) |
| Constant T | [B4](./02-solved-numericals.md#b4--constant-temperature), [P5](./03-practice.md#p5--pressing-slowly) | [M7](./02-solved-numericals.md#m7--two-steps), [P23](./03-practice.md#p23--rising-bubble) | [A10](./02-solved-numericals.md#a10--two-isotherms-two-volumes) |
| Adiabatic | [B7](./02-solved-numericals.md#b7--adiabatic-expansion), [B8](./02-solved-numericals.md#b8--work-from-inside), [P6](./03-practice.md#p6--fast-pump), [P11](./03-practice.md#p11--warmer-or-colder) | [M2](./02-solved-numericals.md#m2--strong-compression), [M13](./02-solved-numericals.md#m13--burst-tyre), [P18](./03-practice.md#p18--falling-pressure), [P30](./03-practice.md#p30--diesel-engine) | [A3](./02-solved-numericals.md#a3--piston-between-two-gases), [A8](./02-solved-numericals.md#a8--air-gets-colder-with-height), [P41](./03-practice.md#p41--mixture) |
| Comparing curves | [B15](./02-solved-numericals.md#b15--steeper), [P7](./03-practice.md#p7--gamma) | [M3](./02-solved-numericals.md#m3--which-way-gives-most-work), [P21](./03-practice.md#p21--isotherm-and-adiabat), [P25](./03-practice.md#p25--slope-of-an-adiabat) | [A12](./02-solved-numericals.md#a12--measuring-gamma) |
| Cycles | [P15](./03-practice.md#p15--heat-in-heat-out) | [M4](./02-solved-numericals.md#m4--triangle) | [A1](./02-solved-numericals.md#a1--cycle-with-a-hidden-turn), [A2](./02-solved-numericals.md#a2--petrol-engine), [A15](./02-solved-numericals.md#a15--three-steps), [P32](./03-practice.md#p32--square-cycle) |
| Engines, Carnot | [B9](./02-solved-numericals.md#b9--engine), [B10](./02-solved-numericals.md#b10--best-possible-engine), [P8](./03-practice.md#p8--quarter), [P9](./03-practice.md#p9--greatest-efficiency), [P12](./03-practice.md#p12--hundred-per-cent) | [M8](./02-solved-numericals.md#m8--colder-sink), [M9](./02-solved-numericals.md#m9--engines-in-a-row), [P19](./03-practice.md#p19--better-engine), [P29](./03-practice.md#p29--power-from-the-sea) | [A6](./02-solved-numericals.md#a6--work-from-two-bodies), [A7](./02-solved-numericals.md#a7--engine-in-space), [P34](./03-practice.md#p34--one-body-and-the-air), [P39](./03-practice.md#p39--three-engines) |
| Refrigerators | [B11](./02-solved-numericals.md#b11--refrigerator), [B12](./02-solved-numericals.md#b12--best-possible-refrigerator), [P10](./03-practice.md#p10--refrigerator-and-pump) | [M11](./02-solved-numericals.md#m11--making-ice), [P20](./03-practice.md#p20--engine-turned-round), [P27](./03-practice.md#p27--cooling-power), [P28](./03-practice.md#p28--open-the-door) | [A11](./02-solved-numericals.md#a11--heating-a-house-cleverly), [P43](./03-practice.md#p43--colder-freezer) |
| General process | [P22](./03-practice.md#p22--three-quarters) | [M5](./02-solved-numericals.md#m5--line-through-the-origin), [M6](./02-solved-numericals.md#m6--pv-squared), [M14](./02-solved-numericals.md#m14--volume-like-t-squared), [P24](./03-practice.md#p24--pv-cubed) | [A5](./02-solved-numericals.md#a5--matching-molar-heat), [A13](./02-solved-numericals.md#a13--from-heat-capacity-to-process), [P37](./03-practice.md#p37--t-like-v-squared) |
| Hidden points | [P14](./03-practice.md#p14--slanted-line) | [M4](./02-solved-numericals.md#m4--triangle) | [A1](./02-solved-numericals.md#a1--cycle-with-a-hidden-turn), [P33](./03-practice.md#p33--hottest-point) |
| Entropy, irreversible | [B13](./02-solved-numericals.md#b13--into-empty-space) | [M15](./02-solved-numericals.md#m15--entropy-of-melting) | [A9](./02-solved-numericals.md#a9--suddenly-doubled-pressure), [A14](./02-solved-numericals.md#a14--entropy-grows), [P38](./03-practice.md#p38--lost-chance), [P40](./03-practice.md#p40--out-and-back) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c17.webp)

> $\Delta U=Q-W$, for an ideal gas always $\Delta U=nC_V\Delta T$. Work is the area under the curve. Constant $T$: $Q=W=nRT\ln\frac{V_2}{V_1}$. Adiabatic: $pV^\gamma$ is constant, $W=-\Delta U$. Cycle: $W$ = area inside, $\eta=W$ over the heat taken in. The best engine reaches $1-\frac{T_2}{T_1}$. Heat never becomes work completely in a cycle.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
