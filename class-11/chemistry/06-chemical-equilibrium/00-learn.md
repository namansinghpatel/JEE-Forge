# Chemical Equilibrium — Learn It Step by Step

> **Start here if the chapter is new for you.** From "why does the reaction stop half-way?" to pressures, solids, argon and temperature.
> You need only: moles, concentration in mol/L, $pV=nRT$ with $R=0.0831$ L bar/(mol K), and a quadratic equation.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [It never stops: it only looks so](#l1) 🎬
2. [One number for every mixture](#l2)
3. [With pressures instead of concentrations](#l3)
4. [Rewrite the equation, and K changes](#l4)
5. [Q: which way now?](#l5) 🎬
6. [The table that solves everything](#l6)
7. [Which part breaks up?](#l7)
8. [Push it, and it gives way](#l8) 🎬
9. [Heat, and the helper that does not shift](#l9) 🎬
10. [Solids stay out](#l10) 🎬
11. [Argon: does a stranger matter?](#l11) 🎬
12. [K, energy and temperature](#l12)
13. [Weighing the gas, and two balances at once](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. It never stops: it only looks so

![1. It never stops: it only looks so](./assets/learn/l1.webp)

🎬 **Moving picture.** Molecules change from red to blue and back. After a while as many go as come. The numbers stay, the movement does not.

![Moving picture: dance](./assets/anim/dance.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A shop at noon: every minute ten people go in and ten come out. The number inside stays the same. Is nothing happening? Very much is happening! A chemical balance is just like this.


**🤔 Think**

1. At first there is only A. It turns into B with the rate $k_f[\mathrm A]$. The rate falls, because A gets less.
2. B appears and turns back: rate $k_b[\mathrm B]$. This rate grows.
3. At some moment both rates are **equal**. From now on the amounts stay, but both reactions go on. It is a **dynamic** balance.
4. $k_f[\mathrm A]=k_b[\mathrm B]$ gives $\frac{[\mathrm B]}{[\mathrm A]}=\frac{k_f}{k_b}$: a fixed number, $K$.
5. It works only in a **closed** vessel, and you reach the same point from both sides.

**⭐ Result**

$$\boxed{\text{rate forward}=\text{rate backward}\qquad K=\frac{k_f}{k_b}}$$

**🔍 Test it**

Put radioactive B into a mixture at balance: after some time A is radioactive, too. So it does go back. Correct.

**⚠️ A common wrong idea**

"At equilibrium the amounts are **equal**." The **rates** are equal. The amounts may be $1:1000$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A closed bottle of soda water stands still for years. What happens at its surface all the time?

*Answer:* $\mathrm{CO_2}$ leaves the water and goes back into it, equally fast.

**Step 1 (easy).** $\mathrm{A\rightleftharpoons B}$ with $k_f=0.06$ and $k_b=0.02$ (per minute). Find $K$.

*Answer:* $\mathbf3$.

**Step 2 (medium).** The same reaction begins with $1$ M of A. Which concentrations are reached?

*Answer:* $\frac x{1-x}=3$: B $\mathbf{0.75}$ **M**, A $\mathbf{0.25}$ **M**.

**Step 3 (hard).** Compare the forward rate at the start with that at the balance. What is the backward rate there?

*Answer:* Start $0.06\cdot1=0.06$. Balance $0.06\cdot0.25=\mathbf{0.015}$ M/min: a quarter. Backward $0.02\cdot0.75=\mathbf{0.015}$: equal.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--from-rate-constants) · [P12](./03-practice.md#p12--backward-rate-constant) · [P13](./03-practice.md#p13--still-moving) · [P15](./03-practice.md#p15--soda-bottle)

---

<a id="l2"></a>
## 2. One number for every mixture

![2. One number for every mixture](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Start with much hydrogen, or with much iodine, or only with HI. The final amounts are quite different each time. But one certain fraction of them comes out the same, always. Somebody had to find it.


**🤔 Think**

1. Products above, reactants below. The numbers of the equation become **powers**.
2. $a\mathrm A+b\mathrm B\rightleftharpoons c\mathrm C+d\mathrm D$: $K_c=\frac{[\mathrm C]^c[\mathrm D]^d}{[\mathrm A]^a[\mathrm B]^b}$. Put in only the amounts **at balance**.
3. Divide moles by **litres** first.
4. Large $K$: nearly everything becomes product. Tiny $K$: hardly anything.
5. $K$ changes only with **temperature**. Not with amounts, pressure or a catalyst.

**⭐ Result**

$$\boxed{K_c=\frac{[\mathrm C]^c[\mathrm D]^d}{[\mathrm A]^a[\mathrm B]^b}\quad\text{(at balance)}}$$

**🔍 Test it**

$\mathrm{H_2+I_2\rightleftharpoons2HI}$: ($0.2$, $0.2$, $1.4$) gives $\frac{1.96}{0.04}=49$. ($0.1$, $0.4$, $1.4$) also $49$. Correct.

**⚠️ A common wrong idea**

"A large $K$ means a fast reaction." It says **how far**, not how fast. Hydrogen and oxygen have an enormous $K$ and wait for a spark.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You add more hydrogen. $K$ stays the same. So does anything change?

*Answer:* Yes: the amounts shift until the fraction again has the old value. The fraction stays, the parts change.

**Step 1 (easy).** Write $K_c$ for $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$. Which unit does it have?

*Answer:* $\frac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}][\mathrm{H_2}]^3}$: $\mathbf{M^{-2}}$.

**Step 2 (medium).** At balance: $\mathrm{N_2}$ $0.5$, $\mathrm{H_2}$ $0.2$, $\mathrm{NH_3}$ $0.1$ M. Find $K_c$.

*Answer:* $\frac{0.01}{0.5\cdot0.008}=\mathbf{2.5}\ \mathrm{M^{-2}}$.

**Step 3 (hard).** In a vessel of $2$ L there are at balance $0.4$ mol $\mathrm{PCl_5}$, $0.2$ mol $\mathrm{PCl_3}$, $0.2$ mol $\mathrm{Cl_2}$. Find $K_c$. What mistake comes from forgetting the volume?

*Answer:* $\frac{0.1\cdot0.1}{0.2}=\mathbf{0.05}$ **M**. Without the litres: $0.1$: twice too much.

For $\mathrm{H_2+I_2\rightleftharpoons2HI}$ the volume would cancel.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--writing-the-constant) · [B2](./02-solved-numericals.md#b2--finding-the-constant) · [P1](./03-practice.md#p1--with-pressures) · [P2](./03-practice.md#p2--hydrogen-iodide) · [P6](./03-practice.md#p6--a-very-small-constant)

---

<a id="l3"></a>
## 3. With pressures instead of concentrations

![3. With pressures instead of concentrations](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

For gases a pressure gauge is easier to read than a concentration. Pressure and concentration are nearly the same thing: more molecules per litre, more pressure. Only the factor $RT$ stands between them.


**🤔 Think**

1. For each gas: $p=\frac nVRT=[\mathrm X]\cdot RT$.
2. Put this into $K_p$: each concentration brings one factor $RT$. Above $c+d$ of them, below $a+b$.
3. What remains: $(RT)^{\Delta n_g}$ with $\Delta n_g$ = gas above − gas below.
4. $R$ must fit the pressure: bar: $0.0831$. atm: $0.0821$.

**⭐ Result**

$$\boxed{K_p=K_c(RT)^{\Delta n_g}}$$

**🔍 Test it**

$\Delta n_g=0$ (HI): $K_p=K_c$. No units, nothing to convert. Correct.

**⚠️ A common wrong idea**

Counting **solids** in $\Delta n_g$. $\mathrm{C(s)+CO_2\rightleftharpoons2CO}$: $\Delta n_g=2-1=1$, not $0$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** At which temperature is $K_p=K_c$ even for $\Delta n_g\ne0$ (in bar and mol/L)?

*Answer:* When $RT=1$: $T=\frac1{0.0831}=12$ K. For real reactions never.

**Step 1 (easy).** For which is $K_p=K_c$: (a) $\mathrm{N_2+O_2\rightleftharpoons2NO}$, (b) $\mathrm{PCl_5\rightleftharpoons PCl_3+Cl_2}$, (c) $\mathrm{CO+H_2O(g)\rightleftharpoons CO_2+H_2}$?

*Answer:* **(a) and (c)**. For (b) $K_p=K_c\cdot RT$.

**Step 2 (medium).** $\mathrm{2SO_2+O_2\rightleftharpoons2SO_3}$ has $K_c=280\ \mathrm{M^{-1}}$ at $1000$ K. Find $K_p$.

*Answer:* $\Delta n_g=-1$: $\frac{280}{83.1}=\mathbf{3.4}\ \mathrm{bar^{-1}}$.

**Step 3 (hard).** $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$: $K_c=0.060\ \mathrm{M^{-2}}$ at $500$ K. Find $K_p$.

*Answer:* $RT=41.55$. $\frac{0.060}{41.55^2}=\mathbf{3.5\cdot10^{-5}}\ \mathrm{bar^{-2}}$. A small number, but the same balance.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--counting-gas-moles) · [B4](./02-solved-numericals.md#b4--from-one-constant-to-the-other) · [M5](./02-solved-numericals.md#m5--big-powers-of-rt) · [P5](./03-practice.md#p5--equal-constants) · [P17](./03-practice.md#p17--nitrosyl-chloride)

---

<a id="l4"></a>
## 4. Rewrite the equation, and K changes

![4. Rewrite the equation, and K changes](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Is $K$ of ammonia $64$ or $\frac18$? Both can be right! $K$ belongs to **one written equation**. Turn it round or halve it, and you get another number for the same mixture.


**🤔 Think**

1. Turn round: above and below change places: $\frac1K$.
2. Double: all powers double: $K^2$. Halve: $\sqrt K$.
3. Add two equations: multiply their fractions: $K_1K_2$. What cancels in the sum, cancels in the fraction.
4. Compare with $\Delta G^\circ$ or $\Delta H$: there you change the sign, multiply, add. $K$ is one step higher, because $\ln K$ is what adds up.

**⭐ Result**

$$\boxed{\text{reverse: }\frac1K\qquad\times n:\ K^n\qquad\text{add: }K_1K_2}$$

**🔍 Test it**

Equation plus its reverse: nothing happens: $K\cdot\frac1K=1$. Correct.

**⚠️ A common wrong idea**

"Doubling the equation doubles $K$." It **squares** it.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Does the real mixture in the vessel change when you write the equation doubled?

*Answer:* No. Only your description changes. The amounts are the same.

**Step 1 (easy).** $\mathrm{2A\rightleftharpoons B}$ has $K=64$. Find $K$ of $\mathrm{\frac12B\rightleftharpoons A}$.

*Answer:* Reverse and halve: $\sqrt{\frac1{64}}=\mathbf{\frac18}$.

**Step 2 (medium).** $\mathrm{SO_2+\frac12O_2\rightleftharpoons SO_3}$: $K_1=20$. $\mathrm{NO_2\rightleftharpoons NO+\frac12O_2}$: $K_2=0.012$. Find $K$ of $\mathrm{SO_2+NO_2\rightleftharpoons SO_3+NO}$.

*Answer:* Sum: $20\cdot0.012=\mathbf{0.24}$.

**Step 3 (hard).** Suppose $\mathrm{N_2+O_2\rightleftharpoons2NO}$ has $K_a=4\cdot10^{-4}$ and $\mathrm{N_2+2O_2\rightleftharpoons2NO_2}$ has $K_b=1.6\cdot10^{-3}$. Find $K$ of $\mathrm{NO+\frac12O_2\rightleftharpoons NO_2}$.

*Answer:* Second minus first: $\mathrm{2NO+O_2\rightleftharpoons2NO_2}$: $\frac{K_b}{K_a}=4$. Half of it: $\sqrt4=\mathbf2$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--turn-it-round-halve-it) · [B6](./02-solved-numericals.md#b6--adding-reactions) · [M6](./02-solved-numericals.md#m6--other-ways-to-write-it) · [A9](./02-solved-numericals.md#a9--matching-ratio-of-the-constants) · [A14](./02-solved-numericals.md#a14--a-constant-from-two-others) · [P3](./03-practice.md#p3--the-reverse-reaction) · [P4](./03-practice.md#p4--for-one-hi) · [P18](./03-practice.md#p18--turning-the-brown-gas-round) · [P34](./03-practice.md#p34--what-changes-the-number)

---

<a id="l5"></a>
## 5. Q: which way now?

![5. Q: which way now?](./assets/learn/l5.webp)

🎬 **Moving picture.** Q is the fraction at this moment. Below K the reaction runs forward, above K it runs back. It rests when Q reaches K.

![Moving picture: qslide](./assets/anim/qslide.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You mix some of everything. In which direction will it run? Calculate the same fraction with the amounts of **now**. Compare with $K$. It is like a thermometer compared with the wanted temperature.


**🤔 Think**

1. $Q$: the same fraction as $K$, but at **any** moment.
2. $Q\lt K$: too few products: **forward**.
3. $Q\gt K$: too many products: **backward**.
4. $Q=K$: rest.
5. Use $Q$ whenever something is given on **both** sides, or when something was disturbed. Then you know the sign of $x$.

**⭐ Result**

$$\boxed{Q\lt K:\ \text{forward}\qquad Q\gt K:\ \text{backward}\qquad Q=K:\ \text{balance}}$$

**🔍 Test it**

Only reactants: $Q=0$: forward. Only products: $Q=\infty$: backward. Correct.

**⚠️ A common wrong idea**

"There is more product than reactant, so it must go back." Compare the **fraction** with $K$, not the amounts with each other.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What is $Q$ immediately after you double the volume of $\mathrm{A\rightleftharpoons B+C}$ at balance?

*Answer:* All concentrations are halved: $Q=\frac{\frac14}{\frac12}K=\frac K2$: forward.

**Step 1 (easy).** $\mathrm{H_2+I_2\rightleftharpoons2HI}$, $K=49$. Now there are $0.1$, $0.1$ and $0.5$ M. Which way?

*Answer:* $Q=\frac{0.25}{0.01}=25\lt49$: **forward**.

**Step 2 (medium).** $\mathrm{N_2O_4\rightleftharpoons2NO_2}$, $K_p=0.15$ bar. Now $p(\mathrm{N_2O_4})=1.0$ and $p(\mathrm{NO_2})=0.50$ bar. Which way?

*Answer:* $Q=\frac{0.25}1=0.25\gt0.15$: **backward**.

**Step 3 (hard).** $\mathrm{A\rightleftharpoons B+C}$ is at balance with $0.2$, $0.1$, $0.1$ M. The volume is suddenly halved. Find the new concentrations.

*Answer:* $K=0.05$. Now $0.4$, $0.2$, $0.2$: $Q=0.1$: backward by $x$: $\frac{(0.2-x)^2}{0.4+x}=0.05$.

$x^2-0.45x+0.02=0$: $x=0.05$. New: $\mathbf{0.45}$, $\mathbf{0.15}$, $\mathbf{0.15}$ **M**.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--which-way) · [P7](./03-practice.md#p7--direction) · [P35](./03-practice.md#p35--matching-which-way) · [P43](./03-practice.md#p43--iron-from-its-oxide) · [A7](./02-solved-numericals.md#a7--which-way-at-these-pressures)

---

<a id="l6"></a>
## 6. The table that solves everything

![6. The table that solves everything](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Three lines are enough for nearly every problem: what was there, what changed, what is there now. The change follows the recipe of the equation. Only one unknown remains: $x$.


**🤔 Think**

1. **Start**, **change**, **balance**: three rows, one column for each substance.
2. The changes have the ratio of the coefficients: $-x$, $-3x$, $+2x$. The sign comes from $Q$.
3. Put the last row into $K$.
4. **Is it a full square?** Take the root on both sides. No quadratic.
5. **Is** $K$ **tiny?** Neglect $x$ beside large numbers, and test at the end ($x$ below about $5\thinspace\%$).
6. Otherwise the quadratic. Only the solution that leaves nothing negative counts.

**⭐ Result**

$$\boxed{\text{start}\to\text{change }(\text{ratio of coefficients})\to\text{balance}\to K}$$

**🔍 Test it**

Put your answer back into $K$. This test takes ten seconds and finds nearly every mistake. Correct.

**⚠️ A common wrong idea**

Using $x$ for everything. In $\mathrm{H_2+I_2\rightleftharpoons2HI}$ HI changes by $2x$, not by $x$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** In which row may you use the ratio of the coefficients, and in which not?

*Answer:* Only in the row "change". What was there at the start is quite free.

**Step 1 (easy).** $1$ M $\mathrm{H_2}$ and $1$ M $\mathrm{I_2}$, $K=49$. Find [HI].

*Answer:* $\frac{2x}{1-x}=7$: $x=0.778$: $[\mathrm{HI}]=\mathbf{1.56}$ **M**.

**Step 2 (medium).** $0.5$ M $\mathrm{PCl_5}$, $K_c=0.025$ M. How much $\mathrm{Cl_2}$ forms?

*Answer:* $\frac{x^2}{0.5-x}=0.025$: $x^2+0.025x-0.0125=0$: $x=\frac{-0.025+0.225}2=\mathbf{0.10}$ **M**.

**Step 3 (hard).** $1$ mol $\mathrm{H_2}$, $1$ mol $\mathrm{I_2}$ and $2$ mol HI are put into $1$ L ($K=49$). Find all amounts.

*Answer:* $Q=4\lt49$: forward. $\frac{2+2x}{1-x}=7$: $x=\frac59$.

$\mathrm{H_2}$, $\mathrm{I_2}$: $\mathbf{0.44}$ **M** each. HI: $\mathbf{3.11}$ **M**. Test: $\left(\frac{3.11}{0.444}\right)^2=49$. Correct.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--first-ice-table) · [M4](./02-solved-numericals.md#m4--water-gas-shift) · [M11](./02-solved-numericals.md#m11--starting-from-the-product) · [P11](./03-practice.md#p11--moles-of-product) · [P16](./03-practice.md#p16--equal-starting-amounts) · [P19](./03-practice.md#p19--a-quadratic) · [P29](./03-practice.md#p29--ester) · [P41](./03-practice.md#p41--ozone) · [P42](./03-practice.md#p42--unequal-amounts) · [A2](./02-solved-numericals.md#a2--more-product-is-added) · [A8](./02-solved-numericals.md#a8--more-ammonia) · [A12](./02-solved-numericals.md#a12--ammonia-at-low-yield)

---

<a id="l7"></a>
## 7. Which part breaks up?

![7. Which part breaks up?](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A gas breaks into two pieces. The gauge rises, because there are more molecules. From the pressure alone you can read which part $\alpha$ has broken.


**🤔 Think**

1. Begin with $1$ mol. Broken: $\alpha$. $\mathrm{A\rightleftharpoons B+C}$: $1-\alpha$, $\alpha$, $\alpha$. Sum $1+\alpha$.
2. Partial pressure = share of the moles × total pressure $P$.
3. $K_p=\frac{\left(\frac{\alpha P}{1+\alpha}\right)^2}{\frac{(1-\alpha)P}{1+\alpha}}=\frac{\alpha^2P}{1-\alpha^2}$.
4. $\mathrm{A\rightleftharpoons2B}$: in the same way $\frac{4\alpha^2P}{1-\alpha^2}$.
5. $K_p$ is fixed. So a lower $P$ gives a larger $\alpha$: thin gas breaks up more.

**⭐ Result**

$$\boxed{\mathrm{A\rightleftharpoons B+C}:\ K_p=\frac{\alpha^2P}{1-\alpha^2}\qquad\mathrm{A\rightleftharpoons2B}:\ K_p=\frac{4\alpha^2P}{1-\alpha^2}}$$

**🔍 Test it**

Small $\alpha$: $\alpha\approx\sqrt{\frac{K_p}P}$: four times the pressure, half the part. As Le Chatelier says. Correct.

**⚠️ A common wrong idea**

Forgetting that the total number of moles has changed: dividing by $1$ instead of $1+\alpha$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\mathrm{2HI\rightleftharpoons H_2+I_2}$: does the pressure tell you $\alpha$?

*Answer:* No. The number of molecules stays the same. Here you must measure the colour of iodine, for example.

**Step 1 (easy).** $\mathrm{PCl_5}$ is broken to $20\thinspace\%$. Which share of all molecules is $\mathrm{Cl_2}$?

*Answer:* $\frac{0.2}{1.2}=\mathbf{\frac16}$.

**Step 2 (medium).** $\mathrm{PCl_5}$ is broken to $50\thinspace\%$ at $2$ bar. Find $K_p$. At which pressure are only $25\thinspace\%$ broken?

*Answer:* $\frac{0.25\cdot2}{0.75}=\mathbf{0.667}$ **bar**. $P=0.667\cdot\frac{1-0.0625}{0.0625}=\mathbf{10}$ **bar**.

**Step 3 (hard).** $\mathrm{N_2O_4}$ is broken to $20\thinspace\%$ at $1$ bar. Find $K_p$ and $\alpha$ at $0.1$ bar.

*Answer:* $K_p=\frac{4\cdot0.04}{0.96}=\mathbf{0.167}$ **bar**.

$\alpha^2=\frac{K_p}{4P+K_p}=\frac{0.167}{0.567}=0.294$: $\alpha=\mathbf{0.54}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--degree-of-dissociation) · [B11](./02-solved-numericals.md#b11--partial-pressures) · [M1](./02-solved-numericals.md#m1--breaking-phosphorus-pentachloride) · [M2](./02-solved-numericals.md#m2--constant-from-the-degree-of-dissociation) · [M3](./02-solved-numericals.md#m3--degree-from-the-constant) · [P21](./03-practice.md#p21--total-pressure-from-the-constant) · [P22](./03-practice.md#p22--three-molecules-of-gas) · [P23](./03-practice.md#p23--hot-carbon) · [P28](./03-practice.md#p28--sulphur-trioxide) · [P32](./03-practice.md#p32--small-degree-of-dissociation) · [P33](./03-practice.md#p33--two-types-compared) · [P36](./03-practice.md#p36--at-half-the-pressure) · [P40](./03-practice.md#p40--atoms-in-thin-gas) · [P45](./03-practice.md#p45--breaking-ammonia) · [A15](./02-solved-numericals.md#a15--lower-pressure-more-breaking)

---

<a id="l8"></a>
## 8. Push it, and it gives way

![8. Push it, and it gives way](./assets/learn/l8.webp)

🎬 **Moving picture.** Brown gas in a syringe is squeezed. First it gets darker. Then it gets a little lighter: pairs form, and the pressure falls again.

![Moving picture: squeeze](./assets/anim/squeeze.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Squeeze the brown gas $\mathrm{NO_2}$: at once it gets darker, because it is denser. But then it gets a little lighter again. The molecules join in pairs, $\mathrm{N_2O_4}$, and so take less room. They give way.


**🤔 Think**

1. **Le Chatelier:** a balance that is disturbed shifts so that the disturbance gets **smaller**.
2. More of a substance: it is used up. Take it away: it is made again.
3. Smaller volume: to the side with **fewer gas** molecules. Equal numbers: no shift.
4. It never cancels the disturbance completely, only a part of it.
5. The safe way to check: calculate $Q$. Le Chatelier is only a short cut for it.

**⭐ Result**

$$\boxed{\text{add: away from it}\qquad\text{take away: towards it}\qquad\text{squeeze: fewer gas molecules}}$$

**🔍 Test it**

$\mathrm{A\rightleftharpoons B+C}$, volume halved: $Q=2K$: backward: fewer molecules. Both ways agree. Correct.

**⚠️ A common wrong idea**

"The shift makes it as light as before." No. In the end it is **darker** than before the squeezing, only lighter than just after it.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Ammonia is taken out of the vessel all the time. Why is this the main trick of the factory?

*Answer:* $Q$ always stays below $K$. So the reaction never comes to rest and goes on forward.

**Step 1 (easy).** In which direction does a larger volume shift: (a) $\mathrm{PCl_5\rightleftharpoons PCl_3+Cl_2}$, (b) $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$, (c) $\mathrm{H_2+I_2\rightleftharpoons2HI}$?

*Answer:* (a) **forward**, (b) **backward**, (c) **not at all**.

**Step 2 (medium).** $\mathrm{Fe^{3+}+SCN^-\rightleftharpoons FeSCN^{2+}}$ (red). What happens to the colour if you add (a) $\mathrm{SCN^-}$, (b) something that binds $\mathrm{Fe^{3+}}$?

*Answer:* (a) **darker red**: forward. (b) **paler**: $\mathrm{Fe^{3+}}$ is taken away, so it goes backward.

**Step 3 (hard).** $\mathrm{N_2O_4\rightleftharpoons2NO_2}$ at balance: $0.40$ and $0.20$ M. The volume is halved. Find the new $[\mathrm{NO_2}]$ and compare the colour with before.

*Answer:* $K=0.10$. Now $0.80$ and $0.40$. $\frac{(0.40-2x)^2}{0.80+x}=0.10$: $4x^2-1.7x+0.08=0$: $x=0.054$.

$[\mathrm{NO_2}]=\mathbf{0.29}$ **M**: more than $0.20$ (**darker**), less than $0.40$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--pressing-the-gas) · [P10](./03-practice.md#p10--taking-product-away) · [P26](./03-practice.md#p26--ammonia-vessel) · [P27](./03-practice.md#p27--lower-pressure-for-the-oxide) · [P37](./03-practice.md#p37--squeezing-the-brown-gas) · [A1](./02-solved-numericals.md#a1--doubling-the-volume)

---

<a id="l9"></a>
## 9. Heat, and the helper that does not shift

![9. Heat, and the helper that does not shift](./assets/learn/l9.webp)

🎬 **Moving picture.** The same brown gas in ice and in hot water. Cold: pale, pairs. Hot: dark, single molecules. Here K itself has changed.

![Moving picture: hotcold](./assets/anim/hotcold.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two closed tubes with the same gas. One lies in ice: nearly colourless. One in hot water: dark brown. Nothing was added or taken away. Only heat.


**🤔 Think**

1. Treat **heat** as a substance. $\mathrm{N_2O_4+heat\rightleftharpoons2NO_2}$.
2. Warmer: heat is added: it runs in the direction that **uses** heat (endothermic). Colder: the other way.
3. All other disturbances change $Q$. Temperature changes $K$ itself.
4. **Catalyst:** makes both directions equally faster. The balance comes **sooner**, but at the same place.
5. Ammonia (exothermic): cold gives more, but too slowly. So one takes a middle temperature, a catalyst and high pressure.

**⭐ Result**

$$\boxed{\text{endothermic: }T\uparrow,\ K\uparrow\qquad\text{exothermic: }T\uparrow,\ K\downarrow\qquad\text{catalyst: }K\text{ stays}}$$

**🔍 Test it**

Ice $\rightleftharpoons$ water needs heat: warmer: more water. And pressure: water needs less room: ice melts under pressure. Known. Correct.

**⚠️ A common wrong idea**

"A catalyst gives more product." In the same **short time** yes. At balance no.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why would it break the laws of nature if a catalyst helped only the forward reaction?

*Answer:* With and without catalyst you would get two different balances. By putting it in and out you could gain energy for ever from nothing.

**Step 1 (easy).** $\mathrm{2SO_2+O_2\rightleftharpoons2SO_3}$, $\Delta H\lt0$. Give three ways to get more $\mathrm{SO_3}$ at balance.

*Answer:* **Colder**, **higher pressure** ($3\to2$ gas molecules), **more** $\mathbf{O_2}$ (or take $\mathrm{SO_3}$ away).

**Step 2 (medium).** $K$ of a reaction is $4$ at $400$ K and $1$ at $500$ K. Exothermic or endothermic? In which direction does the mixture shift on cooling?

*Answer:* $K$ falls on heating: **exothermic**. Cooling: **forward**.

**Step 3 (hard).** Uncatalysed: $k_f=10^{-3}$, $k_b=10^{-5}$ ($\mathrm{A\rightleftharpoons B}$). A catalyst makes $k_f$ $1000$ times larger. Find the new $k_b$, and the part of A that remains.

*Answer:* $K=100$ stays: $k_b=\mathbf{10^{-2}}$. A remains: $\frac1{101}\approx\mathbf{1\thinspace\%}$, with or without it.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--heating) · [B15](./02-solved-numericals.md#b15--catalyst) · [P8](./03-practice.md#p8--ice-and-pressure) · [P9](./03-practice.md#p9--brown-gas-in-hot-water) · [P14](./03-practice.md#p14--what-changes-k)

---

<a id="l10"></a>
## 10. Solids stay out

![10. Solids stay out](./assets/learn/l10.webp)

🎬 **Moving picture.** Limestone gives off carbon dioxide until its pressure reaches K. More limestone: no more pressure.

![Moving picture: lime](./assets/anim/lime.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Heat limestone in a closed vessel: the gauge rises to a certain value and stops there. Now put in ten times as much stone. The gauge does not move!


**🤔 Think**

1. A solid has always the same number of particles per litre of **itself**: its concentration is a constant. It goes into $K$.
2. So write only **gases** (and dissolved things) in $K$.
3. $\mathrm{CaCO_3(s)\rightleftharpoons CaO(s)+CO_2}$: $K_p=p(\mathrm{CO_2})$. Like the vapour pressure of a liquid.
4. Two gases from one solid ($\mathrm{NH_4HS\rightleftharpoons NH_3+H_2S}$): each $\frac P2$: $K_p=\frac{P^2}4$.
5. But some solid must be **left**. Otherwise there is no balance at all.

**⭐ Result**

$$\boxed{\text{one gas: }K_p=P\qquad1:1:\ K_p=\frac{P^2}4\qquad2:1:\ K_p=\frac{4P^3}{27}}$$

(Vessel empty at the start.)

**🔍 Test it**

$2:1$: partial pressures $\frac23P$ and $\frac13P$: $\frac49\cdot\frac13P^3=\frac4{27}P^3$. Correct.

**⚠️ A common wrong idea**

"More solid, more gas." Only the surface grows: it goes **faster**, not farther.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Lime is burnt in open kilns through which air blows. Why does it work there completely?

*Answer:* The $\mathrm{CO_2}$ is carried away. Its pressure never reaches $K_p$. So the stone goes on breaking up.

**Step 1 (easy).** $\mathrm{NH_4HS}$ in an empty vessel gives a total pressure of $0.60$ bar. Find $K_p$.

*Answer:* $0.30\cdot0.30=\mathbf{0.090}\ \mathrm{bar^2}$.

**Step 2 (medium).** At $1000$ K $\mathrm{CaCO_3}$ has $K_p=0.20$ bar. How many moles break up in $10$ L? What if only $0.010$ mol are put in?

*Answer:* $\frac{0.20\cdot10}{83.1}=\mathbf{0.024}$ **mol**.

With $0.010$ mol **all** of it breaks up: $p=\frac{0.010\cdot83.1}{10}=\mathbf{0.083}$ **bar**, no balance.

**Step 3 (hard).** $\mathrm{NH_4HS}$ ($K_p=0.090$) is put into a vessel that holds $0.50$ bar of ammonia. Find the total pressure.

*Answer:* $p(p+0.50)=0.090$: $p=\frac{-0.50+\sqrt{0.61}}2=0.14$ bar.

Total $0.50+2\cdot0.14=\mathbf{0.78}$ **bar**.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--a-solid-in-the-equation) · [M9](./02-solved-numericals.md#m9--a-solid-makes-two-gases) · [M10](./02-solved-numericals.md#m10--the-same-with-ammonia-already-there) · [M15](./02-solved-numericals.md#m15--how-much-limestone-breaks) · [P30](./03-practice.md#p30--too-little-solid) · [A4](./02-solved-numericals.md#a4--ammonium-carbamate) · [A6](./02-solved-numericals.md#a6--when-does-blue-vitriol-lose-water)

---

<a id="l11"></a>
## 11. Argon: does a stranger matter?

![11. Argon: does a stranger matter?](./assets/learn/l11.webp)

🎬 **Moving picture.** Argon is pumped in. Fixed volume: nobody notices. Free piston: the vessel grows, the others get thinner, more breaks up.

![Moving picture: argon](./assets/anim/argon.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You pump argon into the vessel. It reacts with nothing. The gauge rises. Does the balance shift? It depends on one thing only: may the vessel **grow**?


**🤔 Think**

1. **Fixed volume:** the concentrations of the others stay. $Q=K$. **Nothing** happens. The higher total pressure is only argon.
2. **Constant pressure:** the vessel grows. The others get thinner, as if you had enlarged the volume: to the side with **more** gas molecules.
3. So ask always: do the **partial pressures** of the real partners change?

**⭐ Result**

$$\boxed{V\text{ fixed: no shift}\qquad P\text{ fixed: to more gas molecules}}$$

**🔍 Test it**

$\Delta n_g=0$: thinner on both sides equally: no shift in either case. Correct.

**⚠️ A common wrong idea**

"The total pressure rises, so it shifts to fewer molecules." Le Chatelier means the pressure of the **partners**, not of a stranger.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Even a partner can surprise: at constant **pressure** you add $\mathrm{N_2}$ to ammonia at balance, which already holds much $\mathrm{N_2}$. Can it go backward?

*Answer:* Yes. The vessel grows, and $\mathrm{H_2}$ gets thinner; it counts with the third power. If $\mathrm{N_2}$ is more than half of all molecules, this wins: **backward**.

**Step 1 (easy).** $\mathrm{PCl_5\rightleftharpoons PCl_3+Cl_2}$: argon is added at constant volume until the pressure has doubled. What happens to $\alpha$?

*Answer:* **Nothing**: the partial pressures are the same.

**Step 2 (medium).** The same at constant pressure. And for $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$?

*Answer:* $\alpha$ **grows** (more gas molecules on the right). Ammonia: **backward**, less ammonia.

**Step 3 (hard).** $1$ mol $\mathrm{PCl_5}$ has $\alpha=0.50$ at $2$ bar. $1.5$ mol of argon are added at constant pressure. Find the new $\alpha$.

*Answer:* $K_p=0.667$. Moles in all: $2.5+\alpha$. $\frac{\alpha^2\cdot2}{(1-\alpha)(2.5+\alpha)}=0.667$.

$2.667\alpha^2+\alpha-1.667=0$: $\alpha=\mathbf{0.625}$.

</details>

🎯 **More of this kind:** [M8](./02-solved-numericals.md#m8--argon-in-the-vessel) · [A10](./02-solved-numericals.md#a10--adding-a-reactant-going-backward)

---

<a id="l12"></a>
## 12. K, energy and temperature

![12. K, energy and temperature](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Why has each reaction just **this** $K$? Two things decide: how much energy comes out, and how much disorder is won. $K$ is their sum, written as a power.


**🤔 Think**

1. Not at balance: $\Delta G=RT\ln\frac QK$. Negative as long as $Q\lt K$.
2. At standard amounts $Q=1$: $\Delta G^\circ=-RT\ln K$. At $298$ K: $-5.71\log K$ kJ.
3. With $\Delta G^\circ=\Delta H^\circ-T\Delta S^\circ$: $\ln K=-\frac{\Delta H^\circ}{RT}+\frac{\Delta S^\circ}R$.
4. So $\ln K$ over $\frac1T$ is a **straight line** with slope $-\frac{\Delta H^\circ}R$.
5. Two temperatures: subtract: $\Delta S^\circ$ falls out.

**⭐ Result**

$$\boxed{\Delta G^\circ=-RT\ln K\qquad\ln\frac{K_2}{K_1}=\frac{\Delta H^\circ}R\left(\frac1{T_1}-\frac1{T_2}\right)}$$

**🔍 Test it**

Endothermic, $T_2\gt T_1$: right side positive: $K$ grows. As Le Chatelier says. Correct.

**⚠️ A common wrong idea**

Taking $R=0.0831$ here. Energies are in joule: $R=8.314$. And $\Delta H$ from kJ into J.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can you change $K$ at a fixed temperature with any trick?

*Answer:* No. $\Delta H^\circ$, $\Delta S^\circ$ and $T$ fix it. You can only change the amounts.

**Step 1 (easy).** $\Delta G^\circ=-11.4$ kJ/mol at $298$ K. Find $K$.

*Answer:* $\log K=2$: $\mathbf{100}$.

**Step 2 (medium).** $K$ gets three times larger from $300$ to $320$ K. Find $\Delta H^\circ$.

*Answer:* $\frac{8.314\cdot1.099}{\frac1{300}-\frac1{320}}=\frac{9.13}{2.083\cdot10^{-4}}=\mathbf{43.8}$ **kJ/mol**.

**Step 3 (hard).** Ammonia: $K_p=6\cdot10^5$ at $298$ K, $\Delta H^\circ=-92.2$ kJ. Estimate $K_p$ at $500$ K.

*Answer:* $\ln\frac{K_2}{K_1}=-\frac{92\thinspace200}{8.314}\left(\frac1{298}-\frac1{500}\right)=-15.0$. $K_2=6\cdot10^5\cdot3\cdot10^{-7}\approx\mathbf{0.2}$.

(Measured: about $0.04$. $\Delta H^\circ$ itself changes a little over $200$ K. The estimate shows the right trend: a fall by a factor of millions.)

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12--constant-from-gibbs-energy) · [M13](./02-solved-numericals.md#m13--doubling-in-ten-degrees) · [M14](./02-solved-numericals.md#m14--hot-air) · [A13](./02-solved-numericals.md#a13--constant-and-temperature-on-a-line) · [P24](./03-practice.md#p24--gibbs-energy-from-k) · [P25](./03-practice.md#p25--heating-an-exothermic-reaction) · [P38](./03-practice.md#p38--slope-of-a-graph) · [P39](./03-practice.md#p39--where-ammonia-is-even)

---

<a id="l13"></a>
## 13. Weighing the gas, and two balances at once

![13. Weighing the gas, and two balances at once](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Broken molecules are lighter on average. So you can find $\alpha$ with a balance. And if two reactions share one gas in the same vessel, both must be satisfied with the **same** pressure of it.


**🤔 Think**

1. The mass stays, the moles grow by $1+(n-1)\alpha$ ($n$ pieces from one). So the mean molar mass falls by just this factor.
2. With vapour densities, $D$ unbroken, $d$ measured: $\alpha=\frac{D-d}{(n-1)d}$.
3. **Two solids, one common gas X:** $K_1=p_Xp_Y$ and $K_2=p_Xp_Z$. All X comes from both: $p_X=p_Y+p_Z$.
4. Add: $K_1+K_2=p_X(p_Y+p_Z)=p_X^2$.
5. Two steps in one vessel: use $x$ and $y$. Write **one** total amount for the common substance.

**⭐ Result**

$$\boxed{\alpha=\frac{D-d}{(n-1)d}\qquad p_X=\sqrt{K_1+K_2},\quad P=2\sqrt{K_1+K_2}}$$

**🔍 Test it**

Nothing broken: $d=D$: $\alpha=0$. All broken into two: $d=\frac D2$: $\alpha=1$. Correct.

**⚠️ A common wrong idea**

Treating the two solids as if each were alone and adding the pressures. The common gas holds both back: less than the sum.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two solids with a common gas: one has a much larger $K$. What happens to the other?

*Answer:* It is pushed back nearly completely, because the common gas is already there.

**Step 1 (easy).** $\mathrm{N_2O_4}$ ($M=92$) has the measured vapour density $40$. Find $\alpha$.

*Answer:* $D=46$: $\frac{46-40}{40}=\mathbf{0.15}$.

**Step 2 (medium).** $\mathrm{A(s)\rightleftharpoons X+Y}$, $K_1=0.09$. $\mathrm{B(s)\rightleftharpoons X+Z}$, $K_2=0.07$ ($\mathrm{bar^2}$). Find all pressures.

*Answer:* $p_X=\sqrt{0.16}=\mathbf{0.40}$. $p_Y=\frac{0.09}{0.4}=\mathbf{0.225}$. $p_Z=\mathbf{0.175}$ **bar**. Total $0.80$. (Alone: $0.60$ and $0.53$.)

**Step 3 (hard).** Find the density of the gas over $\mathrm{N_2O_4}$ at $300$ K and $1$ bar, if $K_p=0.167$ bar.

*Answer:* $\alpha^2=\frac{0.167}{4.167}=0.04$: $\alpha=0.2$. Mean mass $\frac{92}{1.2}=76.7$.

$\rho=\frac{pM}{RT}=\frac{76.7}{24.9}=\mathbf{3.1}$ **g/L**.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7--weighing-the-gas) · [A3](./02-solved-numericals.md#a3--two-solids-one-common-gas) · [A5](./02-solved-numericals.md#a5--two-steps-one-oxygen) · [A11](./02-solved-numericals.md#a11--density-gives-the-constant) · [P20](./03-practice.md#p20--vapour-density-of-phosphorus-pentachloride) · [P31](./03-practice.md#p31--two-solids-again) · [P44](./03-practice.md#p44--poison-gas)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
