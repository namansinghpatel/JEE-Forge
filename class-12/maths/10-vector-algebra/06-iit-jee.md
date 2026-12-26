# Vector Algebra — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Factor the cross product · [JM2](#jm2) Two lengths, one angle · [JM3](#jm3) Three unit vectors · [JM4](#jm4) Parallel, but how long? · [JM5](#jm5) Lambda, then a projection · [JM6](#jm6) Unit vectors and their cross product · [JM7](#jm7) Same cross product · [JM8](#jm8) Pythagoras for areas · [JM9](#jm9) Shadow as an arrow · [JM10](#jm10) Medians without points

**🟥 JEE Advanced** — [JA1](#ja1) Close the triangle · [JA2](#ja2) Two shadows as long as the stick · [JA3](#ja3) Volume from dot products · [JA4](#ja4) Right angle in disguise · [JA5](#ja5) A matrix that is a cross product · [JA6](#ja6) Two diagonals meet · [JA7](#ja7) Only the third axis counts · [JA8](#ja8) Three arrows like axes · [JA9](#ja9) A famous factorisation · [JA10](#ja10) Diagonals tell everything

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

## 🔎 Main or Advanced?

![How the two exams ask](./assets/iit-jee/jguide.webp)

![Read the words, write the equations](./assets/iit-jee/jwalls.webp)

<details><summary>📝 Text version (copy / search)</summary>

| | JEE Main | JEE Advanced |
|---|---|---|
| Ideas in one question | one, at most two | two to four, one after the other |
| Typical start | "The ratio is ...", "The value is ..." | a situation: read it like a short story |
| Answer | one of four, or a number | one **or more** correct, a number, a paragraph, matching lists |
| Wrong options | made from one typical slip | every statement is a small question of its own |
| What decides | speed and formulas by heart | reading: what is constant, what is conserved, what is equal to what |
| Your time | 1 to 2 minutes | 3 to 6 minutes |

| The question says | You write |
|---|---|
| $\vec p\times\vec q=\vec0$ | $\vec q=\lambda\vec p$ |
| $\vec a\times\vec b=\vec a\times\vec c$ | factor: $\vec a\times(\vec b-\vec c)=\vec0$, never cancel |
| length of a sum | square it |
| $\lvert\vec a\times\vec b\rvert$, dot known | Lagrange |
| one coefficient asked | dot with a perpendicular vector |
| only dot products known, volume asked | determinant of dot products |
| in one plane | determinant $0$ |
| unit vectors with extreme sum | their sum is $\vec0$ |

Stay with the arrows as long as you can. **Components come last**, and often they are not needed.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Factor the cross product

`JEE Main 2026 · 8 April, Shift 2` · single correct · ★★☆

![JM1 Factor the cross product](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

$\vec a=4\hat i-\hat j+3\hat k$, $\vec b=10\hat i+2\hat j-\hat k$ and $2(\vec a\times\vec b)+3(\vec b\times\vec c)=\vec0$. If $\vec a\cdot\vec c=15$, then $\vec c\cdot(\hat i+\hat j-3\hat k)$ is

- **(A)** $-6$
- **(B)** $-5$
- **(C)** $-4$
- **(D)** $-3$

**What it tests:** Bring $\vec b$ to one side.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** $2\thinspace \vec a\times\vec b=-2\thinspace \vec b\times\vec a$. So the equation is $\vec b\times(3\vec c-2\vec a)=\vec0$. Then the bracket is a multiple of $\vec b$: only one number is unknown.

**2. What do the words tell me?**

- cross product $\vec0$ → multiple

**3. What do I want, and what is equal to what?**

- I want: A dot product.
- **My strategy:** **$3\vec c=2\vec a+\lambda\vec b$. Find $\lambda$ with $\vec a\cdot\vec c$.**

**4. Which concept, and why?**

- cross product zero: $\vec p\times\vec q=\vec0$: $\vec q$ is a multiple of $\vec p$.

📖 **Not clear yet? Read:** [Lesson 12: Equations with an unknown arrow](./00-learn.md#12-equations-with-an-unknown-arrow) · [Lesson 6: Cross: how much they turn](./00-learn.md#6-cross-how-much-they-turn)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **$3\vec c=2\vec a+\lambda\vec b$. Find $\lambda$ with $\vec a\cdot\vec c$.**

**Step 1.** Dot with $\vec a$:

$$\underbrace{45}_{\text{3 times 15}}=2\cdot\underbrace{26}_{\text{a squared}}+\lambda\cdot\underbrace{35}_{\text{a dot b}}\ \Rightarrow\ \lambda=-\tfrac15$$

**Step 2.** Dot with $\vec d=(1,1,-3)$:

$$3\thinspace \vec c\cdot\vec d=2\cdot\underbrace{(-6)}_{\text{a dot d}}-\tfrac15\cdot\underbrace{15}_{\text{b dot d}}=-15\ \Rightarrow\ -5$$

**✅ Answer.** (B) $-5$

**🔍 Does it make sense?** You never need the components of $\vec c$ ✓.

**🩺 Postmortem**

- **Where students slip:** Sign when exchanging $\vec a\times\vec b$.
- **Remember:** Unknown vector in a cross product: write it with one unknown number.

</details>

---

<a id="jm2"></a>
### JM2 · Two lengths, one angle

`JEE Main 2026 · 2 April, Shift 1` · single correct · ★★☆

![JM2 Two lengths, one angle](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$\lvert\vec a\rvert=2$, $\lvert\vec b\rvert=3$. The maximum of $3\lvert3\vec a+2\vec b\rvert+4\lvert3\vec a-2\vec b\rvert$ is

- **(A)** $30$
- **(B)** $36$
- **(C)** $60$
- **(D)** $72$

**What it tests:** $3\vec a$ and $2\vec b$ have the same length $6$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Then sum and difference are the diagonals of a rhombus: $12\cos\frac\theta2$ and $12\sin\frac\theta2$. One wave remains.

**2. What do the words tell me?**

- equal lengths → rhombus: diagonals at right angles

**3. What do I want, and what is equal to what?**

- I want: The maximum.
- **My strategy:** **Diagonals with the half angle, then $\sqrt{3^2+4^2}$.**

**4. Which concept, and why?**

- rhombus: Sides $s$, angle $\theta$: diagonals $2s\cos\frac\theta2$ and $2s\sin\frac\theta2$.
- one wave: $p\cos u+q\sin u\le\sqrt{p^2+q^2}$

📖 **Not clear yet? Read:** [Lesson 1: Add arrows](./00-learn.md#1-add-arrows) · [Lesson 4: Dot: how much they agree](./00-learn.md#4-dot-how-much-they-agree)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Diagonals with the half angle, then $\sqrt{3^2+4^2}$.**

**Step 1.** 

$$3\cdot\underbrace{12\cos\tfrac\theta2}_{\text{sum}}+4\cdot\underbrace{12\sin\tfrac\theta2}_{\text{difference}}\le12\sqrt{3^2+4^2}=60$$

**✅ Answer.** (C) $60$

**🔍 Does it make sense?** Reached for $\tan\frac\theta2=\frac43$, an allowed angle ✓.

**🩺 Postmortem**

- **Where students slip:** Taking each length at its maximum: $3\cdot12+4\cdot12=84$ is impossible.
- **Remember:** Same length: rhombus.

</details>

---

<a id="jm3"></a>
### JM3 · Three unit vectors

`JEE Main 2026 · 28 January, Shift 1` · single correct · ★★☆

![JM3 Three unit vectors](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

For unit vectors $\vec a,\vec b,\vec c$: $\lvert\vec a-\vec b\rvert^2+\lvert\vec b-\vec c\rvert^2+\lvert\vec c-\vec a\rvert^2=9$ and $\lvert2\vec a+k\vec b+k\vec c\rvert=3$. The positive value of $k$ is

- **(A)** $4$
- **(B)** $5$
- **(C)** $6$
- **(D)** $3$

**What it tests:** $9$ is the largest possible value.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Compare with $\lvert\vec a+\vec b+\vec c\rvert^2\ge0$. The first condition says that this square is exactly $0$. So the three arrows add up to zero.

**2. What do the words tell me?**

- sum of the squares of the differences $9$ → $\vec a+\vec b+\vec c=\vec0$

**3. What do I want, and what is equal to what?**

- I want: $k$.
- **My strategy:** **Show that the sum is zero. Replace $\vec b+\vec c=-\vec a$.**

**4. Which concept, and why?**

- square it: $\lvert\vec p+\vec q\rvert^2=p^2+q^2+2\thinspace \vec p\cdot\vec q$

📖 **Not clear yet? Read:** [Lesson 4: Dot: how much they agree](./00-learn.md#4-dot-how-much-they-agree) · [Lesson 2: Arrows as numbers](./00-learn.md#2-arrows-as-numbers)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Show that the sum is zero. Replace $\vec b+\vec c=-\vec a$.**

**Step 1.** With $s$ for the sum of the three dot products:

$$6-2s=9\ \Rightarrow\ s=-\tfrac32,\qquad\lvert\vec a+\vec b+\vec c\rvert^2=\underbrace{3}_{\text{three ones}}+2s=0$$

**Step 2.** 

$$\lvert2\vec a-k\vec a\rvert=\lvert2-k\rvert=3\ \Rightarrow\ k=5$$

**✅ Answer.** (B) $5$

**🔍 Does it make sense?** Arrows at $120^\circ$: each difference squared is $3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $k=-1$: not positive.
- **Remember:** Extreme value given: it fixes the picture.

</details>

---

<a id="jm4"></a>
### JM4 · Parallel, but how long?

`JEE Main 2026 · 23 January, Shift 2` · single correct · ★★☆

![JM4 Parallel, but how long?](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$\vec a\times\vec b=2(\vec a\times\vec c)$, $\lvert\vec a\rvert=1$, $\lvert\vec b\rvert=4$, $\lvert\vec c\rvert=2$, and the angle between $\vec b$ and $\vec c$ is $60^\circ$. Then $\lvert\vec a\cdot\vec c\rvert$ is

- **(A)** $2$
- **(B)** $0$
- **(C)** $1$
- **(D)** $4$

**What it tests:** $\vec b-2\vec c$ is parallel to $\vec a$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Find the length of $\vec b-2\vec c$. That gives the factor. Then square $\vec b=2\vec c+\lambda\vec a$: the wanted dot product appears.

**2. What do the words tell me?**

- $\vec a\times(\vec b-2\vec c)=\vec0$ → $\vec b-2\vec c=\lambda\vec a$

**3. What do I want, and what is equal to what?**

- I want: The size of a dot product.
- **My strategy:** **Factor, length, square again.**

**4. Which concept, and why?**

- cross product zero: $\vec p\times\vec q=\vec0$: $\vec q$ is a multiple of $\vec p$.
- square it: $\lvert\vec p+\vec q\rvert^2=p^2+q^2+2\thinspace \vec p\cdot\vec q$

📖 **Not clear yet? Read:** [Lesson 12: Equations with an unknown arrow](./00-learn.md#12-equations-with-an-unknown-arrow) · [Lesson 4: Dot: how much they agree](./00-learn.md#4-dot-how-much-they-agree)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Factor, length, square again.**

**Step 1.** Length:

$$\lambda^2=\lvert\vec b-2\vec c\rvert^2=16+16-4\cdot\underbrace{4}_{\text{b dot c}}=16$$

**Step 2.** Square $\vec b=2\vec c+\lambda\vec a$:

$$16=\underbrace{16}_{\text{2c squared}}+4\lambda\thinspace \vec a\cdot\vec c+\underbrace{16}_{\text{lambda squared}}\ \Rightarrow\ \lvert\vec a\cdot\vec c\rvert=\frac{16}{4\cdot4}=1$$

**✅ Answer.** (C) $1$

**🔍 Does it make sense?** $\vec a\cdot\vec c\le1\cdot2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Cancelling $\vec a$: $\vec b=2\vec c$ would give the angle $0$.
- **Remember:** Never cancel in a cross product: factor.

</details>

---

<a id="jm5"></a>
### JM5 · Lambda, then a projection

`JEE Main 2026 · 23 January, Shift 2` · single correct · ★☆☆

![JM5 Lambda, then a projection](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$\vec a=\hat i-2\hat j+3\hat k$, $\vec b=2\hat i+\hat j-\hat k$, $\vec c=\lambda\hat i+\hat j+\hat k$, $\vec v=\vec a\times\vec b$. If $\vec v\cdot\vec c=11$ and $p$ is the length of the projection of $\vec b$ on $\vec c$, then $9p^2$ is

- **(A)** $9$
- **(B)** $6$
- **(C)** $4$
- **(D)** $12$

**What it tests:** Two short steps.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The cross product, one dot product for $\lambda$, then the projection. Go carefully with the signs.

**2. What do the words tell me?**

- projection of $\vec b$ on $\vec c$ → divide by $\lvert\vec c\rvert$, not by $\lvert\vec b\rvert$

**3. What do I want, and what is equal to what?**

- I want: $9p^2$.
- **My strategy:** **$\lambda$ from the triple product, then project.**

**4. Which concept, and why?**

- projection: length $\frac{\vec b\cdot\vec a}{\lvert\vec a\rvert}$, as an arrow $\frac{\vec b\cdot\vec a}{a^2}\thinspace \vec a$

📖 **Not clear yet? Read:** [Lesson 6: Cross: how much they turn](./00-learn.md#6-cross-how-much-they-turn) · [Lesson 5: Along and across](./00-learn.md#5-along-and-across)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$\lambda$ from the triple product, then project.**

**Step 1.** Cross:

$$\vec a\times\vec b=(\underbrace{2-3}_{\text{= -1}},\ \underbrace{6+1}_{\text{= 7}},\ \underbrace{1+4}_{\text{= 5}})$$

**Step 2.** $-\lambda+7+5=11$: $\lambda=1$.

**Step 3.** 

$$p=\frac{2+1-1}{\sqrt3}=\frac2{\sqrt3}\ \Rightarrow\ 9p^2=12$$

**✅ Answer.** (D) $12$

**🔍 Does it make sense?** $\vec v\cdot\vec a=-1-14+15=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Sign of the middle component of the cross product.
- **Remember:** Test a cross product with one dot product.

</details>

---

<a id="jm6"></a>
### JM6 · Unit vectors and their cross product

`JEE Main 2025 · 7 April, Shift 1` · single correct · ★★☆

![JM6 Unit vectors and their cross product](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

The angle $\theta$, $0\lt\theta\lt\frac\pi2$, between two unit vectors $\hat a,\hat b$ is $\sin^{-1}\frac{\sqrt{65}}9$. If $\vec c=3\hat a+6\hat b+9(\hat a\times\hat b)$, then $9(\vec c\cdot\hat a)-3(\vec c\cdot\hat b)$ is

- **(A)** $31$
- **(B)** $29$
- **(C)** $24$
- **(D)** $27$

**What it tests:** The cross part disappears in both dot products.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** $\hat a\times\hat b$ is perpendicular to $\hat a$ and to $\hat b$. So only $\cos\theta$ is needed: $\frac49$.

**2. What do the words tell me?**

- $\sin\theta=\frac{\sqrt{65}}9$ → $\cos\theta=\frac49$

**3. What do I want, and what is equal to what?**

- I want: A number.
- **My strategy:** **Two dot products with $\hat a\cdot\hat b=\frac49$.**

**4. Which concept, and why?**

- perpendicular part: $(\hat a\times\hat b)\cdot\hat a=0$

📖 **Not clear yet? Read:** [Lesson 6: Cross: how much they turn](./00-learn.md#6-cross-how-much-they-turn) · [Lesson 4: Dot: how much they agree](./00-learn.md#4-dot-how-much-they-agree)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Two dot products with $\hat a\cdot\hat b=\frac49$.**

**Step 1.** 

$$\vec c\cdot\hat a=3+6\cdot\tfrac49=\tfrac{17}3,\qquad\vec c\cdot\hat b=3\cdot\tfrac49+6=\tfrac{22}3$$

**Step 2.** 

$$\underbrace{51}_{\text{9 times 17/3}}-\underbrace{22}_{\text{3 times 22/3}}=29$$

**✅ Answer.** (B) $29$

**🔍 Does it make sense?** $81-65=16=4^2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Carrying the term with $9$ along.
- **Remember:** Dot with $\hat a$ kills $\hat a\times\hat b$.

</details>

---

<a id="jm7"></a>
### JM7 · Same cross product

`JEE Main 2025 · 3 April, Shift 2` · numerical value · ★★☆

![JM7 Same cross product](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$\vec a=\hat i+2\hat j+\hat k$, $\vec b=3\hat i-3\hat j+3\hat k$, $\vec c=2\hat i-\hat j+2\hat k$. $\vec d$ satisfies $\vec b\times\vec d=\vec c\times\vec d$ and $\vec a\cdot\vec d=4$. Find $\lvert\vec a\times\vec d\rvert^2$.

**What it tests:** $(\vec b-\vec c)\times\vec d=\vec0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** So $\vec d$ is a multiple of $\vec b-\vec c$. The dot product gives the factor. For the last step Lagrange saves the cross product.

**2. What do the words tell me?**

- $\vec b\times\vec d=\vec c\times\vec d$ → $\vec d\parallel\vec b-\vec c$

**3. What do I want, and what is equal to what?**

- I want: A square.
- **My strategy:** **$\vec d=\lambda(\vec b-\vec c)$, then Lagrange.**

**4. Which concept, and why?**

- cross product zero: $\vec p\times\vec q=\vec0$: $\vec q$ is a multiple of $\vec p$.
- Lagrange: $\lvert\vec a\times\vec b\rvert^2=a^2b^2-(\vec a\cdot\vec b)^2$

📖 **Not clear yet? Read:** [Lesson 12: Equations with an unknown arrow](./00-learn.md#12-equations-with-an-unknown-arrow) · [Lesson 10: Identities without fear](./00-learn.md#10-identities-without-fear)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **$\vec d=\lambda(\vec b-\vec c)$, then Lagrange.**

**Step 1.** $\vec d=\lambda(1,-2,1)$.

$$\vec a\cdot\vec d=\lambda\underbrace{(1-4+1)}_{\text{= -2}}=4\ \Rightarrow\ \lambda=-2$$

**Step 2.** 

$$\lvert\vec a\times\vec d\rvert^2=\underbrace{6}_{\text{a squared}}\cdot\underbrace{24}_{\text{d squared}}-\underbrace{16}_{\text{dot squared}}=128$$

**✅ Answer.** $128$

**🔍 Does it make sense?** $\vec d=(-2,4,-2)$, $\vec a\cdot\vec d=-2+8-2=4$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $\vec b=\vec c$.
- **Remember:** Length of a cross product, dot known: Lagrange.

</details>

---

<a id="jm8"></a>
### JM8 · Pythagoras for areas

`JEE Main 2025 · 2 April, Shift 1` · single correct · ★★☆

![JM8 Pythagoras for areas](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

In the tetrahedron $ABCD$ the edges $AB,AC,AD$ are mutually perpendicular. The areas of $ABC$, $ACD$, $ADB$ are $5,6,7$. The area of $BCD$ is

- **(A)** $\sqrt{110}$
- **(B)** $12$
- **(C)** $\sqrt{340}$
- **(D)** $7\sqrt3$

**What it tests:** Put the corner into the origin.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** With $B,C,D$ on the axes the area arrow of $BCD$ has the three other areas as components. So the squares add up, as for the diagonal of a box.

**2. What do the words tell me?**

- three right angles in one corner → choose it as origin

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Area arrow: components are the other three areas.**

**4. Which concept, and why?**

- area arrow: $\frac12(\vec{BC}\times\vec{BD})$ is perpendicular to the triangle, its length is the area.

📖 **Not clear yet? Read:** [Lesson 7: Areas and lines](./00-learn.md#7-areas-and-lines) · [Lesson 13: Geometry with arrows](./00-learn.md#13-geometry-with-arrows)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Area arrow: components are the other three areas.**

**Step 1.** With $B=(b,0,0)$, $C=(0,c,0)$, $D=(0,0,d)$:

$$\tfrac12\vec{BC}\times\vec{BD}=\Big(\underbrace{\tfrac{cd}2}_{\text{ACD}},\underbrace{\tfrac{bd}2}_{\text{ADB}},\underbrace{\tfrac{bc}2}_{\text{ABC}}\Big)$$

**Step 2.** 

$$\sqrt{25+36+49}=\sqrt{110}$$

**✅ Answer.** (A) $\sqrt{110}$

**🔍 Does it make sense?** Larger than each of the three areas ✓.

**🩺 Postmortem**

- **Where students slip:** Adding the areas.
- **Remember:** Right corner: areas add like squares of sides.

</details>

---

<a id="jm9"></a>
### JM9 · Shadow as an arrow

`JEE Main 2025 · 22 January, Shift 1` · numerical value · ★★☆

![JM9 Shadow as an arrow](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$\vec c$ is the projection vector of $\vec b=\lambda\hat i+4\hat k$, $\lambda\gt0$, on $\vec a=\hat i+2\hat j+2\hat k$. If $\lvert\vec a+\vec c\rvert=7$, find the area of the parallelogram formed by $\vec b$ and $\vec c$.

**What it tests:** $\vec c$ is a multiple of $\vec a$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** $\lvert\vec a\rvert=3$. If $\vec c=t\vec a$, then $3(1+t)=7$. This gives $t$ and $\lambda$. The area needs only $\vec b\times\vec a$.

**2. What do the words tell me?**

- projection vector → $\vec c=t\thinspace \vec a$ with $t=\frac{\vec a\cdot\vec b}{a^2}$

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **$t$ from the length, $\lambda$ from $t$, then a cross product.**

**4. Which concept, and why?**

- projection: length $\frac{\vec b\cdot\vec a}{\lvert\vec a\rvert}$, as an arrow $\frac{\vec b\cdot\vec a}{a^2}\thinspace \vec a$

📖 **Not clear yet? Read:** [Lesson 5: Along and across](./00-learn.md#5-along-and-across) · [Lesson 6: Cross: how much they turn](./00-learn.md#6-cross-how-much-they-turn)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **$t$ from the length, $\lambda$ from $t$, then a cross product.**

**Step 1.** $3(1+t)=7$: $t=\frac43$.

$$\frac{\underbrace{\lambda+8}_{\text{a dot b}}}{9}=\frac43\ \Rightarrow\ \lambda=4$$

**Step 2.** 

$$\lvert\vec b\times\vec c\rvert=\tfrac43\thinspace \lvert(4,0,4)\times(1,2,2)\rvert=\tfrac43\lvert\underbrace{(-8,-4,8)}_{\text{length 12}}\rvert=16$$

**✅ Answer.** $16$

**🔍 Does it make sense?** $64+16+64=144$ ✓.

**🩺 Postmortem**

- **Where students slip:** Using the length of the projection where the arrow is needed.
- **Remember:** Projection arrow: one number times $\vec a$.

</details>

---

<a id="jm10"></a>
### JM10 · Medians without points

`JEE Main 2025 · 4 April, Shift 2` · numerical value · ★★☆

![JM10 Medians without points](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

The sides of a triangle $ABC$ are given by the vectors $2\hat i-\hat j+\hat k$, $\hat i-3\hat j-5\hat k$ and $3\hat i-4\hat j-4\hat k$. $G$ is the centroid. Find $6(\lvert AG\rvert^2+\lvert BG\rvert^2+\lvert CG\rvert^2)$.

**What it tests:** Only the squares of the sides are needed.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** With the centroid as origin $\vec A+\vec B+\vec C=\vec0$. Then the sum of the squared sides is three times the sum of the squared distances.

**2. What do the words tell me?**

- centroid → origin at $G$: sum of the arrows zero

**3. What do I want, and what is equal to what?**

- I want: A number.
- **My strategy:** **$\lvert AG\rvert^2+\lvert BG\rvert^2+\lvert CG\rvert^2=\frac13(\text{sum of squared sides})$.**

**4. Which concept, and why?**

- square it: $\lvert\vec p+\vec q\rvert^2=p^2+q^2+2\thinspace \vec p\cdot\vec q$
- centroid rule: $3\sum\lvert AG\rvert^2=$ sum of the squared sides

📖 **Not clear yet? Read:** [Lesson 3: Points between points](./00-learn.md#3-points-between-points) · [Lesson 13: Geometry with arrows](./00-learn.md#13-geometry-with-arrows)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **$\lvert AG\rvert^2+\lvert BG\rvert^2+\lvert CG\rvert^2=\frac13(\text{sum of squared sides})$.**

**Step 1.** Squares:

$$\underbrace{6}_{\text{4 + 1 + 1}}+\underbrace{35}_{\text{1 + 9 + 25}}+\underbrace{41}_{\text{9 + 16 + 16}}=82$$

**Step 2.** $6\cdot\frac{82}3=164$

**✅ Answer.** $164$

**🔍 Does it make sense?** First plus second vector is the third: a triangle. And $6+35=41$: a right angle ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating the points $A,B,C$ first.
- **Remember:** Quick test: equilateral with side $1$. Each $\lvert AG\rvert^2=\frac13$, the sum is $1=\frac33$.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Close the triangle

`JEE Advanced 2020 · Paper 1` · numerical value · ★★☆

![JA1 Close the triangle](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

In a triangle $PQR$: $\vec a=\vec{QR}$, $\vec b=\vec{RP}$, $\vec c=\vec{PQ}$, $\lvert\vec a\rvert=3$, $\lvert\vec b\rvert=4$ and $\frac{\vec a\cdot(\vec c-\vec b)}{\vec c\cdot(\vec a-\vec b)}=\frac{\lvert\vec a\rvert}{\lvert\vec a\rvert+\lvert\vec b\rvert}$. Find $\lvert\vec a\times\vec b\rvert^2$.

**What it tests:** $\vec a+\vec b+\vec c=\vec0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Replace $\vec c$. The lower part becomes a difference of squares: a known number. The upper part contains only $\vec a\cdot\vec b$.

**2. What do the words tell me?**

- arrows around a triangle → sum zero

**3. What do I want, and what is equal to what?**

- I want: A square.
- **My strategy:** **$\vec c=-\vec a-\vec b$. Find $\vec a\cdot\vec b$. Then Lagrange.**

**4. Which concept, and why?**

- Lagrange: $\lvert\vec a\times\vec b\rvert^2=a^2b^2-(\vec a\cdot\vec b)^2$
- difference of squares: $(\vec a+\vec b)\cdot(\vec a-\vec b)=a^2-b^2$

📖 **Not clear yet? Read:** [Lesson 1: Add arrows](./00-learn.md#1-add-arrows) · [Lesson 10: Identities without fear](./00-learn.md#10-identities-without-fear)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **$\vec c=-\vec a-\vec b$. Find $\vec a\cdot\vec b$. Then Lagrange.**

**Step 1.** 

$$\frac{\underbrace{-9-2\thinspace \vec a\cdot\vec b}_{\text{a dot (-a - 2b)}}}{\underbrace{-(9-16)}_{\text{= 7}}}=\frac37\ \Rightarrow\ \vec a\cdot\vec b=-6$$

**Step 2.** 

$$\lvert\vec a\times\vec b\rvert^2=9\cdot16-36=108$$

**✅ Answer.** $108$

**🔍 Does it make sense?** $\cos=-\frac12$: angle $120^\circ$ between the arrows, $60^\circ$ in the triangle ✓.

**🩺 Postmortem**

- **Where students slip:** Sign: $\vec a$ and $\vec b$ run one after the other, not from one point.
- **Remember:** Closed triangle: remove one arrow.

</details>

---

<a id="ja2"></a>
### JA2 · Two shadows as long as the stick

`JEE Advanced 2020 · Paper 2` · one or more correct · ★★★

![JA2 Two shadows as long as the stick](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$a,b\gt0$. $\vec{PQ}=a\hat i+b\hat j$ and $\vec{PS}=a\hat i-b\hat j$ are adjacent sides of a parallelogram $PQRS$ with area $8$. $\vec u,\vec v$ are the projection vectors of $\vec w=\hat i+\hat j$ along $\vec{PQ}$ and $\vec{PS}$, and $\lvert\vec u\rvert+\lvert\vec v\rvert=\lvert\vec w\rvert$. Which are true?

- **(A)** $a+b=4$
- **(B)** $a-b=2$
- **(C)** The length of the diagonal $PR$ is $4$
- **(D)** $\vec w$ is an angle bisector of $\vec{PQ}$ and $\vec{PS}$

**What it tests:** Bars around $a-b$: two cases.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The projections are $\frac{a+b}{s}$ and $\frac{\lvert a-b\rvert}s$ with $s=\sqrt{a^2+b^2}$. Their sum is twice the larger number over $s$. The condition then forces $a=b$.

**2. What do the words tell me?**

- $\lvert\vec u\rvert$ → a length: with bars

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Sum of the shadows, then the area.**

**4. Which concept, and why?**

- projection: length $\frac{\vec b\cdot\vec a}{\lvert\vec a\rvert}$, as an arrow $\frac{\vec b\cdot\vec a}{a^2}\thinspace \vec a$
- larger number: $(a+b)+\lvert a-b\rvert=2\max(a,b)$

📖 **Not clear yet? Read:** [Lesson 5: Along and across](./00-learn.md#5-along-and-across) · [Lesson 7: Areas and lines](./00-learn.md#7-areas-and-lines)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Sum of the shadows, then the area.**

**Step 1.** 

$$\frac{\underbrace{2\max(a,b)}_{\text{sum}}}{\sqrt{a^2+b^2}}=\sqrt2\ \Rightarrow\ 2M^2=a^2+b^2\ \Rightarrow\ a=b$$

($M$: the larger number)

**Step 2.** Area: $2ab=8$: $a=b=2$. (A) yes. (B) no.

**Step 3.** (C) $\vec{PR}=2a\thinspace \hat i$: length $4$: yes.

**Step 4.** (D) $\vec w$ is parallel to $\vec{PQ}$, the bisector is $\hat i$: no.

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** $\vec{PQ}\perp\vec{PS}$: a square with side $2\sqrt2$, area $8$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the bars and getting only $a\ge b$.
- **Remember:** Sum with bars: larger number.

</details>

---

<a id="ja3"></a>
### JA3 · Volume from dot products

`JEE Advanced 2021 · Paper 1` · numerical value · ★★★

![JA3 Volume from dot products](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$\vec u,\vec v$ are unit vectors that are not perpendicular to each other, $\vec u\cdot\vec w=1$, $\vec v\cdot\vec w=1$, $\vec w\cdot\vec w=4$. The volume of the box with the sides $\vec u,\vec v,\vec w$ is $\sqrt2$. Find $\lvert3\vec u+5\vec v\rvert$.

**What it tests:** The square of the volume is a determinant of dot products.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** No components are given. But a matrix times its transpose has the dot products as elements. So the squared volume is a $3\times3$ determinant with one unknown: $\vec u\cdot\vec v$.

**2. What do the words tell me?**

- volume → $[\vec u\thinspace \vec v\thinspace \vec w]^2$ as a determinant
- not perpendicular → throw away the solution $0$

**3. What do I want, and what is equal to what?**

- I want: A length.
- **My strategy:** **Determinant $=2$, quadratic for $c=\vec u\cdot\vec v$.**

**4. Which concept, and why?**

- table of dot products: $[\vec u\thinspace \vec v\thinspace \vec w]^2=\begin{vmatrix}u\cdot u&u\cdot v&u\cdot w\cr v\cdot u&v\cdot v&v\cdot w\cr w\cdot u&w\cdot v&w\cdot w\end{vmatrix}$
- square it: $\lvert\vec p+\vec q\rvert^2=p^2+q^2+2\thinspace \vec p\cdot\vec q$

📖 **Not clear yet? Read:** [Lesson 8: Three arrows, one volume](./00-learn.md#8-three-arrows-one-volume) · [Lesson 10: Identities without fear](./00-learn.md#10-identities-without-fear)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Determinant $=2$, quadratic for $c=\vec u\cdot\vec v$.**

**Step 1.** 

$$\begin{vmatrix}1&c&1\cr c&1&1\cr 1&1&4\end{vmatrix}=2+2c-4c^2=2\ \Rightarrow\ c=\underbrace{0}_{\text{not allowed}}\ \text{or}\ \tfrac12$$

**Step 2.** 

$$\lvert3\vec u+5\vec v\rvert^2=9+25+\underbrace{30\cdot\tfrac12}_{\text{2 times 15 c}}=49\ \Rightarrow\ 7$$

**✅ Answer.** $7$

**🔍 Does it make sense?** $c=1$ would give the volume $0$: $2+2-4=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Choosing components for the vectors: possible, but long.
- **Remember:** Only dot products known: this determinant.

</details>

---

<a id="ja4"></a>
### JA4 · Right angle in disguise

`JEE Advanced 2021 · Paper 2` · one or more correct · ★★★

![JA4 Right angle in disguise](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$\vec{OA}=2\hat i+2\hat j+\hat k$, $\vec{OB}=\hat i-2\hat j+2\hat k$, $\vec{OC}=\frac12(\vec{OB}-\lambda\vec{OA})$ with $\lambda\gt0$, and $\lvert\vec{OB}\times\vec{OC}\rvert=\frac92$. Which are true?

- **(A)** The projection of $\vec{OC}$ on $\vec{OA}$ is $-\frac32$
- **(B)** The area of $OAB$ is $\frac92$
- **(C)** The area of $ABC$ is $\frac92$
- **(D)** The acute angle between the diagonals of the parallelogram with sides $\vec{OA},\vec{OC}$ is $\frac\pi3$

**What it tests:** First look at $\vec{OA}$ and $\vec{OB}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Both have length $3$ and their dot product is $0$. So they are like two axes. Everything becomes plane geometry with coordinates $(p,q)$ for $p\vec{OA}+q\vec{OB}$.

**2. What do the words tell me?**

- new axes → $\vec A=\vec{OA}$, $\vec B=\vec{OB}$, both $3$ long

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **$\lambda$ first. Then calculate with $\vec A$, $\vec B$ only.**

**4. Which concept, and why?**

- perpendicular: $\vec A\cdot\vec B=0$ and $\lvert\vec A\times\vec B\rvert=9$
- projection: length $\frac{\vec b\cdot\vec a}{\lvert\vec a\rvert}$, as an arrow $\frac{\vec b\cdot\vec a}{a^2}\thinspace \vec a$

📖 **Not clear yet? Read:** [Lesson 11: New axes](./00-learn.md#11-new-axes) · [Lesson 7: Areas and lines](./00-learn.md#7-areas-and-lines)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **$\lambda$ first. Then calculate with $\vec A$, $\vec B$ only.**

**Step 1.** 

$$\lvert\vec B\times\vec C\rvert=\tfrac\lambda2\cdot9=\tfrac92\ \Rightarrow\ \lambda=1,\ \vec C=\tfrac12(\vec B-\vec A)$$

**Step 2.** (A) $\frac{\vec C\cdot\vec A}3=\frac{-9/2}3=-\frac32$: yes. (B) $\frac12\cdot9$: yes.

**Step 3.** (C)

$$(\vec B-\vec A)\times(\underbrace{\tfrac12\vec B-\tfrac32\vec A}_{\text{C - A}})=(\tfrac32-\tfrac12)\thinspace \vec A\times\vec B:\ \text{area }\tfrac92,\ \text{yes}$$

**Step 4.** (D) diagonals $\frac12(\vec A+\vec B)$ and $\frac12(3\vec A-\vec B)$:

$$\cos=\frac{3-1}{\sqrt2\thinspace \sqrt{10}}=\frac1{\sqrt5}:\ \text{no}$$

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $2-4+2=0$ and $4+4+1=9$ ✓.

**🩺 Postmortem**

- **Where students slip:** Working with components all the time.
- **Remember:** Test given vectors first: equal length? right angle?

</details>

---

<a id="ja5"></a>
### JA5 · A matrix that is a cross product

`JEE Advanced 2022 · Paper 2` · one or more correct · ★★★

![JA5 A matrix that is a cross product](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$\vec a=3\hat i+\hat j-\hat k$, $\vec b=\hat i+b_2\hat j+b_3\hat k$, $\vec c=c_1\hat i+c_2\hat j+c_3\hat k$ with $b_2b_3\gt0$, $\vec a\cdot\vec b=0$ and $\begin{pmatrix}0&-c_3&c_2\cr c_3&0&-c_1\cr -c_2&c_1&0\end{pmatrix}\begin{pmatrix}1\cr b_2\cr b_3\end{pmatrix}=\begin{pmatrix}3-c_1\cr 1-c_2\cr -1-c_3\end{pmatrix}$. Which are true?

- **(A)** $\vec a\cdot\vec c=0$
- **(B)** $\vec b\cdot\vec c=0$
- **(C)** $\lvert\vec b\rvert\gt\sqrt{10}$
- **(D)** $\lvert\vec c\rvert\le\sqrt{11}$

**What it tests:** Read the matrix equation as arrows.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The skew symmetric matrix does the work of $\vec c\times$. The right side is $\vec a-\vec c$. So $\vec c\times\vec b=\vec a-\vec c$. Now dot with $\vec b$ and with $\vec c$.

**2. What do the words tell me?**

- skew matrix times $\vec b$ → $\vec c\times\vec b$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **$\vec c\times\vec b=\vec a-\vec c$. Then two dot products and one length.**

**4. Which concept, and why?**

- perpendicular part: $(\vec c\times\vec b)\cdot\vec b=0$ and $(\vec c\times\vec b)\cdot\vec c=0$
- square it: $\lvert\vec p+\vec q\rvert^2=p^2+q^2+2\thinspace \vec p\cdot\vec q$

📖 **Not clear yet? Read:** [Lesson 12: Equations with an unknown arrow](./00-learn.md#12-equations-with-an-unknown-arrow) · [Lesson 6: Cross: how much they turn](./00-learn.md#6-cross-how-much-they-turn)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **$\vec c\times\vec b=\vec a-\vec c$. Then two dot products and one length.**

**Step 1.** Dot with $\vec b$: $0=\underbrace{\vec a\cdot\vec b}_{\text{0}}-\vec c\cdot\vec b$: (B) yes.

**Step 2.** Dot with $\vec c$: $\vec a\cdot\vec c=c^2$. This is $0$ only for $\vec c=\vec0$, but then $\vec a=\vec0$: (A) no.

**Step 3.** Pythagoras:

$$a^2=11=c^2+\lvert\vec c\times\vec b\rvert^2=c^2(1+b^2)\ \Rightarrow\ c^2\le11:\ \text{(D) yes}$$

**Step 4.** (C) $3+b_2-b_3=0$: $b_3=b_2+3$, same signs.

$$b^2=1+\underbrace{b_2^2+(b_2+3)^2}_{\text{larger than 9}}\gt10:\ \text{yes}$$

**✅ Answer.** (B), (C), (D)

**🔍 Does it make sense?** $b_2\gt0$ or $b_2\lt-3$: in both cases the sum of squares is above $9$ ✓.

**🩺 Postmortem**

- **Where students slip:** Solving for $c_1,c_2,c_3$.
- **Remember:** Skew symmetric $3\times3$ matrix: cross product.

</details>

---

<a id="ja6"></a>
### JA6 · Two diagonals meet

`JEE Advanced 2023 · Paper 2` · single correct · ★★☆

![JA6 Two diagonals meet](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$P,Q,R,S$ have the position vectors $\vec a=\hat i+2\hat j-5\hat k$, $\vec b=3\hat i+6\hat j+3\hat k$, $\vec c=\frac{17}5\hat i+\frac{16}5\hat j+7\hat k$, $\vec d=2\hat i+\hat j+\hat k$. Which statement is true?

- **(A)** $P,Q,R,S$ are not coplanar
- **(B)** $\frac{\vec b+2\vec d}3$ divides $PR$ internally in the ratio $5:4$
- **(C)** $\frac{\vec b+2\vec d}3$ divides $PR$ externally in the ratio $5:4$
- **(D)** $\lvert\vec b\times\vec d\rvert^2=95$

**What it tests:** The point $\frac{\vec b+2\vec d}3$ lies on the line $QS$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Calculate it. Then test whether it also lies on $PR$. If yes, the lines cross, and all four points lie in one plane.

**2. What do the words tell me?**

- divides $PR$ internally in $5:4$ → $\frac{5\vec c+4\vec a}9$

**3. What do I want, and what is equal to what?**

- I want: Which one?
- **My strategy:** **Calculate both points and compare.**

**4. Which concept, and why?**

- dividing point: ratio $m:n$ from $P$ to $R$: $\frac{m\vec r+n\vec p}{m+n}$

📖 **Not clear yet? Read:** [Lesson 3: Points between points](./00-learn.md#3-points-between-points) · [Lesson 8: Three arrows, one volume](./00-learn.md#8-three-arrows-one-volume)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Calculate both points and compare.**

**Step 1.** 

$$\frac{\vec b+2\vec d}3=\Big(\tfrac73,\tfrac83,\tfrac53\Big),\qquad\frac{5\vec c+4\vec a}9=\Big(\underbrace{\tfrac{17+4}9}_{\text{= 7/3}},\tfrac{16+8}9,\tfrac{35-20}9\Big)$$

The same: (B) yes, (C) no.

**Step 2.** So $PR$ and $QS$ meet: coplanar, (A) no.

**Step 3.** (D) $\vec b\times\vec d=(3,3,-9)$: square $99$: no.

**✅ Answer.** (B)

**🔍 Does it make sense?** $9+9+81=99$ ✓.

**🩺 Postmortem**

- **Where students slip:** Exchanging $5$ and $4$: the $5$ stands with the far point $R$.
- **Remember:** Fractions with $5$ in the data: the ratio contains $5$.

</details>

---

<a id="ja7"></a>
### JA7 · Only the third axis counts

`JEE Advanced 2024 · Paper 2` · numerical value · ★☆☆

![JA7 Only the third axis counts](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$\vec p=2\hat i+\hat j+3\hat k$, $\vec q=\hat i-\hat j+\hat k$ and $15\hat i+10\hat j+6\hat k=\alpha(2\vec p+\vec q)+\beta(\vec p-2\vec q)+\gamma(\vec p\times\vec q)$. Find $\gamma$.

**What it tests:** Dot with $\vec p\times\vec q$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** The first two parts lie in the plane of $\vec p$ and $\vec q$. A dot product with $\vec p\times\vec q$ kills them. One line remains.

**2. What do the words tell me?**

- one coefficient asked → dot with a vector that is perpendicular to the others

**3. What do I want, and what is equal to what?**

- I want: $\gamma$.
- **My strategy:** **Cross product, then one dot product.**

**4. Which concept, and why?**

- perpendicular part: $\vec p\cdot(\vec p\times\vec q)=0$

📖 **Not clear yet? Read:** [Lesson 11: New axes](./00-learn.md#11-new-axes) · [Lesson 6: Cross: how much they turn](./00-learn.md#6-cross-how-much-they-turn)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Cross product, then one dot product.**

**Step 1.** 

$$\vec p\times\vec q=(\underbrace{1+3}_{\text{= 4}},\underbrace{3-2}_{\text{= 1}},\underbrace{-2-1}_{\text{= -3}})$$

**Step 2.** 

$$\underbrace{60+10-18}_{\text{left side}}=\gamma\cdot\underbrace{26}_{\text{16 + 1 + 9}}\ \Rightarrow\ \gamma=2$$

**✅ Answer.** $2$

**🔍 Does it make sense?** $(4,1,-3)\cdot(2,1,3)=8+1-9=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Solving three equations for $\alpha,\beta,\gamma$.
- **Remember:** Want one coefficient: kill the others.

</details>

---

<a id="ja8"></a>
### JA8 · Three arrows like axes

`JEE Advanced 2025 · Paper 1` · matching list · ★★★

![JA8 Three arrows like axes](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$\vec w=\hat i+\hat j-2\hat k$, $\vec u\times\vec v=\vec w$, $\vec v\times\vec w=\vec u$. $\vec u=\alpha\hat i+\beta\hat j+\gamma\hat k$ with $-t\alpha+\beta+\gamma=0$, $\alpha-t\beta+\gamma=0$, $\alpha+\beta-t\gamma=0$. P: $\lvert\vec v\rvert^2$. Q: $\gamma^2$ if $\alpha=\sqrt3$. R: $(\beta+\gamma)^2$ if $\alpha=\sqrt3$. S: $t+3$ if $\alpha=\sqrt2$. Match with 1: $0$, 2: $1$, 3: $2$, 4: $3$, 5: $5$.

- **(A)** P-2, Q-1, R-4, S-5
- **(B)** P-2, Q-4, R-3, S-5
- **(C)** P-2, Q-1, R-4, S-3
- **(D)** P-5, Q-4, R-1, S-3

**What it tests:** All three are at right angles.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** A cross product is perpendicular to both factors. So $\vec u,\vec v,\vec w$ are like axes, and lengths multiply. The three equations are symmetric: add them, subtract them.

**2. What do the words tell me?**

- symmetric equations → sum: $(2-t)(\alpha+\beta+\gamma)=0$

**3. What do I want, and what is equal to what?**

- I want: The right matching.
- **My strategy:** **Lengths first. Then two cases: sum zero or all equal.**

**4. Which concept, and why?**

- right angles: $\lvert\vec u\times\vec v\rvert=\lvert\vec u\rvert\lvert\vec v\rvert$

📖 **Not clear yet? Read:** [Lesson 6: Cross: how much they turn](./00-learn.md#6-cross-how-much-they-turn) · [Lesson 12: Equations with an unknown arrow](./00-learn.md#12-equations-with-an-unknown-arrow)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Lengths first. Then two cases: sum zero or all equal.**

**Step 1.** 

$$\underbrace{\lvert\vec u\rvert\lvert\vec v\rvert=\lvert\vec w\rvert}_{\text{first}},\quad\underbrace{\lvert\vec v\rvert\lvert\vec w\rvert=\lvert\vec u\rvert}_{\text{second}}\ \Rightarrow\ \lvert\vec v\rvert=1,\ \lvert\vec u\rvert=\sqrt6$$

P: 2.

**Step 2.** Case $t=2$: $\alpha=\beta=\gamma$, $3\alpha^2=6$: $\alpha=\pm\sqrt2$. S: $t+3=5$: 5.

**Step 3.** Case sum $0$: with $\vec u\cdot\vec w=\alpha+\beta-2\gamma=0$: $\gamma=0$, $\beta=-\alpha$, $\alpha=\pm\sqrt3$. Q: $0$: 1. R: $3$: 4.

**✅ Answer.** (A)

**🔍 Does it make sense?** $\vec u=(\sqrt2,\sqrt2,\sqrt2)$: $\vec u\cdot\vec w=0$ ✓. The paper prints A.

**🩺 Postmortem**

- **Where students slip:** Forgetting the condition $\vec u\cdot\vec w=0$.
- **Remember:** Symmetric equations: add all, subtract two.

</details>

---

<a id="ja9"></a>
### JA9 · A famous factorisation

`JEE Advanced 2025 · Paper 2` · numerical value · ★★★

![JA9 A famous factorisation](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$\vec x=\hat i+2\hat j+3\hat k$, $\vec y=2\hat i+3\hat j+\hat k$, $\vec z=3\hat i+\hat j+2\hat k$. For distinct positive $\alpha,\beta$: $\vec X=\alpha\vec x+\beta\vec y-\vec z$, $\vec Y=\alpha\vec y+\beta\vec z-\vec x$, $\vec Z=\alpha\vec z+\beta\vec x-\vec y$ lie in one plane. Find $\alpha+\beta-3$.

**What it tests:** Only the coefficients matter.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** $\vec x,\vec y,\vec z$ are not in one plane, so they work as axes. The volume of $\vec X,\vec Y,\vec Z$ is the determinant of the coefficients times a number that is not zero.

**2. What do the words tell me?**

- lie in a plane → determinant $0$

**3. What do I want, and what is equal to what?**

- I want: $\alpha+\beta-3$.
- **My strategy:** **Determinant of coefficients. Then $p^3+q^3+r^3-3pqr$.**

**4. Which concept, and why?**

- three cubes: $p^3+q^3+r^3-3pqr=(p+q+r)\cdot\frac12\big((p-q)^2+(q-r)^2+(r-p)^2\big)$

📖 **Not clear yet? Read:** [Lesson 8: Three arrows, one volume](./00-learn.md#8-three-arrows-one-volume) · [Lesson 11: New axes](./00-learn.md#11-new-axes)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Determinant of coefficients. Then $p^3+q^3+r^3-3pqr$.**

**Step 1.** 

$$\begin{vmatrix}\alpha&\beta&-1\cr -1&\alpha&\beta\cr \beta&-1&\alpha\end{vmatrix}=\alpha^3+\beta^3+(-1)^3-3\alpha\beta(-1)=0$$

**Step 2.** The square part is zero only if $\alpha=\beta=-1$: not allowed. So

$$\underbrace{\alpha+\beta-1}_{\text{p + q + r}}=0\ \Rightarrow\ \alpha+\beta-3=-2$$

**✅ Answer.** $-2$

**🔍 Does it make sense?** $[\vec x\thinspace \vec y\thinspace \vec z]=-18\ne0$ ✓. The paper prints $-2$.

**🩺 Postmortem**

- **Where students slip:** Calculating the nine components of $\vec X,\vec Y,\vec Z$.
- **Remember:** New vectors as mixes: determinant of the coefficients.

</details>

---

<a id="ja10"></a>
### JA10 · Diagonals tell everything

`JEE Advanced 2026 · Paper 2` · single correct · ★★☆

![JA10 Diagonals tell everything](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$P,Q,R$ have the position vectors $\vec a,\vec b,\vec a+\vec b$ from the origin $O$. $\lvert\vec a+\vec b\rvert=\sqrt{21}$, $\lvert\vec a-\vec b\rvert=3$, and $\vec a$ is perpendicular to $\vec a-\vec b$. The area of the triangle $OPR$ is

- **(A)** $\sqrt3$
- **(B)** $\frac{\sqrt3}2$
- **(C)** $\frac{3\sqrt3}2$
- **(D)** $\frac32$

**What it tests:** $OPRQ$ is a parallelogram.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** The triangle $OPR$ is half of it. The area needs $\lvert\vec a\times\vec b\rvert$. Get the lengths and the dot product from the three facts.

**2. What do the words tell me?**

- $\vec a\perp\vec a-\vec b$ → $a^2=\vec a\cdot\vec b$

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Square both diagonals, subtract, add. Then Lagrange.**

**4. Which concept, and why?**

- square it: $\lvert\vec p+\vec q\rvert^2=p^2+q^2+2\thinspace \vec p\cdot\vec q$
- Lagrange: $\lvert\vec a\times\vec b\rvert^2=a^2b^2-(\vec a\cdot\vec b)^2$

📖 **Not clear yet? Read:** [Lesson 4: Dot: how much they agree](./00-learn.md#4-dot-how-much-they-agree) · [Lesson 7: Areas and lines](./00-learn.md#7-areas-and-lines)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Square both diagonals, subtract, add. Then Lagrange.**

**Step 1.** Subtract:

$$\underbrace{4\thinspace \vec a\cdot\vec b}_{\text{21 - 9}}=12\ \Rightarrow\ \vec a\cdot\vec b=3=a^2$$

**Step 2.** Add: $2(a^2+b^2)=30$: $b^2=12$.

**Step 3.** 

$$\tfrac12\lvert\vec a\times\vec b\rvert=\tfrac12\sqrt{\underbrace{3\cdot12}_{\text{squares}}-\underbrace{9}_{\text{dot squared}}}=\frac{3\sqrt3}2$$

**✅ Answer.** (C) $\frac{3\sqrt3}2$

**🔍 Does it make sense?** Right angle: $\frac12\cdot\sqrt3\cdot3$, the same ✓. The paper prints C.

**🩺 Postmortem**

- **Where students slip:** Taking the whole parallelogram: $3\sqrt3$.
- **Remember:** Two diagonals: squares, plus and minus.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2025 and 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2020 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The papers of 2020 to 2024 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
