# Thermodynamics — Concepts

> **Class 11 · Physics · Chapter 10** — first law, work of a gas, the four basic processes, cycles, engines, refrigerators, second law and entropy
> **Prerequisites:** gas law and internal energy (Chapter 11, sections 2 and 7), heat (Chapter 9), areas under curves
> **JEE weightage:** Very high: one or two questions in every JEE Main paper, and a regular in Advanced (cycles and efficiency).

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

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

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| heat and work are given, "find $\Delta U$" | $\Delta U=Q-W$, watch the signs | [2](#2-the-first-law) |
| "find the work" in a $p$–$V$ diagram | area under the line | [3](#3-work-of-a-gas) |
| "closed vessel", "free piston" | $C_V$ or $C_p$ | [4](#4-constant-volume-and-constant) |
| "slowly", "constant temperature" | $\Delta U=0$, $Q=W=nRT\ln\frac{V_2}{V_1}$ | [5](#5-constant-temperature) |
| "insulated", "without heat exchange", "bursts" | $pV^\gamma$, $TV^{\gamma-1}$ constant | [6](#6-adiabatic-no-heat) |
| "which way gives most work", "steeper" | compare the curves | [7](#7-the-four-curves-together) |
| back to the start, "per cycle" | enclosed area; clockwise is positive | [8](#8-cycles) |
| "efficiency", "engine" | $\eta=\frac W{Q_{in}}$, Carnot $1-\frac{T_2}{T_1}$ | [9](#9-heat-engines) |
| "refrigerator", "heat pump" | $\beta=\frac{Q_2}W$ | [10](#10-refrigerator-and-heat-pump) |
| "$pV^2$ constant", "$p\propto V$", molar heat of a process | $C=C_V+\frac R{1-n}$ | [12](#12-general-process-pv-to-the-po) |
| a straight slanted line in a cycle | find where $dQ=0$ | [13](#13-straight-lines-and-hidden-tu) |
| "entropy", "reversible engine between two bodies" | $\Delta S=\int\frac{dQ}T$ | [14](#14-entropy) |
| "suddenly", "into a vacuum" | outside pressure does the work; no $pV^\gamma$ | [15](#15-fast-and-irreversible-change) |

</details>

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- You must decide what belongs to the system and which quantities describe it.

**When does it fail?** Heat and work are **not** quantities of state. A gas does not "contain" heat.

**Do not mix it up with.** $p$, $V$, $T$, $U$ depend on the state. $Q$ and $W$ depend on the way.

**Small example.** A and B have the same temperature, B and C too. What about A and C?

Also the same: zeroth law. That is why a thermometer works.

**30-second question.** A gas returns to its first state. Which of $\Delta U$, $Q$, $W$ must be zero?

<details><summary>Answer</summary>

Only $\Delta U$.

</details>

</details>

📖 [Lesson 1: The energy account of a gas](./00-learn.md#l1) · ✏️ [M1](./02-solved-numericals.md#m1) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM4](./06-iit-jee.md#jm4) [JA7](./06-iit-jee.md#ja7)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Heat, work and internal energy appear together.

**When does it fail?** $\Delta U=nC_V\Delta T$ only for ideal gases, not for boiling water.

**Do not mix it up with.** In physics $W$ is done **by** the gas. Work on the gas is negative.

**Small example.** $Q=+80$ J, $W=+100$ J. $\Delta U$?

$80-100=-20$ J: the gas gets colder.

**30-second question.** Chemistry writes $\Delta U=q+w$. Is this a different law?

<details><summary>Answer</summary>

No, only the sign of the work is counted the other way.

</details>

</details>

📖 [Lesson 1: The energy account of a gas](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B2](./02-solved-numericals.md#b2) [M1](./02-solved-numericals.md#m1) [M10](./02-solved-numericals.md#m10) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM4](./06-iit-jee.md#jm4) [JA7](./06-iit-jee.md#ja7)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- The volume changes and a line in the $p$–$V$ diagram is known.

**When does it fail?** $p\Delta V$ only if $p$ is constant.

**Do not mix it up with.** To the right: positive. To the left: negative. Straight up: zero.

**Small example.** Straight line from $(1,1)$ to $(3,3)$ (in $10^5$ Pa and litres). Work?

Mean pressure $2\times10^5$, $\Delta V=2\times10^{-3}$: $400$ J.

**30-second question.** A litre times $10^5$ Pa is how many joule?

<details><summary>Answer</summary>

$100$ J.

</details>

</details>

📖 [Lesson 2: Work is an area](./00-learn.md#l2) · ✏️ [B3](./02-solved-numericals.md#b3) [B14](./02-solved-numericals.md#b14) [M4](./02-solved-numericals.md#m4) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM7](./06-iit-jee.md#jm7) [JA8](./06-iit-jee.md#ja8)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Clue words: "closed", "rigid" (constant $V$) or "free piston", "open" (constant $p$).

**When does it fail?** $nC_p\Delta T$ is the heat only at constant pressure.

**Do not mix it up with.** $\Delta U=nC_V\Delta T$ for **every** way, also at constant pressure.

**Small example.** $1$ mol monatomic, $+10$ K, constant $p$. $Q$ and $\Delta U$?

$\dfrac52(8.3)(10)=208$ J and $\dfrac32(8.3)(10)=125$ J.

**30-second question.** Where did the difference of $83$ J go?

<details><summary>Answer</summary>

Into work on the piston, $R\Delta T$.

</details>

</details>

📖 [Lesson 3: Heating with a fixed or a free lid](./00-learn.md#l3) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [M12](./02-solved-numericals.md#m12) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA3](./06-iit-jee.md#ja3) [JA6](./06-iit-jee.md#ja6)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Clue words: "slowly", "in a water bath", "temperature constant".

**When does it fail?** Constant temperature does **not** mean no heat.

**Do not mix it up with.** Isothermal: $\Delta T=0$. Adiabatic: $Q=0$.

**Small example.** $W=500$ J at constant temperature. Heat?

$+500$ J taken in.

**30-second question.** The volume goes $1\to2\to4$. Compare both works.

<details><summary>Answer</summary>

Equal: only the ratio counts, $\ln2$ each.

</details>

</details>

📖 [Lesson 4: Constant temperature: slowly, in a water bath](./00-learn.md#l4) · ✏️ [B4](./02-solved-numericals.md#b4) [M7](./02-solved-numericals.md#m7) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JM8](./06-iit-jee.md#jm8)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Clue words: "insulated", "no heat exchange", "quick" but still reversible.

**When does it fail?** Not for bursting into a vacuum or sudden jumps of pressure.

**Do not mix it up with.** Three forms: $pV^\gamma$, $TV^{\gamma-1}$, $T^\gamma p^{1-\gamma}$. Take the one with your letters.

**Small example.** Monatomic, volume $\times\dfrac18$. $T$?

$8^{2/3}=4$ times.

**30-second question.** Why does a bicycle pump get warm?

<details><summary>Answer</summary>

Quick compression: work goes in, no time for heat to leave.

</details>

</details>

📖 [Lesson 5: No heat: the quick push](./00-learn.md#l5) · ✏️ [B7](./02-solved-numericals.md#b7) [B8](./02-solved-numericals.md#b8) [M2](./02-solved-numericals.md#m2) [M13](./02-solved-numericals.md#m13) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Several ways from the same point are compared.

**When does it fail?** Compare only ways with the same start and the same end **volume**.

**Do not mix it up with.** Adiabat steeper than isotherm, by the factor $\gamma$.

**Small example.** Expansion to $2V$: order of work?

Constant $p$ > isothermal > adiabatic.

**30-second question.** And for a compression to half?

<details><summary>Answer</summary>

The adiabatic way needs the most work.

</details>

</details>

📖 [Lesson 6: The four curves in one picture](./00-learn.md#l6) · ✏️ [B15](./02-solved-numericals.md#b15) [M3](./02-solved-numericals.md#m3) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA2](./06-iit-jee.md#ja2)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- The gas comes back to the start.

**When does it fail?** $Q=0$ is not true in a cycle. Only $\Delta U=0$.

**Do not mix it up with.** Clockwise: engine. Anticlockwise: refrigerator.

**Small example.** $Q=120$ J net in a cycle. Work?

$120$ J.

**30-second question.** The cycle runs the other way round. Work?

<details><summary>Answer</summary>

The same area with a minus sign.

</details>

</details>

📖 [Lesson 7: Round trips](./00-learn.md#l7) · ✏️ [B14](./02-solved-numericals.md#b14) [M4](./02-solved-numericals.md#m4) [A4](./02-solved-numericals.md#a4) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA6](./06-iit-jee.md#ja6) [JA9](./06-iit-jee.md#ja9)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Clue words: "engine", "efficiency", "waste heat".

**When does it fail?** $1-\dfrac{T_2}{T_1}$ only for Carnot or as the upper limit. Kelvin only.

**Do not mix it up with.** Divide by the heat taken **in**, not by the sum of all heats.

**Small example.** $Q_{in}=400$ J, $W=100$ J. $\eta$ and waste heat?

$25\%$ and $300$ J.

**30-second question.** Better: source $10$ K hotter or sink $10$ K colder?

<details><summary>Answer</summary>

Sink colder.

</details>

</details>

📖 [Lesson 8: Engines: never everything](./00-learn.md#l8) · ✏️ [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [M8](./02-solved-numericals.md#m8) [M9](./02-solved-numericals.md#m9) [A15](./02-solved-numericals.md#a15) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM4](./06-iit-jee.md#jm4) [JM10](./06-iit-jee.md#jm10)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Heat is moved from cold to warm.

**When does it fail?** The coefficient of performance is not an efficiency. It may be larger than $1$.

**Do not mix it up with.** Refrigerator: $\dfrac{Q_2}W$. Heat pump: $\dfrac{Q_1}W=\beta+1$.

**Small example.** $\beta=4$, $W=50$ J. Heat to the room?

$Q_2=200$, $Q_1=250$ J.

**30-second question.** Does an open refrigerator cool the kitchen?

<details><summary>Answer</summary>

No. It gives more heat to the room than it takes.

</details>

</details>

📖 [Lesson 9: Refrigerators: heat uphill](./00-learn.md#l9) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M11](./02-solved-numericals.md#m11) [A11](./02-solved-numericals.md#a11) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA3](./06-iit-jee.md#ja3) [JA4](./06-iit-jee.md#ja4)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- "Is it possible?", "which statement is true?".

**When does it fail?** It does not forbid turning work completely into heat.

**Do not mix it up with.** First law: how much. Second law: in which **direction**.

**Small example.** An engine between $400$ and $300$ K with $30\%$?

Impossible: at most $25\%$.

**30-second question.** Can heat flow from cold to hot?

<details><summary>Answer</summary>

Yes, but only with work.

</details>

</details>

📖 [Lesson 12: Why it never runs backwards](./00-learn.md#l12) · ✏️ [A4](./02-solved-numericals.md#a4) [A6](./02-solved-numericals.md#a6)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- A rule like $pV^n=$ constant or $p\propto V$ is given.

**When does it fail?** $n=1$ (isothermal) gives no finite $C$.

**Do not mix it up with.** $p=kV$ means $n=-1$.

**Small example.** Monatomic, $pV^3$ constant. $C$?

$\dfrac32R+\dfrac R{1-3}=R$.

**30-second question.** For which $n$ is $C$ negative?

<details><summary>Answer</summary>

Between $1$ and $\gamma$.

</details>

</details>

📖 [Lesson 10: One formula for all ways](./00-learn.md#l10) · ✏️ [M5](./02-solved-numericals.md#m5) [M6](./02-solved-numericals.md#m6) [M14](./02-solved-numericals.md#m14) [A5](./02-solved-numericals.md#a5) [A13](./02-solved-numericals.md#a13) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM7](./06-iit-jee.md#jm7)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- A slanted straight line falls in the $p$–$V$ diagram.

**When does it fail?** The hottest point is not the point where the heat changes its sign.

**Do not mix it up with.** $dT=0$ (hottest) comes before $dQ=0$.

**Small example.** $p=(4-v)p_0$: where is it hottest?

$pV\propto4v-v^2$, greatest at $v=2$.

**30-second question.** Between $v=2$ and $v=2.5$ it cools. Is heat taken in or given off?

<details><summary>Answer</summary>

Still taken in.

</details>

</details>

📖 [Lesson 11: The hidden turning point](./00-learn.md#l11) · ✏️ [A1](./02-solved-numericals.md#a1) · 🎓 [JM9](./06-iit-jee.md#jm9)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Clue words: "entropy", "reversible", "ideal engine between two bodies".

**When does it fail?** $\Delta S=\dfrac QT$ with the real $Q$ only for reversible ways.

**Do not mix it up with.** Changing temperature: $mc\ln\dfrac{T_2}{T_1}$. Constant temperature: $\dfrac QT$.

**Small example.** $600$ J flow from $300$ K to $200$ K. Change of entropy?

$-2+3=+1$ J/K.

**30-second question.** Can the entropy of one body fall?

<details><summary>Answer</summary>

Yes, if the surroundings gain at least as much.

</details>

</details>

📖 [Lesson 12: Why it never runs backwards](./00-learn.md#l12) · ✏️ [M15](./02-solved-numericals.md#m15) [A6](./02-solved-numericals.md#a6) [A14](./02-solved-numericals.md#a14)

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

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Clue words: "suddenly", "the wall is removed", "vacuum".

**When does it fail?** $pV^\gamma$ and $nRT\ln$ are not allowed.

**Do not mix it up with.** Work $=p_{outside}\Delta V$. In a vacuum zero.

**Small example.** A gas expands against a constant $10^5$ Pa by $2$ litres, suddenly. Work?

$200$ J, whatever its own pressure was.

**30-second question.** Sudden or slow compression to the same pressure: which one makes it hotter?

<details><summary>Answer</summary>

The sudden one.

</details>

</details>

📖 [Lesson 5: No heat: the quick push](./00-learn.md#l5), [Lesson 12: Why it never runs backwards](./00-learn.md#l12) · ✏️ [B13](./02-solved-numericals.md#b13) [A9](./02-solved-numericals.md#a9) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM5](./06-iit-jee.md#jm5) [JM6](./06-iit-jee.md#jm6)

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
