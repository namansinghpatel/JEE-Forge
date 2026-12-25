# Units and Measurements — Learn It Step by Step

> **Start here if the chapter is new for you.** From "how long is this table?" to hidden errors and the micrometer screw.
> You need only: powers of ten, fractions, and the laws of indices such as $a^m\cdot a^n=a^{m+n}$.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Measuring is counting](#l1) 🎬
2. [Dimensions: what is it made of?](#l2)
3. [Test an equation in ten seconds](#l3)
4. [Find a formula without theory](#l4) 🎬
5. [A new system of units](#l5)
6. [How many digits are honest?](#l6)
7. [Every measurement has an error](#l7) 🎬
8. [Adding: absolute errors add](#l8)
9. [Multiplying: relative errors add](#l9) 🎬
10. [Harder: a letter that appears twice](#l10)
11. [The vernier: reading between the lines](#l11) 🎬
12. [The screw: a turn becomes a tiny step](#l12) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Measuring is counting

![1. Measuring is counting](./assets/learn/l1.webp)

🎬 **Moving picture.** The same table, measured with two sticks. A smaller stick fits in more often. The length has not changed.

![Moving picture: count](./assets/anim/count.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

"My table is $4$ long." Four what? Hands, metres, matches? A number alone says nothing. To measure means: take a fixed piece and count how often it fits in.


**🤔 Think**

1. Quantity = **number × unit**. Both together are the length.
2. Take a unit $100$ times smaller: the number becomes $100$ times larger. The product stays.
3. Seven units are fixed for the whole world (SI): m, kg, s, A, K, mol, cd. All others are built from them.
4. To convert, **replace the unit** by what it is: $1$ km $=1000$ m, $1$ h $=3600$ s. Then calculate with units like with letters.

**⭐ Result**

$$\boxed{Q=n\cdot u\qquad n_1u_1=n_2u_2}$$

$1\ \mathrm{km/h}=\frac{1000\ \mathrm m}{3600\ \mathrm s}=\frac5{18}$ m/s

**🔍 Test it**

$36$ km/h $=10$ m/s. In one hour: $10\cdot3600=36\thinspace000$ m $=36$ km. Correct.

**⚠️ A common wrong idea**

"$1\ \mathrm{m^2}=100\ \mathrm{cm^2}$." The factor is squared, too: $1\ \mathrm{m^2}=(100\ \mathrm{cm})^2=10^4\ \mathrm{cm^2}$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You change from metre to kilometre. Why does the number get smaller?

*Answer:* The unit is $1000$ times larger, so it fits in $1000$ times less often. Number × unit stays the same.

**Step 1 (easy).** Convert $72$ km/h to m/s and $5\ \mathrm{g/cm^3}$ to $\mathrm{kg/m^3}$.

*Answer:* $72\cdot\frac5{18}=\mathbf{20}$ **m/s**.

$\frac{5\cdot10^{-3}\ \mathrm{kg}}{10^{-6}\ \mathrm{m^3}}=\mathbf{5000}$ $\mathbf{kg/m^3}$.

**Step 2 (medium).** Light runs $3\cdot10^8$ m in a second. How long is a light year in metres?

*Answer:* One year: $365\cdot24\cdot3600=3.15\cdot10^7$ s.

$3\cdot10^8\cdot3.15\cdot10^7=\mathbf{9.5\cdot10^{15}}$ **m**. It is a distance, not a time.

**Step 3 (hard).** Estimate how often your heart beats in $70$ years. Give only the power of ten.

*Answer:* About $70$ per minute. Minutes: $70\cdot365\cdot24\cdot60=3.7\cdot10^7$.

$70\cdot3.7\cdot10^7=2.6\cdot10^9$: order $\mathbf{10^9}$. With $60$ or $80$ beats the order stays the same: that is why estimates are useful.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--converting-units) · [B4](./02-solved-numericals.md#b4--force-pressure-power) · [P3](./03-practice.md#p3--two-conversions) · [P11](./03-practice.md#p11--one-light-year) · [P15](./03-practice.md#p15--order-of-magnitude) · [A13](./02-solved-numericals.md#a13--a-number-hidden-in-nature)

---

<a id="l2"></a>
## 2. Dimensions: what is it made of?

![2. Dimensions: what is it made of?](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Speed can be given in m/s, km/h, miles per hour. But always it is a **length divided by a time**. This recipe does not depend on any unit. It is called the dimension.


**🤔 Think**

1. In mechanics everything is built from three things: mass M, length L, time T.
2. Take the **simplest formula** you know and put the recipe in.
3. $v=\frac st$: $\mathrm{LT^{-1}}$. $a=\frac vt$: $\mathrm{LT^{-2}}$. $F=ma$: $\mathrm{MLT^{-2}}$.
4. Go on like climbing stairs: work $=F\cdot s$, power $=\frac Wt$, pressure $=\frac FA$.
5. A ratio of two equal things (angle, strain) has **no** dimension.

**⭐ Result**

$$\boxed{[F]=\mathrm{MLT^{-2}}\qquad[W]=\mathrm{ML^2T^{-2}}\qquad[P]=\mathrm{ML^2T^{-3}}\qquad[p]=\mathrm{ML^{-1}T^{-2}}}$$

**🔍 Test it**

Kinetic energy $\frac12mv^2$: $\mathrm M(\mathrm{LT^{-1}})^2=\mathrm{ML^2T^{-2}}$: the same as work. Correct.

**⚠️ A common wrong idea**

"Same dimension, same quantity." Torque and energy are both $\mathrm{ML^2T^{-2}}$, but they are quite different things.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why has a pure number like $\frac12$ or $2\pi$ no dimension?

*Answer:* It is not measured with a unit. It stays the same in metres and in feet.

**Step 1 (easy).** Find the dimensions of the gravitational constant $G$ from $F=\frac{Gm_1m_2}{r^2}$.

*Answer:* $G=\frac{Fr^2}{m^2}$: $\frac{\mathrm{MLT^{-2}}\cdot\mathrm{L^2}}{\mathrm{M^2}}=\mathbf{M^{-1}L^3T^{-2}}$.

**Step 2 (medium).** Show that $\frac{\text{energy}}{\text{volume}}$ is a pressure.

*Answer:* $\frac{\mathrm{ML^2T^{-2}}}{\mathrm{L^3}}=\mathbf{ML^{-1}T^{-2}}$: the same as $\frac FA$.

**Step 3 (hard).** Which have the dimension of a time: $RC$, $\frac LR$, $\sqrt{LC}$? ($R$ resistance, $C$ capacitance, $L$ inductance.) Use only $V=RI$, $Q=CV$, $V=L\frac{I}{t}$.

*Answer:* $RC=\frac VI\cdot\frac QV=\frac QI=$ time. $\frac LR=\frac{Vt}I\cdot\frac IV=$ time.

The product of both is $LC=$ time², so $\sqrt{LC}$ also: **all three**. You never needed M, L, T.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--dimensions-of-g) · [B6](./02-solved-numericals.md#b6--plancks-constant) · [P2](./03-practice.md#p2--three-easy-formulas) · [P4](./03-practice.md#p4--frequency-and-angular-velocity) · [P5](./03-practice.md#p5--spring-constant) · [A11](./02-solved-numericals.md#a11--which-pairs-match) · [A12](./02-solved-numericals.md#a12--matching-constants) · [P36](./03-practice.md#p36--force-velocity-time) · [P41](./03-practice.md#p41--which-are-times) · [P42](./03-practice.md#p42--matching-four-quantities)

---

<a id="l3"></a>
## 3. Test an equation in ten seconds

![3. Test an equation in ten seconds](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You forgot: is it $s=ut+\frac12at^2$ or $s=ut+\frac12at$? You need not learn it again. You can **ask the units**.


**🤔 Think**

1. $3$ m $+$ $5$ s makes no sense. Only equal kinds can be added or compared.
2. So every term of an equation has the **same** dimension.
3. $at^2$: $\mathrm{LT^{-2}\cdot T^2=L}$: fits to $s$. $at$: $\mathrm{LT^{-1}}$: does not.
4. What stands **inside** $\sin$, $\log$ or in an exponent is a pure number. (Think of the series $1+x+\frac{x^2}2+\dots$: only a number can be added to its own square.)

**⭐ Result**

$$\boxed{[\text{each term}]=[\text{each other term}]\qquad[\text{inside }\sin,\log,e^{\dots}]=1}$$

**🔍 Test it**

$v^2=u^2+2as$: $\mathrm{L^2T^{-2}}$ three times. Correct.

**⚠️ A common wrong idea**

"The dimensions fit, so the formula is right." $s=ut+at^2$ also fits, but the $\frac12$ is missing. The test finds **wrong** formulas. It does not prove right ones.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can $x=A\sin(vt)$ be right, with $v$ a speed?

*Answer:* No. $vt$ is a length, but inside a sine there must be a number. It could be $\sin\frac{vt}\lambda$.

**Step 1 (easy).** $x=a+bt+ct^3$ ($x$ in m, $t$ in s). Find the units of $a$, $b$, $c$.

*Answer:* Each term is a length: $a$: **m**, $b$: **m/s**, $c$: $\mathbf{m/s^3}$.

**Step 2 (medium).** $\left(p+\frac a{V^2}\right)(V-b)=RT$. Find the dimensions of $a$ and $b$ ($V$ is a volume here).

*Answer:* $b$ is subtracted from $V$: $\mathbf{L^3}$.

$\frac a{V^2}$ is a pressure: $a=\mathrm{ML^{-1}T^{-2}\cdot L^6}=\mathbf{ML^5T^{-2}}$.

**Step 3 (hard).** $F=\alpha\thinspace e^{-\beta x^2/(kT)}$, with force $F$, length $x$ and energy $kT$. Find the dimensions of $\alpha$, $\beta$ and $\frac\alpha{\sqrt\beta}$.

*Answer:* The exponential is a number: $\alpha=\mathbf{MLT^{-2}}$.

$\beta x^2$ is an energy: $\beta=\mathbf{MT^{-2}}$.

$\frac\alpha{\sqrt\beta}=\frac{\mathrm{MLT^{-2}}}{\mathrm{M^{1/2}T^{-1}}}=\mathbf{M^{1/2}LT^{-1}}$. Fractions are allowed.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--is-it-consistent) · [M2](./02-solved-numericals.md#m2--constants-inside-an-equation) · [M3](./02-solved-numericals.md#m3--a-real-gas) · [P14](./03-practice.md#p14--what-is-wrong-here) · [P16](./03-practice.md#p16--polynomial-in-time) · [P17](./03-practice.md#p17--a-fractional-power) · [P45](./03-practice.md#p45--hidden-in-the-exponent)

---

<a id="l4"></a>
## 4. Find a formula without theory

![4. Find a formula without theory](./assets/learn/l4.webp)

🎬 **Moving picture.** Three pendulums. Four times the length: twice the period. A heavier ball: no change at all.

![Moving picture: pend](./assets/anim/pend.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On what does the swing time of a pendulum depend? Perhaps on mass, length, gravity. You do not know the theory. But a time must come out, and this forces nearly everything.


**🤔 Think**

1. List what may matter: $m$, $l$, $g$.
2. Write a product with unknown powers: $T=k\thinspace m^al^bg^c$.
3. Put the dimensions in: $\mathrm T=\mathrm M^a\thinspace\mathrm L^b\thinspace(\mathrm{LT^{-2}})^c$.
4. Compare the powers. M: $a=0$. T: $-2c=1$, so $c=-\frac12$. L: $b+c=0$, so $b=\frac12$.
5. So the mass **cannot** matter. The number $k$ remains unknown: one experiment gives $2\pi$.

**⭐ Result**

$$\boxed{T=k\sqrt{\frac lg}\qquad\text{write powers}\to\text{compare M, L, T}\to\text{solve}}$$

**🔍 Test it**

$\sqrt{\frac{\mathrm L}{\mathrm{LT^{-2}}}}=\sqrt{\mathrm{T^2}}=\mathrm T$. Correct.

**⚠️ A common wrong idea**

Using it for sums like $ut+\frac12at^2$ or for more than three unknown powers. Three equations (M, L, T) fix only three unknowns.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The method says that mass does not matter. Why was this possible without any physics?

*Answer:* Only the mass contains M. A time contains no M, and nothing else could cancel it.

**Step 1 (easy).** The force on a body in a circle depends on $m$, $v$, $r$. Find the formula.

*Answer:* $\mathrm{MLT^{-2}}=\mathrm M^a(\mathrm{LT^{-1}})^b\mathrm L^c$: $a=1$, $b=2$, $c=-1$: $F=\mathbf{k\thinspace\frac{mv^2}r}$ (and $k=1$).

**Step 2 (medium).** The speed of a wave on a string depends on the tension $F$ and the mass per length $\mu$. Find it.

*Answer:* $\mathrm{LT^{-1}}=(\mathrm{MLT^{-2}})^a(\mathrm{ML^{-1}})^b$: T: $a=\frac12$. M: $b=-\frac12$. L: $a-b=1$: fits.

$v=\mathbf{k\sqrt{\frac F\mu}}$.

**Step 3 (hard).** An explosion of energy $E$ in air of density $\rho$ makes a ball of fire. How does its radius $R$ grow with the time $t$?

*Answer:* $\mathrm L=(\mathrm{ML^2T^{-2}})^a(\mathrm{ML^{-3}})^b\thinspace\mathrm T^c$. M: $b=-a$. T: $c=2a$. L: $2a-3b=5a=1$.

$R=\mathbf{k\left(\frac{Et^2}\rho\right)^{1/5}}$. From photos and this formula one could find the energy of the first atomic bomb.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1--viscosity) · [M9](./02-solved-numericals.md#m9--deriving-the-pendulum-law) · [M10](./02-solved-numericals.md#m10--vibrating-string) · [A8](./02-solved-numericals.md#a8--keplers-law-from-dimensions) · [A9](./02-solved-numericals.md#a9--radius-of-an-explosion) · [A10](./02-solved-numericals.md#a10--flow-through-a-pipe) · [P18](./03-practice.md#p18--centripetal-force) · [P19](./03-practice.md#p19--speed-of-sound) · [P38](./03-practice.md#p38--oscillating-drop) · [P39](./03-practice.md#p39--air-drag-on-a-car) · [P40](./03-practice.md#p40--terminal-speed)

---

<a id="l5"></a>
## 5. A new system of units

![5. A new system of units](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Suppose people on another planet use their own metre, kilogram and second. Their "newton" is another force than ours. How many of theirs is one of ours?


**🤔 Think**

1. The force itself does not change: $n_1u_1=n_2u_2$.
2. So $n_2=n_1\cdot\frac{u_1}{u_2}$.
3. A newton is $1\ \mathrm{kg^1\ m^1\ s^{-2}}$. So the ratio of the units is a product of **ratios**, each with its power from the dimension.
4. The units may even be made from force, speed and time. Then first solve for M, L, T.

**⭐ Result**

$$\boxed{n_2=n_1\left(\frac{M_1}{M_2}\right)^a\left(\frac{L_1}{L_2}\right)^b\left(\frac{T_1}{T_2}\right)^c}$$

**🔍 Test it**

N to dyne (g, cm, s): $1000^1\cdot100^1\cdot1^{-2}=10^5$. Correct.

**⚠️ A common wrong idea**

Turning the ratio round. Test with common sense: a **smaller** new unit must give a **larger** number.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Your unit of time becomes twice as long. What happens to the number of an acceleration?

*Answer:* $\left(\frac{T_1}{T_2}\right)^{-2}=\left(\frac12\right)^{-2}=4$: four times larger. In a longer "second" the speed changes twice as much, and the way per "second" doubles as well.

**Step 1 (easy).** How many erg ($\mathrm{g\ cm^2\ s^{-2}}$) is one joule?

*Answer:* $1000\cdot100^2=\mathbf{10^7}$.

**Step 2 (medium).** New units: $10$ kg, $10$ m, $1$ minute. How many new power units is $1$ kW?

*Answer:* $\mathrm{ML^2T^{-3}}$: $1000\cdot\frac1{10}\cdot\frac1{100}\cdot\left(\frac1{60}\right)^{-3}=1\cdot216\thinspace000=\mathbf{2.16\cdot10^5}$.

**Step 3 (hard).** Force $F$, speed $v$ and time $T$ are taken as basic. Write the dimension of mass and of energy in them.

*Answer:* $F=m\frac vT$: $m=\mathbf{F\thinspace v^{-1}T}$.

Energy = force × way $=F\cdot vT$: $\mathbf{F\thinspace v\thinspace T}$. Use known formulas: faster than three equations.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--newton-to-dyne) · [M11](./02-solved-numericals.md#m11--a-new-system-of-units) · [P20](./03-practice.md#p20--g-in-cgs-units) · [P21](./03-practice.md#p21--power-in-new-units) · [P37](./03-practice.md#p37--energy-velocity-time) · [A3](./02-solved-numericals.md#a3--units-made-from-nature)

---

<a id="l6"></a>
## 6. How many digits are honest?

![6. How many digits are honest?](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

With a ruler you measure $8.4$ cm and $3.1$ cm. The calculator says: area $26.04$ $\mathrm{cm^2}$. Do you really know the hundredths of a square centimetre? No. Digits that nobody knows are lies.


**🤔 Think**

1. **Significant figures:** all digits you know, plus the first uncertain one.
2. Zeros **in front** only place the point: $0.0023$ has $2$. Zeros **between** count: $1007$ has $4$. Zeros at the end **after** a point count: $2.300$ has $4$.
3. Multiply, divide: the poorest **relative** knowledge decides: fewest significant figures.
4. Add, subtract: the poorest **place** decides: fewest decimal places.
5. Round only at the **end**.

**⭐ Result**

$$\boxed{\times,\div:\ \text{fewest figures}\qquad+,-:\ \text{fewest decimal places}}$$

**🔍 Test it**

$8.4\cdot3.1$: if the true values are $8.35$ and $3.05$: $25.5$. With $8.45$ and $3.15$: $26.6$. So only "$26$" is honest: $2$ figures. Correct.

**⚠️ A common wrong idea**

Rule for products in a sum. $100.2+0.03$: not "one figure", but one decimal place: $100.2$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Is $5.0$ cm the same as $5$ cm?

*Answer:* As a length yes, as a message no. $5.0$ says: between $4.95$ and $5.05$. $5$ says only: between $4.5$ and $5.5$.

**Step 1 (easy).** How many significant figures: $0.00420$; $3.007$; $6.02\cdot10^{23}$?

*Answer:* $\mathbf3$ ($4$, $2$ and the last $0$), $\mathbf4$, $\mathbf3$.

**Step 2 (medium).** A sheet is $12.5$ cm by $4.2$ cm. Give area and perimeter properly.

*Answer:* Area $52.5$: two figures: $\mathbf{52}$ $\mathbf{cm^2}$ (an exact $5$: make the last digit even).

Perimeter $2\cdot(12.5+4.2)=33.4$: one decimal: $\mathbf{33.4}$ **cm**.

**Step 3 (hard).** A box weighs $2.3$ kg. Two gold pieces of $20.15$ g and $20.17$ g are put in. Give the total mass and the difference of the pieces. What is strange about the difference?

*Answer:* $2.3+0.02015+0.02017=2.34\to\mathbf{2.3}$ **kg**: the gold is not even noticed.

$20.17-20.15=\mathbf{0.02}$ **g**: from four figures only **one** is left. Subtracting nearly equal values destroys knowledge.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--counting-significant-figures) · [B2](./02-solved-numericals.md#b2--rounding-off) · [B8](./02-solved-numericals.md#b8--adding-measured-values) · [B9](./02-solved-numericals.md#b9--multiplying-measured-values) · [P1](./03-practice.md#p1--count-them) · [P6](./03-practice.md#p6--subtract-correctly) · [P7](./03-practice.md#p7--divide-correctly) · [P30](./03-practice.md#p30--coins-in-a-box)

---

<a id="l7"></a>
## 7. Every measurement has an error

![7. Every measurement has an error](./assets/learn/l7.webp)

🎬 **Moving picture.** Two archers. The first hits always the same place, but the wrong one. The second scatters around the middle. Precise is not accurate.

![Moving picture: scatter](./assets/anim/scatter.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Measure the width of your desk five times, to the tenth of a millimetre. You will get five different values. Nobody made a mistake. That is what measuring is like.


**🤔 Think**

1. **Random** errors go up and down. Take many readings: the **mean** is the best value.
2. How much do they scatter? Take the distance of each reading from the mean, without sign, and average: the mean absolute error $\Delta a$.
3. Is $1$ mm much? For a pencil yes, for a road no. So compare with the value: **relative** error $\frac{\Delta a}a$.
4. **Systematic** errors push always to the same side (wrong zero). The mean does not help. You must find the cause.

**⭐ Result**

$$\boxed{a=\bar a\pm\Delta a\qquad\text{relative: }\frac{\Delta a}{\bar a}\qquad\text{per cent: }\times100}$$

**🔍 Test it**

Readings $2.0,\ 2.2,\ 2.4$: mean $2.2$, distances $0.2,0,0.2$: $\Delta a=0.13$. So $2.2\pm0.1$: all readings lie near. Correct.

**⚠️ A common wrong idea**

"More decimal places, so a better measurement." A watch that shows hundredths but is five minutes late is **precise** and **not accurate**.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You measure ten times instead of once. Which error becomes smaller?

*Answer:* Only the random one. A wrong zero is contained in all ten readings.

**Step 1 (easy).** A resistor of $200$ Ω is measured with an error of $4$ Ω. Find the relative error in per cent.

*Answer:* $\frac4{200}=\mathbf{2\thinspace\%}$.

**Step 2 (medium).** Five readings of a period: $2.63,\ 2.56,\ 2.42,\ 2.71,\ 2.80$ s. Give the result with its error.

*Answer:* Mean $\frac{13.12}5=2.62$. Distances: $0.01,\ 0.06,\ 0.20,\ 0.09,\ 0.18$: mean $\frac{0.54}5=0.11$.

$\mathbf{(2.6\pm0.1)}$ **s**, about $4\thinspace\%$. More digits would be dishonest.

**Step 3 (hard).** A stopwatch has an error of $0.1$ s from your finger. You want the period (about $2$ s) of a pendulum to $0.1\thinspace\%$. How many swings must you count?

*Answer:* For $n$ swings the time is $2n$ and the error stays $0.1$: $\frac{0.1}{2n}\le0.001$.

$n\ge\mathbf{50}$. The error is **divided** by the number of swings.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--percentage-error) · [M7](./02-solved-numericals.md#m7--mean-of-several-readings) · [P8](./03-practice.md#p8--simple-error) · [P25](./03-practice.md#p25--four-readings)

---

<a id="l8"></a>
## 8. Adding: absolute errors add

![8. Adding: absolute errors add](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two sticks: $(20\pm1)$ cm and $(15\pm1)$ cm. Put them in a line. In the worst case both are too long, or both too short. How sure are you of the sum?


**🤔 Think**

1. Longest: $21+16=37$. Shortest: $19+14=33$.
2. So $35\pm2$: the errors **add**.
3. Now the difference: longest first with shortest second: $21-14=7$. Shortest with longest: $19-16=3$.
4. $5\pm2$: the errors add **again**! They do not know that you subtract.

**⭐ Result**

$$\boxed{Z=A\pm B:\quad\Delta Z=\Delta A+\Delta B}$$

**🔍 Test it**

Sum: $\frac2{35}=6\thinspace\%$. Difference: $\frac25=40\thinspace\%$. A small difference of large numbers is very uncertain. Correct, and important.

**⚠️ A common wrong idea**

"$20-15$: errors $1-1=0$." Then you would know the difference exactly, from two inexact values. Impossible.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You want the thickness of one sheet of paper. Why do you measure $500$ sheets together?

*Answer:* The ruler's error of $0.5$ mm is then divided by $500$.

**Step 1 (easy).** A temperature rises from $(20\pm0.5)$ °C to $(50\pm0.5)$ °C. Give the rise with its error.

*Answer:* $\mathbf{(30\pm1)}$ **°C**.

**Step 2 (medium).** Resistors $R_1=(100\pm3)$ Ω and $R_2=(200\pm4)$ Ω in series. Give the total and the per cent error.

*Answer:* $\mathbf{(300\pm7)}$ **Ω**. $\frac7{300}=\mathbf{2.3\thinspace\%}$.

**Step 3 (hard).** A bottle weighs $(500\pm1)$ g full of oil and $(460\pm1)$ g empty. The oil has the volume $(50\pm1)$ $\mathrm{cm^3}$. Find the density and its per cent error. Which measurement should be improved?

*Answer:* Mass $40\pm2$ g: $5\thinspace\%$. Volume $2\thinspace\%$. Quotient: relative errors add: $7\thinspace\%$ (next lesson).

$\frac{40}{50}=\mathbf{0.80}$ $\mathbf{g/cm^3}$, $\pm\mathbf{7\thinspace\%}$. Improve the **balance**, although each weighing was exact to $0.2\thinspace\%$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--resistances-in-series) · [M15](./02-solved-numericals.md#m15--small-difference-big-error) · [P9](./03-practice.md#p9--difference-with-error)

---

<a id="l9"></a>
## 9. Multiplying: relative errors add

![9. Multiplying: relative errors add](./assets/learn/l9.webp)

🎬 **Moving picture.** Both sides grow by 10 %. Two strips are added: 10 % and 10 %. The tiny corner hardly counts.

![Moving picture: area](./assets/anim/area.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A square with a side of $10$ cm. You measure the side $1\thinspace\%$ too long. How wrong is the area? Not $1\thinspace\%$. Draw it, then you see it.


**🤔 Think**

1. Rectangle $a\cdot b$. Let $a$ grow by $\Delta a$ and $b$ by $\Delta b$.
2. New area: two strips, $b\Delta a$ and $a\Delta b$, and a tiny corner.
3. Divide by $ab$: $\frac{\Delta a}a+\frac{\Delta b}b$. So **relative** errors add. The corner ($1\thinspace\%$ of $1\thinspace\%$) is forgotten.
4. $a^2=a\cdot a$: twice the relative error. $a^3$: three times.
5. Dividing: $\frac1b$ is wrong by the same per cent. Worst case: add.

**⭐ Result**

$$\boxed{Z=\frac{A^pB^q}{C^r}:\quad\frac{\Delta Z}Z=p\frac{\Delta A}A+q\frac{\Delta B}B+r\frac{\Delta C}C}$$

**🔍 Test it**

Side $10\to10.1$: area $100\to102.01$: $2\thinspace\%$. Correct.

**⚠️ A common wrong idea**

Subtracting the error of the denominator. Errors never help each other in the worst case: **always plus**, also for $r$.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** In $g=\frac{4\pi^2l}{T^2}$: which measurement needs the greatest care?

*Answer:* $T$, because its relative error counts twice. And $4\pi^2$ has no error at all.

**Step 1 (easy).** The edge of a cube has an error of $2\thinspace\%$. How large is the error of its volume and of its surface?

*Answer:* $\mathbf{6\thinspace\%}$ and $\mathbf{4\thinspace\%}$.

**Step 2 (medium).** $P=\frac{a^3b^2}{\sqrt c\thinspace d}$, with errors $1\thinspace\%$, $3\thinspace\%$, $4\thinspace\%$, $2\thinspace\%$ for $a,b,c,d$. Find the error of $P$.

*Answer:* $3\cdot1+2\cdot3+\frac12\cdot4+2=\mathbf{13\thinspace\%}$.

**Step 3 (hard).** A pendulum: $l=20.0$ cm measured to $1$ mm, $100$ swings take $90$ s, measured to $1$ s. Find $g$ and its error.

*Answer:* $T=0.90$ s: $g=\frac{4\pi^2\cdot0.200}{0.81}=\mathbf{9.7}$ $\mathbf{m/s^2}$.

$\frac{0.1}{20}+2\cdot\frac1{90}=0.5\thinspace\%+2.2\thinspace\%=2.7\thinspace\%$: $\pm\mathbf{0.3}$. (The number $100$ is exact: the relative error of $T$ is that of the $90$ s.)

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--a-power-doubles-the-error) · [M4](./02-solved-numericals.md#m4--density-of-a-cube) · [M5](./02-solved-numericals.md#m5--finding-g-with-a-pendulum) · [M6](./02-solved-numericals.md#m6--volume-of-a-sphere) · [M8](./02-solved-numericals.md#m8--four-measured-quantities) · [P10](./03-practice.md#p10--square-and-cube) · [P22](./03-practice.md#p22--volume-of-a-cylinder) · [P23](./03-practice.md#p23--kinetic-energy) · [P24](./03-practice.md#p24--ohms-law) · [P29](./03-practice.md#p29--area-with-error) · [P43](./03-practice.md#p43--which-error-dominates) · [P44](./03-practice.md#p44--density-of-a-ball) · [A5](./02-solved-numericals.md#a5--surface-area-of-a-wire)

---

<a id="l10"></a>
## 10. Harder: a letter that appears twice

![10. Harder: a letter that appears twice](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$Z=\frac a{a+b}$. The rule says: add the errors of $a$ and of $a+b$. But if $a$ is too large, then above **and** below grow together. They partly cancel! The simple rule gives too much.


**🤔 Think**

1. The rules are for **independent** pieces. So first rewrite, until each letter appears only **once**.
2. If this is impossible, ask: how strongly does $Z$ react if only $a$ moves a little? That is the derivative: $\Delta Z=\left|\frac{dZ}{da}\right|\Delta a$. Then add for all letters.
3. $\frac1Z=\frac1A+\frac1B$: a small change of $\frac1A$ is $\frac{\Delta A}{A^2}$. So $\frac{\Delta Z}{Z^2}=\frac{\Delta A}{A^2}+\frac{\Delta B}{B^2}$.
4. $Z=e^{kx}$: the **relative** error is $k\thinspace\Delta x$.

**⭐ Result**

$$\boxed{\Delta Z=\left|\frac{\partial Z}{\partial A}\right|\Delta A+\left|\frac{\partial Z}{\partial B}\right|\Delta B}$$

(each term: only this letter moves)

**🔍 Test it**

$Z=a^2$: $\Delta Z=2a\Delta a$, so $\frac{\Delta Z}Z=2\frac{\Delta a}a$: the old rule. Correct.

**⚠️ A common wrong idea**

Using $\frac{R_1R_2}{R_1+R_2}$ with the product rule. $R_1$ appears twice. Take $\frac1R=\frac1{R_1}+\frac1{R_2}$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $Z=\frac ab\cdot b$. What is the error of $Z$, and what would a blind use of the rule say?

*Answer:* $Z=a$: only the error of $a$. The rule would add twice the error of $b$. First simplify.

**Step 1 (easy).** $R_1=(100\pm3)$ Ω, $R_2=(200\pm4)$ Ω in parallel. Find $R$ with its error.

*Answer:* $R=66.7$ Ω. $\Delta R=66.7^2\left(\frac3{100^2}+\frac4{200^2}\right)=4444\cdot0.0004=1.8$.

$\mathbf{(66.7\pm1.8)}$ **Ω**.

**Step 2 (medium).** $N=N_0e^{-kt}$ with $k=0.50$ per second (exact) and $t=(4.0\pm0.1)$ s. Find the per cent error of $N$.

*Answer:* $\frac{\Delta N}N=k\Delta t=0.05$: $\mathbf{5\thinspace\%}$, although $t$ has only $2.5\thinspace\%$.

**Step 3 (hard).** $Z=\frac{a-b}{a+b}$ with $a=(30\pm1)$, $b=(10\pm1)$. Find $Z$ and its true greatest error.

*Answer:* $Z=0.5$. Divide by $b$: only the ratio $q=\frac ab=3$ matters: $\frac{\Delta q}q=\frac1{30}+\frac1{10}=0.133$, $\Delta q=0.4$.

$Z=\frac{q-1}{q+1}=1-\frac2{q+1}$: $\Delta Z=\frac2{(q+1)^2}\Delta q=\frac2{16}\cdot0.4=\mathbf{0.05}$.

(The blind rule: $\frac2{20}+\frac2{40}=15\thinspace\%$, that is $0.075$: too much.)

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--resistances-in-parallel) · [A2](./02-solved-numericals.md#a2--focal-length) · [A6](./02-solved-numericals.md#a6--the-same-quantity-twice) · [A7](./02-solved-numericals.md#a7--error-inside-an-exponential) · [A14](./02-solved-numericals.md#a14--how-many-swings-should-i-count) · [A15](./02-solved-numericals.md#a15--youngs-modulus-of-a-wire) · [P31](./03-practice.md#p31--parallel-again) · [P32](./03-practice.md#p32--appears-twice) · [P33](./03-practice.md#p33--decay)

---

<a id="l11"></a>
## 11. The vernier: reading between the lines

![11. The vernier: reading between the lines](./assets/learn/l11.webp)

🎬 **Moving picture.** The small scale slides. Look for the line that stands exactly opposite a line of the main scale. Here you read tenths.

![Moving picture: vernier](./assets/anim/vernier.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On a ruler you can estimate half a millimetre, no more. But your eye is excellent at one thing: seeing whether two lines meet **exactly**. The vernier uses this gift.


**🤔 Think**

1. $10$ vernier divisions are as long as $9$ mm. So each is $0.9$ mm: $0.1$ mm **shorter** than a main division.
2. Zero on zero. Push by $0.1$ mm: now line $1$ meets a line. Push by $0.2$: line $2$ meets. And so on.
3. So the number of the meeting line tells the tenths.
4. **Least count** = main division − vernier division.
5. Closed, but not at zero? This **zero error** is contained in every reading. Subtract it, with its sign.

**⭐ Result**

$$\boxed{\text{reading}=\text{main scale}+n\cdot LC\qquad\text{true}=\text{reading}-\text{zero error}}$$

**🔍 Test it**

$N$ vernier divisions $=(N-1)$ main: $LC=1-\frac{N-1}N=\frac1N$ division. For $N=10$: $0.1$ mm. Correct.

**⚠️ A common wrong idea**

Reading the main scale at the line that meets. The main reading is taken at the **zero** of the vernier. The meeting line gives only $n$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The vernier zero stands a little **left** of the main zero when closed. Are your readings too large or too small?

*Answer:* Too small: the scale starts below zero. The zero error is negative, and subtracting it **adds** something.

**Step 1 (easy).** $20$ vernier divisions are as long as $19$ mm. Find the least count. The zero stands behind $24$ mm, line $7$ meets. Find the reading.

*Answer:* $\frac1{20}=\mathbf{0.05}$ **mm**. $24+7\cdot0.05=\mathbf{24.35}$ **mm**.

**Step 2 (medium).** $LC=0.1$ mm. Closed, the vernier zero is left of zero, and line $6$ of $10$ meets. A ball reads $32$ mm and line $4$. Find its diameter.

*Answer:* Zero error: $-1+6\cdot0.1=-0.4$ mm (that is $-(10-6)\cdot0.1$).

$32.4-(-0.4)=\mathbf{32.8}$ **mm**.

**Step 3 (hard).** Strange vernier: $10$ vernier divisions equal $11$ mm. The zero lies between $15$ and $16$ mm, and line $3$ meets a main line. Find the reading.

*Answer:* Each vernier division is $1.1$ mm. If the zero is at $x$, then line $3$ is at $x+3.3$, and this is a whole number.

$x$ between $15$ and $16$: $x+3.3=19$: $x=\mathbf{15.7}$ **mm**. Do not trust the formula, use the picture.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--reading-a-vernier) · [M12](./02-solved-numericals.md#m12--vernier-with-positive-zero-error) · [M13](./02-solved-numericals.md#m13--vernier-with-negative-zero-error) · [P12](./03-practice.md#p12--finer-vernier) · [P26](./03-practice.md#p26--vernier-with-zero-error) · [P28](./03-practice.md#p28--half-millimetre-scale) · [P34](./03-practice.md#p34--strange-vernier) · [P35](./03-practice.md#p35--longer-vernier-divisions) · [A4](./02-solved-numericals.md#a4--two-unusual-verniers)

---

<a id="l12"></a>
## 12. The screw: a turn becomes a tiny step

![12. The screw: a turn becomes a tiny step](./assets/learn/l12.webp)

🎬 **Moving picture.** One full turn moves the screw by one pitch, half a millimetre. On the drum it is divided into 50 parts.

![Moving picture: screw](./assets/anim/screw.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

How do you measure the thickness of a hair, $0.07$ mm? Turn a screw. A full turn, a long way for your fingers, moves it only half a millimetre. The screw is a **magnifying glass** for lengths.


**🤔 Think**

1. **Pitch:** how far the screw moves in one full turn, e.g. $0.5$ mm.
2. The drum has $50$ marks round its edge. One mark is $\frac1{50}$ of a turn: $\frac{0.5}{50}=0.01$ mm.
3. Read what is visible on the sleeve (full steps), then add the marks of the drum.
4. Zero error as with the vernier: closed, but the drum shows not $0$. Subtract with sign.

**⭐ Result**

$$\boxed{LC=\frac{\text{pitch}}{\text{marks on the drum}}\qquad\text{reading}=\text{sleeve}+n\cdot LC}$$

**🔍 Test it**

$n=50$: $50\cdot0.01=0.5$ mm: exactly one step on the sleeve. Correct.

**⚠️ A common wrong idea**

Overlooking the half-millimetre line on the sleeve. Then the result is wrong by $0.50$ mm: the most frequent mistake.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must you always turn the screw in the **same** direction before reading?

*Answer:* There is a little play in the thread. When you change the direction, the drum turns a bit without moving the screw (backlash).

**Step 1 (easy).** In $5$ full turns a screw moves $2.5$ mm. The drum has $100$ marks. Find pitch and least count.

*Answer:* $\mathbf{0.5}$ **mm** and $\mathbf{0.005}$ **mm**.

**Step 2 (medium).** Pitch $1$ mm, $100$ marks. Sleeve $3$ mm, drum $47$. Closed the drum showed $+4$. Find the thickness.

*Answer:* $3.47-0.04=\mathbf{3.43}$ **mm**.

**Step 3 (hard).** A wire: length $(50.0\pm0.1)$ cm, mass $(3.0\pm0.1)$ g, diameter $(1.00\pm0.01)$ mm. Find the density with its error, and the weakest point of the experiment.

*Answer:* $V=\frac\pi4(0.100)^2\cdot50=0.393\ \mathrm{cm^3}$: $\rho=\mathbf{7.6}$ $\mathbf{g/cm^3}$.

Errors: $0.2\thinspace\%+3.3\thinspace\%+2\cdot1\thinspace\%=5.5\thinspace\%$: $\pm\mathbf{0.4}$. Weakest: the **balance**. A better screw gauge would help little.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--reading-a-screw-gauge) · [M14](./02-solved-numericals.md#m14--screw-gauge-with-zero-error) · [P13](./03-practice.md#p13--pitch-of-a-screw) · [P27](./03-practice.md#p27--negative-zero-error)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
