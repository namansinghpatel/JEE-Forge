# Chemical Kinetics — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $R=8.314$ J/(mol K), $\ln2=0.693$, $\ln x=2.303\log x$. $[A]_0$: start, $[A]$: left at time $t$.

> 🎮 **Play the chapter:** [The clockmaker's apprentice](https://namansinghpatel.github.io/JEE-Forge/play/chemical-kinetics.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [What is a rate?](#1-a-plan-for-every-question)
2. [Order: ask the experiment](#6-order-from-everyday-life)
3. [First order: always the same share](#2-half-lives-without-a-calcula)
4. [Three races](#3-three-races)
5. [What the gauge tells](#5-table-for-gases)
6. [Over the hill](#4-why-ten-degrees-double-the-r)
7. [The slow step decides](#mechanism)
8. [Two exits, a row, a way back](#two-roads)
9. [Clocks of wood, rock and sky](#7-radioactive-dating)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 1. What is a rate?

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** concentrations change while a reaction runs.<br>
**The next question:** how do you put a number on "fast"?

🎬 The steeper the curve, the faster the reaction. It slows down because the food runs out.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Rate is the steepness">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Rate of reaction">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Rate = change of concentration $\div$ time. Unit: mol L$^{-1}$ s$^{-1}$.

**Step 2.** **Average:** between two points. **Instantaneous:** slope of the tangent, $-\dfrac{d[A]}{dt}$.

**Step 3.** What disappears gets a minus sign, so that the rate is always positive.

**Step 4.** For $a\mathrm A\to b\mathrm B$: $r=-\dfrac1a\dfrac{d[A]}{dt}=+\dfrac1b\dfrac{d[B]}{dt}$: one number for the whole reaction.

**Step 5.** Usually it is fastest at the start.

**⭐ Result.** $r=-\dfrac1a\dfrac{d[A]}{dt}=\dfrac1b\dfrac{d[B]}{dt}$

**📎 Also useful.**

**A plan for every question of this chapter**

| Given | First step |
|---|---|
| table with start rates | two lines with one concentration equal |
| unit of $k$ | read off the order |
| half-life constant | first order |
| total pressure of a gas | table with $p_0-x$ |
| "ester", "cane sugar" | pseudo first order |
| two temperatures | $\log\frac{k_2}{k_1}$ |
| two products | parallel: add the $k$ |
| mechanism | slow step, then remove the intermediate |

</details>

> 🟡 **Key idea:** Divide each speed by its own coefficient: then all agree.

> 🟢 **Tip:** First write the chain $-\frac12\ldots=\frac14\ldots=\frac11\ldots$, then fill in.

> 🔴 **Careful:** "Rate of the reaction" and "rate of disappearance of A" differ by the coefficient.



### ✋ Your turn

$\mathrm{N_2+3H_2\to2NH_3}$: NH$_3$ appears with $0.06$ M/s. How fast does H$_2$ disappear?

<details><summary>💡 Hint</summary>

$\frac13$ and $\frac12$.

</details>

<details><summary>✅ Answer</summary>

$\frac32\cdot0.06=\mathbf{0.09}$ **M/s**.

</details>

### 🎓 Exam level

$\mathrm{2N_2O_5\to4NO_2+O_2}$: N$_2$O$_5$ falls from $2.33$ M to $2.08$ M in $184$ min. Average rate of the reaction? How fast does NO$_2$ appear?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Change, time, coefficient.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac12\cdot\dfrac{0.25}{184}=\mathbf{6.8\times10^{-4}}$ **M/min**.

NO$_2$: $4\cdot6.8\times10^{-4}=\mathbf{2.7\times10^{-3}}$ **M/min**.

**🔍 Test.** NO$_2$ appears twice as fast as N$_2$O$_5$ goes ($1.36\times10^{-3}$). Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P16](./03-practice.md#p16) · [P25](./03-practice.md#p25) · [JM2](./06-iit-jee.md#jm2) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** What makes a reaction fast? First: how much is there.

---

<a id="6-order-from-everyday-life"></a>
## 🤿 2. Order: ask the experiment

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** rate $=$ slope.<br>
**The next question:** twice as much substance: how much faster?

🎬 The same doubling on the left. The rate does not care, doubles, or becomes four times as large.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Twice as much: how much faster?">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Order and rate law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Rate law:** $r=k[A]^x[B]^y$. $x$, $y$ are the **orders**, $k$ the rate constant.

**Step 2.** Orders come from the **experiment**, not from the equation. Only for a single step they are equal to the coefficients.

**Step 3.** Method: compare two lines in which only **one** concentration changes.

**Step 4.** Doubled and rate $\times1,2,4,8$: order $0,1,2,3$.

**Step 5.** Unit of $k$: $(\mathrm{mol/L})^{1-n}\ \mathrm s^{-1}$: it betrays the order.

**⭐ Result.** $r=k[A]^x[B]^y,\qquad n=x+y$

**📎 Also useful.**

**Order from everyday life**

- **zero:** a cinema door lets $20$ people per minute in, however long the queue is
- **first:** each soap bubble has the same chance to burst in the next second
- **second:** two people must meet: twice as many people, four times as many meetings

| Order | Unit of $k$ |
|---|---|
| $0$ | mol L$^{-1}$ s$^{-1}$ |
| $1$ | s$^{-1}$ |
| $2$ | L mol$^{-1}$ s$^{-1}$ |

- **Molecularity:** how many particles meet in **one** step: $1$, $2$, rarely $3$; never $0$ or a fraction. Order may be $0$, $\frac12$, even negative.
- Gas pressed into half the volume: all concentrations double: rate $\times2^n$.

</details>

> 🟡 **Key idea:** Order is a question to nature, not to the equation.

> 🟢 **Tip:** If no two lines fit, divide two rates and use the order you already know.

> 🔴 **Careful:** $k$ does not depend on concentration. Only temperature and catalyst change it.



### ✋ Your turn

[A] tripled, the rate becomes nine times as large. Order?

<details><summary>💡 Hint</summary>

$3^x=9$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf2$.

</details>

### 🎓 Exam level

Start rates (M/min): A $0.1$, B $0.1$: $6.0\times10^{-3}$; A $0.3$, B $0.2$: $7.2\times10^{-2}$; A $0.3$, B $0.4$: $2.88\times10^{-1}$; A $0.4$, B $0.1$: $2.4\times10^{-2}$. Rate law and $k$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Lines 2 and 3, lines 1 and 4.

</details>

<details><summary>✅ <b>Solution</b></summary>

B doubled (2, 3): $\times4$: order $2$. A four times (1, 4): $\times4$: order $1$.

$k=\dfrac{0.006}{0.1\cdot0.01}=\mathbf{6.0}$ **L² mol⁻² min⁻¹**, $r=k[A][B]^2$.

**🔍 Test.** Line 2: $6\cdot0.3\cdot0.04=0.072$. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [A1](./02-solved-numericals.md#a1) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P15](./03-practice.md#p15) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [JM1](./06-iit-jee.md#jm1) · [JM7](./06-iit-jee.md#jm7) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** The law tells the speed **now**. How much is left **later**? First order comes first.

---

<a id="2-half-lives-without-a-calcula"></a>
## 🤿 3. First order: always the same share

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $r=k[A]$.<br>
**The next question:** how much is left after a time $t$?

🎬 Nobody knows which dot goes next. Still, after each half-life half of them are gone.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Same share in the same time">

<img src="./assets/deep/depth3.webp" width="600" alt="3. First order and half-life">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $-\dfrac{d[A]}{dt}=k[A]$: the less there is, the slower it goes.

**Step 2.** Summed up: $\ln\dfrac{[A]_0}{[A]}=kt$, so $[A]=[A]_0\thinspace e^{-kt}$.

**Step 3.** **Half-life:** $t_{1/2}=\dfrac{0.693}k$. It does **not** depend on the start amount.

**Step 4.** After $n$ half-lives: $\dfrac1{2^n}$ is left.

**Step 5.** Picture: $\ln[A]$ against $t$ is a straight line with slope $-k$.

**⭐ Result.** $k=\dfrac{2.303}t\log\dfrac{[A]_0}{[A]},\qquad t_{1/2}=\dfrac{0.693}k$

**📎 Also useful.**

**Half-lives without a calculator**: how often must one halve?

| Left | Half-lives |
|---|---|
| $\frac14$ | $2$ |
| $\frac1{16}$ | $4$ |
| $\frac1{1000}$ | $10$, since $2^{10}=1024$ |

Same factor, same time: from $0.8$ to $0.4$ takes as long as from $0.02$ to $0.01$.

- $t_{90\%}=3.32\thinspace t_{1/2}$, $t_{99\%}=6.64\thinspace t_{1/2}$, $t_{99.9\%}\approx10\thinspace t_{1/2}$.
- Mean life: $\dfrac1k=1.44\thinspace t_{1/2}$.

</details>

> 🟡 **Key idea:** First order does not know how much there was at the start. Only the share counts.

> 🟢 **Tip:** $[A]_0$ and $[A]$ may be grams, pressures, counts: units cancel.

> 🔴 **Careful:** "$30\%$ gone" means $70\%$ left: $\dfrac{100}{70}$.



### ✋ Your turn

$t_{1/2}=10$ min. When is $\frac1{16}$ left?

<details><summary>💡 Hint</summary>

Halve four times.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{40}$ **min**.

</details>

### 🎓 Exam level

First order: $30\%$ react in $40$ min. (a) $t_{1/2}$? (b) Time for $99\%$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$k$ first.

</details>

<details><summary>✅ <b>Solution</b></summary>

$k=\dfrac{\ln(1/0.7)}{40}=\dfrac{0.357}{40}=8.92\times10^{-3}\ \mathrm{min^{-1}}$.

**(a)** $\dfrac{0.693}{0.00892}=\mathbf{78}$ **min**. **(b)** $\dfrac{4.605}{0.00892}=\mathbf{516}$ **min**.

**🔍 Test.** $6.64\cdot77.7=516$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [A3](./02-solved-numericals.md#a3) · [P8](./03-practice.md#p8) · [P20](./03-practice.md#p20) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** And the other orders?

---

<a id="3-three-races"></a>
## 🤿 4. Three races

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** first order: half-lives are equal.<br>
**The next question:** how do you recognise the order from the clock?

🎬 All three need ten minutes for the first half. Then they go different ways.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Three races">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Zero, first and second order">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Zero:** $[A]=[A]_0-kt$: a straight line. $t_{1/2}=\dfrac{[A]_0}{2k}$. All over at $\dfrac{[A]_0}k$.

**Step 2.** **First:** $\ln[A]=\ln[A]_0-kt$. $t_{1/2}=\dfrac{0.693}k$.

**Step 3.** **Second:** $\dfrac1{[A]}=\dfrac1{[A]_0}+kt$. $t_{1/2}=\dfrac1{k[A]_0}$.

**Step 4.** In general: $t_{1/2}\propto[A]_0^{\thinspace1-n}$.

**Step 5.** So: half-lives get **shorter** (zero), stay **equal** (first), get **longer** (second).

**⭐ Result.** $t_{1/2}\propto[A]_0^{\thinspace1-n}$

**📎 Also useful.**

Start $1$ M, first half-life $10$ min for each. What is left?

| Time | Zero order | First order | Second order |
|---|---|---|---|
| $10$ | $0.50$ | $0.50$ | $0.50$ |
| $20$ | $0$ | $0.25$ | $0.33$ |
| $30$ | $0$ | $0.125$ | $0.25$ |
| $90$ | $0$ | $0.002$ | $0.10$ |

- Zero order happens when a surface is full: ammonia on hot platinum, a candle, alcohol in the blood.
- **Which graph is a straight line?** $[A]$ against $t$: zero. $\ln[A]$: first. $\dfrac1{[A]}$: second.

</details>

> 🟡 **Key idea:** Ask the half-life: shorter, equal, longer = zero, first, second.

> 🟢 **Tip:** Two half-lives: $n=1+\dfrac{\log(t_1/t_2)}{\log(a_2/a_1)}$.

> 🔴 **Careful:** Second order A + A: check whether the rate means $-\dfrac{d[A]}{dt}$ or half of it: $k$ or $2k$.



### ✋ Your turn

Start with half as much: the half-life doubles. Order?

<details><summary>💡 Hint</summary>

$t\propto a^{1-n}$.

</details>

<details><summary>✅ Answer</summary>

**Second**.

</details>

### 🎓 Exam level

Half-life $200$ s with $0.10$ M, $50$ s with $0.40$ M. Order, $k$, and the time until $90\%$ of $0.10$ M are gone?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Compare, then $\dfrac1{[A]}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

Four times as much, a quarter of the time: **second**. $k=\dfrac1{200\cdot0.10}=\mathbf{0.050}$ **L mol⁻¹ s⁻¹**.

$\dfrac1{0.01}-\dfrac1{0.1}=90=0.05\thinspace t$: $t=\mathbf{1800}$ **s**.

**🔍 Test.** $9$ half-lives; first order would need only $3.3$. Second order gets tired. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B11](./02-solved-numericals.md#b11) · [M3](./02-solved-numericals.md#m3) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [A4](./02-solved-numericals.md#a4) · [A8](./02-solved-numericals.md#a8) · [P7](./03-practice.md#p7) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P19](./03-practice.md#p19) · [P22](./03-practice.md#p22) · [P30](./03-practice.md#p30) · [P33](./03-practice.md#p33) · [P35](./03-practice.md#p35) · [JM5](./06-iit-jee.md#jm5) · [JA2](./06-iit-jee.md#ja2) · [JA5](./06-iit-jee.md#ja5) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Nobody can count molecules. What do you really measure?

---

<a id="5-table-for-gases"></a>
## 🤿 5. What the gauge tells

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $\ln\dfrac{[A]_0}{[A]}=kt$.<br>
**The next question:** how do you get $[A]$ from a total pressure or a titration?

🎬 Two become five: the column grows. The height alone tells how much blue is left.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: The pressure tells it">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Total pressure and titration">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Write a table: start, time $t$, end.

**Step 2.** $\mathrm{A\to B+C}$: total $p=p_0+x$, so $p_A=p_0-x=2p_0-p$.

**Step 3.** Then first order with $\dfrac{p_0}{p_A}$.

**Step 4.** General: everything that grows evenly with $x$ works: pressure, volume of gas, angle of light, titration: $\dfrac{[A]_0}{[A]}=\dfrac{V_\infty-V_0}{V_\infty-V_t}$.

**Step 5.** **Pseudo first order:** one partner in huge excess (water) stays constant and hides in $k$.

**⭐ Result.** $k=\dfrac1t\ln\dfrac{p_\infty-p_0}{p_\infty-p_t}$

**📎 Also useful.**

$\mathrm{2N_2O_5\to4NO_2+O_2}$

| | $\mathrm{N_2O_5}$ | $\mathrm{NO_2}$ | $\mathrm{O_2}$ | total |
|---|---|---|---|---|
| start | $p_0$ | $0$ | $0$ | $p_0$ |
| time $t$ | $p_0-2x$ | $4x$ | $x$ | $p_0+3x$ |
| end | $0$ | $2p_0$ | $\frac{p_0}2$ | $2.5p_0$ |

- Ester + water (acid helps): titrate with lye. $V_0$: only the helper acid.
- Cane sugar: the plane of light turns from right to left: **inversion**.
- H$_2$O$_2$ + permanganate: volume $\propto$ what is **left**: simply $\dfrac{V_0}{V_t}$.

</details>

> 🟡 **Key idea:** (end − start) over (end − now): the same formula for every gauge.

> 🟢 **Tip:** Does the gauge show what is left, or what has appeared? Decide first.

> 🔴 **Careful:** Never put the total pressure in for $p_A$.



### ✋ Your turn

$\mathrm{A\to B+C}$: $100$ mbar become $150$ in $10$ min. Total after $20$ min?

<details><summary>💡 Hint</summary>

$p_A=50$: one half-life.

</details>

<details><summary>✅ Answer</summary>

$p_A=25$: $\mathbf{175}$ **mbar**.

</details>

### 🎓 Exam level

$\mathrm{2N_2O_5\to4NO_2+O_2}$: $400$ mbar at the start, $700$ mbar after $30$ min. Pressure of each gas? $t_{1/2}$? Total after $60$ min?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$p_0+3x$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$3x=300$, $x=100$: N$_2$O$_5$ $\mathbf{200}$, NO$_2$ $\mathbf{400}$, O$_2$ $\mathbf{100}$ mbar. Half is left: $t_{1/2}=\mathbf{30}$ **min**.

End $1000$. After $60$ min a quarter of the way is missing: $1000-\dfrac{600}4=\mathbf{850}$ **mbar**.

**🔍 Test.** $100+600+150=850$. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [M15](./02-solved-numericals.md#m15) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [P12](./03-practice.md#p12) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P31](./03-practice.md#p31) · [P37](./03-practice.md#p37) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Milk goes sour in the sun, not in the fridge. Why?

---

<a id="4-why-ten-degrees-double-the-r"></a>
## 🤿 6. Over the hill

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $k$ is constant at one temperature.<br>
**The next question:** why do ten degrees double the rate?

🎬 Most roll back. Only who has enough energy gets over. The catalyst digs a lower way.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Over the hill">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Activation energy and Arrhenius">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Molecules must meet, with enough energy and in the right position.

**Step 2.** The hill: **activation energy** $E_a$. Share with enough energy: $e^{-E_a/RT}$.

**Step 3.** **Arrhenius:** $k=A\thinspace e^{-E_a/RT}$.

**Step 4.** Two temperatures: $\ln\dfrac{k_2}{k_1}=\dfrac{E_a}R\left(\dfrac1{T_1}-\dfrac1{T_2}\right)$.

**Step 5.** $\ln k$ against $\dfrac1T$: straight line, slope $-\dfrac{E_a}R$. A large $E_a$: very sensitive to temperature.

**⭐ Result.** $\log\dfrac{k_2}{k_1}=\dfrac{E_a}{2.303R}\cdot\dfrac{T_2-T_1}{T_1T_2}$

**📎 Also useful.**

$E_a=53$ kJ/mol, from $300$ to $310$ K: the mean speed grows by only $1.6\%$. But the share of molecules above the hill grows from $5.9\times10^{-10}$ to $1.2\times10^{-9}$: it **doubles**.

- There and back: $\Delta H=E_{a,\text{there}}-E_{a,\text{back}}$.
- **Catalyst:** lowers the hill for both directions by the same amount. $K$ and $\Delta H$ stay. Gain: $e^{\Delta E_a/RT}$.
- Collision theory: $k=P\thinspace Z\thinspace e^{-E_a/RT}$; $P$: right position. Usually $P\lt1$.
- $T\to\infty$ or $E_a=0$: $k=A$.

</details>

> 🟡 **Key idea:** Heat helps little by speed and very much by the hill.

> 🟢 **Tip:** Rate doubled from $300$ to $310$ K always means about $53$ kJ/mol.

> 🔴 **Careful:** $T$ in kelvin, $E_a$ in joule if $R=8.314$.



### ✋ Your turn

$\ln k$ against $\frac1T$ has the slope $-6000$ K. $E_a$?

<details><summary>💡 Hint</summary>

$\cdot R$.

</details>

<details><summary>✅ Answer</summary>

$6000\cdot8.314=\mathbf{49.9}$ **kJ/mol**.

</details>

### 🎓 Exam level

(a) A rate becomes four times as large from $293$ K to $313$ K. $E_a$? (b) A catalyst lowers a hill by $10$ kJ/mol at $300$ K. How much faster?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two temperatures, then $e^{\Delta E/RT}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $E_a=\dfrac{8.314\cdot1.386}{\frac1{293}-\frac1{313}}=\dfrac{11.53}{2.18\times10^{-4}}=\mathbf{52.9}$ **kJ/mol**.

**(b)** $e^{10000/2494}=e^{4.0}=\mathbf{55}$ **times**.

**🔍 Test.** Twice ten degrees, twice doubled: fits the rule of thumb. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [P13](./03-practice.md#p13) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P38](./03-practice.md#p38) · [P40](./03-practice.md#p40) · [JM9](./06-iit-jee.md#jm9) · [JM10](./06-iit-jee.md#jm10) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** Most reactions climb more than one hill. Which one counts?

---

<a id="mechanism"></a>
## 🤿 7. The slow step decides

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** order comes from the experiment.<br>
**The next question:** why does the equation not tell the order?

🎬 The crowd waits at the gate. Only the gate sets the speed.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: The slow step decides">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Mechanism and catalysis">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Most reactions run in several **steps**. The sum gives the equation.

**Step 2.** The **slowest** step sets the rate (rate-determining step).

**Step 3.** For one single step: order = number of particles that meet.

**Step 4.** If an **intermediate** stands in it, replace it: fast equilibrium before: $K=\dfrac{[\ldots]}{[\ldots]}$.

**Step 5.** Or **steady state**: as much is made as is used up.

**⭐ Result.** rate $=$ rate law of the slow step, without intermediates

**📎 Also useful.**

- **$\mathrm{2NO+O_2\to2NO_2}$** gets **slower** when warm: first $\mathrm{2NO\rightleftharpoons N_2O_2}$ (gives heat), then slowly $+\mathrm{O_2}$. $k=k_2K$, and $K$ falls with $T$.
- **Enzymes:** $r=\dfrac{v_{\max}[S]}{K_m+[S]}$: first order with little substrate, zero order when all enzymes are busy.
- **Chain:** light splits $\mathrm{Cl_2}$, and one photon can make up to a million HCl.
- Catalyst: used in one step, comes back in a later one. Intermediate: made first, then used.

</details>

> 🟡 **Key idea:** A chain of workers is as fast as the slowest worker.

> 🟢 **Tip:** Intermediate or catalyst? Look where it appears first: right side, or left side.

> 🔴 **Careful:** Intermediates never stand in the final rate law.



### ✋ Your turn

$\mathrm{NO_2+NO_2\to NO_3+NO}$ (slow), $\mathrm{NO_3+CO\to NO_2+CO_2}$ (fast). Rate law?

<details><summary>💡 Hint</summary>

The slow step.

</details>

<details><summary>✅ Answer</summary>

$k[\mathrm{NO_2}]^2$: CO does not matter.

</details>

### 🎓 Exam level

$\mathrm{2O_3\to3O_2}$: $\mathrm{O_3\rightleftharpoons O_2+O}$ (fast), $\mathrm{O+O_3\to2O_2}$ (slow). Rate law? What happens if you add oxygen?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Slow step, then replace O.

</details>

<details><summary>✅ <b>Solution</b></summary>

$r=k_2[\mathrm O][\mathrm{O_3}]$, $[\mathrm O]=K\dfrac{[\mathrm{O_3}]}{[\mathrm{O_2}]}$: $r=k\dfrac{[\mathrm{O_3}]^2}{[\mathrm{O_2}]}$.

Orders $2$ and $-1$, total $1$. Oxygen **slows it down**.

**🔍 Test.** More O$_2$ pushes the first step back: less O. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [A2](./02-solved-numericals.md#a2) · [A12](./02-solved-numericals.md#a12) · [A13](./02-solved-numericals.md#a13) · [A14](./02-solved-numericals.md#a14) · [A15](./02-solved-numericals.md#a15) · [P14](./03-practice.md#p14) · [P28](./03-practice.md#p28) · [P42](./03-practice.md#p42) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** What if the crowd has two gates, or a way back?

---

<a id="two-roads"></a>
## 🤿 8. Two exits, a row, a way back

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $r=k[A]$ for each step.<br>
**The next question:** how much of which product, and when?

🎬 B is made and eaten. At its top both are equally fast.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: A becomes B becomes C">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Parallel, consecutive and reversible reactions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Two exits** (B and C from A): $k=k_1+k_2$. Product ratio $k_1:k_2$, at any time.

**Step 2.** Half-life: $\dfrac{0.693}{k_1+k_2}$.

**Step 3.** **In a row** A → B → C: B has a top at $t=\dfrac{\ln(k_1/k_2)}{k_1-k_2}$.

**Step 4.** **There and back:** at equilibrium $k_f[A]=k_b[B]$: $K=\dfrac{k_f}{k_b}$.

**Step 5.** The way to the equilibrium is first order with $k_f+k_b$.

**⭐ Result.** exits: $k=k_1+k_2$, $\quad$ back: $K=\dfrac{k_f}{k_b}$

**📎 Also useful.**

- **Choose by temperature:** heat helps the road with the **higher** hill. Want the other product? Cool.
- Measured barrier with two exits: $E_a=\dfrac{k_1E_1+k_2E_2}{k_1+k_2}$.
- $[A]+[B]+[C]$ stays constant if one always gives one.

</details>

> 🟡 **Key idea:** Chances add: who has two doors leaves faster.

> 🟢 **Tip:** Share of B: $\dfrac{k_1}{k_1+k_2}$.

> 🔴 **Careful:** Coefficients: $\mathrm{A\to2C}$ gives twice as much C.



### ✋ Your turn

$k_1=0.03$ (to B), $k_2=0.01$ (to C) per min. Share of B? Half-life of A?

<details><summary>💡 Hint</summary>

Add.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{75\%}$, $\dfrac{0.693}{0.04}=\mathbf{17.3}$ **min**.

</details>

### 🎓 Exam level

$\mathrm{A\rightleftharpoons B}$: $k_f=0.02$, $k_b=0.01$ per min, at the start $1.2$ M of A only. (a) Equilibrium? (b) When is half of the way to it done?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$K$, then $k_f+k_b$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $K=2$: A $\mathbf{0.4}$, B $\mathbf{0.8}$ M. **(b)** $\dfrac{0.693}{0.03}=\mathbf{23}$ **min** (B $=0.4$ M).

**🔍 Test.** $0.02\cdot0.4=0.01\cdot0.8$: there and back equally fast. Right.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A9](./02-solved-numericals.md#a9) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [P29](./03-practice.md#p29) · [P32](./03-practice.md#p32) · [P34](./03-practice.md#p34) · [P36](./03-practice.md#p36) · [P39](./03-practice.md#p39) · [P41](./03-practice.md#p41) · [P43](./03-practice.md#p43) · [JM6](./06-iit-jee.md#jm6) · [JM8](./06-iit-jee.md#jm8)

⬇️ **Why go deeper?** The best clock of nature is a first-order reaction.

---

<a id="7-radioactive-dating"></a>
## 🤿 9. Clocks of wood, rock and sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** first order, $t_{1/2}$.<br>
**The next question:** how old is a mammoth, and how old is the solar system?

🎬 The curve of carbon-14. Whoever measures the share can read the year.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The clock in the wood">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Radioactive dating">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Every decay is first order. No temperature and no chemistry changes $k$.

**Step 2.** Living things take in carbon-14 all the time. Death starts the clock.

**Step 3.** $t=\dfrac{t_{1/2}}{0.693}\ln\dfrac{N_0}N$.

**Step 4.** Carbon-14: $5730$ years, good up to about $50\thinspace000$ years.

**Step 5.** Rocks: uranium becomes lead: $\dfrac{N_0}N=1+\dfrac{\text{lead}}{\text{uranium}}$ (in atoms).

**⭐ Result.** $t=\dfrac{t_{1/2}}{0.693}\ln\dfrac{N_0}N$

**📎 Also useful.**

<a id="8-kinetics-in-the-sky"></a>

**Kinetics in the sky**

- **Ozone layer:** one Cl atom destroys thousands of $\mathrm{O_3}$: $\mathrm{Cl+O_3\to ClO+O_2}$, $\mathrm{ClO+O\to Cl+O_2}$. Cl comes back: a catalyst.
- **Cold clouds between the stars** ($10$ K): with $E_a=10$ kJ/mol the factor is $e^{-120}$, nothing happens. What does react there has $E_a\approx0$, or happens on dust grains.
- **Voyager** lives on the decay of plutonium-238 ($87.7$ years). After $49$ years $68\%$ of the heat is left.
- **Age of meteorites:** $4.57$ billion years, from uranium that became lead.

</details>

> 🟡 **Key idea:** A decay is the only clock that nobody can stop or wind up.

> 🟢 **Tip:** First count half-lives roughly, then calculate.

> 🔴 **Careful:** Lead **atoms**, not grams: divide the masses by $206$ and $238$.



### ✋ Your turn

A piece of wood has a quarter of its carbon-14. Age?

<details><summary>💡 Hint</summary>

Two half-lives.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{11\thinspace460}$ **years**.

</details>

### 🎓 Exam level

(a) Wood with $80\%$ of the activity of a living tree: age? (b) In a meteorite there are $1.03$ lead-206 atoms for each uranium-238 atom ($4.47$ billion years). Age?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac{N_0}N$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{5730}{0.693}\ln1.25=\mathbf{1845}$ **years**.

**(b)** $\dfrac{N_0}N=2.03$: $\dfrac{4.47}{0.693}\ln2.03=\mathbf{4.57}$ **billion years**.

**🔍 Test.** A little more than one half-life. Right: that is the age of the solar system.

</details>

🎯 **More of this kind:** [P9](./03-practice.md#p9) · [P21](./03-practice.md#p21)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The amount decides | 1, 2, 3, 4, 5, 9 | The order tells how the rate follows the amount, and how the half-lives go on. |
| The hill decides | 6 | Only molecules with enough energy get over: temperature and catalyst. |
| The way decides | 7, 8 | The slow step sets the speed; exits add, a way back gives an equilibrium. |

### 🏁 The last dive

A gas falls apart: $\mathrm{A(g)\to2B(g)+C(g)}$, first order. At $500$ K the vessel starts with $200$ mbar of A. After $20$ min it shows $500$ mbar. (a) Pressure of A? (b) $t_{1/2}$ and $k$? (c) Total after $30$ min, and at the end? (d) At $510$ K the half-life is $5$ min. $E_a$? (e) A catalyst lowers the hill by $20$ kJ/mol. Half-life at $500$ K? (f) Does it change the final pressure?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Table with $p_0+2x$ (depth 5).
2. Count half-lives (depth 3).
3. Two temperatures (depth 6).
4. $e^{\Delta E/RT}$ (depth 6).
5. What does a catalyst never change?

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $200+2x=500$: $x=150$: $\mathbf{50}$ **mbar**.

**(b)** A quarter is left: two half-lives: $\mathbf{10}$ **min**, $k=\mathbf{0.0693}$ **min⁻¹**.

**(c)** A $=25$, $x=175$: $\mathbf{550}$ **mbar**; end: $\mathbf{600}$ **mbar**.

**(d)** $k$ doubled: $E_a=\dfrac{8.314\cdot0.693}{\frac1{500}-\frac1{510}}=\mathbf{147}$ **kJ/mol**.

**(e)** $e^{20000/4157}=e^{4.81}=123$: $\dfrac{600}{123}=\mathbf{4.9}$ **s**.

**(f)** **No.** It only gets there sooner.

**🔍 Does it make sense?** One A makes three particles: the end is three times the start ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The clockmaker's apprentice](https://namansinghpatel.github.io/JEE-Forge/play/chemical-kinetics.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Share left** or share gone?
- **Order** from half-life or unit checked?
- **Kelvin** and **joule**?
- **Coefficient** in the rate?
- **$p_A$**, not the total pressure?

</details>

> 🟢 **Tip:** First order: estimate with half-lives ($\frac12,\frac14,\frac18$). Your result must lie between two of them.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Divide the rate by the coefficient.
> - [ ] Order from the experiment, not from the equation.
> - [ ] $k$ or $2k$? Read the definition of the rate.
> - [ ] Pressure: A left, not the total pressure.
> - [ ] $T$ in kelvin, $E_a$ in joule.
> - [ ] $R$ belongs in the two-temperature formula.
> - [ ] A catalyst does not change $K$ or $\Delta H$.
> - [ ] Intermediates do not belong in the final rate law.
> - [ ] Zero order: after $\frac{[A]_0}k$ all is over.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
