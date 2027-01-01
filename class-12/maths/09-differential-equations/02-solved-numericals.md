# Differential Equations — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $y'=\frac{dy}{dx}$. IF = integrating factor. $C$ = any constant; it may change its value from line to line. A starting value such as $y(0)=2$ fixes $C$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Order and degree · [B2](#b2) Not defined · [B3](#b3) Test a solution · [B4](#b4) Two constants · [B5](#b5) Lines · [B6](#b6) Separate · [B7](#b7) Two arcs · [B8](#b8) Sum in the exponent · [B9](#b9) Homogeneous · [B10](#b10) Linear · [B11](#b11) First divide · [B12](#b12) With tan · [B13](#b13) Bacteria · [B14](#b14) Slope and point · [B15](#b15) Constants

**🟡 Medium** — [M1](#m1) Melt the constants · [M2](#m2) Circles touching the axis · [M3](#m3) Sum squared · [M4](#m4) Sum of squares · [M5](#m5) Logs inside · [M6](#m6) Starting value and maximum · [M7](#m7) Turn it round · [M8](#m8) Arc tangent · [M9](#m9) Hot tea · [M10](#m10) Halved tangent · [M11](#m11) Slope is the sum · [M12](#m12) With a root · [M13](#m13) See the piece · [M14](#m14) Mothball · [M15](#m15) Value at 2

**🔴 Advanced** — [A1](#a1) Bernoulli · [A2](#a2) Angle inside · [A3](#a3) At right angles · [A4](#a4) Salt · [A5](#a5) Integral inside · [A6](#a6) JEE classic · [A7](#a7) Empty tank · [A8](#a8) Shift first · [A9](#a9) Read the field · [A10](#a10) Second order · [A11](#a11) Limited growth · [A12](#a12) One third of the rectangle · [A13](#a13) JEE Main type · [A14](#a14) Hidden linear · [A15](#a15) From a rule

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Order and degree

![B1 Order and degree](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Give order and degree: (a) $y''+(y')^3=x$, (b) $(y''')^2+y'=y$, (c) $\sqrt{1+(y')^2}=y''$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- order, degree → highest derivative, its power

**2. Which idea, and why?** The root hides the degree.

📖 **Not clear yet? Read:** [Lesson 2: Order and degree](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** (c) square first.

**✅ Answer.** (a) $2$, $1$; (b) $3$, $2$; (c) $2$, $2$

**🔍 Does it make sense?** $1+(y')^2=(y'')^2$. ✓

</details>

---

<a id="b2"></a>
### B2 · Not defined

![B2 Not defined](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Order and degree of $y''+\sin(y')=0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- derivative inside a sine → no polynomial

**2. Which idea, and why?** Then there is no power.

📖 **Not clear yet? Read:** [Lesson 2: Order and degree](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $\sin(y')$ is not a polynomial.

**✅ Answer.** order $2$, degree not defined

**🔍 Does it make sense?** Order is still clear: $y''$. ✓

</details>

---

<a id="b3"></a>
### B3 · Test a solution

![B3 Test a solution](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

For which $r$ is $y=e^{rx}$ a solution of $y''-y'-2y=0$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- $e^{rx}$ → each derivative brings $r$

**2. Which idea, and why?** $e^{rx}$ cancels.

📖 **Not clear yet? Read:** [Lesson 1: An equation that gives directions](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $r^2-r-2=0$.

**✅ Answer.** $2$ and $-1$

**🔍 Does it make sense?** $4-2-2=0$; $1+1-2=0$. ✓

</details>

---

<a id="b4"></a>
### B4 · Two constants

![B4 Two constants](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Find the equation of the family $y=A\cos2x+B\sin2x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- two constants → derive twice

**2. Which idea, and why?** Cosine and sine return with $-4$.

📖 **Not clear yet? Read:** [Lesson 3: From a family to its equation](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** Differentiate twice: $y''=-4y$.

**✅ Answer.** $y''+4y=0$

**🔍 Does it make sense?** $(\cos2x)''=-4\cos2x$. ✓

</details>

---

<a id="b5"></a>
### B5 · Lines

![B5 Lines](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find the equation of all lines through the origin (not vertical).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- lines through the origin → one constant

**2. Which idea, and why?** The slope itself is $m$.

📖 **Not clear yet? Read:** [Lesson 3: From a family to its equation](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $y=mx$, $m=y'$.

**✅ Answer.** $xy'=y$

**🔍 Does it make sense?** $y=3x$: $x\cdot3=y$. ✓

</details>

---

<a id="b6"></a>
### B6 · Separate

![B6 Separate](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

$y'=xy$, $y(0)=2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- $xy$ → separate

**2. Which idea, and why?** $\dfrac{dy}y=x\thinspace dx$.

📖 **Not clear yet? Read:** [Lesson 4: Separate](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $\ln|y|=\frac{x^2}2+C$.

**✅ Answer.** $y=2e^{x^2/2}$

**🔍 Does it make sense?** $y(0)=2$. ✓

</details>

---

<a id="b7"></a>
### B7 · Two arcs

![B7 Two arcs](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

$y'=\frac{1+y^2}{1+x^2}$, $y(0)=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- same form above and below → two $\tan^{-1}$

**2. Which idea, and why?** The tangent of a sum gives the fraction.

📖 **Not clear yet? Read:** [Lesson 4: Separate](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $\tan^{-1}y=\tan^{-1}x+\frac\pi4$.

**✅ Answer.** $y=\frac{1+x}{1-x}$

**🔍 Does it make sense?** $x=0$: $1$. ✓

</details>

---

<a id="b8"></a>
### B8 · Sum in the exponent

![B8 Sum in the exponent](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

$y'=e^{x+y}$, $y(0)=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- $e^{x+y}$ → $e^x\cdot e^y$

**2. Which idea, and why?** Then it can be separated.

📖 **Not clear yet? Read:** [Lesson 4: Separate](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $e^{-y}dy=e^xdx$: $-e^{-y}=e^x+C$.

**✅ Answer.** $e^x+e^{-y}=2$

**🔍 Does it make sense?** $1+1=2$. ✓

</details>

---

<a id="b9"></a>
### B9 · Homogeneous

![B9 Homogeneous](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

$y'=\frac{x+y}x$, $x\gt0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- $\dfrac{x+y}x=1+v$ → $y=vx$

**2. Which idea, and why?** $v+xv'=1+v$.

📖 **Not clear yet? Read:** [Lesson 5: Equal degrees and sums inside](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $y=vx$: $xv'=1$.

**✅ Answer.** $y=x\ln x+Cx$

**🔍 Does it make sense?** $y'=\ln x+1+C=\dfrac yx+1$. ✓

</details>

---

<a id="b10"></a>
### B10 · Linear

![B10 Linear](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

$y'+y=e^x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- $y'+y$ → linear, $P=1$

**2. Which idea, and why?** The factor makes a product rule.

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** IF $=e^x$: $ye^x=\frac{e^{2x}}2+C$.

**✅ Answer.** $y=\frac{e^x}2+Ce^{-x}$

**🔍 Does it make sense?** $\dfrac{e^x}2+\dfrac{e^x}2=e^x$. ✓

</details>

---

<a id="b11"></a>
### B11 · First divide

![B11 First divide](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

$xy'+2y=x^2$, $y(1)=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- $x$ before $y'$ → divide first

**2. Which idea, and why?** $P$ can only be read then.

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $P=\frac2x$, IF $=x^2$: $yx^2=\frac{x^4}4+C$.

**✅ Answer.** $y=\frac14\left(x^2-\frac1{x^2}\right)$

**🔍 Does it make sense?** $y(1)=\dfrac14(1-1)=0$. ✓

**🩺 Where students slip.** IF $=e^{2x}$.

</details>

---

<a id="b12"></a>
### B12 · With tan

![B12 With tan](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

$y'+y\tan x=\cos x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- $\tan x$ → IF $\sec x$

**2. Which idea, and why?** $e^{-\ln\cos x}$.

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** IF $=\sec x$: $y\sec x=x+C$.

**✅ Answer.** $y=(x+C)\cos x$

**🔍 Does it make sense?** $\cos x\cdot\sec x=1$: integral $x$. ✓

</details>

---

<a id="b13"></a>
### B13 · Bacteria

![B13 Bacteria](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

A culture grows at a rate proportional to its size and doubles in $3$ h. When is it $8$ times as big?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "proportional to its size" → equal factors

**2. Which idea, and why?** $8=2^3$.

📖 **Not clear yet? Read:** [Lesson 8: Growth, decay, cooling](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** Three doublings.

**✅ Answer.** after $9$ h

**🔍 Does it make sense?** $3\cdot3=9$. ✓

</details>

---

<a id="b14"></a>
### B14 · Slope and point

![B14 Slope and point](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

A curve through $(3,4)$ has the slope $-\frac xy$ at each point. Find it.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- slope and a point → equation and $C$

**2. Which idea, and why?** It can be separated.

📖 **Not clear yet? Read:** [Lesson 9: Curves with a property](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $y\thinspace dy=-x\thinspace dx$.

**✅ Answer.** $x^2+y^2=25$

**🔍 Does it make sense?** $9+16=25$. ✓

</details>

---

<a id="b15"></a>
### B15 · Constants

![B15 Constants](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

How many free constants has (a) the general, (b) a particular solution of an equation of order $3$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- general / particular → order / none

**2. Which idea, and why?** Each integration brings one constant.

📖 **Not clear yet? Read:** [Lesson 1: An equation that gives directions](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** By definition.

**✅ Answer.** (a) $3$; (b) $0$

**🔍 Does it make sense?** $y'''=0$: $y=ax^2+bx+c$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Melt the constants

![M1 Melt the constants](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Find the order of the equation of $y=(c_1+c_2)\cos(x+c_3)-c_4e^{x+c_5}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- many $c$ → which melt together?

**2. Which idea, and why?** The order is the number of free ones.

**3. My strategy.** Rewrite, count.

📖 **Not clear yet? Read:** [Lesson 3: From a family to its equation](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** How many constants are really free?

**Step 1.** $c_1+c_2=A$ is one constant.

**Step 2.** $c_4e^{x+c_5}=c_4e^{c_5}\cdot e^x=Be^x$: one constant.

**Step 3.** $y=A\cos(x+c_3)-Be^x$: $A$, $c_3$, $B$: three.

**✅ Answer.** $3$

**🔍 Does it make sense?** $5-2=3$. ✓

**🩺 Where students slip.** $5$.

</details>

---

<a id="m2"></a>
### M2 · Circles touching the axis

![M2 Circles touching the axis](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Find the equation of all circles that touch the x-axis at the origin.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- a family of circles → one constant $a$

**2. Which idea, and why?** One derivative and then $a$ out.

**3. My strategy.** Equation, derive, replace $a$.

📖 **Not clear yet? Read:** [Lesson 3: From a family to its equation](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** $x^2+y^2=2ay$.

**Step 1.** Centre $(0,a)$, radius $a$: $x^2+y^2=2ay$.

**Step 2.** Derive: $2x+2yy'=2ay'$.

**Step 3.** $2a=\dfrac{x^2+y^2}y$ put in: $2xy+2y^2y'=(x^2+y^2)y'$.

**Step 4.** $(x^2-y^2)y'=2xy$.

**✅ Answer.** $(x^2-y^2)y'=2xy$

**🔍 Does it make sense?** Point $(a,a)$: $0\cdot y'=2a^2$: vertical tangent. ✓

**🩺 Where students slip.** Leaving $a$ in.

</details>

---

<a id="m3"></a>
### M3 · Sum squared

![M3 Sum squared](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

$y'=(x+y)^2$, $y(0)=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- $(x+y)^2$ → the sum as a new letter

**2. Which idea, and why?** Then it can be separated.

**3. My strategy.** $u'$, integrate, start value, back.

📖 **Not clear yet? Read:** [Lesson 5: Equal degrees and sums inside](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $u=x+y$.

**Step 1.** $u=x+y$: $u'=1+y'=1+u^2$.

**Step 2.** $\dfrac{du}{1+u^2}=dx$: $\tan^{-1}u=x+C$.

**Step 3.** $u(0)=0$: $C=0$: $x+y=\tan x$: $y=\tan x-x$.

**✅ Answer.** $y=\tan x-x$

**🔍 Does it make sense?** $y'=\sec^2x-1=\tan^2x=(x+y)^2$. ✓

**🩺 Where students slip.** $u'=u^2$.

</details>

---

<a id="m4"></a>
### M4 · Sum of squares

![M4 Sum of squares](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

$y'=\frac{x^2+y^2}{2xy}$, the curve goes through $(1,0)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- all terms of degree $2$ → $y=vx$

**2. Which idea, and why?** Only $\dfrac yx$ matters.

**3. My strategy.** $v$, take it away, separate, go back.

📖 **Not clear yet? Read:** [Lesson 5: Equal degrees and sums inside](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** $y=vx$.

**Step 1.** $xv'=\frac{1-v^2}{2v}$: $-\ln|1-v^2|=\ln|x|+C$.

**Step 2.** $x(1-v^2)=k$, $k=1$.

**✅ Answer.** $x^2-y^2=x$

**🔍 Does it make sense?** $(1,0)$: $1-0=1$. ✓

**🩺 Where students slip.** $xv'=\frac{1+v^2}{2v}$: $v$ not taken away.

</details>

---

<a id="m5"></a>
### M5 · Logs inside

![M5 Logs inside](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

$xy'=y(\ln y-\ln x+1)$, $x,y\gt0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- $\ln y-\ln x$ → $\ln v$

**2. Which idea, and why?** Homogeneous in disguise.

**3. My strategy.** $y=vx$, separate, two logarithms back.

📖 **Not clear yet? Read:** [Lesson 5: Equal degrees and sums inside](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $\ln y-\ln x=\ln v$.

**Step 1.** $v+xv'=v(\ln v+1)$: $\frac{dv}{v\ln v}=\frac{dx}x$.

**Step 2.** $\ln v=Cx$.

**✅ Answer.** $y=xe^{Cx}$

**🔍 Does it make sense?** $y=x$ ($C=0$): $x\cdot1=x(0+1)$. ✓

**🩺 Where students slip.** $\ln\ln v=\ln x+C$ and then $\ln v=x+C$.

</details>

---

<a id="m6"></a>
### M6 · Starting value and maximum

![M6 Starting value and maximum](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

$y'+2y\tan x=\sin x$, $y\left(\frac\pi3\right)=0$. Find $y$ and its greatest value.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- $y'+Py$ with $\tan$ → linear
- "greatest" → quadratic in $\cos x$

**2. Which idea, and why?** Two tasks after each other.

**3. My strategy.** Factor, start value, then the top.

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** IF $=\sec^2x$.

**Step 1.** $y\sec^2x=\sec x+C$, $C=-2$.

**Step 2.** $y=\cos x-2\cos^2x$: top at $\cos x=\frac14$.

**✅ Answer.** $y=\cos x-2\cos^2x$; $\frac18$

**🔍 Does it make sense?** $\dfrac14-\dfrac2{16}=\dfrac18$. ✓

**🩺 Where students slip.** IF $=2\sec x$.

</details>

---

<a id="m7"></a>
### M7 · Turn it round

![M7 Turn it round](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

$(x+2y^3)\thinspace y'=y$, $y\gt0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- $y^3$, but $x$ simple → $x$ as the function

**2. Which idea, and why?** In $x$ it is linear.

**3. My strategy.** Turn over, factor in $y$, integrate.

📖 **Not clear yet? Read:** [Lesson 7: Turn it round](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** $\frac{dx}{dy}$ is linear in $x$.

**Step 1.** Turn round: $\dfrac{dx}{dy}=\dfrac{x+2y^3}y$: $\dfrac{dx}{dy}-\dfrac xy=2y^2$.

**Step 2.** IF: $e^{-\ln y}=\dfrac1y$.

**Step 3.** $\left(\dfrac xy\right)'=2y$: $\dfrac xy=y^2+C$.

**Step 4.** $x=y^3+Cy$.

**✅ Answer.** $x=y^3+Cy$

**🔍 Does it make sense?** $3y^2+C-y^2-C=2y^2$. ✓

**🩺 Where students slip.** Forcing it into the form $y'+Py=Q$.

</details>

---

<a id="m8"></a>
### M8 · Arc tangent

![M8 Arc tangent](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

$(1+y^2)\thinspace dx=(\tan^{-1}y-x)\thinspace dy$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- $\tan^{-1}y$ beside $x$ → linear in $x$

**2. Which idea, and why?** $P=\dfrac1{1+y^2}$.

**3. My strategy.** Turn over, factor, by parts with $t$.

📖 **Not clear yet? Read:** [Lesson 7: Turn it round](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Linear in $x$, IF $=e^{\tan^{-1}y}$.

**Step 1.** With $t=\tan^{-1}y$: $xe^t=\int te^t\thinspace dt=(t-1)e^t+C$.

**✅ Answer.** $x=\tan^{-1}y-1+Ce^{-\tan^{-1}y}$

**🔍 Does it make sense?** $(t-1)e^t$ derived: $te^t$. ✓

**🩺 Where students slip.** IF $=\frac1{1+y^2}$.

</details>

---

<a id="m9"></a>
### M9 · Hot tea

![M9 Hot tea](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Tea of $100$ °C stands in a room of $20$ °C. After $10$ minutes it has $60$ °C. When has it $30$ °C?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- room temperature → difference

**2. Which idea, and why?** The difference halves, not the temperature.

**3. My strategy.** Differences, number of halvings.

📖 **Not clear yet? Read:** [Lesson 8: Growth, decay, cooling](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Work with the difference to the room.

**Step 1.** $80\to40$ in $10$ min: half. $80\to10$: three halves.

**✅ Answer.** after $30$ min

**🔍 Does it make sense?** $80,40,20,10$: $30$ min. ✓

**🩺 Where students slip.** $100\to60\to20$.

</details>

---

<a id="m10"></a>
### M10 · Halved tangent

![M10 Halved tangent](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

The piece of each tangent between the axes is halved at the point of contact. The curve goes through $(2,3)$. Find it.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "halved at the point of contact" → middle point

**2. Which idea, and why?** It fixes the slope.

**3. My strategy.** Axis points, slope, separate, point.

📖 **Not clear yet? Read:** [Lesson 9: Curves with a property](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** Tangent cuts the axes at $(2x,0)$ and $(0,2y)$.

**Step 1.** Contact $(x,y)$ is the middle: the tangent cuts at $(2x,0)$ and $(0,2y)$.

**Step 2.** Slope: $\dfrac{0-2y}{2x-0}=-\dfrac yx$.

**Step 3.** $\dfrac{dy}y=-\dfrac{dx}x$: $xy=C$.

**Step 4.** $(2,3)$: $C=6$.

**✅ Answer.** $xy=6$

**🔍 Does it make sense?** $y=\dfrac6x$: $y'=-\dfrac6{x^2}=-\dfrac yx$. ✓

**🩺 Where students slip.** Slope $\frac yx$.

</details>

---

<a id="m11"></a>
### M11 · Slope is the sum

![M11 Slope is the sum](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

A curve through the origin has at each point the slope $x+y$. Find it.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- slope $x+y$ → linear

**2. Which idea, and why?** $y$ to the left: $P=-1$.

**3. My strategy.** Factor, by parts, $C$ from the origin.

📖 **Not clear yet? Read:** [Lesson 9: Curves with a property](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** $y'-y=x$.

**Step 1.** IF $=e^{-x}$: $ye^{-x}=-(x+1)e^{-x}+C$, $C=1$.

**✅ Answer.** $y=e^x-x-1$

**🔍 Does it make sense?** $y'=e^x-1=x+y$. ✓

**🩺 Where students slip.** Forgetting $C$: $y=-x-1$ does not go through the origin.

</details>

---

<a id="m12"></a>
### M12 · With a root

![M12 With a root](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

$x\thinspace dy-y\thinspace dx=\sqrt{x^2+y^2}\thinspace dx$, $x\gt0$, $y(1)=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- root of degree $1$ → homogeneous

**2. Which idea, and why?** Dividing by $x$ leaves $v$.

**3. My strategy.** $y=vx$, separate, free the root.

📖 **Not clear yet? Read:** [Lesson 5: Equal degrees and sums inside](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $y=vx$.

**Step 1.** $xv'=\sqrt{1+v^2}$: $v+\sqrt{1+v^2}=kx$, $k=1$.

**Step 2.** $y+\sqrt{x^2+y^2}=x^2$.

**✅ Answer.** $y=\frac{x^2-1}2$

**🔍 Does it make sense?** $x=1$: $0$; $x=3$: $y=4$, $4+5=9$. ✓

**🩺 Where students slip.** Stopping at $\ln$.

</details>

---

<a id="m13"></a>
### M13 · See the piece

![M13 See the piece](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

$y\thinspace dx+(x-y^3)\thinspace dy=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- $y\thinspace dx+x\thinspace dy$ → product $xy$

**2. Which idea, and why?** A ready-made piece.

**3. My strategy.** Sort, see the piece, integrate.

📖 **Not clear yet? Read:** [Lesson 11: Pieces and right angles](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** $y\thinspace dx+x\thinspace dy=d(xy)$.

**Step 1.** Sort: $y\thinspace dx+x\thinspace dy=y^3dy$.

**Step 2.** Left: $d(xy)$.

**Step 3.** Integrate: $xy=\dfrac{y^4}4+C$.

**✅ Answer.** $xy=\frac{y^4}4+C$

**🔍 Does it make sense?** Derive: $x\thinspace dy+y\thinspace dx=y^3dy$. ✓

**🩺 Where students slip.** Long way over $y=vx$: not homogeneous.

</details>

---

<a id="m14"></a>
### M14 · Mothball

![M14 Mothball](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

A ball of camphor evaporates at a rate proportional to its surface. Its radius falls from $3$ mm to $2$ mm in $1$ month. When is it gone?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- "proportional to its surface" → compare with $V'$

**2. Which idea, and why?** The surface cancels.

**3. My strategy.** Derive $V$, compare, straight line.

📖 **Not clear yet? Read:** [Lesson 8: Growth, decay, cooling](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** $V'=-kS$ and $V'=S\thinspace r'$.

**Step 1.** $V=\dfrac43\pi r^3$: $V'=4\pi r^2r'=S\thinspace r'$.

**Step 2.** Given $V'=-kS$: $r'=-k$: constant.

**Step 3.** $1$ mm per month: $3$ mm need $3$ months.

**✅ Answer.** after $3$ months (from the start)

**🔍 Does it make sense?** $3-3\cdot1=0$. ✓

**🩺 Where students slip.** An exponential law.

</details>

---

<a id="m15"></a>
### M15 · Value at 2

![M15 Value at 2](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

$y'+\frac yx=x^2$, $y(1)=1$. Find $y(2)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- $y'+\dfrac yx$ → factor $x$

**2. Which idea, and why?** Left side becomes $(xy)'$.

**3. My strategy.** Factor, integrate, $C$, value.

📖 **Not clear yet? Read:** [Lesson 6: Linear: the magic factor](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** IF $=x$.

**Step 1.** $P=\dfrac1x$: IF $=x$: $(xy)'=x^3$.

**Step 2.** $xy=\dfrac{x^4}4+C$; $y(1)=1$: $C=\dfrac34$.

**Step 3.** $x=2$: $2y=4+\dfrac34$: $y=\dfrac{19}8$.

**✅ Answer.** $\frac{19}8$

**🔍 Does it make sense?** $\dfrac{4.75}2=2.375$. ✓

**🩺 Where students slip.** $C=1$ without calculation.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Bernoulli

![A1 Bernoulli](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

$y'+\frac yx=xy^2$, $y(1)=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** A disturbed linear equation.

**2. What do the words tell me?**

- $y^2$ on the right → Bernoulli

**3. What do I want, and what is my plan?**

- I want: $y(x)$.
- **My strategy:** Divide, new letter, linear, back.

**4. Which idea, and why?** $\dfrac1y$ makes the disturber **disappear**.

📖 **Not clear yet? Read:** [Lesson 10: Hidden linear equations](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** $z=\frac1y$.

**Step 1.** Divide by $y^2$: $\dfrac{y'}{y^2}+\dfrac1{xy}=x$.

**Step 2.** $z=\dfrac1y$, $z'=-\dfrac{y'}{y^2}$: $z'-\dfrac zx=-x$.

**Step 3.** IF $=\dfrac1x$: $\left(\dfrac zx\right)'=-1$: $z=-x^2+Cx$.

**Step 4.** $z(1)=1$: $C=2$: $y=\dfrac1{2x-x^2}$.

**✅ Answer.** $y=\frac1{2x-x^2}$

**🔍 Does it make sense?** $x=1$: $\dfrac1{2-1}=1$. ✓

**🩺 Where students slip.** Sign: $z'=-\frac{y'}{y^2}$.

</details>

---

<a id="a2"></a>
### A2 · Angle inside

![A2 Angle inside](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

$x\thinspace dy-y\thinspace dx=(x^2+y^2)\thinspace dx$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** The angle of a point grows evenly.

**2. What do the words tell me?**

- $x\thinspace dy-y\thinspace dx$ and $x^2+y^2$ → angle

**3. What do I want, and what is my plan?**

- I want: Solution.
- **My strategy:** Divide, see the piece, integrate.

**4. Which idea, and why?** The piece needs exactly this **divisor**.

📖 **Not clear yet? Read:** [Lesson 11: Pieces and right angles](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Divide by $x^2+y^2$.

**Step 1.** Divide: $\dfrac{x\thinspace dy-y\thinspace dx}{x^2+y^2}=dx$.

**Step 2.** Left: $d\left(\tan^{-1}\dfrac yx\right)$.

**Step 3.** $\tan^{-1}\dfrac yx=x+C$: $y=x\tan(x+C)$.

**✅ Answer.** $y=x\tan(x+C)$

**🔍 Does it make sense?** $\left(\dfrac yx\right)'=\dfrac{xy'-y}{x^2}$. ✓

**🩺 Where students slip.** Taking it as homogeneous: the degrees are not equal.

</details>

---

<a id="a3"></a>
### A3 · At right angles

![A3 At right angles](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

Find the curves that cut all parabolas $y^2=4ax$ at right angles.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** One family crosses another like streets.

**2. What do the words tell me?**

- "at right angles" → slope turned, with minus

**3. What do I want, and what is my plan?**

- I want: New family.
- **My strategy:** Remove $a$, change the slope, separate.

**4. Which idea, and why?** $a$ differs from curve to curve: it **must go**.

📖 **Not clear yet? Read:** [Lesson 11: Pieces and right angles](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** First remove $a$: $y'=\frac y{2x}$.

**Step 1.** $y^2=4ax$: $2yy'=4a=\dfrac{y^2}x$: $y'=\dfrac y{2x}$.

**Step 2.** Right angles: $y'=-\dfrac{2x}y$.

**Step 3.** $y\thinspace dy=-2x\thinspace dx$: $\dfrac{y^2}2=-x^2+C$.

**Step 4.** $2x^2+y^2=c$.

**✅ Answer.** $2x^2+y^2=c$ (ellipses)

**🔍 Does it make sense?** $\dfrac y{2x}\cdot\left(-\dfrac{2x}y\right)=-1$. ✓

**🩺 Where students slip.** $-\frac1{y'}$ with $a$ still inside.

</details>

---

<a id="a4"></a>
### A4 · Salt

![A4 Salt](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A tank holds $100$ L of pure water. Brine with $0.2$ kg/L flows in at $5$ L/min, the mixture flows out at $5$ L/min. When are $10$ kg of salt in the tank? ($\ln2=0.693$)

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Salt comes in and leaves again.

**2. What do the words tell me?**

- flow in, flow out → balance

**3. What do I want, and what is my plan?**

- I want: Time.
- **My strategy:** In minus out, solve, half of the limit.

**4. Which idea, and why?** The **outflow grows** with the salt.

📖 **Not clear yet? Read:** [Lesson 12: Tanks and limits](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** $m'=1-\frac m{20}$.

**Step 1.** In: $0.2\cdot5=1$ kg/min. Out: $\dfrac m{100}\cdot5=\dfrac m{20}$.

**Step 2.** $m'=1-\dfrac m{20}$, $m(0)=0$: $m=20(1-e^{-t/20})$.

**Step 3.** $m=10$: $e^{-t/20}=\dfrac12$: $t=20\ln2=13.9$ min.

**✅ Answer.** after $13.9$ min

**🔍 Does it make sense?** Limit $0.2\cdot100=20$. ✓

**🩺 Where students slip.** $10$ min: nothing flowing out.

</details>

---

<a id="a5"></a>
### A5 · Integral inside

![A5 Integral inside](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

$f(x)=x+\int_0^xf(t)\thinspace dt$. Find $f(\ln3)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** A function is made from its own area.

**2. What do the words tell me?**

- $\int_0^xf$ → derive, and put $x=0$

**3. What do I want, and what is my plan?**

- I want: $f(\ln3)$.
- **My strategy:** Start value, derive, solve.

**4. Which idea, and why?** The equation **hides** the start value.

📖 **Not clear yet? Read:** [Lesson 13: Integrals and second derivatives](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Differentiate; $f(0)=0$.

**Step 1.** $x=0$: $f(0)=0$.

**Step 2.** Derive: $f'=1+f$.

**Step 3.** $f+1=Ce^x$, $C=1$: $f=e^x-1$.

**Step 4.** $f(\ln3)=3-1=2$.

**✅ Answer.** $2$

**🔍 Does it make sense?** $x+\int_0^x(e^t-1)dt=x+e^x-1-x$. ✓

**🩺 Where students slip.** $f=Ce^x-1$ without the starting value.

</details>

---

<a id="a6"></a>
### A6 · JEE classic

![A6 JEE classic](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

$6\int_1^xf(t)\thinspace dt=3xf(x)-x^3-5$ for $x\ge1$. Find $f(2)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** Area and height are tied together.

**2. What do the words tell me?**

- integral from $1$ → $x=1$ gives $f(1)$

**3. What do I want, and what is my plan?**

- I want: $f(2)$.
- **My strategy:** Derive, linear equation, constant, value.

**4. Which idea, and why?** At $x=1$ the area is **zero**.

📖 **Not clear yet? Read:** [Lesson 13: Integrals and second derivatives](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** Differentiate; $x=1$ gives $f(1)$.

**Step 1.** $6f=3f+3xf'-3x^2$: $xf'-f=x^2$: $f=x^2+Cx$.

**Step 2.** $0=3f(1)-6$: $f(1)=2$, $C=1$.

**✅ Answer.** $6$

**🔍 Does it make sense?** $f=x^2+x$: $4+2=6$. ✓

**🩺 Where students slip.** $f(1)=0$.

</details>

---

<a id="a7"></a>
### A7 · Empty tank

![A7 Empty tank](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Water runs out of a hole in the bottom: $h'=-k\sqrt h$. The level falls from $100$ cm to $64$ cm in $10$ min. When is the tank empty (from the start)?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** The lower the water, the slower it runs.

**2. What do the words tell me?**

- $\sqrt h$ → separate

**3. What do I want, and what is my plan?**

- I want: Time until empty.
- **My strategy:** $\sqrt h$ against $t$: a straight line.

**4. Which idea, and why?** $\dfrac{dh}{\sqrt h}$ gives **$2\sqrt h$**.

📖 **Not clear yet? Read:** [Lesson 8: Growth, decay, cooling](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** $\sqrt h$ falls evenly.

**Step 1.** $2\sqrt h=-kt+C$: $\sqrt h$: $10\to8$ in $10$ min.

**✅ Answer.** $50$ min

**🔍 Does it make sense?** $10-2\cdot5=0$: five times $10$ min. ✓

**🩺 Where students slip.** $27.8$ min: $h$ falling evenly.

</details>

---

<a id="a8"></a>
### A8 · Shift first

![A8 Shift first](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

$y'=\frac{x+2y-3}{2x+y-3}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Constants disturb an equal-degree fraction.

**2. What do the words tell me?**

- two lines → move to their common point

**3. What do I want, and what is my plan?**

- I want: Solution.
- **My strategy:** Shift, $Y=vX$, separate, back.

**4. Which idea, and why?** In the new system the numbers **vanish**.

📖 **Not clear yet? Read:** [Lesson 5: Equal degrees and sums inside](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** The lines meet at $(1,1)$: $x=X+1$, $y=Y+1$.

**Step 1.** $Y=vX$: $Xv'=\frac{1-v^2}{2+v}$.

**Step 2.** $\frac{1+v}{(1-v)^3}=CX^2$.

**✅ Answer.** $x+y-2=C(x-y)^3$

**🔍 Does it make sense?** $1+2-3=0$, $2+1-3=0$. ✓

**🩺 Where students slip.** $y=vx$ at once.

</details>

---

<a id="a9"></a>
### A9 · Read the field

![A9 Read the field](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(More than one correct)* For $y'+2y=4$: (A) every solution goes to $2$ for $x\to\infty$; (B) the solution with $y(0)=5$ falls; (C) $y=2$ is a solution; (D) the solution with $y(0)=1$ crosses $y=2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** A whole field of curves runs to one line.

**2. What do the words tell me?**

- statements on all solutions → sign of $y'$

**3. What do I want, and what is my plan?**

- I want: True ones.
- **My strategy:** Constant solution, above, below.

**4. Which idea, and why?** Through each point goes **only one** solution.

📖 **Not clear yet? Read:** [Lesson 1: An equation that gives directions](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** $y'=2(2-y)$.

**Step 1.** $y=2+Ce^{-2x}$. Solutions never cross.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $y=5$: $y'=-6\lt0$. ✓

**🩺 Where students slip.** (D).

</details>

---

<a id="a10"></a>
### A10 · Second order

![A10 Second order](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

$yy''=(y')^2$, $y(0)=1$, $y(1)=2$, $y\gt0$. Find $y(3)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** Growth with a constant rate in disguise.

**2. What do the words tell me?**

- $yy''-(y')^2$ → quotient rule

**3. What do I want, and what is my plan?**

- I want: $y(3)$.
- **My strategy:** See the quotient, integrate twice, constants.

**4. Which idea, and why?** The expression is the **top** of $\left(\dfrac{y'}y\right)'$.

📖 **Not clear yet? Read:** [Lesson 13: Integrals and second derivatives](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** $\left(\frac{y'}y\right)'=\frac{yy''-(y')^2}{y^2}$.

**Step 1.** $\left(\dfrac{y'}y\right)'=\dfrac{yy''-(y')^2}{y^2}=0$.

**Step 2.** So $\dfrac{y'}y=b$: $y=ae^{bx}$.

**Step 3.** $y(0)=1$: $a=1$. $y(1)=2$: $e^b=2$: $y=2^x$.

**Step 4.** $y(3)=8$.

**✅ Answer.** $8$

**🔍 Does it make sense?** $2^x$: $2^x\cdot2^x(\ln2)^2=(2^x\ln2)^2$. ✓

**🩺 Where students slip.** Integrating $y$ and $y''$ one by one.

</details>

---

<a id="a11"></a>
### A11 · Limited growth

![A11 Limited growth](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $P'=kP\left(1-\frac P{1000}\right)$, $P(0)=100$, $P(1)=200$. Find $P(2)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Which quantity grows by equal factors, when growth is limited?

📖 **Not clear yet? Read:** [Lesson 12: Tanks and limits](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Ratio at $0$, $1$, $2$, then back to $P$.

> **Key idea.** $\frac P{1000-P}$ grows by equal factors.

**Step 1.** For $q=\dfrac P{1000-P}$ holds $q'=kq$: equal factors in equal times.

**Step 2.** $q(0)=\dfrac{100}{900}=\dfrac19$, $q(1)=\dfrac{200}{800}=\dfrac14$: factor $\dfrac94$.

**Step 3.** $q(2)=\dfrac14\cdot\dfrac94=\dfrac9{16}$.

**Step 4.** $16P=9000-9P$: $P=360$.

**✅ Answer.** $360$

**🔍 Does it make sense?** $\dfrac{360}{640}=\dfrac9{16}$. ✓

**🩺 Where students slip.** $400$.

</details>

---

<a id="a12"></a>
### A12 · One third of the rectangle

![A12 One third of the rectangle](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

For each $x\gt0$ the area under a curve from $0$ to $x$ is one third of the rectangle $x\cdot y$. The curve goes through $(2,8)$. Find it.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Write the sentence as an equation with an integral. What removes the integral?

📖 **Not clear yet? Read:** [Lesson 9: Curves with a property](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Equation, derive, separate, point.

> **Key idea.** $\int_0^xy\thinspace dt=\frac{xy}3$. Differentiate.

**Step 1.** $\int_0^xy\thinspace dt=\dfrac{xy}3$.

**Step 2.** Derive: $3y=y+xy'$: $xy'=2y$.

**Step 3.** $\dfrac{dy}y=2\dfrac{dx}x$: $y=Cx^2$; $(2,8)$: $C=2$.

**✅ Answer.** $y=2x^2$

**🔍 Does it make sense?** $\dfrac{2x^3}3=\dfrac13x\cdot2x^2$. ✓

**🩺 Where students slip.** $y=\frac x3$.

</details>

---

<a id="a13"></a>
### A13 · JEE Main type

![A13 JEE Main type](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

$y(1+xy)\thinspace dx=x\thinspace dy$, $y(1)=-1$. Find $y\left(-\frac12\right)$ from the same formula.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Divide by $y^2$. Which quotient has this differential?

📖 **Not clear yet? Read:** [Lesson 11: Pieces and right angles](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Piece, integrate, constant, value.

> **Key idea.** $y\thinspace dx-x\thinspace dy$ over $y^2$.

**Step 1.** $y\thinspace dx-x\thinspace dy+xy^2dx=0$. Divide by $y^2$: $d\left(\dfrac xy\right)+x\thinspace dx=0$.

**Step 2.** $\dfrac xy+\dfrac{x^2}2=C$; $(1,-1)$: $C=-1+\dfrac12=-\dfrac12$.

**Step 3.** $x=-\dfrac12$: $\dfrac xy=-\dfrac12-\dfrac18=-\dfrac58$.

**Step 4.** $y=\dfrac{1/2}{5/8}=\dfrac45$.

**✅ Answer.** $\frac45$

**🔍 Does it make sense?** $-\dfrac12:\dfrac45=-\dfrac58$. ✓

**🩺 Where students slip.** $-\frac45$.

</details>

---

<a id="a14"></a>
### A14 · Hidden linear

![A14 Hidden linear](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

$y'=e^{x-y}(e^x-e^y)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

$y$ appears only as $e^y$. What is the derivative of $e^y$?

📖 **Not clear yet? Read:** [Lesson 10: Hidden linear equations](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** $z=e^y$, linear, factor with a tower, by parts.

> **Key idea.** $z=e^y$.

**Step 1.** $z'+e^xz=e^{2x}$, IF $=e^{e^x}$.

**Step 2.** $\int e^{2x}e^{e^x}dx=(e^x-1)e^{e^x}$.

**✅ Answer.** $e^y=e^x-1+Ce^{-e^x}$

**🔍 Does it make sense?** $z=e^x-1$: $e^x+e^x(e^x-1)=e^{2x}$. ✓

**🩺 Where students slip.** Separating: not possible.

</details>

---

<a id="a15"></a>
### A15 · From a rule

![A15 From a rule](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

$f(x+y)=e^yf(x)+e^xf(y)$ for all $x,y$, $f'(0)=2$. Find $f$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Put in $0$. Then write the difference quotient and use the rule.

📖 **Not clear yet? Read:** [Lesson 13: Integrals and second derivatives](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** $f(0)$, limit, linear equation.

> **Key idea.** Derivative by the limit; $f(0)=0$.

**Step 1.** $x=y=0$: $f(0)=2f(0)$: $f(0)=0$.

**Step 2.** $\dfrac{f(x+h)-f(x)}h=f(x)\dfrac{e^h-1}h+e^x\dfrac{f(h)}h\to f(x)+2e^x$.

**Step 3.** $f'-f=2e^x$: IF $e^{-x}$: $(fe^{-x})'=2$: $f=2xe^x$.

**✅ Answer.** $f(x)=2xe^x$

**🔍 Does it make sense?** $f'(0)=2\cdot1+0=2$. ✓

**🩺 Where students slip.** $f(x)=2e^x$.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
