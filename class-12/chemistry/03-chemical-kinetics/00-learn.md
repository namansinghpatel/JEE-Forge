# Chemical Kinetics — Learn It Step by Step

> **Start here if the chapter is new for you.** From "how fast does the candle get shorter?" to the hidden steps of a reaction.
> You need only: concentration in mol/L (M), the slope of a line, $\log2=0.30$, $\log3=0.48$ and $\ln x=2.303\log x$.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [How fast is a reaction?](#l1) 🎬
2. [The rate law comes from the experiment](#l2)
3. [Zero order: a constant speed](#l3) 🎬
4. [First order: always the same share](#l4) 🎬
5. [Second order, and telling the orders apart](#l5)
6. [Watching a reaction by pressure or volume](#l6)
7. [Hidden partners: pseudo first order](#l7)
8. [Warm is fast: Arrhenius](#l8) 🎬
9. [Collisions, and a lower hill](#l9) 🎬
10. [Two ways at once: parallel and back](#l10)
11. [One after the other](#l11) 🎬
12. [The hidden steps: mechanism](#l12) 🎬
13. [Any order, full surfaces and light](#l13) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. How fast is a reaction?

![1. How fast is a reaction?](./assets/learn/l1.webp)

🎬 **Moving picture.** The slope of the tangent is the rate. It gets smaller, since less A is left.

![Moving picture: tangent](./assets/anim/tangent.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A candle gets $2$ cm shorter per hour: that is its speed. In a reaction not length but **concentration** goes down. Speed = how many mol per litre disappear per second.


**🤔 Think**

1. **Average rate:** change divided by time, between two points.
2. The curve gets flatter. So the speed at **one moment** is the slope of the tangent.
3. A disappears: the change is negative. We put a minus in front, so the rate is positive.
4. $\mathrm{N_2+3H_2\to2NH_3}$: for one $\mathrm{N_2}$ three $\mathrm{H_2}$ disappear. Its speed is three times larger.
5. To get **one** number for the whole reaction, divide by the coefficient.

**⭐ Result**

$$\boxed{r=-\frac1a\frac{d[A]}{dt}=\frac1c\frac{d[C]}{dt}}$$

**🔍 Test it**

$\mathrm{N_2}$ falls with $1$, $\mathrm{H_2}$ with $3$, $\mathrm{NH_3}$ grows with $2$ (same unit): $\frac11=\frac33=\frac22$. All give the same rate. Correct.

**⚠️ A common wrong idea**

"The rate stays the same until all is used up." Mostly it falls, because less and less partners are left.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\mathrm{2HI\to H_2+I_2}$: HI disappears with $0.04$ M/s. How fast does $\mathrm{H_2}$ appear?

*Answer:* Half as fast: $0.02$ M/s.

**Step 1 (easy).** $[A]$ falls from $0.8$ to $0.5$ M in $60$ s. Average rate ($\mathrm{A\to P}$)?

*Answer:* $\frac{0.3}{60}=\mathbf{5\times10^{-3}}$ M/s.

**Step 2 (medium).** $\mathrm{2N_2O_5\to4NO_2+O_2}$: $\mathrm{O_2}$ appears with $1.5\times10^{-4}$ M/s. Find the speeds of the others.

*Answer:* $\mathrm{N_2O_5}$: $\mathbf{3.0\times10^{-4}}$; $\mathrm{NO_2}$: $\mathbf{6.0\times10^{-4}}$ M/s.

**Step 3 (hard).** $[A]=0.40-0.02t+0.0003t^2$ (M, min, valid until $t=30$). Find the rate at $t=0$ and $t=10$ min.

*Answer:* $-\frac{d[A]}{dt}=0.02-0.0006t$: $\mathbf{0.020}$ and $\mathbf{0.014}$ M/min.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--average-rate) · [B2](./02-solved-numericals.md#b2--who-is-faster) · [P1](./03-practice.md#p1--mind-the-coefficient) · [P2](./03-practice.md#p2--compare) · [P16](./03-practice.md#p16--ammonia) · [P31](./03-practice.md#p31--oxygen-from-no)

---

<a id="l2"></a>
## 2. The rate law comes from the experiment

![2. The rate law comes from the experiment](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Bake a cake: more flour does not make the oven faster. In a reaction it is similar: some partners count a lot, some not at all. We must **test** it: change one, keep the others.


**🤔 Think**

1. Double $[A]$, keep $[B]$. Rate the same: A does not count (order $0$). Twice: order $1$. Four times: order $2$.
2. So the law is $r=k[A]^x[B]^y$. The powers are the orders.
3. $k$ is what is left: the speed at $1$ M of each. It has its own unit.
4. Why not simply the coefficients? Because the reaction often goes in several steps, and only the slowest one counts.
5. Only for a reaction in **one step** the coefficients are the orders. The number of particles there is the **molecularity**.

**⭐ Result**

$$\boxed{r=k[A]^x[B]^y\qquad\frac{r_2}{r_1}=\left(\frac{[A]_2}{[A]_1}\right)^x\qquad\text{unit of }k:\ \mathrm{M^{1-n}s^{-1}}}$$

**🔍 Test it**

$\mathrm{NO_2+CO\to NO+CO_2}$ (below $500$ K): measured $r=k[\mathrm{NO_2}]^2$. CO does not appear at all! The slow step is $\mathrm{NO_2+NO_2}$. So the equation alone would lie. Correct.

**⚠️ A common wrong idea**

"Order can never be negative" (coaching notes). For **one** substance it can: $\mathrm{O_2}$ slows down $\mathrm{2O_3\to3O_2}$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $k=0.2\ \mathrm{M^{-1}s^{-1}}$. Which order?

*Answer:* $1-n=-1$: second order.

**Step 1 (easy).** $[A]$ three times larger: rate nine times larger. Order?

*Answer:* $3^x=9$: $\mathbf2$.

**Step 2 (medium).** ($[A],[B]$, rate): ($0.1,0.1,5$), ($0.2,0.1,10$), ($0.2,0.2,10$). Rate law, $k$?

*Answer:* A: $1$, B: $0$: $\mathbf{r=k[A]}$, $k=\mathbf{50}$ per time unit.

**Step 3 (hard).** $r=k[A]^x[B]^y$: $[A]$ and $[B]$ both three times: rate $27$ times. Only $[A]$ three times: $5.2$ times. Find $x,y$.

*Answer:* $3^{x+y}=27$: $x+y=3$. $3^x=5.2$: $x=1.5$. $\mathbf{1.5;\ 1.5}$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--read-the-order) · [B4](./02-solved-numericals.md#b4--order-from-the-unit) · [B5](./02-solved-numericals.md#b5--tripled) · [B6](./02-solved-numericals.md#b6--one-step) · [P3](./03-practice.md#p3--halve-and-double) · [P4](./03-practice.md#p4--unit-of-third-order) · [P5](./03-practice.md#p5--one-table-line) · [P6](./03-practice.md#p6--true-or-false) · [M1](./02-solved-numericals.md#m1--make-it-bigger) · [M2](./02-solved-numericals.md#m2--table-of-rates) · [P17](./03-practice.md#p17--gas-in-half-the-volume) · [P18](./03-practice.md#p18--table-of-three) · [P32](./03-practice.md#p32--constant-sum) · [A1](./02-solved-numericals.md#a1--doubling-both) · [A2](./02-solved-numericals.md#a2--order-minus-one)

---

<a id="l3"></a>
## 3. Zero order: a constant speed

![3. Zero order: a constant speed](./assets/learn/l3.webp)

🎬 **Moving picture.** Three reactions with the same first half-life. Afterwards they are very different.

![Moving picture: race](./assets/anim/race.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

One ticket window, a long queue: every minute $5$ people go through, however long the queue is. A full hot surface works the same way.


**🤔 Think**

1. $-\frac{d[A]}{dt}=k$: the same amount disappears each second.
2. So $[A]$ falls on a straight line: $[A]=[A]_0-kt$.
3. Half: $\frac{[A]_0}2=kt$. More at the start: longer half-life.
4. All gone at $t=\frac{[A]_0}k$: twice the half-life. Then it stops suddenly.

**⭐ Result**

$$\boxed{[A]=[A]_0-kt\qquad t_{1/2}=\frac{[A]_0}{2k}}$$

**🔍 Test it**

Start $1$ M, $k=0.1$ M/min: after $5$ min $0.5$ M, after $10$ min $0$. The second half takes $5$ min as well. Correct.

**⚠️ A common wrong idea**

"After two half-lives a quarter is left." That is first order. Here: nothing (measured with the first half-life).

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Alcohol in the blood falls by about $0.15$ g/L per hour, nearly constant. Which order? Why?

*Answer:* Zero order: the enzyme is full.

**Step 1 (easy).** $k=0.03$ M/s, $[A]_0=0.9$ M. When is $0.3$ M left?

*Answer:* $\frac{0.6}{0.03}=\mathbf{20}$ s.

**Step 2 (medium).** Half-life $25$ s at $0.5$ M. Find $k$ and the half-life at $2$ M.

*Answer:* $k=\mathbf{0.01}$ M/s; $\mathbf{100}$ s.

**Step 3 (hard).** $\mathrm{2HI\to H_2+I_2}$ on gold, $r=k=1.0\times10^{-3}$ M/s, start $0.40$ M HI. When are HI and $\mathrm{H_2}$ equal?

*Answer:* HI: $0.40-0.002t$. $\mathrm{H_2}$: $0.001t$. $t=\mathbf{133}$ s.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--constant-speed) · [P7](./03-practice.md#p7--candle) · [P19](./03-practice.md#p19--until-the-end) · [M3](./02-solved-numericals.md#m3--zero-order-on-platinum) · [P33](./03-practice.md#p33--two-orders-one-half-life)

---

<a id="l4"></a>
## 4. First order: always the same share

![4. First order: always the same share](./assets/learn/l4.webp)

🎬 **Moving picture.** In every half-life half of the rest disappears.

![Moving picture: half](./assets/anim/half.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$64$ popcorn grains in a hot pan. In each minute every grain has the same chance to pop. After one minute $32$ are left, then $16$, then $8$. Fewer grains: fewer pops.


**🤔 Think**

1. $-\frac{d[A]}{dt}=k[A]$: the speed is proportional to what is there.
2. Sort: $\frac{d[A]}{[A]}=-k\thinspace dt$. Add up: $\ln\frac{[A]_0}{[A]}=kt$.
3. Only the **ratio** counts. From $8$ to $4$ takes as long as from $2$ to $1$.
4. Half: $\ln2=0.693=k\thinspace t_{1/2}$. No $[A]_0$ in it!
5. With $\log$: $\ln=2.303\log$.
6. Decays of atoms are always first order.

**⭐ Result**

$$\boxed{k=\frac{2.303}t\log\frac{[A]_0}{[A]}\qquad t_{1/2}=\frac{0.693}k\qquad[A]=\frac{[A]_0}{2^{\thinspace t/t_{1/2}}}}$$

**🔍 Test it**

$90\%$ gone: $\ln10=2.303$, that is $3.3$ half-lives. Between $3$ ($87.5\%$) and $4$ ($93.75\%$). Correct.

**⚠️ A common wrong idea**

"$30\%$ gone: $\log\frac{100}{30}$." Below stands what is **left**: $70$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A medicine has a half-life of $4$ h. How much is left after $12$ h?

*Answer:* One eighth.

**Step 1 (easy).** $k=0.0231\ \mathrm{min^{-1}}$. Find $t_{1/2}$ and what is left after $60$ min.

*Answer:* $\mathbf{30}$ min; $\mathbf{25\%}$.

**Step 2 (medium).** $20\%$ react in $10$ min. How much has reacted after $30$ min?

*Answer:* Left: $0.8^3=0.512$: $\mathbf{48.8\%}$.

**Step 3 (hard).** First order: from $0.8$ M to $0.6$ M takes $12$ min. How long from $0.9$ M to $0.3$ M?

*Answer:* $k=\frac{\ln(4/3)}{12}=0.02397$. $\frac{\ln3}{0.02397}=\mathbf{45.8}$ min.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--half-life) · [B9](./02-solved-numericals.md#b9--one-sixteenth) · [B10](./02-solved-numericals.md#b10--five-grams-to-three) · [P8](./03-practice.md#p8--three-quarters) · [P9](./03-practice.md#p9--iodine-131) · [P20](./03-practice.md#p20--sixty-percent) · [P21](./03-practice.md#p21--old-wood) · [M4](./02-solved-numericals.md#m4--ninety-and-ninety-nine) · [M5](./02-solved-numericals.md#m5--thirty-percent) · [A3](./02-solved-numericals.md#a3--two-substances-race) · [P34](./03-practice.md#p34--equal-amounts)

---

<a id="l5"></a>
## 5. Second order, and telling the orders apart

![5. Second order, and telling the orders apart](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two people must meet to shake hands. Half as many people in the hall: only a **quarter** of the meetings. So the end takes very long.


**🤔 Think**

1. $-\frac{d[A]}{dt}=k[A]^2$. Sort and add up: $\frac1{[A]}-\frac1{[A]_0}=kt$.
2. Half: $\frac2{[A]_0}-\frac1{[A]_0}=kt$: $t_{1/2}=\frac1{k[A]_0}$. Each half-life is twice as long as the one before.
3. **Which order?** Draw $[A]$, $\ln[A]$, $\frac1{[A]}$ against $t$. The straight one tells it.
4. Faster by eye: equal **steps**: zero. Equal **factors**: first. Equal steps in $\frac1{[A]}$: second.
5. Careful with $\mathrm{2A\to P}$: if $r=k[A]^2$ means the rate of the reaction, A falls with $2k$.

**⭐ Result**

$$\boxed{\frac1{[A]}=\frac1{[A]_0}+kt\qquad t_{1/2}=\frac1{k[A]_0}}$$

**🔍 Test it**

Start $1$ M, $k=1$: after $1$ s $0.5$, after $3$ s $0.25$, after $7$ s $0.125$. The half-lives are $1,2,4$. Correct.

**⚠️ A common wrong idea**

"The curve is bent, so first order." Second order is bent as well. Test two half-lives.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The half-lives of a reaction are $10$, $10$, $10$ min. Order?

*Answer:* First.

**Step 1 (easy).** $k=0.1\ \mathrm{M^{-1}s^{-1}}$ (for A), $[A]_0=0.5$ M. What is left after $20$ s?

*Answer:* $\frac1{[A]}=2+2=4$: $\mathbf{0.25}$ M.

**Step 2 (medium).** $[A]$: $1.00,\ 0.67,\ 0.50,\ 0.40$ at $0,5,10,15$ s. Order and $k$?

*Answer:* $\frac1{[A]}$: $1,1.5,2,2.5$: **second**, $k=\mathbf{0.10}\ \mathrm{M^{-1}s^{-1}}$.

**Step 3 (hard).** Second order: $20\%$ react in $10$ min. When have $80\%$ reacted?

*Answer:* $\frac1{0.8}-1=0.25$. $\frac1{0.2}-1=4$: $16$ times: $\mathbf{160}$ min.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--second-order) · [B12](./02-solved-numericals.md#b12--straight-line) · [P10](./03-practice.md#p10--second-order-by-unit) · [P11](./03-practice.md#p11--slope) · [P22](./03-practice.md#p22--second-order-time) · [P35](./03-practice.md#p35--equal-partners) · [M6](./02-solved-numericals.md#m6--dimer) · [M7](./02-solved-numericals.md#m7--which-order) · [A4](./02-solved-numericals.md#a4--read-the-graphs)

---

<a id="l6"></a>
## 6. Watching a reaction by pressure or volume

![6. Watching a reaction by pressure or volume](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You cannot see a single gas in a mixture, but a pressure gauge on the vessel is easy to read. If one particle becomes two, the pressure rises. From the rise we count back.


**🤔 Think**

1. Write the table: A: $p_0-x$, B: $x$, C: $x$. Total $p_0+x$.
2. So $x=p_t-p_0$, and A left $=p_0-x=2p_0-p_t$.
3. Put this into the first order law. **Never** the total pressure itself.
4. Other coefficients: write a new table each time.
5. If the end value is known: what is still missing to the end is proportional to A.

**⭐ Result**

$$\boxed{\frac{[A]_0}{[A]}=\frac{p_0}{2p_0-p_t}\ (\mathrm{A\to B+C})\qquad\frac{[A]_0}{[A]}=\frac{V_\infty-V_0}{V_\infty-V_t}}$$

**🔍 Test it**

At the end $p_t=2p_0$: A left $=0$. At the start $p_t=p_0$: A left $=p_0$. Also $p_\infty-p_t=2p_0-p_t$: both formulas agree. Correct.

**⚠️ A common wrong idea**

Using $2p_0-p_t$ for every gas reaction. It holds only for one particle to **two**.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\mathrm{A(g)\to B(g)}$: can you follow it with a pressure gauge?

*Answer:* No. The number of particles stays the same.

**Step 1 (easy).** $\mathrm{A\to B+C}$: $p_0=200$ mm, $p_t=350$ mm. Pressure of A?

*Answer:* $400-350=\mathbf{50}$ mm.

**Step 2 (medium).** This took $40$ min (first order). $t_{1/2}$?

*Answer:* A quarter left: two half-lives: $\mathbf{20}$ min.

**Step 3 (hard).** $\mathrm{2A(g)\to3B(g)}$, first order, $p_0=400$ mm; after $30$ min $p_t=550$ mm. Find $k$ for A.

*Answer:* A: $400-2x$, B: $3x$: total $400+x$: $x=150$, left $100$: $\frac{\ln4}{30}=\mathbf{0.0462}\ \mathrm{min^{-1}}$.

</details>

🎯 **More of this kind:** [M8](./02-solved-numericals.md#m8--pressure-rises) · [M9](./02-solved-numericals.md#m9--titration-of-an-ester) · [P23](./03-practice.md#p23--azo-compound) · [P24](./03-practice.md#p24--oxygen-from-peroxide) · [A5](./02-solved-numericals.md#a5--pressure-with-coefficients) · [A6](./02-solved-numericals.md#a6--gas-with-an-end-value) · [P36](./03-practice.md#p36--three-from-one) · [P37](./03-practice.md#p37--time-for-a-pressure)

---

<a id="l7"></a>
## 7. Hidden partners: pseudo first order

![7. Hidden partners: pseudo first order](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You spend $10$ rupees, a millionaire pays the rest. Afterwards your purse is empty, his is "the same". Water as solvent is such a millionaire: $55$ mol in each litre.


**🤔 Think**

1. True law: $r=k[\mathrm{ester}][\mathrm{H_2O}]$.
2. $0.01$ M ester uses at most $0.01$ M of $55$ M water. $[\mathrm{H_2O}]$ stays constant.
3. Put it into the constant: $k'=k[\mathrm{H_2O}]$. The law looks like first order.
4. This is a trick to measure orders, too: take all others in great excess.
5. Cane sugar turns the plane of light to the right, glucose + fructose together to the left. The angle shows how far it is.

**⭐ Result**

$$\boxed{r=k'[A]\qquad k'=k[B]\ \text{ with }[B]\gg[A]}$$

**🔍 Test it**

Take twice the excess of $\mathrm{OH^-}$: $k'$ doubles. That is measured, and shows that $\mathrm{OH^-}$ takes part. Correct.

**⚠️ A common wrong idea**

"Order $1$, so only one particle takes part." The molecularity is $2$. Only the **seen** order is $1$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Unit of $k'$ and of $k$?

*Answer:* $k'$: $\mathrm{s^{-1}}$. $k$: $\mathrm{L\thinspace mol^{-1}s^{-1}}$.

**Step 1 (easy).** $k=0.02\ \mathrm{L\thinspace mol^{-1}s^{-1}}$, $[B]=0.5$ M in excess. Half-life of A?

*Answer:* $k'=0.01$: $\mathbf{69.3}$ s.

**Step 2 (medium).** Angles: start $+20°$, end $-10°$, after $30$ min $+5°$. $t_{1/2}$?

*Answer:* Left: $\frac{15}{30}$: exactly half: $\mathbf{30}$ min.

**Step 3 (hard).** With $[B]=0.10$ M $k'=2\times10^{-3}$, with $0.40$ M $k'=3.2\times10^{-2}\ \mathrm{s^{-1}}$. Order in B?

*Answer:* $4^y=16$: $\mathbf2$.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--water-in-excess) · [P12](./03-practice.md#p12--excess) · [P25](./03-practice.md#p25--real-constant) · [A7](./02-solved-numericals.md#a7--sugar-turns-the-light)

---

<a id="l8"></a>
## 8. Warm is fast: Arrhenius

![8. Warm is fast: Arrhenius](./assets/learn/l8.webp)

🎬 **Moving picture.** Warmer: more molecules get over the hill.

![Moving picture: hill](./assets/anim/hill.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Balls roll against a hill. Most are too slow and roll back. Only a few with much speed get over. When it gets warmer, the average hardly changes, but the few very fast ones become **many** more.


**🤔 Think**

1. The hill is the **activation energy** $E_a$: old bonds must first be stretched.
2. Share with at least $E_a$: $e^{-E_a/RT}$.
3. $k=A$ (how often do they try?) times this share.
4. Logarithm: $\ln k=\ln A-\frac{E_a}R\cdot\frac1T$: a straight line against $\frac1T$. The slope gives $E_a$.
5. Two temperatures: subtract, then $A$ disappears.
6. High hill: strong effect of temperature. No hill: none.

**⭐ Result**

$$\boxed{k=Ae^{-E_a/RT}\qquad\log\frac{k_2}{k_1}=\frac{E_a}{2.303R}\left(\frac1{T_1}-\frac1{T_2}\right)}$$

**🔍 Test it**

$E_a=53$ kJ/mol, $300\to310$ K: $\frac{53000}{19.15}\cdot1.075\times10^{-4}=0.298$: factor $2$. The old rule "ten degrees double the rate". Correct.

**⚠️ A common wrong idea**

Leaving out $R$ (the coaching notes do, and get $6.66$ kJ/mol instead of $55.3$). Check the unit: $\frac{E_a}{RT}$ must have none.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two reactions have $E_a=40$ and $90$ kJ/mol. Which one gets faster more strongly on heating?

*Answer:* The one with $90$ kJ/mol.

**Step 1 (easy).** $k$ is $2.0\times10^{-3}$ at $300$ K and $8.0\times10^{-3}$ at $320$ K. Find $E_a$.

*Answer:* $\frac{0.602\cdot19.15}{2.083\times10^{-4}}=\mathbf{55.3}$ kJ/mol.

**Step 2 (medium).** $\log k=14.0-\frac{5000}T$ ($k$ in $\mathrm{s^{-1}}$). Find $E_a$, $A$ and the temperature with $k=1\ \mathrm{s^{-1}}$.

*Answer:* $5000\cdot19.15=\mathbf{95.7}$ kJ/mol; $\mathbf{10^{14}}\ \mathrm{s^{-1}}$; $T=\frac{5000}{14}=\mathbf{357}$ K.

**Step 3 (hard).** Milk turns sour in $4$ h at $28$ °C and in $48$ h at $5$ °C. Find $E_a$.

*Answer:* $\log12=1.079$, $\frac1{278}-\frac1{301}=2.749\times10^{-4}$: $\frac{1.079\cdot19.15}{2.749\times10^{-4}}=\mathbf{75.2}$ kJ/mol.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--doubling) · [P13](./03-practice.md#p13--slope-of-arrhenius) · [P26](./03-practice.md#p26--four-times-faster) · [P27](./03-practice.md#p27--constant-at-700-k) · [M10](./02-solved-numericals.md#m10--two-temperatures) · [M11](./02-solved-numericals.md#m11--same-rate-lower-temperature) · [A8](./02-solved-numericals.md#a8--crossing-lines) · [P38](./03-practice.md#p38--boiling-an-egg) · [P39](./03-practice.md#p39--sum-of-two-terms)

---

<a id="l9"></a>
## 9. Collisions, and a lower hill

![9. Collisions, and a lower hill](./assets/learn/l9.webp)

🎬 **Moving picture.** Only a hard hit from the right side makes the product.

![Moving picture: collide](./assets/anim/collide.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A key opens the door only if it is pushed in with the right end and strongly enough. In a gas each molecule is hit billions of times per second. If every hit counted, all reactions would be over at once.


**🤔 Think**

1. Rate = number of collisions · share with enough energy · share with the right direction.
2. **Activated complex:** the top of the hill. Old bonds half broken, new ones half made. It lives only about $10^{-13}$ s.
3. A **catalyst** builds a tunnel: another way with a lower top.
4. Start and end stay where they are: $\Delta H$ and $K$ do not change.
5. Seen from the other side the hill gets lower by the same amount: the back reaction gets faster by the same factor.

**⭐ Result**

$$\boxed{E_a-E_a'=\Delta H\qquad\frac{k_{cat}}k=e^{\Delta E/RT}}$$

**🔍 Test it**

$\mathrm{H_2O_2}$: $E_a$ about $75$ kJ/mol, with the enzyme catalase about $23$. $e^{52000/(8.314\cdot300)}\approx10^9$. The foam on a wound shows it. Correct in size.

**⚠️ A common wrong idea**

"A catalyst gives more product." It gives the same equilibrium, only sooner.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is the activated complex an intermediate?

*Answer:* No. An intermediate lies in a valley between two tops and can exist for some time. The complex is a top.

**Step 1 (easy).** $E_a=50$, back $90$ kJ/mol. $\Delta H$?

*Answer:* $\mathbf{-40}$ kJ/mol.

**Step 2 (medium).** The hill falls by $11.5$ kJ/mol at $300$ K. Factor?

*Answer:* $e^{4.61}=\mathbf{100}$.

**Step 3 (hard).** Without catalyst $E_a=100$ kJ/mol. At $300$ K a catalyst makes it $10^6$ times faster (same $A$). Find $E_a$ with catalyst.

*Answer:* $\ln10^6=13.8$: $13.8\cdot2494=34.5$ kJ: $\mathbf{65.5}$ kJ/mol.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--forward-and-back) · [P14](./03-practice.md#p14--catalyst-quiz) · [P15](./03-practice.md#p15--why-powder) · [P28](./03-practice.md#p28--enzyme) · [P40](./03-practice.md#p40--two-hills) · [M12](./02-solved-numericals.md#m12--share-above-the-hill)

---

<a id="l10"></a>
## 10. Two ways at once: parallel and back

![10. Two ways at once: parallel and back](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A water tank with two holes: it empties with the **sum** of both. And the water that runs through each hole is in the ratio of the holes, the whole time.


**🤔 Think**

1. **Parallel:** $-\frac{d[A]}{dt}=(k_1+k_2)[A]$. First order with the sum.
2. Products: $[B]:[C]=k_1:k_2$, at every moment.
3. Warm: the way with the **higher** hill wins more. So the temperature chooses the product.
4. **Back reaction:** $r=k_f[A]-k_b[B]$. It stops when both are equal: $K=\frac{k_f}{k_b}$.
5. The distance to equilibrium also disappears by first order, with $k_f+k_b$.

**⭐ Result**

$$\boxed{\text{parallel: }k=k_1+k_2,\ \frac{[B]}{[C]}=\frac{k_1}{k_2}\qquad\text{reversible: }k_f+k_b=\frac1t\ln\frac{x_e}{x_e-x}}$$

**🔍 Test it**

$k_b=0$: $x_e=[A]_0$, and the formula becomes the normal first order law. Correct.

**⚠️ A common wrong idea**

"Two ways: the half-lives add." The $k$ add. With $t_1=t_2=20$ min the total is $10$ min.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $k_1=3k_2$. Which share becomes B?

*Answer:* $75\%$.

**Step 1 (easy).** $k_1=0.02$, $k_2=0.03\ \mathrm{min^{-1}}$. $t_{1/2}$?

*Answer:* $\frac{0.693}{0.05}=\mathbf{13.9}$ min.

**Step 2 (medium).** $\mathrm{A\rightleftharpoons B}$, $K=1.5$, $k_f+k_b=0.05\ \mathrm{s^{-1}}$. Find both.

*Answer:* $k_f=\mathbf{0.03}$, $k_b=\mathbf{0.02}\ \mathrm{s^{-1}}$.

**Step 3 (hard).** A gives B ($E_1=70$) and C ($E_2=50$ kJ/mol), equal $A$ factors. Which one dominates at $300$ K, and by which factor?

*Answer:* C, with $e^{20000/2494}=\mathbf{3.0\times10^3}$. Heating helps B.

</details>

🎯 **More of this kind:** [P29](./03-practice.md#p29--three-products) · [P30](./03-practice.md#p30--order-from-two-halves) · [P41](./03-practice.md#p41--mean-barrier) · [P43](./03-practice.md#p43--back-reaction) · [M13](./02-solved-numericals.md#m13--two-ways-at-once) · [M14](./02-solved-numericals.md#m14--both-directions) · [A9](./02-solved-numericals.md#a9--selective-by-temperature) · [A11](./02-solved-numericals.md#a11--equilibrium-from-rates)

---

<a id="l11"></a>
## 11. One after the other

![11. One after the other](./assets/learn/l11.webp)

🎬 **Moving picture.** A becomes B, B becomes C. B has a top.

![Moving picture: chain](./assets/anim/chain.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Three buckets, one above the other, each with a hole. The middle one first fills, then empties. The middle product is what a chemist often wants: he must stop at the right time.


**🤔 Think**

1. A: normal first order with $k_1$.
2. B: gets $k_1[A]$, loses $k_2[B]$.
3. At the top both are equal: $[B]_{max}$ when $k_1[A]=k_2[B]$.
4. The time of the top: $\frac{\ln(k_1/k_2)}{k_1-k_2}$.
5. $k_2$ very large: B leaves at once. It stays tiny and nearly constant: **steady state**.
6. The slower of the two steps decides how fast C comes.

**⭐ Result**

$$\boxed{t_{max}=\frac{\ln(k_1/k_2)}{k_1-k_2}\qquad[B]_{max}:\ k_1[A]=k_2[B]}$$

**🔍 Test it**

$k_1=0.6$, $k_2=0.3$: $t=2.31$. $[A]=e^{-1.386}=0.25$, so $[B]=0.50$. From the formula: $2(e^{-0.693}-e^{-1.386})=0.50$. Correct.

**⚠️ A common wrong idea**

"B is largest when all A is gone." Then B has long been falling.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $k_1=100k_2$. How does the curve of B look?

*Answer:* It jumps up quickly to nearly $[A]_0$, then falls slowly like a first order with $k_2$.

**Step 1 (easy).** At the top $[A]=0.2$ M, $k_1=0.3$, $k_2=0.1$. $[B]$?

*Answer:* $\frac{0.3\cdot0.2}{0.1}=\mathbf{0.6}$ M.

**Step 2 (medium).** $k_1=0.4$, $k_2=0.1\ \mathrm{h^{-1}}$. When should one stop to get most B?

*Answer:* $\frac{\ln4}{0.3}=\mathbf{4.6}$ h.

**Step 3 (hard).** How large is $[B]_{max}$ then (start $1$ M)?

*Answer:* $[A]=e^{-1.848}=0.1575$; times $4$: $\mathbf{0.63}$ M.

</details>

🎯 **More of this kind:** [A10](./02-solved-numericals.md#a10--top-of-the-intermediate) · [P42](./03-practice.md#p42--intermediate)

---

<a id="l12"></a>
## 12. The hidden steps: mechanism

![12. The hidden steps: mechanism](./assets/learn/l12.webp)

🎬 **Moving picture.** Two funnels. The narrow one decides how fast water comes out.

![Moving picture: neck](./assets/anim/neck.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Washing dishes: one washes slowly, one dries fast. How many plates per minute? As many as the **slow** one washes. A faster dryer does not help.


**🤔 Think**

1. A reaction with five particles does not happen in one hit. It goes in small steps.
2. The **slowest** step is the neck. Its rate law is the rate law of the whole.
3. If an **intermediate** stands there, remove it: it cannot be measured.
4. Fast equilibrium before: $[\mathrm{N_2O_2}]=K[\mathrm{NO}]^2$. Put in.
5. In general **steady state:** formed = used up.
6. A **catalyst** is there at the start and comes back. An intermediate is formed first and then used.

**⭐ Result**

$$\boxed{r=\text{rate of the slow step},\ \text{without intermediates}}$$

**🔍 Test it**

$\mathrm{2NO+O_2\to2NO_2}$: $r=kK[\mathrm{NO}]^2[\mathrm{O_2}]$: third order, as measured. And $K$ falls when warm: the reaction gets slower. Also measured! Correct.

**⚠️ A common wrong idea**

"The mechanism is proved, because the rate law fits." Several mechanisms can give the same law. One can only exclude wrong ones.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Step 1 slow: $\mathrm{NO_2+F_2\to NO_2F+F}$. Step 2 fast: $\mathrm{NO_2+F\to NO_2F}$. Rate law?

*Answer:* $r=k[\mathrm{NO_2}][\mathrm{F_2}]$. (F is an intermediate.)

**Step 1 (easy).** $\mathrm{H_2O_2+I^-\to H_2O+IO^-}$ (slow), $\mathrm{H_2O_2+IO^-\to H_2O+I^-+O_2}$ (fast). Name catalyst, intermediate, rate law.

*Answer:* $\mathbf{I^-}$; $\mathbf{IO^-}$; $\mathbf{r=k[H_2O_2][I^-]}$.

**Step 2 (medium).** $\mathrm{O_3\rightleftharpoons O_2+O}$ (fast, $K$), $\mathrm{O+O_3\to2O_2}$ (slow, $k$). Find the law.

*Answer:* $[\mathrm O]=K\frac{[\mathrm{O_3}]}{[\mathrm{O_2}]}$: $\mathbf{r=kK\frac{[O_3]^2}{[O_2]}}$. Here is the order $-1$!

**Step 3 (hard).** Treat the same with the steady state ($k_1,k_{-1},k_2$). When does it become the law above?

*Answer:* $k_1[\mathrm{O_3}]=k_{-1}[\mathrm{O_2}][\mathrm O]+k_2[\mathrm O][\mathrm{O_3}]$: $\mathbf{r=\frac{k_1k_2[O_3]^2}{k_{-1}[O_2]+k_2[O_3]}}$. If $k_{-1}[\mathrm{O_2}]\gg k_2[\mathrm{O_3}]$.

</details>

🎯 **More of this kind:** [A13](./02-solved-numericals.md#a13--fast-equilibrium-first) · [A14](./02-solved-numericals.md#a14--steady-state) · [P44](./03-practice.md#p44--slower-when-warm)

---

<a id="l13"></a>
## 13. Any order, full surfaces and light

![13. Any order, full surfaces and light](./assets/learn/l13.webp)

🎬 **Moving picture.** When all places are full, more gas does not help.

![Moving picture: surface](./assets/anim/surface.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A car park with $12$ places. Few cars: twice as many cars, twice as many parked. Many cars: all places taken, the rest must wait. So the order changes from $1$ to $0$.


**🤔 Think**

1. **Any order $n$:** $t_{1/2}\propto\frac1{[A]_0^{n-1}}$. Compare two starts and you know $n$.
2. Zero: $\propto[A]_0$. First: constant. Second: $\propto\frac1{[A]_0}$. All in one rule.
3. **Surface:** share of full places $\theta=\frac{bp}{1+bp}$, rate $=k\theta$.
4. Turn it over: $\frac1r=\frac1k+\frac1{kb}\cdot\frac1p$: a straight line for finding $k$ and $b$.
5. Enzymes: the same formula with $[S]$.
6. **Light:** each absorbed photon starts one molecule. More than one product per photon: a chain reaction.

**⭐ Result**

$$\boxed{n=1+\frac{\log(t_1/t_2)}{\log(a_2/a_1)}\qquad r=\frac{k\thinspace b\thinspace p}{1+b\thinspace p}}$$

**🔍 Test it**

$bp\ll1$: $r=kbp$, first order. $bp\gg1$: $r=k$, zero order. As in the car park. Correct.

**⚠️ A common wrong idea**

"$\mathrm{NH_3}$ on platinum is always zero order." Only at **high** pressure. At low pressure it is first order.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Half-life does not change when the start pressure is doubled. $n$?

*Answer:* $1$.

**Step 1 (easy).** Start doubled: half-life falls to a quarter. $n$?

*Answer:* $2^{n-1}=4$: $\mathbf3$.

**Step 2 (medium).** An enzyme has $r_{max}=10$, $K_m=2$ mM. Rate at $[S]=2$ and $8$ mM?

*Answer:* $\mathbf5$ and $\mathbf8$.

**Step 3 (hard).** $t_{1/2}=100$ s at $300$ mm, $141$ s at $150$ mm. Find $n$.

*Answer:* $2^{n-1}=1.41$: $\mathbf{1.5}$.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15--half-lives-and-start-pressure) · [A12](./02-solved-numericals.md#a12--order-three-halves) · [A15](./02-solved-numericals.md#a15--full-surface) · [P45](./03-practice.md#p45--photons)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
