# Inverse Trigonometric Functions — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $\sin^{-1}x$ (also written $\arcsin x$) is an **angle** in radians, never $\frac1{\sin x}$. Ranges as in NCERT: $\cot^{-1}$ in $(0,\pi)$, $\sec^{-1}$ in $[0,\pi]\setminus\lbrace \frac\pi2\rbrace$.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) First values · [B2](#b2) Negative inputs · [B3](#b3) Less common ones · [B4](#b4) Domain · [B5](#b5) Back into the range · [B6](#b6) Three times outside · [B7](#b7) Partners · [B8](#b8) With a triangle · [B9](#b9) Sine of an arctangent · [B10](#b10) Double angle · [B11](#b11) Two arctangents · [B12](#b12) With correction · [B13](#b13) Simplify · [B14](#b14) Half angle · [B15](#b15) Short equation

**🟡 Medium** — [M1](#m1) Domain of a quotient · [M2](#m2) Radians without pi · [M3](#m3) Mixed inside · [M4](#m4) Ratio of sums · [M5](#m5) Two triangles · [M6](#m6) Nested · [M7](#m7) Three angles make 180° · [M8](#m8) Fractions · [M9](#m9) Square roots · [M10](#m10) Roots of sine · [M11](#m11) Equation with a false solution · [M12](#m12) Neighbours · [M13](#m13) Two arcsines · [M14](#m14) Everything at its maximum · [M15](#m15) First telescope

**🔴 Advanced** — [A1](#a1) A zigzag equation · [A2](#a2) Which are true? · [A3](#a3) The same angle? · [A4](#a4) Squares of angles · [A5](#a5) Squares and a sum · [A6](#a6) Matching: values · [A7](#a7) Sum with a letter · [A8](#a8) Difference of arccosines · [A9](#a9) Range of a sum · [A10](#a10) Discriminant · [A11](#a11) Half and half · [A12](#a12) Side of a triangle · [A13](#a13) Three false friends · [A14](#a14) Sum with squares · [A15](#a15) How large is the Moon?

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · First values

![B1 First values](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Find $\sin^{-1}\dfrac12$, $\cos^{-1}\dfrac{\sqrt3}2$ and $\tan^{-1}\sqrt3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- known values → angle in the range

**2. Which idea, and why?** The inverse asks for the angle.

📖 **Not clear yet? Read:** [Lesson 1: Which angle has this sine?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** Which angle in the range has this value?

**✅ Answer.** $\dfrac\pi6$, $\dfrac\pi6$, $\dfrac\pi3$

**🔍 Does it make sense?** $\sin30^\circ=\dfrac12$, $\cos30^\circ=\dfrac{\sqrt3}2$, $\tan60^\circ=\sqrt3$. ✓

</details>

---

<a id="b2"></a>
### B2 · Negative inputs

![B2 Negative inputs](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Find $\sin^{-1}\left(-\dfrac{\sqrt3}2\right)$, $\cos^{-1}\left(-\dfrac{\sqrt3}2\right)$ and $\tan^{-1}(-1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- negative inputs → two families

**2. Which idea, and why?** Cosine has no negative angles.

📖 **Not clear yet? Read:** [Lesson 3: Negative inputs](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $\sin^{-1}$, $\tan^{-1}$: minus in front. $\cos^{-1}$: $\pi-\dfrac\pi6$.

**✅ Answer.** $-\dfrac\pi3$, $\dfrac{5\pi}6$, $-\dfrac\pi4$

**🔍 Does it make sense?** $\cos150^\circ=-\dfrac{\sqrt3}2$. ✓

**🩺 Where students slip.** $-\dfrac\pi6$.

</details>

---

<a id="b3"></a>
### B3 · Less common ones

![B3 Less common ones](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

Find $\sec^{-1}(-2)$, $\mathrm{cosec}^{-1}(-\sqrt2)$ and $\cot^{-1}(-\sqrt3)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- sec, cosec, cot → over to cos, sin, tan

**2. Which idea, and why?** $\sec^{-1}x=\cos^{-1}\dfrac1x$.

📖 **Not clear yet? Read:** [Lesson 2: Six functions, two families](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $\sec^{-1}(-2)=\cos^{-1}\left(-\dfrac12\right)$.

**Step 2.** $\mathrm{cosec}^{-1}(-\sqrt2)=\sin^{-1}\left(-\dfrac1{\sqrt2}\right)$.

**Step 3.** $\cot^{-1}(-\sqrt3)=\pi-\dfrac\pi6$.

**✅ Answer.** $\dfrac{2\pi}3$, $-\dfrac\pi4$, $\dfrac{5\pi}6$

**🔍 Does it make sense?** $\cos120^\circ=-\dfrac12$. ✓

</details>

---

<a id="b4"></a>
### B4 · Domain

![B4 Domain](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

Find the domain of $\sin^{-1}(2x-3)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- domain of $\sin^{-1}$ → $-1$ to $1$

**2. Which idea, and why?** No sine is larger.

📖 **Not clear yet? Read:** [Lesson 2: Six functions, two families](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $-1\le2x-3\le1$.

**✅ Answer.** $[1,2]$

**🔍 Does it make sense?** $x=1$: $-1$; $x=2$: $1$. ✓

</details>

---

<a id="b5"></a>
### B5 · Back into the range

![B5 Back into the range](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find $\sin^{-1}\left(\sin\dfrac{3\pi}5\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- $\dfrac{3\pi}5$ is too large → $\pi-x$

**2. Which idea, and why?** Same sine on the other side.

📖 **Not clear yet? Read:** [Lesson 4: There and back: the zigzag](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $\dfrac{3\pi}5\gt\dfrac\pi2$. Same sine: $\pi-\dfrac{3\pi}5$.

**✅ Answer.** $\dfrac{2\pi}5$

**🔍 Does it make sense?** $108^\circ$ and $72^\circ$. ✓

</details>

---

<a id="b6"></a>
### B6 · Three times outside

![B6 Three times outside](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

Find $\cos^{-1}\left(\cos\dfrac{7\pi}6\right)$ and $\tan^{-1}\left(\tan\dfrac{3\pi}4\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- $210^\circ$, $135^\circ$ → bring them back

**2. Which idea, and why?** cos: mirror at $\pi$; tan: shift by $\pi$.

📖 **Not clear yet? Read:** [Lesson 4: There and back: the zigzag](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $2\pi-\dfrac{7\pi}6$ lies in $[0,\pi]$.

**Step 2.** $\dfrac{3\pi}4-\pi$.

**✅ Answer.** $\dfrac{5\pi}6$; $-\dfrac\pi4$

**🔍 Does it make sense?** $360-210=150$; $135-180=-45$. ✓

</details>

---

<a id="b7"></a>
### B7 · Partners

![B7 Partners](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

Find $\sin\left(\sin^{-1}\dfrac15+\cos^{-1}\dfrac15\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- same input → partners

**2. Which idea, and why?** They add to $90^\circ$.

📖 **Not clear yet? Read:** [Lesson 5: Partners that make 90°](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** The sum is $\dfrac\pi2$.

**✅ Answer.** $1$

**🔍 Does it make sense?** $\sin90^\circ=1$. ✓

</details>

---

<a id="b8"></a>
### B8 · With a triangle

![B8 With a triangle](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

Find $\tan\left(\cos^{-1}\dfrac45\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- $\dfrac45$ → triangle $3,4,5$

**2. Which idea, and why?** One ratio gives all.

📖 **Not clear yet? Read:** [Lesson 6: One triangle, all functions](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** Adjacent $4$, hypotenuse $5$: opposite $3$.

**✅ Answer.** $\dfrac34$

**🔍 Does it make sense?** $3^2+4^2=5^2$. ✓

</details>

---

<a id="b9"></a>
### B9 · Sine of an arctangent

![B9 Sine of an arctangent](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Write $\sin(\tan^{-1}x)$ without trigonometric functions.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- $\tan^{-1}x$ → legs $x$ and $1$

**2. Which idea, and why?** Pythagoras gives the long side.

📖 **Not clear yet? Read:** [Lesson 6: One triangle, all functions](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** Opposite $x$, adjacent $1$, hypotenuse $\sqrt{1+x^2}$.

**✅ Answer.** $\dfrac x{\sqrt{1+x^2}}$

**🔍 Does it make sense?** $x=1$: $\dfrac1{\sqrt2}=\sin45^\circ$. ✓

</details>

---

<a id="b10"></a>
### B10 · Double angle

![B10 Double angle](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

Find $\cos\left(2\sin^{-1}\dfrac13\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- $2\sin^{-1}$ → formula with sine only

**2. Which idea, and why?** $\sin\theta=\dfrac13$ is known.

📖 **Not clear yet? Read:** [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $\cos2\theta=1-2\sin^2\theta$.

**✅ Answer.** $\dfrac79$

**🔍 Does it make sense?** $1-\dfrac29=\dfrac79$. ✓

</details>

---

<a id="b11"></a>
### B11 · Two arctangents

![B11 Two arctangents](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Show that $\tan^{-1}\dfrac12+\tan^{-1}\dfrac13=\dfrac\pi4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- two arctangents → look at $xy$

**2. Which idea, and why?** $xy\lt1$: no correction.

📖 **Not clear yet? Read:** [Lesson 7: Adding two arctangents](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $xy=\dfrac16\lt1$: $\tan^{-1}\dfrac{5/6}{1-1/6}=\tan^{-1}1$.

**✅ Answer.** $\dfrac\pi4$

**🔍 Does it make sense?** $26.6+18.4=45$. ✓

</details>

---

<a id="b12"></a>
### B12 · With correction

![B12 With correction](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Find $\tan^{-1}2+\tan^{-1}3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- $2\cdot3\gt1$ → $+\pi$

**2. Which idea, and why?** Two angles over $45^\circ$ make more than $90^\circ$.

📖 **Not clear yet? Read:** [Lesson 7: Adding two arctangents](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $xy=6\gt1$: $\pi+\tan^{-1}\dfrac5{-5}$.

**✅ Answer.** $\dfrac{3\pi}4$

**🔍 Does it make sense?** $63.4+71.6=135$. ✓

**🩺 Where students slip.** $-\dfrac\pi4$.

</details>

---

<a id="b13"></a>
### B13 · Simplify

![B13 Simplify](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Simplify $\tan^{-1}\dfrac x{\sqrt{1-x^2}}$ for $|x|\lt1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- $\sqrt{1-x^2}$ → $x=\sin\theta$

**2. Which idea, and why?** The root becomes $\cos\theta$.

📖 **Not clear yet? Read:** [Lesson 9: Simplify with the right substitution](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $x=\sin\theta$: $\tan^{-1}(\tan\theta)$.

**✅ Answer.** $\sin^{-1}x$

**🔍 Does it make sense?** $x=\dfrac12$: $\tan^{-1}\dfrac1{\sqrt3}=\dfrac\pi6$. ✓

</details>

---

<a id="b14"></a>
### B14 · Half angle

![B14 Half angle](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

Simplify $\tan^{-1}\sqrt{\dfrac{1-\cos x}{1+\cos x}}$ for $0\lt x\lt\pi$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- $1\mp\cos x$ → half angle

**2. Which idea, and why?** $2\sin^2$ over $2\cos^2$.

📖 **Not clear yet? Read:** [Lesson 9: Simplify with the right substitution](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $\sqrt{\tan^2\dfrac x2}=\tan\dfrac x2$, positive.

**✅ Answer.** $\dfrac x2$

**🔍 Does it make sense?** $x=90^\circ$: $\tan^{-1}1=45^\circ$. ✓

</details>

---

<a id="b15"></a>
### B15 · Short equation

![B15 Short equation](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Solve $\sin^{-1}x-\cos^{-1}x=\dfrac\pi6$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- difference given, sum known → add

**2. Which idea, and why?** Two equations, two angles.

📖 **Not clear yet? Read:** [Lesson 5: Partners that make 90°](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $\sin^{-1}x+\cos^{-1}x=\dfrac\pi2$. Add: $2\sin^{-1}x=\dfrac{2\pi}3$.

**✅ Answer.** $x=\dfrac{\sqrt3}2$

**🔍 Does it make sense?** $60^\circ-30^\circ=30^\circ$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Domain of a quotient

![M1 Domain of a quotient](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Find the domain of $f(x)=\sin^{-1}\dfrac{x-3}2+\log_{10}(4-x)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- two functions added → two conditions

**2. Which idea, and why?** Both must exist.

**3. My strategy.** Each condition, then the common part.

📖 **Not clear yet? Read:** [Lesson 2: Six functions, two families](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Two conditions, common part.

**Step 1.** $\sin^{-1}$: $-1\le\dfrac{x-3}2\le1$, so $1\le x\le5$.

**Step 2.** Logarithm: $4-x\gt0$, so $x\lt4$.

**Step 3.** Both: $1\le x\lt4$.

**✅ Answer.** $[1,4)$

**🔍 Does it make sense?** $x=4$: $\log0$ does not exist. ✓

**🩺 Where students slip.** Forgetting the logarithm.

</details>

---

<a id="m2"></a>
### M2 · Radians without pi

![M2 Radians without pi](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Find $\sin^{-1}(\sin10)$ and $\cos^{-1}(\cos10)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- $10$ without a degree sign → radians

**2. Which idea, and why?** The range is only about $\pm1.57$.

**3. My strategy.** Find the place of $10$ between multiples of $\pi$.

📖 **Not clear yet? Read:** [Lesson 4: There and back: the zigzag](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** $10$ lies between $3\pi=9.42$ and $\dfrac{7\pi}2=11.0$.

**Step 1.** $\sin10=\sin(3\pi-10)$, and $3\pi-10=-0.58$ is in the range.

**Step 2.** $\cos10=\cos(4\pi-10)$, and $4\pi-10=2.57$ is in $[0,\pi]$.

**✅ Answer.** $3\pi-10$; $4\pi-10$

**🔍 Does it make sense?** $9.42-10=-0.58$; $12.57-10=2.57$. ✓

**🩺 Where students slip.** Answering $10$, or taking $10$ as degrees.

</details>

---

<a id="m3"></a>
### M3 · Mixed inside

![M3 Mixed inside](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Find $\sin^{-1}(\cos3)$ (radians).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- $\sin^{-1}$ of a **cosine** → make a sine of it

**2. Which idea, and why?** Then both functions fit together.

**3. My strategy.** Partner angle, check the range.

📖 **Not clear yet? Read:** [Lesson 4: There and back: the zigzag](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** Write cosine as a sine: $\cos3=\sin\left(\dfrac\pi2-3\right)$.

**Step 1.** $\cos3=\sin\left(\dfrac\pi2-3\right)$.

**Step 2.** $\dfrac\pi2-3=-1.43$ lies between $-1.57$ and $1.57$.

**Step 3.** So $\sin^{-1}(\cos3)=\dfrac\pi2-3$.

**✅ Answer.** $\dfrac\pi2-3$

**🔍 Does it make sense?** $\cos3=-0.99$: a negative angle near $-\dfrac\pi2$. ✓

**🩺 Where students slip.** Giving $3-\dfrac\pi2$. $\cos3$ is negative.

</details>

---

<a id="m4"></a>
### M4 · Ratio of sums

![M4 Ratio of sums](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

$\sin^{-1}x+\sin^{-1}y=\dfrac{2\pi}3$. Find $\cos^{-1}x+\cos^{-1}y$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- sums of both kinds → partners

**2. Which idea, and why?** Two pairs make $2\cdot\dfrac\pi2$.

**3. My strategy.** Replace both, subtract.

📖 **Not clear yet? Read:** [Lesson 5: Partners that make 90°](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Replace each by $\dfrac\pi2-\ldots$

**Step 1.** $\cos^{-1}x=\dfrac\pi2-\sin^{-1}x$, the same for $y$.

**Step 2.** Sum: $\pi-(\sin^{-1}x+\sin^{-1}y)=\pi-\dfrac{2\pi}3=\dfrac\pi3$.

**✅ Answer.** $\dfrac\pi3$

**🔍 Does it make sense?** $x=y=\dfrac{\sqrt3}2$: $60+60$ and $30+30$. ✓

**🩺 Where students slip.** Taking $\dfrac\pi2-\dfrac{2\pi}3$: there are two partners.

</details>

---

<a id="m5"></a>
### M5 · Two triangles

![M5 Two triangles](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Find $\sin\left(\sin^{-1}\dfrac35+\cos^{-1}\dfrac{12}{13}\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- sine of a sum → $\sin A\cos B+\cos A\sin B$

**2. Which idea, and why?** Each angle has its own triangle.

**3. My strategy.** Four values, then the formula.

📖 **Not clear yet? Read:** [Lesson 6: One triangle, all functions](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** $\sin(A+B)$ with two triangles.

**Step 1.** $\sin A=\frac35$, $\cos A=\frac45$, $\cos B=\frac{12}{13}$, $\sin B=\frac5{13}$.

**Step 2.** $\dfrac{36+20}{65}$.

**✅ Answer.** $\dfrac{56}{65}$

**🔍 Does it make sense?** $36.9^\circ+22.6^\circ=59.5^\circ$; $\sin59.5^\circ=0.862$. ✓

**🩺 Where students slip.** Adding the numbers $\dfrac35$ and $\dfrac{12}{13}$.

</details>

---

<a id="m6"></a>
### M6 · Nested

![M6 Nested](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Find $\cos\left(\tan^{-1}\left(\sin\left(\cot^{-1}x\right)\right)\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- four functions inside each other → start inside

**2. Which idea, and why?** Each step is one triangle.

**3. My strategy.** $\sin(\cot^{-1}x)$ = $u$, then $\cos(\tan^{-1}u)$.

📖 **Not clear yet? Read:** [Lesson 6: One triangle, all functions](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** From inside to outside, one triangle after the other.

**Step 1.** $\sin(\cot^{-1}x)=\dfrac1{\sqrt{1+x^2}}$.

**Step 2.** $\cos(\tan^{-1}u)=\dfrac1{\sqrt{1+u^2}}$ with $u^2=\dfrac1{1+x^2}$.

**✅ Answer.** $\sqrt{\dfrac{x^2+1}{x^2+2}}$

**🔍 Does it make sense?** $x=0$: $\cos45^\circ=\sqrt{\dfrac12}$. ✓

**🩺 Where students slip.** Working from outside to inside.

</details>

---

<a id="m7"></a>
### M7 · Three angles make 180°

![M7 Three angles make 180°](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Show that $\tan^{-1}1+\tan^{-1}2+\tan^{-1}3=\pi$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- three arctangents → two at a time

**2. Which idea, and why?** The product tells if a correction is needed.

**3. My strategy.** $2$ and $3$ first, then $1$.

📖 **Not clear yet? Read:** [Lesson 7: Adding two arctangents](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** First $2$ and $3$, with correction.

**Step 1.** $\tan^{-1}2+\tan^{-1}3$: $xy=6\gt1$: $\pi+\tan^{-1}\dfrac5{1-6}=\pi-\dfrac\pi4=\dfrac{3\pi}4$.

**Step 2.** $\tan^{-1}1=\dfrac\pi4$.

**Step 3.** Sum: $\pi$.

**✅ Answer.** $\pi$

**🔍 Does it make sense?** $45+63.4+71.6=180$. ✓

**🩺 Where students slip.** Without the correction one gets $0$. Three positive angles cannot add to $0$.

</details>

---

<a id="m8"></a>
### M8 · Fractions

![M8 Fractions](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Find $\tan^{-1}\dfrac17+2\tan^{-1}\dfrac13$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- $2\tan^{-1}\dfrac13$ → double first

**2. Which idea, and why?** Then only two are left.

**3. My strategy.** Double angle, then the sum formula.

📖 **Not clear yet? Read:** [Lesson 7: Adding two arctangents](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** First double the angle.

**Step 1.** $2\tan^{-1}\frac13=\tan^{-1}\dfrac{2/3}{8/9}=\tan^{-1}\frac34$.

**Step 2.** $\dfrac{\frac17+\frac34}{1-\frac3{28}}=\dfrac{25/28}{25/28}=1$.

**✅ Answer.** $\dfrac\pi4$

**🔍 Does it make sense?** $8.1+2\cdot18.4=45$. ✓

**🩺 Where students slip.** Doubling the input: $\tan^{-1}\frac23$.

</details>

---

<a id="m9"></a>
### M9 · Square roots

![M9 Square roots](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Simplify $\tan^{-1}\dfrac{\sqrt{1+x^2}-1}x$ for $x\ne0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- $\sqrt{1+x^2}$ → $x=\tan\theta$

**2. Which idea, and why?** The root becomes $\sec\theta$.

**3. My strategy.** Half angle, check the range.

📖 **Not clear yet? Read:** [Lesson 9: Simplify with the right substitution](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** $x=\tan\theta$.

**Step 1.** $\dfrac{\sec\theta-1}{\tan\theta}=\dfrac{1-\cos\theta}{\sin\theta}=\tan\dfrac\theta2$.

**Step 2.** $\dfrac\theta2$ lies in $\left(-\frac\pi4,\frac\pi4\right)$.

**✅ Answer.** $\dfrac12\tan^{-1}x$

**🔍 Does it make sense?** $x=1$: $\tan^{-1}0.414=22.5^\circ$. ✓

**🩺 Where students slip.** Forgetting to check that $\frac\theta2$ is in the range.

</details>

---

<a id="m10"></a>
### M10 · Roots of sine

![M10 Roots of sine](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

Simplify $\cot^{-1}\dfrac{\sqrt{1+\sin x}+\sqrt{1-\sin x}}{\sqrt{1+\sin x}-\sqrt{1-\sin x}}$ for $0\lt x\lt\dfrac\pi2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- $1\pm\sin x$ → perfect squares

**2. Which idea, and why?** $1=\cos^2+\sin^2$ of the half angle.

**3. My strategy.** Roots without bars, add, subtract.

📖 **Not clear yet? Read:** [Lesson 9: Simplify with the right substitution](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** $1\pm\sin x=\left(\cos\dfrac x2\pm\sin\dfrac x2\right)^2$.

**Step 1.** For $0\lt x\lt\frac\pi2$ is $\cos\frac x2\gt\sin\frac x2$: no bars left.

**Step 2.** $\cot^{-1}\dfrac{2\cos\frac x2}{2\sin\frac x2}$.

**✅ Answer.** $\dfrac x2$

**🔍 Does it make sense?** $x=60^\circ$: $\cot^{-1}1.73=30^\circ$. ✓

**🩺 Where students slip.** $\sqrt{a^2}=a$ without looking at the sign.

</details>

---

<a id="m11"></a>
### M11 · Equation with a false solution

![M11 Equation with a false solution](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Solve $\tan^{-1}2x+\tan^{-1}3x=\dfrac\pi4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- equation with arctangents → tangent, then test

**2. Which idea, and why?** The tangent does not see a shift by $\pi$.

**3. My strategy.** Sum formula, quadratic, test the signs.

📖 **Not clear yet? Read:** [Lesson 10: Equations: solve, then test](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** Take the tangent, then test.

**Step 1.** $\dfrac{5x}{1-6x^2}=1$: $6x^2+5x-1=0$: $x=\frac16$ or $x=-1$.

**Step 2.** $x=-1$: both angles are negative.

**✅ Answer.** $x=\dfrac16$

**🔍 Does it make sense?** $\tan^{-1}\dfrac13+\tan^{-1}\dfrac12=\dfrac\pi4$. ✓

**🩺 Where students slip.** Giving both.

</details>

---

<a id="m12"></a>
### M12 · Neighbours

![M12 Neighbours](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

Solve $\tan^{-1}\dfrac{x-1}{x-2}+\tan^{-1}\dfrac{x+1}{x+2}=\dfrac\pi4$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- fractions inside → multiply out carefully

**2. Which idea, and why?** Both denominators cancel.

**3. My strategy.** Sum formula, simplify, test.

📖 **Not clear yet? Read:** [Lesson 10: Equations: solve, then test](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** $\dfrac{A+B}{1-AB}=1$ with fractions.

**Step 1.** $\dfrac{(x-1)(x+2)+(x+1)(x-2)}{(x^2-4)-(x^2-1)}=\dfrac{2x^2-4}{-3}=1$.

**Step 2.** $x^2=\dfrac12$. Test: both work.

**✅ Answer.** $x=\pm\dfrac1{\sqrt2}$

**🔍 Does it make sense?** $x=0.707$: $\tan^{-1}0.227+\tan^{-1}0.631=12.8^\circ+32.2^\circ$. ✓

**🩺 Where students slip.** A sign mistake in the denominator.

</details>

---

<a id="m13"></a>
### M13 · Two arcsines

![M13 Two arcsines](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

Show that $\sin^{-1}\dfrac45+\sin^{-1}\dfrac5{13}+\sin^{-1}\dfrac{16}{65}=\dfrac\pi2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- sum $=\dfrac\pi2$ → two are the partner of the third

**2. Which idea, and why?** $\sin^{-1}\dfrac{16}{65}+\cos^{-1}\dfrac{16}{65}=\dfrac\pi2$.

**3. My strategy.** $\sin(A+B)$, size of $A+B$, partner.

📖 **Not clear yet? Read:** [Lesson 11: Two sines, three angles, extreme values](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** Show that the first two are the partner of the third.

**Step 1.** $\sin(A+B)=\frac45\cdot\frac{12}{13}+\frac35\cdot\frac5{13}=\frac{63}{65}$.

**Step 2.** $\left(\frac45\right)^2+\left(\frac5{13}\right)^2=0.788\lt1$: $A+B=\sin^{-1}\frac{63}{65}=\cos^{-1}\frac{16}{65}$.

**✅ Answer.** $\dfrac\pi2$

**🔍 Does it make sense?** $16^2+63^2=65^2$. ✓

**🩺 Where students slip.** Not testing whether $A+B$ is below $\dfrac\pi2$.

</details>

---

<a id="m14"></a>
### M14 · Everything at its maximum

![M14 Everything at its maximum](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

$\sin^{-1}x+\sin^{-1}y+\sin^{-1}z=\dfrac{3\pi}2$. Find $x^{100}+y^{100}+z^{100}-\dfrac9{x^{101}+y^{101}+z^{101}}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- $\dfrac{3\pi}2$ from three → each at the top

**2. Which idea, and why?** No term can be larger than $\dfrac\pi2$.

**3. My strategy.** Largest value, then put in $1$.

📖 **Not clear yet? Read:** [Lesson 11: Two sines, three angles, extreme values](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** What is the largest value of each term?

**Step 1.** Each is at most $\frac\pi2$, so all are $\frac\pi2$: $x=y=z=1$.

**Step 2.** $3-\dfrac93$.

**✅ Answer.** $0$

**🔍 Does it make sense?** $3-3=0$. ✓

**🩺 Where students slip.** Looking for a calculation.

</details>

---

<a id="m15"></a>
### M15 · First telescope

![M15 First telescope](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

Find $\displaystyle\sum_{n=1}^{\infty}\tan^{-1}\dfrac1{1+n+n^2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- infinite sum of arctangents → difference

**2. Which idea, and why?** $1+n(n+1)$ has the form $1+ab$.

**3. My strategy.** Split, collapse, limit.

📖 **Not clear yet? Read:** [Lesson 12: Long sums that collapse](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** $1+n(n+1)$, and the difference of the factors is $1$.

**Step 1.** Term: $\tan^{-1}(n+1)-\tan^{-1}n$.

**Step 2.** Sum to $N$: $\tan^{-1}(N+1)-\tan^{-1}1$.

**✅ Answer.** $\dfrac\pi4$

**🔍 Does it make sense?** First terms: $\tan^{-1}\dfrac13+\tan^{-1}\dfrac17=26.6^\circ$: on the way to $45^\circ$. ✓

**🩺 Where students slip.** Answering $\dfrac\pi2$: the first term $\tan^{-1}1$ is left.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · A zigzag equation

![A1 A zigzag equation](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* How many solutions has $\sin^{-1}(\sin x)=\dfrac x5$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** A zigzag and a flat line cross.

**2. What do the words tell me?**

- "how many solutions" → picture

**3. What do I want, and what is my plan?**

- I want: Number.
- **My strategy:** Draw, limit by the height, solve piece by piece.

**4. Which idea, and why?** Outside $\pm\dfrac{5\pi}2$ the line is **higher** than the zigzag.

📖 **Not clear yet? Read:** [Lesson 4: There and back: the zigzag](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Zigzag with height $\frac\pi2$ against a straight line.

**Step 1.** $\left|\dfrac x5\right|\le\dfrac\pi2$: $|x|\le7.85=\dfrac{5\pi}2$. There the zigzag has its maximum: the line hits exactly the peak.

**Step 2.** Right side: $x=0$; $\pi-x=\frac x5$: $x=\frac{5\pi}6$; $x-2\pi=\frac x5$: $x=\frac{5\pi}2$.

**Step 3.** Symmetric to the left.

**✅ Answer.** $5$: $0,\ \pm\dfrac{5\pi}6,\ \pm\dfrac{5\pi}2$

**🔍 Does it make sense?** $\dfrac{5\pi}2\div5=\dfrac\pi2$: the peak. ✓

**🩺 Where students slip.** Missing the solution at the peak.

</details>

---

<a id="a2"></a>
### A2 · Which are true?

![A2 Which are true?](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* (A) $\tan^{-1}2+\tan^{-1}3=\dfrac{3\pi}4$ (B) $\tan^{-1}(-2)+\tan^{-1}\left(-\dfrac12\right)=\dfrac\pi2$ (C) $\cot^{-1}(-1)=\dfrac{3\pi}4$ (D) $\sin^{-1}(\sin3)=\pi-3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** Four values, each with a trap in the range.

**2. What do the words tell me?**

- negative inputs, large angles → check the range

**3. What do I want, and what is my plan?**

- I want: True statements.
- **My strategy:** Sign first, then the size.

**4. Which idea, and why?** The tangent alone **cannot** tell $\pi$ apart.

📖 **Not clear yet? Read:** [Lesson 3: Negative inputs](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** Signs and ranges.

**Step 1.** B: two negative angles: $-\frac\pi2$.

**Step 2.** D: $\pi-3=0.14$ is in the range.

**✅ Answer.** **A, C, D**

**🔍 Does it make sense?** $\pi-3=0.14$, $\sin0.14=\sin3$. ✓

**🩺 Where students slip.** Taking $\cot^{-1}(-1)=-\dfrac\pi4$.

</details>

---

<a id="a3"></a>
### A3 · The same angle?

![A3 The same angle?](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=2\tan^{-1}x+\sin^{-1}\dfrac{2x}{1+x^2}$. Find $f(5)$ and $f\left(\dfrac1{\sqrt3}\right)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** The same formula behaves differently beyond $1$.

**2. What do the words tell me?**

- $\dfrac{2x}{1+x^2}$ → $2\tan^{-1}x$ or its mirror

**3. What do I want, and what is my plan?**

- I want: Two values.
- **My strategy:** Compare $x$ with $1$, choose the piece.

**4. Which idea, and why?** $2\tan^{-1}5$ is **over** $\dfrac\pi2$.

📖 **Not clear yet? Read:** [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** Is $|x|$ below or above $1$?

**Step 1.** $x=5\gt1$: $\sin^{-1}(\ldots)=\pi-2\tan^{-1}5$. Sum $\pi$.

**Step 2.** $\frac1{\sqrt3}\lt1$: $4\tan^{-1}\frac1{\sqrt3}=4\cdot\frac\pi6$.

**✅ Answer.** $\pi$; $\dfrac{2\pi}3$

**🔍 Does it make sense?** $x=1$: both pieces give $\pi$. ✓

**🩺 Where students slip.** $f(x)=4\tan^{-1}x$ for all $x$.

</details>

---

<a id="a4"></a>
### A4 · Squares of angles

![A4 Squares of angles](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $S=(\sin^{-1}x)^2+(\cos^{-1}x)^2$. (A) The smallest value is $\dfrac{\pi^2}8$ (B) the largest value is $\dfrac{5\pi^2}4$ (C) the largest value is at $x=1$ (D) the smallest value is at $x=\dfrac1{\sqrt2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** Two partner angles are squared and added.

**2. What do the words tell me?**

- squares, sum fixed → parabola in $u$

**3. What do I want, and what is my plan?**

- I want: Extreme values.
- **My strategy:** One letter, complete the square, limits of $u$.

**4. Which idea, and why?** Smallest at **equal** parts, largest at the far end.

📖 **Not clear yet? Read:** [Lesson 5: Partners that make 90°](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** $u=\sin^{-1}x$, complete the square.

**Step 1.** $S=2\left(u-\frac\pi4\right)^2+\frac{\pi^2}8$.

**Step 2.** $u=\frac\pi4$: smallest. $u=-\frac\pi2$, $x=-1$: $2\cdot\frac{9\pi^2}{16}+\frac{\pi^2}8$.

**✅ Answer.** **A, B, D**

**🔍 Does it make sense?** $\dfrac98+\dfrac18=\dfrac54$. ✓

**🩺 Where students slip.** Testing only $x=1$ and $x=0$.

</details>

---

<a id="a5"></a>
### A5 · Squares and a sum

![A5 Squares and a sum](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $(\tan^{-1}x)^2+(\cot^{-1}x)^2=\dfrac{5\pi^2}8$. Find $x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Sum and sum of squares of two angles are known.

**2. What do the words tell me?**

- partners → $b=\dfrac\pi2-a$

**3. What do I want, and what is my plan?**

- I want: $x$.
- **My strategy:** Quadratic in $a$, throw out the false one.

**4. Which idea, and why?** $\tan^{-1}$ stays **below** $\dfrac\pi2$.

📖 **Not clear yet? Read:** [Lesson 5: Partners that make 90°](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** $a+b=\frac\pi2$, $a^2+b^2$ is given.

**Step 1.** $2a^2-\pi a+\frac{\pi^2}4=\frac{5\pi^2}8$: $a^2-\frac\pi2a-\frac{3\pi^2}{16}=0$.

**Step 2.** $a=\frac{3\pi}4$ or $-\frac\pi4$. The first is outside the range.

**✅ Answer.** $x=-1$

**🔍 Does it make sense?** $\left(\dfrac14\right)^2+\left(\dfrac34\right)^2=\dfrac58$. ✓

**🩺 Where students slip.** Not throwing away $\dfrac{3\pi}4$.

</details>

---

<a id="a6"></a>
### A6 · Matching: values

![A6 Matching: values](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* (P) $\sin^{-1}(\sin5)$ (Q) $\cos^{-1}(\cos5)$ (R) $\tan^{-1}(\tan5)$ (S) $\cot^{-1}(\cot5)$ — with (1) $5-\pi$ (2) $5-2\pi$ (3) $2\pi-5$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** One angle, four different homes.

**2. What do the words tell me?**

- $5$ rad → which range belongs to which function?

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** Shift or mirror into each range.

**4. Which idea, and why?** Tangent and cotangent have **different** ranges.

📖 **Not clear yet? Read:** [Lesson 4: There and back: the zigzag](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** $5$ rad is in the fourth quadrant, $286^\circ$.

**Step 1.** P: $5-2\pi=-1.28$. Q: $2\pi-5=1.28$.

**Step 2.** R: period $\pi$: $5-2\pi$. S: range $(0,\pi)$: $5-\pi=1.86$.

**✅ Answer.** **P→2, Q→3, R→2, S→1**

**🔍 Does it make sense?** $5-6.28=-1.28$; $5-3.14=1.86$. ✓

**🩺 Where students slip.** Using the same range for tangent and cotangent.

</details>

---

<a id="a7"></a>
### A7 · Sum with a letter

![A7 Sum with a letter](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $\tan^{-1}x+\tan^{-1}y+\tan^{-1}z=\pi$ with $x,y,z\gt0$. Then (A) $x+y+z=xyz$ (B) $xy+yz+zx=1$ (C) $\dfrac1{xy}+\dfrac1{yz}+\dfrac1{zx}=1$ (D) at least one of $xy$, $yz$, $zx$ is larger than $1$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** Three positive angles make a half turn.

**2. What do the words tell me?**

- sum $\pi$ → move one to the other side

**3. What do I want, and what is my plan?**

- I want: True statements.
- **My strategy:** Tangent of both sides, then divide.

**4. Which idea, and why?** Any two make **more** than $90^\circ$, as the third is below.

📖 **Not clear yet? Read:** [Lesson 11: Two sines, three angles, extreme values](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** $\tan^{-1}x+\tan^{-1}y=\pi-\tan^{-1}z$: take the tangent.

**Step 1.** $\dfrac{x+y}{1-xy}=-z$: A. Divide by $xyz$: C.

**Step 2.** $\tan^{-1}x+\tan^{-1}y=\pi-\tan^{-1}z\gt\frac\pi2$: $xy\gt1$, for every pair: D.

**✅ Answer.** **A, C, D**

**🔍 Does it make sense?** $1,2,3$: products $2,6,3$. ✓

**🩺 Where students slip.** Confusing with the sum $\dfrac\pi2$ (B).

</details>

---

<a id="a8"></a>
### A8 · Difference of arccosines

![A8 Difference of arccosines](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $\cos^{-1}x-\cos^{-1}\dfrac y2=\alpha$. Express $4x^2-4xy\cos\alpha+y^2$ by $\alpha$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A difference of angles hides an equation.

**2. What do the words tell me?**

- $4x^2-4xy\cos\alpha+y^2$ → no roots left

**3. What do I want, and what is my plan?**

- I want: The expression.
- **My strategy:** $\cos(A-B)$, isolate the roots, square.

**4. Which idea, and why?** Squaring only works when the roots stand **alone**.

📖 **Not clear yet? Read:** [Lesson 11: Two sines, three angles, extreme values](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** $\cos\alpha=\cos(A-B)$.

**Step 1.** $\cos\alpha=\dfrac{xy}2+\sqrt{1-x^2}\sqrt{1-\frac{y^2}4}$.

**Step 2.** $\left(\cos\alpha-\frac{xy}2\right)^2=(1-x^2)\left(1-\frac{y^2}4\right)$.

**Step 3.** $\cos^2\alpha-xy\cos\alpha=1-x^2-\frac{y^2}4$, times $4$.

**✅ Answer.** $4\sin^2\alpha$

**🔍 Does it make sense?** $x=1$, $y=0$: $\alpha=-90^\circ$: $4=4$. ✓

**🩺 Where students slip.** Dropping the mixed term when squaring.

</details>

---

<a id="a9"></a>
### A9 · Range of a sum

![A9 Range of a sum](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the range of $f(x)=\sin^{-1}x+\cos^{-1}x+\tan^{-1}x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** Three functions, but one short domain.

**2. What do the words tell me?**

- $\sin^{-1}$ in the sum → $-1\le x\le1$

**3. What do I want, and what is my plan?**

- I want: Range.
- **My strategy:** Partners, then the rising rest at the ends.

**4. Which idea, and why?** The domain is the **common** part.

📖 **Not clear yet? Read:** [Lesson 2: Six functions, two families](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** The domain is only $[-1,1]$.

**Step 1.** $f=\frac\pi2+\tan^{-1}x$, rising from $x=-1$ to $1$.

**✅ Answer.** $\left[\dfrac\pi4,\dfrac{3\pi}4\right]$

**🔍 Does it make sense?** $\dfrac\pi2\pm\dfrac\pi4$. ✓

**🩺 Where students slip.** Letting $\tan^{-1}x$ run through its whole range.

</details>

---

<a id="a10"></a>
### A10 · Discriminant

![A10 Discriminant](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which $k$ has $(\sin^{-1}x)^2-(\cos^{-1}x)^2=k\pi^2$ a solution?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** A difference of squares becomes a line.

**2. What do the words tell me?**

- $a^2-b^2$ with $a+b$ known → factor

**3. What do I want, and what is my plan?**

- I want: Possible $k$.
- **My strategy:** $(a+b)(a-b)$, then the limits of $u$.

**4. Which idea, and why?** Only one factor **moves**.

📖 **Not clear yet? Read:** [Lesson 5: Partners that make 90°](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Third binomial formula and partner.

**Step 1.** $\frac\pi2\left(2u-\frac\pi2\right)$ with $u=\sin^{-1}x$.

**Step 2.** $u=-\frac\pi2$: $-\frac{3\pi^2}4$. $u=\frac\pi2$: $\frac{\pi^2}4$.

**✅ Answer.** $-\dfrac34\le k\le\dfrac14$

**🔍 Does it make sense?** $x=1$: $\dfrac{\pi^2}4$; $x=-1$: $\dfrac{\pi^2}4-\pi^2$. ✓

**🩺 Where students slip.** Taking $u$ only from $0$.

</details>

---

<a id="a11"></a>
### A11 · Half and half

![A11 Half and half](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Passage)* $g(x)=\cos^{-1}\dfrac{1-x^2}{1+x^2}$ for all real $x$. (1) Find $g(-\sqrt3)$. (2) Where is $g$ not differentiable? (3) How many solutions has $g(x)=\dfrac\pi2$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Substitute $x=\tan\theta$. Is $2\theta$ always in the range of $\cos^{-1}$?

📖 **Not clear yet? Read:** [Lesson 8: Double angles, and what happens beyond x = 1](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Short form with a bar, then three answers.

> **Key idea.** $x=\tan\theta$: $\cos^{-1}(\cos2\theta)=|2\theta|$.

**Step 1.** $g(x)=2|\tan^{-1}x|$.

**Step 2.** (1) $2\cdot\frac\pi3$. (2) corner at $0$. (3) $|\tan^{-1}x|=\frac\pi4$.

**✅ Answer.** (1) $\dfrac{2\pi}3$ (2) at $x=0$ (3) two, $x=\pm1$

**🔍 Does it make sense?** $x=\pm1$: $\cos^{-1}0=\dfrac\pi2$. ✓

**🩺 Where students slip.** $g(x)=2\tan^{-1}x$ also for negative $x$.

</details>

---

<a id="a12"></a>
### A12 · Side of a triangle

![A12 Side of a triangle](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A picture of height $1.4$ m hangs so that its lower edge is $1.8$ m above the eye. From which horizontal distance does it look largest?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

The angle is a difference. Of which two?

📖 **Not clear yet? Read:** [Lesson 11: Two sines, three angles, extreme values](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Two arctangents, tangent of the difference, smallest sum below.

> **Key idea.** Angle $\tan^{-1}\frac{3.2}x-\tan^{-1}\frac{1.8}x$.

**Step 1.** $\tan\alpha=\dfrac{1.4x}{x^2+5.76}=\dfrac{1.4}{x+5.76/x}$.

**Step 2.** $x+\frac{5.76}x$ is smallest for $x=\sqrt{5.76}$.

**✅ Answer.** $2.4$ m

**🔍 Does it make sense?** $\sqrt{1.8\cdot3.2}=2.4$. ✓

**🩺 Where students slip.** Going as near as possible.

</details>

---

<a id="a13"></a>
### A13 · Three false friends

![A13 Three false friends](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Solve $\sin^{-1}(1-x)-2\sin^{-1}x=\dfrac\pi2$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Bring one term over and take the sine. What must you do at the end?

📖 **Not clear yet? Read:** [Lesson 10: Equations: solve, then test](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Double angle, quadratic, test.

> **Key idea.** $\sin^{-1}(1-x)=\frac\pi2+2\sin^{-1}x$, take the sine.

**Step 1.** $1-x=\cos(2\sin^{-1}x)=1-2x^2$: $x=0$ or $x=\frac12$.

**Step 2.** $x=\frac12$: $\frac\pi6-\frac\pi3\ne\frac\pi2$.

**✅ Answer.** $x=0$

**🔍 Does it make sense?** $x=0$: $\dfrac\pi2-0$. ✓

**🩺 Where students slip.** Giving $x=\dfrac12$, too.

</details>

---

<a id="a14"></a>
### A14 · Sum with squares

![A14 Sum with squares](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find $\displaystyle\sum_{n=1}^{\infty}\tan^{-1}\frac1{2n^2}$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Which two numbers with the difference $2$ have the product $4n^2-1$?

📖 **Not clear yet? Read:** [Lesson 12: Long sums that collapse](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Multiply by $2$ above and below, split, collapse.

> **Key idea.** $\dfrac1{2n^2}=\dfrac2{4n^2}=\dfrac2{1+(4n^2-1)}$.

**Step 1.** Term: $\tan^{-1}(2n+1)-\tan^{-1}(2n-1)$.

**Step 2.** $\frac\pi2-\tan^{-1}1$.

**✅ Answer.** $\dfrac\pi4$

**🔍 Does it make sense?** $n=1$: $\tan^{-1}3-\tan^{-1}1=\tan^{-1}\dfrac12$. ✓

**🩺 Where students slip.** Splitting into $n$ and $n+1$. The difference would be $1$, not $2$.

</details>

---

<a id="a15"></a>
### A15 · How large is the Moon?

![A15 How large is the Moon?](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* (a) The Moon (diameter $3476$ km) is $384\thinspace 400$ km away. Which angle does it fill? (b) Day length: half the day arc is $\cos^{-1}(-\tan\varphi\tan\delta)$. Delhi: $\varphi=28.6^\circ$, longest day $\delta=23.4^\circ$. How many hours is the longest day ($15^\circ$ = $1$ h)? (c) From which latitude does the Sun not set on this day?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

(a) Half the Moon and the distance make a triangle. (b) What does a negative input of $\cos^{-1}$ mean?

📖 **Not clear yet? Read:** [Lesson 12: Long sums that collapse](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** Triangle; formula and $15^\circ$ per hour; limit value.

> **Key idea.** (c) The input of $\cos^{-1}$ must reach $-1$.

**Step 1.** (a) $2\tan^{-1}\dfrac{1738}{384400}$.

**Step 2.** (b) $\cos^{-1}(-0.545\cdot0.433)=\cos^{-1}(-0.236)=103.6^\circ$. Whole arc $207.3^\circ$.

**Step 3.** (c) $\tan\varphi\tan\delta=1$: $\varphi=90^\circ-\delta$.

**✅ Answer.** (a) $0.52^\circ$ (b) $13.8$ h (c) $66.6^\circ$

**🔍 Does it make sense?** $\dfrac{207.3}{15}=13.8$; $90-23.4=66.6$. ✓

**🩺 Where students slip.** Taking $\cos^{-1}(-0.236)$ as $-76.4^\circ$.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
