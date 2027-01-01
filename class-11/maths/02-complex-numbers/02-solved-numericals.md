# Complex Numbers — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\arg z$ always means the principal argument, $-\pi<\arg z\le\pi$. $\omega=e^{2\pi i/3}$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Powers of i · [B2](#b2) Add and multiply · [B3](#b3) Divide · [B4](#b4) Equal complex numbers · [B5](#b5) Modulus and conjugate · [B6](#b6) Negative under the root · [B7](#b7) Four arguments · [B8](#b8) Polar form · [B9](#b9) Back from polar form · [B10](#b10) Product in polar form · [B11](#b11) A quadratic without real roots · [B12](#b12) Powers of omega · [B13](#b13) Distance · [B14](#b14) Which curve? · [B15](#b15) De Moivre

**🟡 Medium** — [M1](#m1) A large power · [M2](#m2) Smallest exponent · [M3](#m3) Square root · [M4](#m4) Purely imaginary · [M5](#m5) Equation with conjugate · [M6](#m6) Modulus of a long fraction · [M7](#m7) Argument of a quotient · [M8](#m8) Omega in brackets · [M9](#m9) Equal distances · [M10](#m10) Apollonius · [M11](#m11) Largest and smallest distance · [M12](#m12) One complex root is given · [M13](#m13) Triple angle · [M14](#m14) Fourth roots · [M15](#m15) A rotation

**🔴 Advanced** — [A1](#a1) Equilateral triangle · [A2](#a2) Sum of a power chain · [A3](#a3) Greatest modulus · [A4](#a4) Statements about modulus one · [A5](#a5) Angle condition · [A6](#a6) Cubic with omega · [A7](#a7) Matching: curves · [A8](#a8) Two conditions · [A9](#a9) An equation with modulus · [A10](#a10) The nearest point · [A11](#a11) Trigonometric sum · [A12](#a12) Square on a side · [A13](#a13) Real or not · [A14](#a14) Sum of a series with i · [A15](#a15) Smallest argument

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Powers of i

![B1 Powers of i](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Find $i^{2026}$, $i^{-7}$ and $i^{10}+i^{11}+i^{12}+i^{13}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- large exponent of $i$ → remainder by $4$

**2. Which idea, and why?** **$i^4=1$:** full rounds change nothing.

📖 **Not clear yet? Read:** [Lesson 1: The number i](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** Divide the exponent by $4$. Only the remainder counts: $2026=4\cdot506+2$.

**Step 2.** $-7=4(-2)+1$, so $i^{-7}=i$.

**Step 3.** Four powers in a row always give $0$.

**✅ Answer.** $-1$, $i$, $0$

**🔍 Does it make sense?** $i^{-7}=\dfrac1{i^7}=\dfrac1{-i}=i$. ✓

</details>

---

<a id="b2"></a>
### B2 · Add and multiply

![B2 Add and multiply](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

$z=3+2i$, $w=1-4i$. Find $z+w$, $z-w$ and $zw$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- sums and a product → parts, then brackets

**2. Which idea, and why?** **Calculate as with $x$**, at the end $i^2=-1$.

📖 **Not clear yet? Read:** [Lesson 2: Calculate as with brackets](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** Add real to real, imaginary to imaginary.

**Step 2.** $zw=3-12i+2i-8i^2=3-10i+8$.

**✅ Answer.** $4-2i$, $2+6i$, $11-10i$

**🔍 Does it make sense?** $|zw|^2=221=13\cdot17$. ✓

**🩺 Where students slip.** $-8i^2=-8$.

</details>

---

<a id="b3"></a>
### B3 · Divide

![B3 Divide](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Write $\dfrac{2+3i}{1-2i}$ in the form $a+ib$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- complex number below → conjugate of the bottom

**2. Which idea, and why?** $(1-2i)(1+2i)=5$ is real.

📖 **Not clear yet? Read:** [Lesson 2: Calculate as with brackets](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** Multiply top and bottom by the conjugate $1+2i$.

**Step 2.** $\dfrac{(2+3i)(1+2i)}{1+4}=\dfrac{2+4i+3i-6}5$.

**✅ Answer.** $-\dfrac45+\dfrac75i$

**🔍 Does it make sense?** Times $(1-2i)$: $\dfrac{-4+14+(8+7)i}5=2+3i$. ✓

</details>

---

<a id="b4"></a>
### B4 · Equal complex numbers

![B4 Equal complex numbers](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Find real $x,y$ with $(x+y)+(x-y)i=7+3i$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- two complex numbers are equal → two real equations

**2. Which idea, and why?** **Real = real, imaginary = imaginary.**

📖 **Not clear yet? Read:** [Lesson 2: Calculate as with brackets](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** Real parts are equal, imaginary parts are equal.

**Step 2.** $x+y=7$, $x-y=3$.

**✅ Answer.** $x=5$, $y=2$

**🔍 Does it make sense?** $7+3i$. ✓

</details>

---

<a id="b5"></a>
### B5 · Modulus and conjugate

![B5 Modulus and conjugate](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

$z=5-12i$. Find $\bar z$, $|z|$ and $\dfrac1z$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- $\bar z$, $|z|$, $\dfrac1z$ → one chain

**2. Which idea, and why?** $\dfrac1z=\dfrac{\bar z}{|z|^2}$.

📖 **Not clear yet? Read:** [Lesson 3: The mirror image and the length](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $|z|=\sqrt{25+144}=13$.

**Step 2.** $\dfrac1z=\dfrac{\bar z}{|z|^2}$.

**✅ Answer.** $5+12i$, $13$, $\dfrac{5+12i}{169}$

**🔍 Does it make sense?** $(5-12i)(5+12i)=169$. ✓

</details>

---

<a id="b6"></a>
### B6 · Negative under the root

![B6 Negative under the root](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Find $\sqrt{-4}\times\sqrt{-9}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- root of a negative number → write $i$ first

**2. Which idea, and why?** **$\sqrt a\sqrt b=\sqrt{ab}$** fails for two negatives.

📖 **Not clear yet? Read:** [Lesson 1: The number i](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** First write with $i$: $\sqrt{-4}=2i$, $\sqrt{-9}=3i$.

**Step 2.** $2i\cdot3i=6i^2$.

**✅ Answer.** $-6$ (not $+6$)

**🔍 Does it make sense?** Squares: $(-4)(-9)=36=(-6)^2$. ✓

</details>

---

<a id="b7"></a>
### B7 · Four arguments

![B7 Four arguments](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Find the principal argument of $1+i$, $-1+i$, $-1-i$ and $1-i$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- same size of both parts → $45°$
- signs → quadrant

**2. Which idea, and why?** **Draw the point**, then the angle.

📖 **Not clear yet? Read:** [Lesson 5: Direction and length: the polar form](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** All four make $45^\circ$ with the real axis. Now look at the quadrant.

**Step 2.** Principal argument: from $-\pi$ (not included) to $\pi$ (included).

**✅ Answer.** $\dfrac\pi4$, $\dfrac{3\pi}4$, $-\dfrac{3\pi}4$, $-\dfrac\pi4$

**🔍 Does it make sense?** Conjugates have opposite arguments. ✓

</details>

---

<a id="b8"></a>
### B8 · Polar form

![B8 Polar form](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Write $1+i\sqrt3$ in polar form.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "polar form" → length and angle

**2. Which idea, and why?** $z=r(\cos\theta+i\sin\theta)$.

📖 **Not clear yet? Read:** [Lesson 5: Direction and length: the polar form](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $r=\sqrt{1+3}=2$.

**Step 2.** First quadrant, $\tan\theta=\sqrt3$, so $\theta=\dfrac\pi3$.

**✅ Answer.** $2\left(\cos\dfrac\pi3+i\sin\dfrac\pi3\right)=2e^{i\pi/3}$

**🔍 Does it make sense?** $2\left(\tfrac12+\tfrac{\sqrt3}2i\right)$. ✓

</details>

---

<a id="b9"></a>
### B9 · Back from polar form

![B9 Back from polar form](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Write $4e^{5\pi i/6}$ in the form $a+ib$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- $4e^{i\theta}$ → $4\cos\theta+4i\sin\theta$

**2. Which idea, and why?** **Euler.**

📖 **Not clear yet? Read:** [Lesson 5: Direction and length: the polar form](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** $\cos\dfrac{5\pi}6=-\dfrac{\sqrt3}2$, $\sin\dfrac{5\pi}6=\dfrac12$.

**✅ Answer.** $-2\sqrt3+2i$

**🔍 Does it make sense?** $|z|=\sqrt{12+4}=4$. ✓

</details>

---

<a id="b10"></a>
### B10 · Product in polar form

![B10 Product in polar form](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

$z_1=2e^{i\pi/3}$, $z_2=3e^{i\pi/6}$. Find $z_1z_2$ and $\dfrac{z_1}{z_2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- two polar forms → no multiplying out

**2. Which idea, and why?** **Lengths times, angles plus.**

📖 **Not clear yet? Read:** [Lesson 6: Multiplying is turning and stretching](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** Lengths multiply, angles add: $6e^{i\pi/2}$.

**Step 2.** Lengths divide, angles subtract: $\dfrac23e^{i\pi/6}$.

**✅ Answer.** $6i$; $\dfrac23e^{i\pi/6}=\dfrac{\sqrt3}3+\dfrac i3$

**🔍 Does it make sense?** $z_2\cdot\dfrac{z_1}{z_2}$: $3\cdot\tfrac23=2$, $30°+30°=60°$. ✓

</details>

---

<a id="b11"></a>
### B11 · A quadratic without real roots

![B11 A quadratic without real roots](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Solve $x^2-4x+13=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- $D\lt0$ → two conjugate roots

**2. Which idea, and why?** **The formula works** with $\sqrt{-36}=6i$.

📖 **Not clear yet? Read:** [Lesson 9: Every quadratic has roots now](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $D=16-52=-36$.

**Step 2.** $x=\dfrac{4\pm6i}2$.

**✅ Answer.** $2\pm3i$

**🔍 Does it make sense?** Sum $4$, product $4+9=13$. ✓

</details>

---

<a id="b12"></a>
### B12 · Powers of omega

![B12 Powers of omega](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

$\omega$ is a cube root of unity, not $1$. Find $\omega^{100}+\omega^{200}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- $\omega$ with a large power → remainder by $3$

**2. Which idea, and why?** $\omega^3=1$.

📖 **Not clear yet? Read:** [Lesson 10: Omega: a third of a turn](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $\omega^3=1$: $100=3\cdot33+1$, $200=3\cdot66+2$.

**Step 2.** $\omega+\omega^2=-1$.

**✅ Answer.** $-1$

**🔍 Does it make sense?** $1+\omega+\omega^2=0$. ✓

</details>

---

<a id="b13"></a>
### B13 · Distance

![B13 Distance](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

How far apart are $z_1=2+i$ and $z_2=-1+5i$ in the plane?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "how far apart" → $|z_1-z_2|$

**2. Which idea, and why?** **The difference is the arrow** between them.

📖 **Not clear yet? Read:** [Lesson 4: Numbers are points and arrows](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** Distance $=|z_1-z_2|=|3-4i|$.

**✅ Answer.** $5$

**🔍 Does it make sense?** Steps $3$ and $4$: triangle $3,4,5$. ✓

</details>

---

<a id="b14"></a>
### B14 · Which curve?

![B14 Which curve?](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

What is described by $|z-2i|=3$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- $|z-2i|$ → distance from $2i$

**2. Which idea, and why?** **Constant distance:** circle.

📖 **Not clear yet? Read:** [Lesson 12: Which curve is it?](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $|z-2i|$ is the distance of $z$ from the point $2i=(0,2)$.

**✅ Answer.** The circle with centre $(0,2)$ and radius $3$

**🔍 Does it make sense?** $z=5i$: $|3i|=3$. ✓

</details>

---

<a id="b15"></a>
### B15 · De Moivre

![B15 De Moivre](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Find $\left(\cos\dfrac\pi{12}+i\sin\dfrac\pi{12}\right)^6$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- $(\cos\theta+i\sin\theta)^n$ → De Moivre

**2. Which idea, and why?** **Six turns** of $15°$.

📖 **Not clear yet? Read:** [Lesson 7: Powers: turn again and again](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** The power multiplies the angle: $6\cdot\dfrac\pi{12}=\dfrac\pi2$.

**✅ Answer.** $i$

**🔍 Does it make sense?** Length stays $1$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · A large power

![M1 A large power](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Find $(1+i)^{20}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- "$20$" → a short way: square once

**2. Which idea, and why?** $(1+i)^2=2i$ is very simple.

**3. My strategy.** $20=2\cdot10$: square, then power.

📖 **Not clear yet? Read:** [Lesson 1: The number i](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Do not multiply out. Go to polar form, or square once.

**Step 1.** $(1+i)^2=2i$.

**Step 2.** $(2i)^{10}=2^{10}i^{10}=-1024$.

**✅ Answer.** $-1024$

**🔍 Does it make sense?** $20\cdot45°=900°=2\cdot360°+180°$: negative real. ✓

**🩺 Where students slip.** Writing $i^{10}=1$. The remainder of $10$ on division by $4$ is $2$.

</details>

---

<a id="m2"></a>
### M2 · Smallest exponent

![M2 Smallest exponent](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Find the smallest positive integer $n$ with $\left(\dfrac{1+i}{1-i}\right)^n=1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- fraction inside → simplify first

**2. Which idea, and why?** $\dfrac{1+i}{1-i}$ is a pure turn.

**3. My strategy.** Make the bottom real, then powers of $i$.

📖 **Not clear yet? Read:** [Lesson 1: The number i](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** Simplify the bracket first.

**Step 1.** $\dfrac{1+i}{1-i}=\dfrac{(1+i)^2}2=i$.

**Step 2.** $i^n=1$ for $n=4,8,\dots$

**✅ Answer.** $4$

**🔍 Does it make sense?** $i,-1,-i,1$. ✓

**🩺 Where students slip.** Taking $n=2$: that gives $-1$.

</details>

---

<a id="m3"></a>
### M3 · Square root

![M3 Square root](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Find the square roots of $-7-24i$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "square roots of $a+ib$" → $x+iy$

**2. Which idea, and why?** **Three equations:** real part, imaginary part, modulus.

**3. My strategy.** $x^2-y^2$ and $x^2+y^2$: add and subtract. Signs from $2xy$.

📖 **Not clear yet? Read:** [Lesson 8: Square roots without angles](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Put $\sqrt{-7-24i}=x+iy$ and use the modulus as a third equation.

**Step 1.** $x^2-y^2=-7$, $2xy=-24$.

**Step 2.** $x^2+y^2=|-7-24i|=25$.

**Step 3.** $x^2=9$, $y^2=16$. Since $xy<0$ the signs are different.

**✅ Answer.** $\pm(3-4i)$

**🔍 Does it make sense?** $9-24i-16=-7-24i$. ✓

**🩺 Where students slip.** Choosing the signs freely. $2xy=-24$ fixes them.

</details>

---

<a id="m4"></a>
### M4 · Purely imaginary

![M4 Purely imaginary](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

Find all real $\theta$ for which $\dfrac{3+2i\sin\theta}{1-2i\sin\theta}$ is purely imaginary.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "purely imaginary" → real part zero

**2. Which idea, and why?** **Real bottom** lets you see the parts.

**3. My strategy.** Multiply by the conjugate, look only at the real part.

📖 **Not clear yet? Read:** [Lesson 2: Calculate as with brackets](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Make the denominator real. Then the real part must be $0$.

**Step 1.** Numerator $\times(1+2i\sin\theta)$: real part $3-4\sin^2\theta$.

**Step 2.** $\sin^2\theta=\dfrac34$, so $\sin\theta=\pm\dfrac{\sqrt3}2$.

**✅ Answer.** $\theta=n\pi\pm\dfrac\pi3$, $n\in\mathbb Z$

**🔍 Does it make sense?** $\theta=\dfrac\pi3$: $\dfrac{3+i\sqrt3}{1-i\sqrt3}=\dfrac{4\sqrt3i}4=\sqrt3i$. ✓

**🩺 Where students slip.** Forgetting the negative value of $\sin\theta$.

</details>

---

<a id="m5"></a>
### M5 · Equation with conjugate

![M5 Equation with conjugate](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Solve $z+2\bar z=9-4i$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- $z$ and $\bar z$ in one equation → $x+iy$

**2. Which idea, and why?** **Two real unknowns**, two real equations.

**3. My strategy.** Put in, collect, compare.

📖 **Not clear yet? Read:** [Lesson 3: The mirror image and the length](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** Put $z=x+iy$, then $\bar z=x-iy$.

**Step 1.** $3x-iy=9-4i$.

**Step 2.** $3x=9$, $-y=-4$.

**✅ Answer.** $z=3+4i$

**🔍 Does it make sense?** $3+4i+6-8i=9-4i$. ✓

**🩺 Where students slip.** Treating $z$ and $\bar z$ as the same letter.

</details>

---

<a id="m6"></a>
### M6 · Modulus of a long fraction

![M6 Modulus of a long fraction](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Find the modulus of $\dfrac{(1+i)^4(3-4i)}{(2+i)^2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "modulus" of products and powers → piece by piece

**2. Which idea, and why?** $|zw|=|z||w|$.

**3. My strategy.** Modulus of each factor.

📖 **Not clear yet? Read:** [Lesson 3: The mirror image and the length](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** The modulus goes through products, quotients and powers. No multiplying out.

**Step 1.** $|1+i|^4=(\sqrt2)^4=4$, $|3-4i|=5$, $|2+i|^2=5$.

**Step 2.** $\dfrac{4\cdot5}5$.

**✅ Answer.** $4$

**🔍 Does it make sense?** $(1+i)^4=-4$, $(2+i)^2=3+4i$: $4\cdot\dfrac55$. ✓

**🩺 Where students slip.** Splitting the modulus of a **sum** in the same way. That is false.

</details>

---

<a id="m7"></a>
### M7 · Argument of a quotient

![M7 Argument of a quotient](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Find the principal argument of $\dfrac{1+i\sqrt3}{\sqrt3+i}\cdot(-1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- quotient and $-1$ → angles minus, plus $\pi$

**2. Which idea, and why?** **Multiplying adds angles.**

**3. My strategy.** Add up, then shift by $2\pi$ into $(-\pi,\pi]$.

📖 **Not clear yet? Read:** [Lesson 6: Multiplying is turning and stretching](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** Arguments subtract, and $-1$ turns by $\pi$. Then come back into $(-\pi,\pi]$.

**Step 1.** $\dfrac\pi3-\dfrac\pi6=\dfrac\pi6$.

**Step 2.** $\dfrac\pi6+\pi=\dfrac{7\pi}6$, too large. Subtract $2\pi$.

**✅ Answer.** $-\dfrac{5\pi}6$

**🔍 Does it make sense?** The number is $-e^{i\pi/6}$: third quadrant. ✓

**🩺 Where students slip.** Leaving $\dfrac{7\pi}6$ as the principal argument.

</details>

---

<a id="m8"></a>
### M8 · Omega in brackets

![M8 Omega in brackets](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Find $(1-\omega+\omega^2)^5+(1+\omega-\omega^2)^5$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- two of $1,\omega,\omega^2$ with equal signs → replace by minus the third

**2. Which idea, and why?** $1+\omega+\omega^2=0$.

**3. My strategy.** Simplify each bracket to one term, then the power.

📖 **Not clear yet? Read:** [Lesson 10: Omega: a third of a turn](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** Use $1+\omega+\omega^2=0$ inside each bracket.

**Step 1.** $1+\omega^2=-\omega$: first bracket $-2\omega$. $1+\omega=-\omega^2$: second bracket $-2\omega^2$.

**Step 2.** $-32(\omega^5+\omega^{10})=-32(\omega^2+\omega)$.

**✅ Answer.** $32$

**🔍 Does it make sense?** The two terms are conjugates: the sum is real. ✓

**🩺 Where students slip.** Losing the sign in $(-2)^5$.

</details>

---

<a id="m9"></a>
### M9 · Equal distances

![M9 Equal distances](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Which curve is described by $|z-1|=|z+i|$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- $|z-1|=|z+i|$ → equal distance from two points

**2. Which idea, and why?** **Perpendicular bisector.**

**3. My strategy.** Mark $1$ and $-i$, draw, then check by squaring.

📖 **Not clear yet? Read:** [Lesson 12: Which curve is it?](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** $z$ is equally far from the points $1$ and $-i$. Think before you calculate.

**Step 1.** Perpendicular bisector of $(1,0)$ and $(0,-1)$.

**Step 2.** Check: $(x-1)^2+y^2=x^2+(y+1)^2\Rightarrow-2x=2y$.

**✅ Answer.** The line $y=-x$

**🔍 Does it make sense?** $z=0$: both distances $1$. ✓

**🩺 Where students slip.** Reading $|z+i|$ as distance from $+i$. It is the distance from $-i$.

</details>

---

<a id="m10"></a>
### M10 · Apollonius

![M10 Apollonius](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Show that $|z-3|=2|z|$ is a circle. Find centre and radius.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- ratio $2$ of two distances → circle (Apollonius)

**2. Which idea, and why?** **Squares** remove the roots.

**3. My strategy.** $z=x+iy$, square, complete the square.

📖 **Not clear yet? Read:** [Lesson 12: Which curve is it?](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** Square both sides with $z=x+iy$.

**Step 1.** $(x-3)^2+y^2=4(x^2+y^2)$.

**Step 2.** $3x^2+3y^2+6x-9=0\Rightarrow(x+1)^2+y^2=4$.

**✅ Answer.** Centre $-1$, radius $2$

**🔍 Does it make sense?** $z=1$: $2=2(1)$. $z=-3$: $6=2(3)$. ✓

**🩺 Where students slip.** Thinking that the centre lies between $0$ and $3$.

</details>

---

<a id="m11"></a>
### M11 · Largest and smallest distance

![M11 Largest and smallest distance](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

$|z-(3+4i)|=2$. Find the greatest and the least value of $|z|$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- $|z-a|=r$ → circle
- "$|z|$" → distance from $0$

**2. Which idea, and why?** **Nearest and farthest** lie on the line through the centre.

**3. My strategy.** $d=|a|$, then $d\pm r$.

📖 **Not clear yet? Read:** [Lesson 13: Nearest and farthest](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Draw the circle. The line from the origin through the centre meets it at the nearest and the farthest point.

**Step 1.** The centre is $|3+4i|=5$ away from the origin.

**Step 2.** $5+2$ and $5-2$.

**✅ Answer.** $7$ and $3$

**🔍 Does it make sense?** $0$ lies outside the circle: $5\gt2$. ✓

**🩺 Where students slip.** Putting in only a few easy points of the circle.

</details>

---

<a id="m12"></a>
### M12 · One complex root is given

![M12 One complex root is given](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

$2+i$ is a root of $x^2+px+q=0$ with $p,q$ real. Find $p$ and $q$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "$p,q$ real" → the conjugate is a root too

**2. Which idea, and why?** **Vieta:** sum and product.

**3. My strategy.** Write both roots, add, multiply.

📖 **Not clear yet? Read:** [Lesson 9: Every quadratic has roots now](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** With **real** coefficients the conjugate is a root too.

**Step 1.** Roots $2+i$ and $2-i$.

**Step 2.** Sum $4=-p$, product $4+1=q$.

**✅ Answer.** $p=-4$, $q=5$

**🔍 Does it make sense?** $(2+i)^2-4(2+i)+5=3+4i-8-4i+5=0$. ✓

**🩺 Where students slip.** Using the conjugate rule when the coefficients are not real.

</details>

---

<a id="m13"></a>
### M13 · Triple angle

![M13 Triple angle](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Use De Moivre's theorem to write $\cos3\theta$ in terms of $\cos\theta$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "$\cos3\theta$" → real part of the third power

**2. Which idea, and why?** **Two ways** to write the same power.

**3. My strategy.** De Moivre on one side, binomial on the other.

📖 **Not clear yet? Read:** [Lesson 7: Powers: turn again and again](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** Expand $(\cos\theta+i\sin\theta)^3$ in two ways and compare the real parts.

**Step 1.** Binomial: real part $\cos^3\theta-3\cos\theta\sin^2\theta$.

**Step 2.** Replace $\sin^2\theta=1-\cos^2\theta$.

**✅ Answer.** $\cos3\theta=4\cos^3\theta-3\cos\theta$

**🔍 Does it make sense?** $\theta=0$: $4-3=1$. ✓

**🩺 Where students slip.** Forgetting $i^2=-1$ in the term with $\sin^2\theta$.

</details>

---

<a id="m14"></a>
### M14 · Fourth roots

![M14 Fourth roots](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Solve $z^4=-16$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- $z^4=-16$ → four roots on a circle

**2. Which idea, and why?** **Polar form** with $+2k\pi$.

**3. My strategy.** Length $\sqrt[4]{16}$, first angle $\dfrac\pi4$, steps of $90°$.

📖 **Not clear yet? Read:** [Lesson 11: The polygon of roots](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** Write $-16=16e^{i\pi}$. There must be four roots.

**Step 1.** $z=2e^{i(\pi+2k\pi)/4}$, $k=0,1,2,3$.

**Step 2.** Angles $45^\circ,135^\circ,225^\circ,315^\circ$.

**✅ Answer.** $\pm\sqrt2\pm i\sqrt2$ (all four sign choices)

**🔍 Does it make sense?** $(\sqrt2+i\sqrt2)^2=4i$, squared $-16$. ✓

**🩺 Where students slip.** Giving only one root, $2e^{i\pi/4}$.

</details>

---

<a id="m15"></a>
### M15 · A rotation

![M15 A rotation](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

The point $3+4i$ is turned by $90^\circ$ anticlockwise about the origin. Where does it land? And if it is turned about $1+i$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "turned by $90°$" → times $i$
- other centre → vector from there

**2. Which idea, and why?** **Multiplying is turning** about the origin.

**3. My strategy.** Move the centre to $0$, turn, move back.

📖 **Not clear yet? Read:** [Lesson 6: Multiplying is turning and stretching](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** Turning by $90^\circ$ means multiplying by $i$. For another centre use the vector from that centre.

**Step 1.** $i(3+4i)=-4+3i$.

**Step 2.** Vector from $1+i$: $2+3i$. Turned: $-3+2i$. Add the centre.

**✅ Answer.** $-4+3i$; $-2+3i$

**🔍 Does it make sense?** Distances from the centre: $\sqrt{13}$ and $\sqrt{13}$. ✓

**🩺 Where students slip.** Multiplying the point itself by $i$ when the centre is not the origin.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Equilateral triangle

![A1 Equilateral triangle](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $z_1=0$ and $z_2=4$ are two corners of an equilateral triangle. Find the possible third corners.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** One side of a triangle with equal sides is fixed. The third corner can be on either side.

**2. What do the words tell me?**

- "equilateral" → turn by $60°$

**3. What do I want, and what is my plan?**

- I want: Both third corners.
- **My strategy:** Side as an arrow, times $e^{\pm i\pi/3}$.

**4. Which idea, and why?** **Turning keeps the length.**

📖 **Not clear yet? Read:** [Lesson 6: Multiplying is turning and stretching](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** The side $z_2-z_1$ turned by $\pm60^\circ$ is the other side.

**Step 1.** $z_3-z_1=(z_2-z_1)e^{\pm i\pi/3}$.

**Step 2.** $4\left(\dfrac12\pm\dfrac{\sqrt3}2i\right)$.

**✅ Answer.** $2\pm2\sqrt3\thinspace i$

**🔍 Does it make sense?** Distance to $4$: $\sqrt{4+12}=4$. ✓

**🩺 Where students slip.** Giving only one triangle. There is one on each side.

</details>

---

<a id="a2"></a>
### A2 · Sum of a power chain

![A2 Sum of a power chain](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\alpha=e^{2\pi i/7}$. Find $\displaystyle\sum_{k=1}^{6}\alpha^k$, $\displaystyle\prod_{k=1}^6(2-\alpha^k)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** Seven points stand evenly on the unit circle.

**2. What do the words tell me?**

- $\alpha=e^{2\pi i/7}$ → roots of $z^7=1$

**3. What do I want, and what is my plan?**

- I want: Sum and product without the root $1$.
- **My strategy:** Use the polynomial, not the single numbers.

**4. Which idea, and why?** **Vieta** and factorising.

📖 **Not clear yet? Read:** [Lesson 1: The number i](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** $1,\alpha,\dots,\alpha^6$ are the roots of $z^7-1=0$.

**Step 1.** All seven roots add up to $0$, so the sum without $1$ is $-1$.

**Step 2.** $\dfrac{z^7-1}{z-1}=(z-\alpha)\cdots(z-\alpha^6)$. Put $z=2$: $\dfrac{127}1$.

**✅ Answer.** $-1$; $127$

**🔍 Does it make sense?** $1+2+4+\dots+64=127$. ✓

**🩺 Where students slip.** Including the root $1$ in the product: that factor must be divided out.

</details>

---

<a id="a3"></a>
### A3 · Greatest modulus

![A3 Greatest modulus](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\left|z-\dfrac4z\right|=2$. Find the greatest value of $|z|$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A condition binds $z$ and $\dfrac4z$. How far out can $z$ be?

**2. What do the words tell me?**

- bars around a difference → triangle inequality
- "greatest" → also show that it is reached

**3. What do I want, and what is my plan?**

- I want: Greatest $|z|$.
- **My strategy:** $r-\dfrac4r\le2$ → quadratic → test.

**4. Which idea, and why?** $\bigl||a|-|b|\bigr|\le|a-b|$.

📖 **Not clear yet? Read:** [Lesson 13: Nearest and farthest](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** Triangle inequality: $\bigl||z|-\tfrac4{|z|}\bigr|\le\left|z-\tfrac4z\right|$.

**Step 1.** With $r=|z|$: $r-\dfrac4r\le2\Rightarrow r^2-2r-4\le0$.

**Step 2.** $r\le1+\sqrt5$.

**Step 3.** Is it reached? $z=1+\sqrt5$ is real and $z-\frac4z=2$. Yes.

**✅ Answer.** $1+\sqrt5$

**🔍 Does it make sense?** So the bound is reached. ✓

**🩺 Where students slip.** Not checking whether the bound is really reached.

</details>

---

<a id="a4"></a>
### A4 · Statements about modulus one

![A4 Statements about modulus one](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $|z|=1$, $z\ne\pm1$. Which are true?<br>(A) $\dfrac1z=\bar z$<br>(B) $\dfrac{z-1}{z+1}$ is purely imaginary<br>(C) $z+\dfrac1z$ is real<br>(D) $z-\dfrac1z$ is real

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A point on the unit circle, four statements.

**2. What do the words tell me?**

- $|z|=1$ → $\bar z=\dfrac1z$

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** Replace $\dfrac1z$ by $\bar z$ everywhere.

**4. Which idea, and why?** **Real:** equals its conjugate. **Imaginary:** minus its conjugate.

📖 **Not clear yet? Read:** [Lesson 3: The mirror image and the length](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** Everything follows from $z\bar z=1$.

**Step 1.** **(A) true.** $z\bar z=|z|^2=1$.

**Step 2.** **(B) true.** The conjugate is $\dfrac{1/z-1}{1/z+1}=\dfrac{1-z}{1+z}$: the negative.

**Step 3.** **(C) true.** $z+\bar z=2\mathrm{Re}\thinspace z$.

**Step 4.** **(D) false.** $z-\bar z=2i\mathrm{Im}\thinspace z\ne0$ is imaginary.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $z=i$: $\dfrac{i-1}{i+1}=i$; $i-\dfrac1i=2i$. ✓

**🩺 Where students slip.** In (B) forgetting the geometry: an angle in a semicircle is $90^\circ$.

</details>

---

<a id="a5"></a>
### A5 · Angle condition

![A5 Angle condition](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the curve $\arg\left(\dfrac{z-2}{z+2}\right)=\dfrac\pi2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** From $z$ one sees the segment between $-2$ and $2$ under a right angle.

**2. What do the words tell me?**

- $\arg$ of a quotient → difference of two angles
- $+\dfrac\pi2$ → only one side

**3. What do I want, and what is my plan?**

- I want: The curve.
- **My strategy:** Angle in a semicircle; test one point above and one below.

**4. Which idea, and why?** **Thales.** The sign tells the side.

📖 **Not clear yet? Read:** [Lesson 12: Which curve is it?](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $\arg(z-2)-\arg(z+2)$ is the angle at $z$ under which the segment from $-2$ to $2$ is seen. But only on one side.

**Step 1.** Angle $90^\circ$: circle with diameter from $-2$ to $2$.

**Step 2.** Sign $+$: test $z=2i$: $\dfrac{2i-2}{2i+2}=i$, argument $+\dfrac\pi2$. Test $-2i$: $-\dfrac\pi2$.

**✅ Answer.** The upper half of $|z|=2$, without $\pm2$

**🔍 Does it make sense?** At $\pm2$ the quotient is $0$ or not defined. ✓

**🩺 Where students slip.** Giving the whole circle.

</details>

---

<a id="a6"></a>
### A6 · Cubic with omega

![A6 Cubic with omega](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Factorise $x^2+xy+y^2$ with $\omega$ and find the value of $a^2+b^2+c^2-ab-bc-ca$ for $a=7$, $b=5$, $c=2$ as $|a+b\omega+c\omega^2|^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** $\omega$ splits an expression that has no real factors.

**2. What do the words tell me?**

- $x^2+xy+y^2$ → roots $\omega y$, $\omega^2y$

**3. What do I want, and what is my plan?**

- I want: Factors and a number.
- **My strategy:** Product of conjugates = modulus squared.

**4. Which idea, and why?** $\omega+\omega^2=-1$, $\omega\cdot\omega^2=1$.

📖 **Not clear yet? Read:** [Lesson 10: Omega: a third of a turn](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** $(a+b\omega+c\omega^2)$ and $(a+b\omega^2+c\omega)$ are conjugates.

**Step 1.** $x^2+xy+y^2=(x-\omega y)(x-\omega^2y)$.

**Step 2.** $|a+b\omega+c\omega^2|^2=a^2+b^2+c^2-ab-bc-ca$.

**Step 3.** $49+25+4-35-10-14$.

**✅ Answer.** $19$

**🔍 Does it make sense?** $\tfrac12[(a-b)^2+(b-c)^2+(c-a)^2]=\tfrac12(4+9+25)=19$. ✓

**🩺 Where students slip.** Writing $(x+\omega y)$: that gives $x^2-xy+y^2$.

</details>

---

<a id="a7"></a>
### A7 · Matching: curves

![A7 Matching: curves](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Match each condition with its curve.

| Condition | Curve |
|---|---|
| (P) $\lvert z-1\rvert+\lvert z+1\rvert=4$ | (1) circle |
| (Q) $\lvert z-1\rvert=\lvert z+1\rvert$ | (2) ellipse |
| (R) $\lvert z-1\rvert=3\lvert z+1\rvert$ | (3) segment |
| (S) $\lvert z-1\rvert+\lvert z+1\rvert=2$ | (4) line |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Distances to two fixed points, in four ways.

**2. What do the words tell me?**

- sum, equal, ratio → ellipse, line, circle

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** First the gap between the points: $2$.

**4. Which idea, and why?** **Sum against gap.**

📖 **Not clear yet? Read:** [Lesson 12: Which curve is it?](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** The points $1$ and $-1$ are $2$ apart. Compare with the sum of the distances.

**Step 1.** P: sum $4>2$ → ellipse. S: sum $=2$ → only the segment between them.

**Step 2.** Q: equal distances → line. R: ratio not $1$ → circle.

**✅ Answer.** P→2, Q→4, R→1, S→3

**🔍 Does it make sense?** P: $z=2$: $1+3=4$. ✓

**🩺 Where students slip.** Calling S an ellipse. It is squeezed flat.

</details>

---

<a id="a8"></a>
### A8 · Two conditions

![A8 Two conditions](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find all $z$ with $|z|=|z-2|$ and $|z-1|=2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A point must lie on a line and on a circle.

**2. What do the words tell me?**

- equal distances; fixed distance → line; circle

**3. What do I want, and what is my plan?**

- I want: All $z$.
- **My strategy:** Each condition as a picture, then cut.

**4. Which idea, and why?** **Both conditions** at once.

📖 **Not clear yet? Read:** [Lesson 12: Which curve is it?](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** First condition: a line. Second: a circle.

**Step 1.** Equal distance from $0$ and $2$: $x=1$.

**Step 2.** $|iy|=2$: $y=\pm2$.

**✅ Answer.** $1\pm2i$

**🔍 Does it make sense?** $|1+2i|=|-1+2i|=\sqrt5$. ✓

**🩺 Where students slip.** Forgetting that a line can meet a circle twice.

</details>

---

<a id="a9"></a>
### A9 · An equation with modulus

![A9 An equation with modulus](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Solve $z^2+|z|=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** A square plus a length is zero. So the square is real and not positive.

**2. What do the words tell me?**

- $|z|$ in an equation → it is not an ordinary quadratic

**3. What do I want, and what is my plan?**

- I want: All solutions.
- **My strategy:** First find the kind of number, then solve for $y$.

**4. Which idea, and why?** $z^2\le0$ only for $z=iy$.

📖 **Not clear yet? Read:** [Lesson 13: Nearest and farthest](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** $z^2=-|z|$ is a real number $\le0$. What does that say about $z$?

**Step 1.** $z$ must be purely imaginary or $0$: $z=iy$.

**Step 2.** $-y^2+|y|=0$: $|y|=0$ or $1$.

**✅ Answer.** $0$, $i$, $-i$

**🔍 Does it make sense?** $i^2+1=0$. ✓

**🩺 Where students slip.** Expecting two solutions as for a quadratic. The modulus changes the rules.

</details>

---

<a id="a10"></a>
### A10 · The nearest point

![A10 The nearest point](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $|z-2-2i|\le1$. Find the greatest value of $|3iz+6|$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A disc and a point. We want the largest distance, three times as large.

**2. What do the words tell me?**

- $|3iz+6|$ → take out $3i$

**3. What do I want, and what is my plan?**

- I want: Greatest value.
- **My strategy:** $3|z-(\dots)|$, then centre distance + radius.

**4. Which idea, and why?** **Bars are distances** only when $z$ stands alone.

📖 **Not clear yet? Read:** [Lesson 13: Nearest and farthest](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Take out the factor of $z$ so that the bars show a distance.

**Step 1.** $|3iz+6|=3\left|z+\dfrac2i\right|=3|z-2i|$.

**Step 2.** The centre $2+2i$ is $2$ away from $2i$. Farthest point: $2+1=3$.

**✅ Answer.** $9$

**🔍 Does it make sense?** $z=3+2i$: $|9i-6+6|=9$. ✓

**🩺 Where students slip.** Writing $\dfrac2i=2i$. It is $-2i$.

</details>

---

<a id="a11"></a>
### A11 · Trigonometric sum

![A11 Trigonometric sum](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\cos\dfrac{2\pi}7+\cos\dfrac{4\pi}7+\cos\dfrac{6\pi}7$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Which seven points on the unit circle have these cosines as real parts?

📖 **Not clear yet? Read:** [Lesson 11: The polygon of roots](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Sum of the roots, pairs $\alpha^k$ and $\alpha^{7-k}$.

> **Key idea.** Real parts of the seventh roots of unity. They come in conjugate pairs.

**Step 1.** $\sum_{k=1}^6\alpha^k=-1$.

**Step 2.** $\alpha^k+\alpha^{7-k}=2\cos\dfrac{2\pi k}7$, so twice the sum is $-1$.

**✅ Answer.** $-\dfrac12$

**🔍 Does it make sense?** $0.623-0.223-0.901=-0.501$. ✓

**🩺 Where students slip.** Looking for the single values. They are not nice, only the sum is.

</details>

---

<a id="a12"></a>
### A12 · Square on a side

![A12 Square on a side](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $A=1+i$ and $B=4+2i$ are neighbouring corners of a square $ABCD$, corners taken anticlockwise. Find $C$ and $D$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

In which direction must the side $AB$ be turned to become $AD$? Which multiplication does this?

📖 **Not clear yet? Read:** [Lesson 6: Multiplying is turning and stretching](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** $(B-A)\cdot i$, add to $A$ and to $B$.

> **Key idea.** Turn the side $\overrightarrow{AB}$ by $+90^\circ$ to get $\overrightarrow{AD}$.

**Step 1.** $B-A=3+i$, times $i$: $-1+3i$.

**Step 2.** $D=A+(-1+3i)$, $C=B+(-1+3i)$.

**✅ Answer.** $C=3+5i$, $D=4i$

**🔍 Does it make sense?** $|C-D|=|3+i|$: equal sides. ✓

**🩺 Where students slip.** Turning in the wrong direction: anticlockwise corners need $+i$.

</details>

---

<a id="a13"></a>
### A13 · Real or not

![A13 Real or not](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which complex $z$ with $|z|=1$ is $z^2+z+1$ real?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Write $z=e^{i\theta}$. When is the imaginary part zero?

📖 **Not clear yet? Read:** [Lesson 3: The mirror image and the length](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** $\sin2\theta+\sin\theta=0$, factorise.

> **Key idea.** A number is real if it equals its conjugate. Here $\bar z=\dfrac1z$.

**Step 1.** With $z=e^{i\theta}$ the imaginary part is $\sin2\theta+\sin\theta=\sin\theta(2\cos\theta+1)$.

**Step 2.** $\sin\theta=0$: $z=\pm1$. $\cos\theta=-\dfrac12$: $z=\omega,\omega^2$.

**✅ Answer.** $1,-1,\omega,\omega^2$

**🔍 Does it make sense?** $z=-1$: $1$. $z=\omega$: $0$. Both real. ✓

**🩺 Where students slip.** Dividing by $\sin\theta$ and losing $\pm1$.

</details>

---

<a id="a14"></a>
### A14 · Sum of a series with i

![A14 Sum of a series with i](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $S=i+2i^2+3i^3+\dots+100i^{100}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Write down the first four terms and add them. Then the next four. What do you notice?

📖 **Not clear yet? Read:** [Lesson 1: The number i](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Groups of four, number of groups.

> **Key idea.** Group four neighbours together.

**Step 1.** $(4k+1)i-(4k+2)-(4k+3)i+(4k+4)=2-2i$.

**Step 2.** There are $25$ groups.

**✅ Answer.** $50-50i$

**🔍 Does it make sense?** Terms: $4\cdot25=100$. ✓

**🩺 Where students slip.** Using 'four powers give $0$'. The factors in front are different.

</details>

---

<a id="a15"></a>
### A15 · Smallest argument

![A15 Smallest argument](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $|z-5i|\le3$. Which $z$ has the smallest argument? The figure shows the disc. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Turn a ray from the origin upwards from the real axis. When does it first meet the disc, and how does it meet it?

📖 **Not clear yet? Read:** [Lesson 13: Nearest and farthest](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Tangent → length and angle → $a+ib$.

> **Key idea.** The ray from the origin with the smallest angle just touches the circle.

**Step 1.** Tangent length $\sqrt{25-9}=4$.

**Step 2.** Angle between tangent and imaginary axis: $\sin\phi=\dfrac35$.

**Step 3.** Argument $\theta=90^\circ-\phi$: $\cos\theta=\dfrac35$, $\sin\theta=\dfrac45$. So $z=4\left(\dfrac35+\dfrac45i\right)$.

**✅ Answer.** $z=\dfrac{12}5+\dfrac{16}5i$

**🔍 Does it make sense?** $|z-5i|=\left|\dfrac{12}5-\dfrac95i\right|=\dfrac{15}5=3$. ✓

**🩺 Where students slip.** Taking the rightmost point $3+5i$. Its ray does not touch, it cuts the disc.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
