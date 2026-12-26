# Complex Numbers — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Cubic roots of one, in rhythm · [JM2](#jm2) A long product, only its length · [JM3](#jm3) Two circles in the plane · [JM4](#jm4) A quadratic with complex numbers · [JM5](#jm5) Two discs · [JM6](#jm6) Real part zero means a right angle · [JM7](#jm7) A line cuts a circle · [JM8](#jm8) Lower the powers step by step · [JM9](#jm9) Common roots · [JM10](#jm10) Turn two hundred times

**🟥 JEE Advanced** — [JA1](#ja1) An egg-shaped curve · [JA2](#ja2) Two branches of a hyperbola · [JA3](#ja3) Chords are shorter than arcs · [JA4](#ja4) An arc and its two ends · [JA5](#ja5) Divide until it is symmetric · [JA6](#ja6) Count the roots by length and angle · [JA7](#ja7) Integers above and below · [JA8](#ja8) Strange numbers with a common factor · [JA9](#ja9) A cubic with a length · [JA10](#ja10) Two thousand steps of sixty degrees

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
| $|z-a|=r$ | circle, centre $a$ |
| $|z|$ and $\bar z$ mixed | $z\bar z=|z|^2$; compare lengths first |
| purely real, purely imaginary | imaginary part $0$, real part $0$ |
| $\arg\frac{z-a}{z-b}$ constant | arc with the ends $a$ and $b$ |
| $x^2+x+1=0$, huge power | $\omega$, rest after dividing by $3$ |
| greatest, least distance | line through the centre |
| only $|z|$ of a product | multiply the lengths |
| $w+\bar w$ | twice the real part |

Try the **picture** first (circle, line, turning). Write $z=x+iy$ only when the picture gives nothing.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Cubic roots of one, in rhythm

`JEE Main 2025 · 4 April, Shift 2` · numerical value · ★★☆

![JM1 Cubic roots of one, in rhythm](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

$\alpha$ is a root of $x^2+x+1=0$ and $\sum_{k=1}^n\big(\alpha^k+\frac1{\alpha^k}\big)^2=20$. Find $n$.

**What it tests:** The terms repeat.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** $\alpha$ is $\omega$. Its powers repeat after three steps. So write three terms and look at the pattern.

**2. What do the words tell me?**

- $x^2+x+1=0$ → $\alpha=\omega$ or $\omega^2$
- sum up to $n$ → count blocks of three

**3. What do I want, and what is equal to what?**

- I want: $n$.
- **My strategy:** **Terms for $k=1,2,3$, then blocks.**

**4. Which concept, and why?**

- $\omega$: $\omega^3=1$ and $1+\omega+\omega^2=0$. Only the rest after dividing by $3$ counts.

📖 **Not clear yet? Read:** [Lesson 10: Omega: a third of a turn](./00-learn.md#10-omega-a-third-of-a-turn)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Terms for $k=1,2,3$, then blocks.**

**Step 1.** One block:

$$\underbrace{(-1)^2}_{\text{k = 1}}+\underbrace{(-1)^2}_{\text{k = 2}}+\underbrace{2^2}_{\text{k = 3}}=6$$

**Step 2.** Blocks:

$$20=\underbrace{3\cdot6}_{\text{nine terms}}+\underbrace{1+1}_{\text{two more}}\ \Rightarrow\ n=11$$

**✅ Answer.** $11$

**🔍 Does it make sense?** $n=12$ would give $24$ ✓.

**🩺 Postmortem**

- **Where students slip:** Stopping at $n=10$: the sum is only $19$.
- **Remember:** $\omega^k+\omega^{-k}$ is $2$ if $3$ divides $k$, else $-1$.

</details>

---

<a id="jm2"></a>
### JM2 · A long product, only its length

`JEE Main 2026 · 24 January, Shift 2` · numerical value · ★☆☆

![JM2 A long product, only its length](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

$z=(1+i)(1+2i)(1+3i)\cdots(1+ni)$ and $|z|^2=44200$. Find $n$.

**What it tests:** Never multiply out.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Lengths multiply. So each bracket gives just one number: $1+k^2$.

**2. What do the words tell me?**

- $|z|^2$ → product of the $|1+ki|^2$

**3. What do I want, and what is equal to what?**

- I want: $n$.
- **My strategy:** **Multiply $1+k^2$ until $44200$.**

**4. Which concept, and why?**

- $|zw|=|z||w|$: The length of a product is the product of the lengths.

📖 **Not clear yet? Read:** [Lesson 6: Multiplying is turning and stretching](./00-learn.md#6-multiplying-is-turning-and-stretching) · [Lesson 3: The mirror image and the length](./00-learn.md#3-the-mirror-image-and-the-length)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Multiply $1+k^2$ until $44200$.**

**Step 1.** Product:

$$\underbrace{2}_{\text{k=1}}\cdot\underbrace{5}_{\text{2}}\cdot\underbrace{10}_{\text{3}}\cdot\underbrace{17}_{\text{4}}\cdot\underbrace{26}_{\text{5}}=100\cdot442=44200$$

**✅ Answer.** $5$

**🔍 Does it make sense?** The last digits $00$ come from $2\cdot5\cdot10$ ✓.

**🩺 Postmortem**

- **Where students slip:** Multiplying the brackets.
- **Remember:** Only the length asked: take lengths at once.

</details>

---

<a id="jm3"></a>
### JM3 · Two circles in the plane

`JEE Main 2026 · 2 April, Shift 2` · single correct · ★★☆

![JM3 Two circles in the plane](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

$C_1:|z|=r$ and $C_2:|z-3-4i|=5$, and $C_2$ lies inside $C_1$. $z_1$ moves on $C_1$, $z_2$ on $C_2$. If $\min|z_1-z_2|=2$, then $\max|z_1-z_2|$ is

- **(A)** $12$
- **(B)** $17$
- **(C)** $22$
- **(D)** $24$

**What it tests:** Draw the line through both centres.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Nearest and farthest points always lie on the line through the two centres.

**2. What do the words tell me?**

- $|z-3-4i|=5$ → centre $(3,4)$, radius $5$
- centre distance → $\sqrt{9+16}=5$
- minimum $2$ → the gap on the narrow side

**3. What do I want, and what is equal to what?**

- I want: Largest distance.
- **My strategy:** **Narrow side gives $r$, wide side gives the maximum.**

**4. Which concept, and why?**

- $|z-a|$: Distance of the point $z$ from the point $a$.

📖 **Not clear yet? Read:** [Lesson 13: Nearest and farthest](./00-learn.md#13-nearest-and-farthest) · [Lesson 4: Numbers are points and arrows](./00-learn.md#4-numbers-are-points-and-arrows)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Narrow side gives $r$, wide side gives the maximum.**

**Step 1.** Narrow side:

$$r=\underbrace{5}_{\text{centre distance}}+\underbrace{5}_{\text{radius}}+\underbrace{2}_{\text{gap}}=12$$

**Step 2.** Wide side:

$$\underbrace{12}_{\text{r}}+\underbrace{5}_{\text{centre distance}}+\underbrace{5}_{\text{radius}}=22$$

**✅ Answer.** (C) $22$

**🔍 Does it make sense?** $C_2$ passes through the origin ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $2r=24$.
- **Remember:** Two circles: everything happens on the line of centres.

</details>

---

<a id="jm4"></a>
### JM4 · A quadratic with complex numbers

`JEE Main 2026 · 5 April, Shift 2` · single correct · ★★☆

![JM4 A quadratic with complex numbers](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$z_1,z_2$ are the solutions of $z^2+4z-(1+12i)=0$. Then $|z_1|^2+|z_2|^2$ is

- **(A)** $18$
- **(B)** $22$
- **(C)** $29$
- **(D)** $34$

**What it tests:** Complete the square, then a root.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The school formula works here too. You only need the square root of $5+12i$.

**2. What do the words tell me?**

- $z^2+4z$ → $(z+2)^2-4$

**3. What do I want, and what is equal to what?**

- I want: $|z_1|^2+|z_2|^2$.
- **My strategy:** **$(z+2)^2=$ a number whose root you can guess.**

**4. Which concept, and why?**

- root of $a+bi$: Look for $(p+qi)^2$: $p^2-q^2=a$, $2pq=b$, $p^2+q^2=|a+bi|$.

📖 **Not clear yet? Read:** [Lesson 8: Square roots without angles](./00-learn.md#8-square-roots-without-angles) · [Lesson 9: Every quadratic has roots now](./00-learn.md#9-every-quadratic-has-roots-now)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **$(z+2)^2=$ a number whose root you can guess.**

**Step 1.** Square:

$$(z+2)^2=\underbrace{5+12i}_{\text{length 13}}=\underbrace{(3+2i)^2}_{\text{9-4 and 12i}}$$

**Step 2.** Roots: $z_1=1+2i$, $z_2=-5-2i$.

$$\underbrace{5}_{\text{1+4}}+\underbrace{29}_{\text{25+4}}=34$$

**✅ Answer.** (D) $34$

**🔍 Does it make sense?** Sum of the roots: $-4$ ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that the two roots are conjugates. That is only true for real coefficients.
- **Remember:** $5,12,13$: root of $5+12i$ is $3+2i$.

</details>

---

<a id="jm5"></a>
### JM5 · Two discs

`JEE Main 2025 · 29 January, Shift 1` · single correct · ★☆☆

![JM5 Two discs](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

$|z_1-8-2i|\le1$ and $|z_2-2+6i|\le2$. The minimum of $|z_1-z_2|$ is

- **(A)** $3$
- **(B)** $10$
- **(C)** $7$
- **(D)** $13$

**What it tests:** Centres and radii.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** Two round discs. The shortest way goes from centre to centre, minus the two radii.

**2. What do the words tell me?**

- $|z_1-(8+2i)|\le1$ → centre $(8,2)$
- $|z_2-(2-6i)|\le2$ → centre $(2,-6)$

**3. What do I want, and what is equal to what?**

- I want: Smallest distance.
- **My strategy:** **Centre distance minus radii.**

**4. Which concept, and why?**

- $|z-a|$: Distance of the point $z$ from the point $a$.

📖 **Not clear yet? Read:** [Lesson 13: Nearest and farthest](./00-learn.md#13-nearest-and-farthest) · [Lesson 4: Numbers are points and arrows](./00-learn.md#4-numbers-are-points-and-arrows)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Centre distance minus radii.**

**Step 1.** Distance:

$$\underbrace{\sqrt{6^2+8^2}}_{\text{centres}}-\underbrace{1}_{\text{radius}}-\underbrace{2}_{\text{radius}}=10-3=7$$

**✅ Answer.** (C) $7$

**🔍 Does it make sense?** $10\gt3$: the discs do not touch ✓.

**🩺 Postmortem**

- **Where students slip:** Sign slip: $z_2-2+6i$ has the centre $2-6i$.
- **Remember:** Write $|z-(\ldots)|$ with a minus first.

</details>

---

<a id="jm6"></a>
### JM6 · Real part zero means a right angle

`JEE Main 2024 · 9 April, Shift 2` · single correct · ★★☆

![JM6 Real part zero means a right angle](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

The real part of $\dfrac{z-2i}{z+2i}$ is zero. The maximum of $|z-(6+8i)|$ is

- **(A)** $8$
- **(B)** $12$
- **(C)** $10$
- **(D)** $\infty$

**What it tests:** Which curve does z run on?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The quotient is purely imaginary: the arrows from $2i$ and $-2i$ to $z$ stand at a right angle. A right angle over a segment: that is the circle with this segment as diameter.

**2. What do the words tell me?**

- real part zero → angle $90^\circ$
- $2i$ and $-2i$ → ends of the diameter

**3. What do I want, and what is equal to what?**

- I want: Greatest distance from $6+8i$.
- **My strategy:** **Circle $|z|=2$. Then centre distance plus radius.**

**4. Which concept, and why?**

- angle of a quotient: $\arg\frac{z-a}{z-b}$ is the angle at $z$ between the two arrows.
- $|z-a|$: Distance of the point $z$ from the point $a$.

📖 **Not clear yet? Read:** [Lesson 12: Which curve is it?](./00-learn.md#12-which-curve-is-it) · [Lesson 13: Nearest and farthest](./00-learn.md#13-nearest-and-farthest)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Circle $|z|=2$. Then centre distance plus radius.**

**Step 1.** Circle:

$$\underbrace{(z-2i)(\bar z-2i)+(\bar z+2i)(z+2i)}_{\text{sum with its conjugate = 0}}=2|z|^2-8=0\ \Rightarrow\ |z|=2$$

**Step 2.** Maximum:

$$\underbrace{10}_{\text{from 0 to 6+8i}}+\underbrace{2}_{\text{radius}}=12$$

**✅ Answer.** (B) $12$

**🔍 Does it make sense?** $z=2$: $\frac{2-2i}{2+2i}=-i$, real part $0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Setting $z=x+iy$ and drowning in algebra: possible, but slow.
- **Remember:** Purely imaginary quotient: circle over the diameter.

</details>

---

<a id="jm7"></a>
### JM7 · A line cuts a circle

`JEE Main 2025 · 22 January, Shift 2` · single correct · ★★☆

![JM7 A line cuts a circle](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

The curve $z(1+i)+\bar z(1-i)=4$ divides the region $|z-3|\le1$ into two parts with areas $\alpha$ and $\beta$. Then $|\alpha-\beta|$ is

- **(A)** $1+\frac\pi3$
- **(B)** $1+\frac\pi6$
- **(C)** $1+\frac\pi2$
- **(D)** $1+\frac\pi4$

**What it tests:** Translate, then draw.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The two terms are conjugates. So their sum is twice a real part: a straight line.

**2. What do the words tell me?**

- $w+\bar w=4$ → $\mathrm{Re}(w)=2$
- $|z-3|\le1$ → disc with centre $3$, radius $1$

**3. What do I want, and what is equal to what?**

- I want: Difference of the areas.
- **My strategy:** **Line $x-y=2$. Its distance from the centre gives the angle of the piece.**

**4. Which concept, and why?**

- segment of a circle: Sector minus triangle.

📖 **Not clear yet? Read:** [Lesson 12: Which curve is it?](./00-learn.md#12-which-curve-is-it) · [Conic Sections, Lesson 3: Circle and line: only d counts](../07-conic-sections/00-learn.md#3-circle-and-line-only-d-counts)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Line $x-y=2$. Its distance from the centre gives the angle of the piece.**

**Step 1.** Line:

$$z(1+i)=(x+iy)(1+i)\ \Rightarrow\ \underbrace{x-y}_{\text{real part}}=2,\qquad d=\frac{|3-2|}{\sqrt2}=\frac1{\sqrt2}$$

**Step 2.** $\cos$ of the half angle is $\frac1{\sqrt2}$: the full angle is $90^\circ$.

**Step 3.** Areas:

$$\underbrace{\frac\pi4-\frac12}_{\text{small: sector minus triangle}},\quad\underbrace{\frac{3\pi}4+\frac12}_{\text{large}}\ \Rightarrow\ |\alpha-\beta|=1+\frac\pi2$$

**✅ Answer.** (C) $1+\frac\pi2$

**🔍 Does it make sense?** The sum of the areas is $\pi$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the small area alone as the answer.
- **Remember:** $w+\bar w=2\thinspace \mathrm{Re}(w)$: a line.

</details>

---

<a id="jm8"></a>
### JM8 · Lower the powers step by step

`JEE Main 2024 · 29 January, Shift 1` · numerical value · ★★☆

![JM8 Lower the powers step by step](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$\alpha,\beta$ are the roots of $x^2-x+2=0$ with $\mathrm{Im}(\alpha)\gt\mathrm{Im}(\beta)$. Find $\alpha^6+\alpha^4+\beta^4-5\alpha^2$.

**What it tests:** Use the equation as a tool.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** $\alpha^2=\alpha-2$. So every higher power can be written as $p\alpha+q$. No need for the roots.

**2. What do the words tell me?**

- root of the equation → $\alpha^2=\alpha-2$, $\beta^2=\beta-2$
- $\alpha+\beta=1$ → at the end

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **Write each power as $p\alpha+q$.**

**4. Which concept, and why?**

- reduce: $\alpha^3=\alpha\cdot\alpha^2=\alpha^2-2\alpha=-\alpha-2$.

📖 **Not clear yet? Read:** [Lesson 9: Every quadratic has roots now](./00-learn.md#9-every-quadratic-has-roots-now) · [Quadratic Equations, Lesson 13: Cubics, and sums of high powers](../02-quadratic-equations/00-learn.md#13-cubics-and-sums-of-high-powers)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Write each power as $p\alpha+q$.**

**Step 1.** Powers:

$$\underbrace{\alpha^4=-3\alpha+2}_{\text{from the square}}\qquad\underbrace{\alpha^6=(\alpha+2)^2=5\alpha+2}_{\text{from the cube}}$$

**Step 2.** Sum:

$$(5\alpha+2)+(-3\alpha+2)+(-3\beta+2)-5(\alpha-2)=16-3(\alpha+\beta)=13$$

**✅ Answer.** $13$

**🔍 Does it make sense?** All $\alpha$ and $\beta$ join to $\alpha+\beta$ ✓.

**🩺 Postmortem**

- **Where students slip:** Putting in the roots with $\sqrt7$: long and dangerous.
- **Remember:** Root of a quadratic: each power becomes $p\alpha+q$.

</details>

---

<a id="jm9"></a>
### JM9 · Common roots

`JEE Main 2024 · 30 January, Shift 2` · single correct · ★★☆

![JM9 Common roots](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

How many common roots have $z^{1985}+z^{100}+1=0$ and $z^3+2z^2+2z+1=0$?

- **(A)** $0$
- **(B)** $2$
- **(C)** $1$
- **(D)** $3$

**What it tests:** Solve the small one, test in the large one.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** Never touch the big equation first. The small one has only three roots. Try them.

**2. What do the words tell me?**

- $1985$, $100$ → rest after dividing by $3$: $2$ and $1$

**3. What do I want, and what is equal to what?**

- I want: Number of common roots.
- **My strategy:** **Factor the cubic, put each root in.**

**4. Which concept, and why?**

- $\omega$: $\omega^3=1$ and $1+\omega+\omega^2=0$. Only the rest after dividing by $3$ counts.

📖 **Not clear yet? Read:** [Lesson 10: Omega: a third of a turn](./00-learn.md#10-omega-a-third-of-a-turn)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Factor the cubic, put each root in.**

**Step 1.** Factor:

$$z^3+2z^2+2z+1=\underbrace{(z+1)}_{\text{root -1}}\underbrace{(z^2+z+1)}_{\text{roots omega}}$$

**Step 2.** Test:

$$\underbrace{\omega^{1985}+\omega^{100}+1=\omega^2+\omega+1=0}_{\text{both omegas fit}}\qquad\underbrace{-1+1+1=1}_{\text{-1 does not}}$$

**✅ Answer.** (B) $2$

**🔍 Does it make sense?** $1985=3\cdot661+2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting to test $z=-1$.
- **Remember:** Huge exponent: look for $\omega$ or $i$.

</details>

---

<a id="jm10"></a>
### JM10 · Turn two hundred times

`JEE Main 2026 · 23 January, Shift 2` · single correct · ★☆☆

![JM10 Turn two hundred times](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$z=\frac{\sqrt3}2+\frac i2$. Then $(z^{201}-i)^8$ is

- **(A)** $1$
- **(B)** $0$
- **(C)** $-1$
- **(D)** $256$

**What it tests:** Angle times exponent.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** $z$ has length $1$ and the angle $30^\circ$. Its power only turns.

**2. What do the words tell me?**

- $\frac{\sqrt3}2+\frac i2$ → $\cos30^\circ+i\sin30^\circ$
- $201$ → $12$ steps are a full turn

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **$201$ steps of $30^\circ$: how many full turns, what is left?**

**4. Which concept, and why?**

- polar form: $z=r\thinspace e^{i\theta}$. Multiply: lengths multiply, angles add.

📖 **Not clear yet? Read:** [Lesson 7: Powers: turn again and again](./00-learn.md#7-powers-turn-again-and-again) · [Lesson 6: Multiplying is turning and stretching](./00-learn.md#6-multiplying-is-turning-and-stretching)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **$201$ steps of $30^\circ$: how many full turns, what is left?**

**Step 1.** Turn:

$$201=\underbrace{16\cdot12}_{\text{16 full turns}}+\underbrace{9}_{\text{270 degrees}}\ \Rightarrow\ z^{201}=-i$$

**Step 2.** Power:

$$(-i-i)^8=(-2i)^8=\underbrace{2^8}_{\text{length}}\cdot\underbrace{i^8}_{\text{= 1}}=256$$

**✅ Answer.** (D) $256$

**🔍 Does it make sense?** $9\cdot30^\circ=270^\circ$ points straight down ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $z^{201}=i$: then the answer would be $0$, option (B).
- **Remember:** Length $1$: powers are only turns.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · An egg-shaped curve

`JEE Advanced 2020 · Paper 1` · one or more correct · ★★★

![JA1 An egg-shaped curve](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$S$ is the set of all $z$ with $|z^2+z+1|=1$. Which are true?

- **(A)** $|z+\frac12|\le\frac12$ for all $z\in S$
- **(B)** $|z|\le2$ for all $z\in S$
- **(C)** $|z+\frac12|\ge\frac12$ for all $z\in S$
- **(D)** $S$ has exactly four elements

**What it tests:** Complete the square first.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** All statements speak about $|z+\frac12|$. So write the condition with $w=z+\frac12$.

**2. What do the words tell me?**

- $|z+\frac12|$ → hint for the new variable
- for all $z$ → we need the least and the greatest value

**3. What do I want, and what is equal to what?**

- I want: True statements.
- **My strategy:** **$|w^2+\frac34|=1$: what are the limits for $|w|$?**

**4. Which concept, and why?**

- triangle inequality: $\big||a|-|b|\big|\le|a+b|\le|a|+|b|$.

📖 **Not clear yet? Read:** [Lesson 13: Nearest and farthest](./00-learn.md#13-nearest-and-farthest) · [Lesson 4: Numbers are points and arrows](./00-learn.md#4-numbers-are-points-and-arrows) · [Quadratic Equations, Lesson 1: Complete the square](../02-quadratic-equations/00-learn.md#1-complete-the-square)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **$|w^2+\frac34|=1$: what are the limits for $|w|$?**

**Step 1.** Limits:

$$\underbrace{1\le|w|^2+\tfrac34}_{\text{upper side}}\Rightarrow|w|\ge\tfrac12\qquad\underbrace{|w|^2-\tfrac34\le1}_{\text{lower side}}\Rightarrow|w|\le\tfrac{\sqrt7}2$$

**Step 2.** (C) $|z+\frac12|\ge\frac12$: **true**, so (A) is **false** (for example $w=\frac{\sqrt7}2i$).

**Step 3.** (B) $|z|\le|w|+\frac12\le1.33+0.5\lt2$: **true**. (D) A whole curve, not four points: **false**.

**✅ Answer.** (B), (C)

**🔍 Does it make sense?** $z=0$ and $z=-1$ lie on the curve: there $|w|=\frac12$ ✓.

**🩺 Postmortem**

- **Where students slip:** Finding the points $0,-1,\ldots$ and thinking these are all.
- **Remember:** Statements show the best new variable.

</details>

---

<a id="ja2"></a>
### JA2 · Two branches of a hyperbola

`JEE Advanced 2020 · Paper 2` · numerical value · ★★★

![JA2 Two branches of a hyperbola](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$S$ is the set of all $z$ with $z^4-|z|^4=4iz^2$. Find the minimum of $|z_1-z_2|^2$ for $z_1,z_2\in S$ with $\mathrm{Re}(z_1)\gt0$ and $\mathrm{Re}(z_2)\lt0$.

**What it tests:** Replace the length by z and its mirror.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** $|z|^4=z^2\bar z^2$. Then $z^2$ is a factor of everything and can go. What stays is a well-known curve.

**2. What do the words tell me?**

- $|z|^4$ → $z^2\bar z^2$
- $\mathrm{Re}\ne0$ → $z\ne0$: we may divide by $z^2$

**3. What do I want, and what is equal to what?**

- I want: Shortest distance between the two branches, squared.
- **My strategy:** **Divide by $z^2$, get $xy=1$, take the two vertices.**

**4. Which concept, and why?**

- $z\bar z=|z|^2$: Turns a conjugate into a fraction and back.
- $z^2-\bar z^2$: $=(z-\bar z)(z+\bar z)=4ixy$.

📖 **Not clear yet? Read:** [Lesson 3: The mirror image and the length](./00-learn.md#3-the-mirror-image-and-the-length) · [Lesson 12: Which curve is it?](./00-learn.md#12-which-curve-is-it) · [Conic Sections, Lesson 10: Tangents of the hyperbola, and xy = c²](../07-conic-sections/00-learn.md#10-tangents-of-the-hyperbola-and-xy--c²)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Divide by $z^2$, get $xy=1$, take the two vertices.**

**Step 1.** Curve:

$$z^2-\bar z^2=\underbrace{4ixy}_{\text{2iy times 2x}}=4i\ \Rightarrow\ xy=1$$

**Step 2.** Vertices $(1,1)$ and $(-1,-1)$:

$$|z_1-z_2|^2=2^2+2^2=8$$

**✅ Answer.** $8$

**🔍 Does it make sense?** With $z_2=-z_1$: $4(x^2+\frac1{x^2})\ge8$ ✓.

**🩺 Postmortem**

- **Where students slip:** Answering $2\sqrt2$: the **square** is asked.
- **Remember:** Length and $z$ mixed: write $|z|^2=z\bar z$.

</details>

---

<a id="ja3"></a>
### JA3 · Chords are shorter than arcs

`JEE Advanced 2021 · Paper 1` · single correct · ★★★

![JA3 Chords are shorter than arcs](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$\theta_1,\ldots,\theta_{10}\gt0$ with sum $2\pi$. $z_1=e^{i\theta_1}$, $z_k=z_{k-1}e^{i\theta_k}$. P: $|z_2-z_1|+|z_3-z_2|+\cdots+|z_1-z_{10}|\le2\pi$. Q: $|z_2^2-z_1^2|+|z_3^2-z_2^2|+\cdots+|z_1^2-z_{10}^2|\le4\pi$. Which are true?

- **(A)** P true, Q false
- **(B)** Q true, P false
- **(C)** both true
- **(D)** both false

**What it tests:** Walk around the circle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The points go once around the unit circle. Each term is a straight chord, and a chord is shorter than its arc. Squaring doubles the angles: now it is two rounds.

**2. What do the words tell me?**

- sum $2\pi$ → one full round
- $z_k^2$ → angles doubled: two rounds

**3. What do I want, and what is equal to what?**

- I want: P and Q.
- **My strategy:** **Chord $\le$ arc. Add all arcs.**

**4. Which concept, and why?**

- chord: $|e^{ia}-e^{ib}|=2|\sin\frac{a-b}2|\le|a-b|$.

📖 **Not clear yet? Read:** [Lesson 6: Multiplying is turning and stretching](./00-learn.md#6-multiplying-is-turning-and-stretching) · [Lesson 4: Numbers are points and arrows](./00-learn.md#4-numbers-are-points-and-arrows)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Chord $\le$ arc. Add all arcs.**

**Step 1.** P:

$$\sum\text{chords}\le\underbrace{\theta_2+\cdots+\theta_{10}+\theta_1}_{\text{arcs, one round}}=2\pi$$

**Step 2.** Q:

$$\sum\text{chords}\le\underbrace{2\theta_2+\cdots+2\theta_{10}+2\theta_1}_{\text{arcs, two rounds}}=4\pi$$

**✅ Answer.** (C) both true

**🔍 Does it make sense?** The last chord closes the round: from $z_{10}$, at the angle $2\pi$, to $z_1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Starting to calculate with sines.
- **Remember:** Straight is shorter than round.

</details>

---

<a id="ja4"></a>
### JA4 · An arc and its two ends

`JEE Advanced 2021 · Paper 1` · one or more correct · ★★★

![JA4 An arc and its two ends](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$\alpha,\beta$ are real. All $z=x+iy$ with $\arg\big(\frac{z+\alpha}{z+\beta}\big)=\frac\pi4$ lie on the circle $x^2+y^2+5x-3y+4=0$. Which are true?

- **(A)** $\alpha=-1$
- **(B)** $\alpha\beta=4$
- **(C)** $\alpha\beta=-4$
- **(D)** $\beta=4$

**What it tests:** Same angle over the same chord.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** The angle at $z$ between the arrows from $-\alpha$ and $-\beta$ is always $45^\circ$. So $z$ runs on an arc whose chord ends are $-\alpha$ and $-\beta$. Both ends lie on the real axis.

**2. What do the words tell me?**

- $-\alpha,-\beta$ real → circle cut with $y=0$
- angle $+\frac\pi4$ → decides which end is which

**3. What do I want, and what is equal to what?**

- I want: $\alpha$ and $\beta$.
- **My strategy:** **Put $y=0$. Then use the sign of the angle.**

**4. Which concept, and why?**

- $\arg\frac{z-a}{z-b}$: Direction from $a$ minus direction from $b$.

📖 **Not clear yet? Read:** [Lesson 12: Which curve is it?](./00-learn.md#12-which-curve-is-it) · [Lesson 5: Direction and length: the polar form](./00-learn.md#5-direction-and-length-the-polar-form)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Put $y=0$. Then use the sign of the angle.**

**Step 1.** Ends:

$$x^2+5x+4=0\ \Rightarrow\ x=\underbrace{-1}_{\text{right end}},\ \underbrace{-4}_{\text{left end}}$$

**Step 2.** The arc lies above the axis (centre $(-\frac52,\frac32)$). Seen from the **right** end, $z$ has the larger direction angle. Positive angle: $-\alpha=-1$, $-\beta=-4$.

**Step 3.** $\alpha=1$, $\beta=4$, $\alpha\beta=4$.

**✅ Answer.** (B), (D)

**🔍 Does it make sense?** Test $z=-\frac52+iy$ at the top: the angle from $-1$ is above $90^\circ$, from $-4$ below ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $\alpha=-1$: the ends are $-\alpha$, not $\alpha$.
- **Remember:** Ends of the arc: cut the circle with the line of the two points.

</details>

---

<a id="ja5"></a>
### JA5 · Divide until it is symmetric

`JEE Advanced 2022 · Paper 1` · numerical value · ★★★

![JA5 Divide until it is symmetric](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$z$ has a non-zero imaginary part, and $\dfrac{2+3z+4z^2}{2-3z+4z^2}$ is real. Find $|z|^2$.

**What it tests:** Make one single block.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** Above and below look the same, only $3z$ changes the sign. Divide everything by $z$: then the block $\frac2z+4z$ appears twice.

**2. What do the words tell me?**

- real → then the block must be real
- not real $z$ → we may divide by the imaginary part

**3. What do I want, and what is equal to what?**

- I want: $|z|^2$.
- **My strategy:** **$w=\frac2z+4z$. $\frac{w+3}{w-3}$ real means $w$ real.**

**4. Which concept, and why?**

- real number: $w$ is real exactly when $w=\bar w$, that is imaginary part $0$.
- $\frac1z$: $=\bar z/|z|^2$: imaginary part $-y/|z|^2$.

📖 **Not clear yet? Read:** [Lesson 3: The mirror image and the length](./00-learn.md#3-the-mirror-image-and-the-length) · [Lesson 2: Calculate as with brackets](./00-learn.md#2-calculate-as-with-brackets)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **$w=\frac2z+4z$. $\frac{w+3}{w-3}$ real means $w$ real.**

**Step 1.** Block:

$$\frac{w+3}{w-3}=1+\frac6{w-3}\ \text{real}\ \Rightarrow\ w\ \text{real}$$

**Step 2.** Imaginary part of $w$:

$$\underbrace{4y}_{\text{of 4z}}-\underbrace{\frac{2y}{|z|^2}}_{\text{of 2/z}}=0\ \Rightarrow\ |z|^2=\tfrac12$$

**✅ Answer.** $0.50$

**🔍 Does it make sense?** $y$ cancels: therefore the question says non-zero imaginary part ✓.

**🩺 Postmortem**

- **Where students slip:** Putting $z=x+iy$ at once: many terms.
- **Remember:** Same outer numbers: divide by the middle power.

</details>

---

<a id="ja6"></a>
### JA6 · Count the roots by length and angle

`JEE Advanced 2022 · Paper 1` · numerical value · ★★★

![JA6 Count the roots by length and angle](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

How many different complex roots has $\bar z-z^2=i(\bar z+z^2)$?

**What it tests:** Sort, then lengths, then angles.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Bring $\bar z$ to one side and $z^2$ to the other. The lengths tell $|z|$, and then $\bar z=\frac1z$ makes a simple power equation.

**2. What do the words tell me?**

- $\bar z$ and $z^2$ → compare the lengths first

**3. What do I want, and what is equal to what?**

- I want: Number of roots.
- **My strategy:** **$\bar z=iz^2$. Length: $0$ or $1$. Then $z^3=$ a number.**

**4. Which concept, and why?**

- $z\bar z=|z|^2$: Turns a conjugate into a fraction and back.
- $z^3=c$: Three different roots for $c\ne0$.

📖 **Not clear yet? Read:** [Lesson 3: The mirror image and the length](./00-learn.md#3-the-mirror-image-and-the-length) · [Lesson 11: The polygon of roots](./00-learn.md#11-the-polygon-of-roots)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **$\bar z=iz^2$. Length: $0$ or $1$. Then $z^3=$ a number.**

**Step 1.** Sort:

$$\bar z(1-i)=z^2(1+i)\ \Rightarrow\ \bar z=\underbrace{i}_{\text{(1+i)/(1-i)}}\thinspace z^2$$

**Step 2.** Lengths: $|z|=|z|^2$, so $|z|=0$ or $1$. For $1$:

$$\underbrace{\tfrac1z}_{\text{conjugate}}=iz^2\ \Rightarrow\ z^3=-i$$

**Step 3.** Number:

$$\underbrace{1}_{\text{z = 0}}+\underbrace{3}_{\text{cube roots}}=4$$

**✅ Answer.** $4$

**🔍 Does it make sense?** $z=i$: $\bar z=-i$ and $iz^2=-i$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $z=0$, or expecting two roots because of $z^2$.
- **Remember:** $\bar z$ in an equation: first the lengths.

</details>

---

<a id="ja7"></a>
### JA7 · Integers above and below

`JEE Advanced 2022 · Paper 2` · single correct · ★★★

![JA7 Integers above and below](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

$z\ne0$, and real and imaginary part of $(\bar z)^2+\dfrac1{z^2}$ are integers. Which is a possible value of $|z|$?

- **(A)** $\big(\frac{43+3\sqrt{205}}2\big)^{1/4}$
- **(B)** $\big(\frac{7+\sqrt{33}}4\big)^{1/4}$
- **(C)** $\big(\frac{9+\sqrt{65}}4\big)^{1/4}$
- **(D)** $\big(\frac{7+\sqrt{13}}6\big)^{1/4}$

**What it tests:** One arrow, two lengths.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** $\bar z^2$ and $\frac1{z^2}$ point in the same direction: both have the angle $-2\theta$. So the lengths simply add.

**2. What do the words tell me?**

- both integers → (length)$^2=m^2+n^2$ is an integer
- fourth root in the options → work with $|z|^4$

**3. What do I want, and what is equal to what?**

- I want: Possible $|z|$.
- **My strategy:** **$(r^2+\frac1{r^2})^2=m^2+n^2$. Then $r^4+\frac1{r^4}$ must be an integer.**

**4. Which concept, and why?**

- polar form: $z=r\thinspace e^{i\theta}$. Multiply: lengths multiply, angles add.
- $t+\frac1t$: For $t=\frac{a+\sqrt b}c$ with $t\cdot t^\prime=1$: twice the rational part.

📖 **Not clear yet? Read:** [Lesson 5: Direction and length: the polar form](./00-learn.md#5-direction-and-length-the-polar-form) · [Lesson 6: Multiplying is turning and stretching](./00-learn.md#6-multiplying-is-turning-and-stretching)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **$(r^2+\frac1{r^2})^2=m^2+n^2$. Then $r^4+\frac1{r^4}$ must be an integer.**

**Step 1.** Length:

$$r^4+\frac1{r^4}+2=m^2+n^2$$

**Step 2.** Options, $r^4+\frac1{r^4}$:

$$\underbrace{43}_{\text{(A)}}\quad\underbrace{\tfrac72}_{\text{(B)}}\quad\underbrace{\tfrac92}_{\text{(C)}}\quad\underbrace{\tfrac73}_{\text{(D)}}$$

Only (A) is an integer: $45=6^2+3^2$.

**✅ Answer.** (A)

**🔍 Does it make sense?** $\frac{43^2-9\cdot205}4=1$: so the partner is really $\frac1{r^4}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Stopping at the integer: $45$ must also be a sum of two squares.
- **Remember:** Same angle: lengths add.

> The paper allows one or more right options. Here only one is right.

</details>

---

<a id="ja8"></a>
### JA8 · Strange numbers with a common factor

`JEE Advanced 2023 · Paper 1` · numerical value · ★★★

![JA8 Strange numbers with a common factor](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$A=\Big\{\dfrac{1967+1686\thinspace i\sin\theta}{7-3i\cos\theta}:\theta\in\mathbb R\Big\}$ contains exactly one positive integer $n$. Find $n$.

**What it tests:** Take out the factor, make it real.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** $1967=7\cdot281$ and $1686=6\cdot281$. So the strange numbers are only a mask. An integer is real: the imaginary part must vanish.

**2. What do the words tell me?**

- positive integer → imaginary part $=0$
- $1967$, $1686$ → common factor $281$

**3. What do I want, and what is equal to what?**

- I want: $n$.
- **My strategy:** **Factor, multiply by the conjugate, imaginary part zero.**

**4. Which concept, and why?**

- real number: $w$ is real exactly when $w=\bar w$, that is imaginary part $0$.

📖 **Not clear yet? Read:** [Lesson 3: The mirror image and the length](./00-learn.md#3-the-mirror-image-and-the-length) · [Lesson 2: Calculate as with brackets](./00-learn.md#2-calculate-as-with-brackets)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Factor, multiply by the conjugate, imaginary part zero.**

**Step 1.** Fraction:

$$281\cdot\frac{(7+6i\sin\theta)(7+3i\cos\theta)}{49+9\cos^2\theta}$$

**Step 2.** Imaginary part:

$$\underbrace{21\cos\theta}_{\text{7 times 3}}+\underbrace{42\sin\theta}_{\text{6 times 7}}=0\ \Rightarrow\ \cos\theta=-2\sin\theta$$

**Step 3.** Real part:

$$281\cdot\frac{49-18\sin\theta\cos\theta}{49+9\cos^2\theta}=281\cdot\frac{49+36\sin^2\theta}{49+36\sin^2\theta}=281$$

**✅ Answer.** $281$

**🔍 Does it make sense?** The fraction becomes exactly $1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Looking for $\theta$: it is not needed.
- **Remember:** Large strange numbers: look for a common factor.

</details>

---

<a id="ja9"></a>
### JA9 · A cubic with a length

`JEE Advanced 2023 · Paper 1` · matching list · ★★★

![JA9 A cubic with a length](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

$|z|^3+2z^2+4\bar z-8=0$ with $\mathrm{Im}(z)\ne0$. Match: P $|z|^2$, Q $|z-\bar z|^2$, R $|z|^2+|z+\bar z|^2$, S $|z+1|^2$ with 1: $12$, 2: $4$, 3: $8$, 4: $10$, 5: $7$.

- **(A)** P-1, Q-3, R-5, S-4
- **(B)** P-2, Q-1, R-3, S-5
- **(C)** P-2, Q-4, R-5, S-1
- **(D)** P-2, Q-3, R-5, S-4

**What it tests:** Real part and imaginary part.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** One complex equation is two real ones. The imaginary part is short, because $|z|^3$ and $8$ are real.

**2. What do the words tell me?**

- $\mathrm{Im}(z)\ne0$ → we may divide by $y$
- $|z|=r$ → use $y^2=r^2-x^2$

**3. What do I want, and what is equal to what?**

- I want: $x$, $y$, $r$.
- **My strategy:** **Imaginary part gives $x$, real part gives $r$.**

**4. Which concept, and why?**

- $z\bar z=|z|^2$: Turns a conjugate into a fraction and back.

📖 **Not clear yet? Read:** [Lesson 2: Calculate as with brackets](./00-learn.md#2-calculate-as-with-brackets) · [Lesson 3: The mirror image and the length](./00-learn.md#3-the-mirror-image-and-the-length)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Imaginary part gives $x$, real part gives $r$.**

**Step 1.** Imaginary:

$$\underbrace{4xy}_{\text{of 2z squared}}-\underbrace{4y}_{\text{of 4 z-bar}}=0\ \Rightarrow\ x=1$$

**Step 2.** Real, with $y^2=r^2-1$:

$$r^3+2(2-r^2)+4-8=r^2(r-2)=0\ \Rightarrow\ r=2,\ y^2=3$$

**Step 3.** Values:

$$\underbrace{4}_{\text{P}}\quad\underbrace{4y^2=12}_{\text{Q}}\quad\underbrace{4+4=8}_{\text{R}}\quad\underbrace{2^2+3=7}_{\text{S}}$$

**✅ Answer.** (B) P-2, Q-1, R-3, S-5

**🔍 Does it make sense?** $z=1+i\sqrt3$: $8+2(-2+2i\sqrt3)+4-4i\sqrt3-8=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $|z-\bar z|=2y$ and forgetting the square.
- **Remember:** $z-\bar z=2iy$, $z+\bar z=2x$.

</details>

---

<a id="ja10"></a>
### JA10 · Two thousand steps of sixty degrees

`JEE Advanced 2025 · Paper 2` · numerical value · ★★★

![JA10 Two thousand steps of sixty degrees](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$\omega$ is the cube root of $1$ with $0\lt\arg\omega\lt\pi$. $\alpha=\arg\Big(\sum_{n=1}^{2025}(-\omega)^n\Big)$, principal argument in $(-\pi,\pi]$. Find $\dfrac{3\alpha}\pi$.

**What it tests:** What is the length of the rhythm?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** $-\omega$ has the angle $120^\circ-180^\circ=-60^\circ$. After six steps you are back, and six such arrows add to zero.

**2. What do the words tell me?**

- $-\omega$ → a sixth root of $1$
- $2025$ → rest after dividing by $6$

**3. What do I want, and what is equal to what?**

- I want: Argument of the sum.
- **My strategy:** **Full rounds vanish. Add only the last terms.**

**4. Which concept, and why?**

- $\omega$: $\omega^3=1$ and $1+\omega+\omega^2=0$. Only the rest after dividing by $3$ counts.
- polygon of arrows: All $n$-th roots of $1$ add to $0$.

📖 **Not clear yet? Read:** [Lesson 10: Omega: a third of a turn](./00-learn.md#10-omega-a-third-of-a-turn) · [Lesson 11: The polygon of roots](./00-learn.md#11-the-polygon-of-roots) · [Lesson 5: Direction and length: the polar form](./00-learn.md#5-direction-and-length-the-polar-form)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Full rounds vanish. Add only the last terms.**

**Step 1.** Rest:

$$2025=6\cdot337+\underbrace{3}_{\text{three terms stay}}$$

**Step 2.** Sum:

$$-\omega+\omega^2-\underbrace{\omega^3}_{\text{= 1}}=\underbrace{(-\omega-1)}_{\text{= omega squared}}+\omega^2=2\omega^2$$

**Step 3.** Angle of $\omega^2$: $-\frac{2\pi}3$, so $\frac{3\alpha}\pi=-2$.

**✅ Answer.** $-2$

**🔍 Does it make sense?** The factor $2$ changes the length, not the angle ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $\frac{4\pi}3$: this is outside $(-\pi,\pi]$. The answer would be $4$.
- **Remember:** Principal argument: between $-\pi$ and $\pi$.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2024 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2020 to 2025. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The papers up to 2024 were printed without answers, so these answers are our own work; for 2025 they were compared with the answers printed in the paper.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic (algebra / polar / De Moivre / roots of unity / geometry).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
