# Three Dimensional Geometry — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) A mirror line · [JM2](#jm2) Where two lines meet · [JM3](#jm3) Distance along a given direction · [JM4](#jm4) Image, then distance from a line · [JM5](#jm5) Two lines that miss each other · [JM6](#jm6) One line through a point and two lines · [JM7](#jm7) Two points around the foot · [JM8](#jm8) Foot and crossing point · [JM9](#jm9) Image in one minute · [JM10](#jm10) The bridge between two lines

**🟥 JEE Advanced** — [JA1](#ja1) Bisector of the acute angle · [JA2](#ja2) Mirror plane between two points · [JA3](#ja3) Which line can be an edge? · [JA4](#ja4) Diagonals of a cube · [JA5](#ja5) A circle on the unit sphere · [JA6](#ja6) Two parallel planes in words · [JA7](#ja7) Walk, hit, turn, hit · [JA8](#ja8) Cut of two planes · [JA9](#ja9) A plane from a line and a right angle · [JA10](#ja10) The heights of a triangle in space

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
| point on a line | start $+\thinspace t\cdot$ direction |
| foot of the perpendicular | $t=\frac{(\vec p-\vec a)\cdot\vec d}{d^2}$ |
| image | $2\cdot$ foot $-$ point |
| along a given direction | walk until you hit, no perpendicular |
| shortest distance of two lines | shadow on $\vec d_1\times\vec d_2$ |
| intersection of two planes | direction $\vec n_1\times\vec n_2$ |
| plane contains a line | normal $\perp$ direction, one point fits |
| difference of squared distances constant | plane perpendicular to the connection |

In JEE Main the planes are nearly gone: learn **lines** perfectly. In JEE Advanced planes are still asked every year.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · A mirror line

`JEE Main 2026 · 5 April, Shift 2` · single correct · ★★☆

![JM1 A mirror line](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

The distance of $(a,2,5)$ from the image of $(1,2,7)$ in the line $\frac x1=\frac{y-1}1=\frac{z-2}2$ is $4$. The sum of all possible values of $a$ is

- **(A)** $11$
- **(B)** $9$
- **(C)** $6$
- **(D)** $4$

**What it tests:** Foot, image, distance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** The foot of the perpendicular is the middle between point and image. So: foot first, then double.

**2. What do the words tell me?**

- image in a line → foot is the middle

**3. What do I want, and what is equal to what?**

- I want: Sum of the values of $a$.
- **My strategy:** **Foot with one dot product. Double it, subtract the point.**

**4. Which concept, and why?**

- foot: $t=\frac{(\vec p-\vec a)\cdot\vec d}{d^2}$: start $\vec a$, direction $\vec d$, point $\vec p$. The foot is $\vec a+t\vec d$.
- image: The foot is the middle: image $=2\cdot$ foot $-$ point.

📖 **Not clear yet? Read:** [Lesson 4: The way to a line](./00-learn.md#4-the-way-to-a-line) · [Lesson 8: Distance and mirror](./00-learn.md#8-distance-and-mirror)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Foot with one dot product. Double it, subtract the point.**

**Step 1.** 

$$t=\frac{(1,1,5)\cdot(1,1,2)}{6}=\frac{\underbrace{12}_{\text{1 + 1 + 10}}}6=2\ \Rightarrow\ \text{foot }(2,3,6)$$

**Step 2.** Image: $(4,6,12)-(1,2,7)=(3,4,5)$.

**Step 3.** 

$$(a-3)^2+\underbrace{4}_{\text{from y}}=16\ \Rightarrow\ a=3\pm\sqrt{12},\quad\text{sum }6$$

**✅ Answer.** (C) $6$

**🔍 Does it make sense?** $(1,1,-1)\cdot(1,1,2)=0$: from the point to the foot at a right angle ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the foot for the image.
- **Remember:** Sum of both values: twice the middle.

</details>

---

<a id="jm2"></a>
### JM2 · Where two lines meet

`JEE Main 2026 · 5 April, Shift 1` · single correct · ★☆☆

![JM2 Where two lines meet](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

The square of the distance of the point of intersection of $\vec r=(\hat i+\hat j-\hat k)+\lambda(a\hat i-\hat j)$, $a\ne0$, and $\vec r=(4\hat i-\hat k)+\mu(2\hat i+a\hat k)$ from the origin is

- **(A)** $5$
- **(B)** $10$
- **(C)** $17$
- **(D)** $26$

**What it tests:** Three components, three equations.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** The components $y$ and $z$ are very simple here. They give $\lambda$ and $\mu$ at once.

**2. What do the words tell me?**

- intersection → all three components equal

**3. What do I want, and what is equal to what?**

- I want: A squared distance.
- **My strategy:** **Compare $y$, then $z$, then $x$.**

**4. Which concept, and why?**

- walk on a line: Every point is start $+\thinspace t\cdot$ direction.

📖 **Not clear yet? Read:** [Lesson 2: A line is a walk](./00-learn.md#2-a-line-is-a-walk) · [Lesson 5: Two lines that miss each other](./00-learn.md#5-two-lines-that-miss-each-other)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Compare $y$, then $z$, then $x$.**

**Step 1.** $y$: $1-\lambda=0$, $\lambda=1$. $z$:

$$-1=-1+\underbrace{a\mu}_{\text{a is not 0}}\ \Rightarrow\ \mu=0$$

**Step 2.** Point $(4,0,-1)$: $16+0+1=17$.

**✅ Answer.** (C) $17$

**🔍 Does it make sense?** $x$: $1+a=4$, so $a=3$: possible ✓.

**🩺 Postmortem**

- **Where students slip:** Using the same letter for both lines.
- **Remember:** Begin with the simplest component.

</details>

---

<a id="jm3"></a>
### JM3 · Distance along a given direction

`JEE Main 2026 · 4 April, Shift 1` · single correct · ★★☆

![JM3 Distance along a given direction](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

The square of the distance of $(-2,-8,6)$ from the line $\frac{x-1}1=\frac{y-1}2=\frac z{-1}$ along the line $\frac{x+5}1=\frac{y+5}{-1}=\frac z2$ is

- **(A)** $3$
- **(B)** $6$
- **(C)** $8$
- **(D)** $12$

**What it tests:** Not the shortest way, but a given way.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Walk from the point in the given direction until you meet the line. The number of steps times the length of the direction is the distance.

**2. What do the words tell me?**

- along the line → direction $(1,-1,2)$, only the direction counts

**3. What do I want, and what is equal to what?**

- I want: A squared distance.
- **My strategy:** **Point $+\thinspace s(1,-1,2)$ lies on the line. Find $s$.**

**4. Which concept, and why?**

- walk on a line: Every point is start $+\thinspace t\cdot$ direction.

📖 **Not clear yet? Read:** [Lesson 2: A line is a walk](./00-learn.md#2-a-line-is-a-walk) · [Lesson 4: The way to a line](./00-learn.md#4-the-way-to-a-line)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Point $+\thinspace s(1,-1,2)$ lies on the line. Find $s$.**

**Step 1.** Compare:

$$\underbrace{-2+s=1+t}_{\text{x}},\quad\underbrace{-8-s=1+2t}_{\text{y}},\quad\underbrace{6+2s=-t}_{\text{z}}$$

**Step 2.** Add the first two: $-10=2+3t$, $t=-4$, $s=-1$.

**Step 3.** 

$$s^2\cdot\underbrace{6}_{\text{1 + 1 + 4}}=6$$

**✅ Answer.** (B) $6$

**🔍 Does it make sense?** $z$: $6-2=4=-(-4)$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating the perpendicular distance.
- **Remember:** "Along": walk, do not drop a perpendicular.

</details>

---

<a id="jm4"></a>
### JM4 · Image, then distance from a line

`JEE Main 2026 · 28 January, Shift 2` · single correct · ★★☆

![JM4 Image, then distance from a line](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

$Q$ is the image of $P(3,2,1)$ in the line $\frac{x-1}1=\frac y2=\frac{z-1}1$. The distance of $Q$ from the line $\frac{x-9}3=\frac{y-9}2=\frac{z-5}{-2}$ is

- **(A)** $8$
- **(B)** $7$
- **(C)** $6$
- **(D)** $5$

**What it tests:** Two standard steps in a row.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Image as before. Then the distance from a line with Pythagoras: length of the arrow to the start point, minus its shadow on the direction.

**2. What do the words tell me?**

- distance from a line → arrow squared minus shadow squared

**3. What do I want, and what is equal to what?**

- I want: The distance.
- **My strategy:** **Foot, image, then Pythagoras.**

**4. Which concept, and why?**

- foot: $t=\frac{(\vec p-\vec a)\cdot\vec d}{d^2}$: start $\vec a$, direction $\vec d$, point $\vec p$. The foot is $\vec a+t\vec d$.
- image: The foot is the middle: image $=2\cdot$ foot $-$ point.
- Pythagoras: $\text{distance}^2=v^2-\frac{(\vec v\cdot\vec d)^2}{d^2}$

📖 **Not clear yet? Read:** [Lesson 4: The way to a line](./00-learn.md#4-the-way-to-a-line) · [Lesson 8: Distance and mirror](./00-learn.md#8-distance-and-mirror)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Foot, image, then Pythagoras.**

**Step 1.** $t=\frac{(2,2,0)\cdot(1,2,1)}6=1$: foot $(2,2,2)$, image $Q=(1,2,3)$.

**Step 2.** $\vec v=Q-(9,9,5)=(-8,-7,-2)$:

$$\underbrace{117}_{\text{v squared}}-\frac{\underbrace{34^2}_{\text{dot squared}}}{\underbrace{17}_{\text{d squared}}}=117-68=49$$

**Step 3.** Distance $7$

**✅ Answer.** (B) $7$

**🔍 Does it make sense?** $-24-14+4=-34$ ✓.

**🩺 Postmortem**

- **Where students slip:** Sign of the last component of the direction: $-2$.
- **Remember:** Start points with $t=1$ appear often: good numbers.

</details>

---

<a id="jm5"></a>
### JM5 · Two lines that miss each other

`JEE Main 2026 · 6 April, Shift 2` · single correct · ★☆☆

![JM5 Two lines that miss each other](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

The shortest distance between $\frac{x-4}1=\frac{y-3}2=\frac{z-2}{-3}$ and $\frac{x+2}2=\frac{y-6}4=\frac{z-5}{-5}$ is

- **(A)** $\frac{5\sqrt6}6$
- **(B)** $2\sqrt5$
- **(C)** $3\sqrt5$
- **(D)** $4\sqrt5$

**What it tests:** One cross product, one dot product.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The cross product of the directions is perpendicular to both lines. The shadow of the connecting arrow on it is the distance.

**2. What do the words tell me?**

- shortest distance → shadow on $\vec d_1\times\vec d_2$

**3. What do I want, and what is equal to what?**

- I want: The distance.
- **My strategy:** **$\vec d_1\times\vec d_2$, then the shadow.**

**4. Which concept, and why?**

- shortest distance: $\frac{\lvert(\vec a_2-\vec a_1)\cdot(\vec d_1\times\vec d_2)\rvert}{\lvert\vec d_1\times\vec d_2\rvert}$

📖 **Not clear yet? Read:** [Lesson 5: Two lines that miss each other](./00-learn.md#5-two-lines-that-miss-each-other)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$\vec d_1\times\vec d_2$, then the shadow.**

**Step 1.** 

$$\vec d_1\times\vec d_2=(\underbrace{-10+12}_{\text{= 2}},\underbrace{-6+5}_{\text{= -1}},\underbrace{4-4}_{\text{= 0}})$$

**Step 2.** Connection $(-6,3,3)$:

$$\frac{\lvert-12-3\rvert}{\sqrt5}=\frac{15}{\sqrt5}=3\sqrt5$$

**✅ Answer.** (C) $3\sqrt5$

**🔍 Does it make sense?** $(2,-1,0)\cdot(1,2,-3)=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Sign of a start point: $x+2$ means $-2$.
- **Remember:** Test the cross product with a dot product.

</details>

---

<a id="jm6"></a>
### JM6 · One line through a point and two lines

`JEE Main 2025 · 7 April, Shift 1` · single correct · ★★★

![JM6 One line through a point and two lines](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

The line $L$ passes through $(1,1,1)$ and intersects the lines $\frac{x-1}2=\frac{y+1}3=\frac{z-1}4$ and $\frac{x-3}1=\frac{y-4}2=\frac z1$. Which point lies on $L$?

- **(A)** $(7,15,13)$
- **(B)** $(4,22,7)$
- **(C)** $(10,-29,-50)$
- **(D)** $(5,4,3)$

**What it tests:** The arrows from $(1,1,1)$ to both lines are parallel.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Write a general point on each line and subtract $(1,1,1)$. The two arrows must be multiples. A quick choice of components gives the unknown.

**2. What do the words tell me?**

- intersects both lines → two parallel arrows

**3. What do I want, and what is equal to what?**

- I want: The right point.
- **My strategy:** **Compare the components $x$ and $z$.**

**4. Which concept, and why?**

- walk on a line: Every point is start $+\thinspace t\cdot$ direction.
- parallel: equal ratios of the components.

📖 **Not clear yet? Read:** [Lesson 2: A line is a walk](./00-learn.md#2-a-line-is-a-walk) · [Lesson 13: Mirrors and shadows of lines](./00-learn.md#13-mirrors-and-shadows-of-lines)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Compare the components $x$ and $z$.**

**Step 1.** Arrows:

$$\underbrace{(2s,\thinspace 3s-2,\thinspace 4s)}_{\text{to the first line}},\qquad\underbrace{(t+2,\thinspace 2t+3,\thinspace t-1)}_{\text{to the second line}}$$

**Step 2.** First arrow: $z$ is twice $x$. So $t-1=2(t+2)$, $t=-5$.

**Step 3.** Direction $(-3,-7,-6)$, or $(3,7,6)$.

$$(1,1,1)+2(3,7,6)=(7,15,13)$$

**✅ Answer.** (A) $(7,15,13)$

**🔍 Does it make sense?** First arrow with $s=-\frac65$: $-\frac45(3,7,6)$ ✓.

**🩺 Postmortem**

- **Where students slip:** Testing the options without the direction.
- **Remember:** Look for a simple relation between two components.

</details>

---

<a id="jm7"></a>
### JM7 · Two points around the foot

`JEE Main 2025 · 4 April, Shift 1` · single correct · ★★☆

![JM7 Two points around the foot](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$A$ and $B$ lie on $L:\frac{x-6}3=\frac{y-7}2=\frac{z-7}{-2}$, both at the distance $2\sqrt{17}$ from the foot of the perpendicular from $(1,2,3)$ on $L$. $O$ is the origin. Then $\vec{OA}\cdot\vec{OB}$ is

- **(A)** $49$
- **(B)** $21$
- **(C)** $47$
- **(D)** $62$

**What it tests:** $A$ and $B$ are symmetric to the foot.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** $\vec{OA}=\vec F+\vec h$, $\vec{OB}=\vec F-\vec h$. The dot product is a difference of squares. You do not need the points.

**2. What do the words tell me?**

- same distance from $F$ on the line → $\vec F\pm\vec h$

**3. What do I want, and what is equal to what?**

- I want: A dot product.
- **My strategy:** **Foot $F$. Then $F^2-h^2$.**

**4. Which concept, and why?**

- foot: $t=\frac{(\vec p-\vec a)\cdot\vec d}{d^2}$: start $\vec a$, direction $\vec d$, point $\vec p$. The foot is $\vec a+t\vec d$.
- difference of squares: $(\vec F+\vec h)\cdot(\vec F-\vec h)=F^2-h^2$

📖 **Not clear yet? Read:** [Lesson 4: The way to a line](./00-learn.md#4-the-way-to-a-line) · [Lesson 13: Mirrors and shadows of lines](./00-learn.md#13-mirrors-and-shadows-of-lines)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Foot $F$. Then $F^2-h^2$.**

**Step 1.** 

$$t=\frac{(-5,-5,-4)\cdot(3,2,-2)}{17}=\frac{\underbrace{-17}_{\text{-15 - 10 + 8}}}{17}=-1\ \Rightarrow\ F=(3,5,9)$$

**Step 2.** 

$$\underbrace{115}_{\text{9 + 25 + 81}}-\underbrace{68}_{\text{4 times 17}}=47$$

**✅ Answer.** (C) $47$

**🔍 Does it make sense?** $h=2(3,2,-2)$: $A=(9,9,5)$, $B=(-3,1,13)$: $-27+9+65=47$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating both points first: right, but longer.
- **Remember:** Symmetric points: difference of squares.

</details>

---

<a id="jm8"></a>
### JM8 · Foot and crossing point

`JEE Main 2025 · 29 January, Shift 2` · single correct · ★★☆

![JM8 Foot and crossing point](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

$P$ is the foot of the perpendicular from $(1,2,2)$ on $L:\frac{x-1}1=\frac{y+1}{-1}=\frac{z-2}2$. The line $\vec r=(-\hat i+\hat j-2\hat k)+\lambda(\hat i-\hat j+\hat k)$ meets $L$ at $Q$. Then $2(PQ)^2$ is

- **(A)** $25$
- **(B)** $27$
- **(C)** $19$
- **(D)** $29$

**What it tests:** Both points lie on $L$: use $t$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** On $L$ each point has a number $t$. The distance of two points is the difference of the numbers times $\sqrt6$.

**2. What do the words tell me?**

- $P$ and $Q$ on the same line → difference of $t$

**3. What do I want, and what is equal to what?**

- I want: $2(PQ)^2$.
- **My strategy:** **$t$ of the foot, $t$ of the crossing point.**

**4. Which concept, and why?**

- foot: $t=\frac{(\vec p-\vec a)\cdot\vec d}{d^2}$: start $\vec a$, direction $\vec d$, point $\vec p$. The foot is $\vec a+t\vec d$.
- walk on a line: Every point is start $+\thinspace t\cdot$ direction.

📖 **Not clear yet? Read:** [Lesson 4: The way to a line](./00-learn.md#4-the-way-to-a-line) · [Lesson 2: A line is a walk](./00-learn.md#2-a-line-is-a-walk)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **$t$ of the foot, $t$ of the crossing point.**

**Step 1.** Foot:

$$t_P=\frac{(0,3,0)\cdot(1,-1,2)}6=-\tfrac12$$

**Step 2.** Crossing: $1+t=-1+\lambda$ and $2+2t=-2+\lambda$. Subtract: $t_Q=-2$.

**Step 3.** 

$$2\cdot\underbrace{\Big(\tfrac32\Big)^2}_{\text{difference of t}}\cdot\underbrace{6}_{\text{d squared}}=27$$

**✅ Answer.** (B) $27$

**🔍 Does it make sense?** $Q=(-1,1,-2)$, and $\lambda=0$ gives the same ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating with coordinates and fractions.
- **Remember:** Points on one line: compare the numbers $t$.

</details>

---

<a id="jm9"></a>
### JM9 · Image in one minute

`JEE Main 2025 · 28 January, Shift 1` · single correct · ★☆☆

![JM9 Image in one minute](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

The image of $(4,4,3)$ in the line $\frac{x-1}2=\frac{y-2}1=\frac{z-1}3$ is $(\alpha,\beta,\gamma)$. Then $\alpha+\beta+\gamma$ is

- **(A)** $12$
- **(B)** $9$
- **(C)** $7$
- **(D)** $8$

**What it tests:** The standard task.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** Foot by one dot product, then double.

**2. What do the words tell me?**

- image → $2\cdot$ foot $-$ point

**3. What do I want, and what is equal to what?**

- I want: The sum.
- **My strategy:** **$t$, foot, image.**

**4. Which concept, and why?**

- foot: $t=\frac{(\vec p-\vec a)\cdot\vec d}{d^2}$: start $\vec a$, direction $\vec d$, point $\vec p$. The foot is $\vec a+t\vec d$.
- image: The foot is the middle: image $=2\cdot$ foot $-$ point.

📖 **Not clear yet? Read:** [Lesson 4: The way to a line](./00-learn.md#4-the-way-to-a-line) · [Lesson 8: Distance and mirror](./00-learn.md#8-distance-and-mirror)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **$t$, foot, image.**

**Step 1.** 

$$t=\frac{(3,2,2)\cdot(2,1,3)}{14}=\frac{\underbrace{14}_{\text{6 + 2 + 6}}}{14}=1\ \Rightarrow\ \text{foot }(3,3,4)$$

**Step 2.** Image $(6,6,8)-(4,4,3)=(2,2,5)$: sum $9$.

**✅ Answer.** (B) $9$

**🔍 Does it make sense?** Only the sum: $2\cdot10-11=9$ ✓.

**🩺 Postmortem**

- **Where students slip:** Adding the coordinates of the foot: $10$.
- **Remember:** Only the sum asked: calculate with sums.

</details>

---

<a id="jm10"></a>
### JM10 · The bridge between two lines

`JEE Main 2025 · 22 January, Shift 1` · single correct · ★★★

![JM10 The bridge between two lines](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

$L_1:\frac{x-1}2=\frac{y-2}3=\frac{z-3}4$ and $L_2:\frac{x-2}3=\frac{y-4}4=\frac{z-5}5$. Which point lies on the line of the shortest distance between $L_1$ and $L_2$?

- **(A)** $\big(\frac{14}3,-3,\frac{22}3\big)$
- **(B)** $\big(2,3,\frac13\big)$
- **(C)** $\big(\frac83,-1,\frac13\big)$
- **(D)** $\big(-\frac53,-7,1\big)$

**What it tests:** You need the ends of the bridge.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The bridge is perpendicular to both lines. Its direction is $\vec d_1\times\vec d_2$. Write end minus end as a multiple of this direction: three equations, three unknowns.

**2. What do the words tell me?**

- line of the shortest distance → direction $\vec d_1\times\vec d_2$

**3. What do I want, and what is equal to what?**

- I want: The right point.
- **My strategy:** **Direction of the bridge, one end, then test.**

**4. Which concept, and why?**

- shortest distance: $\frac{\lvert(\vec a_2-\vec a_1)\cdot(\vec d_1\times\vec d_2)\rvert}{\lvert\vec d_1\times\vec d_2\rvert}$
- walk on a line: Every point is start $+\thinspace t\cdot$ direction.

📖 **Not clear yet? Read:** [Lesson 5: Two lines that miss each other](./00-learn.md#5-two-lines-that-miss-each-other) · [Lesson 2: A line is a walk](./00-learn.md#2-a-line-is-a-walk)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Direction of the bridge, one end, then test.**

**Step 1.** 

$$\vec d_1\times\vec d_2=(\underbrace{15-16}_{\text{= -1}},\underbrace{12-10}_{\text{= 2}},\underbrace{8-9}_{\text{= -1}})$$

**Step 2.** Ends with $s$ and $t$: difference $(1+3t-2s,\ 2+4t-3s,\ 2+5t-4s)=k(1,-2,1)$. First equals third: $1+2t=2s$. Second: $2+4t-3s=-2(1+3t-2s)$, so $4+10t=7s$.

**Step 3.** $t=-\frac16$, $s=\frac13$: end on $L_1$ is $(\frac53,3,\frac{13}3)$.

$$\Big(\tfrac53,3,\tfrac{13}3\Big)+3(1,-2,1)=\Big(\tfrac{14}3,-3,\tfrac{22}3\Big)$$

**✅ Answer.** (A) $\big(\frac{14}3,-3,\frac{22}3\big)$

**🔍 Does it make sense?** $1-\frac13=\frac23$ and $4-\frac{10}6=\frac73=7\cdot\frac13$ ✓.

**🩺 Postmortem**

- **Where students slip:** Giving only the distance. Here the place matters.
- **Remember:** Bridge: end minus end is parallel to $\vec d_1\times\vec d_2$.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Bisector of the acute angle

`JEE Advanced 2020 · Paper 1` · one or more correct · ★★☆

![JA1 Bisector of the acute angle](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$L_1:\frac{x-1}1=\frac y{-1}=\frac{z-1}3$, $L_2:\frac{x-1}{-3}=\frac y{-1}=\frac{z-1}1$. The line $L:\frac{x-\alpha}l=\frac{y-1}m=\frac{z-\gamma}{-2}$ lies in the plane of $L_1$ and $L_2$, passes through their intersection and bisects the acute angle between them. Which are true?

- **(A)** $\alpha-\gamma=3$
- **(B)** $l+m=2$
- **(C)** $\alpha-\gamma=1$
- **(D)** $l+m=0$

**What it tests:** Add two arrows of the same length.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Both directions have the length $\sqrt{11}$. Their dot product is positive, so the angle between these arrows is acute. Then the sum is the bisector.

**2. What do the words tell me?**

- bisects the acute angle → sum of equal long arrows with positive dot product

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Sum of the directions. Then the point with $y=1$.**

**4. Which concept, and why?**

- rhombus: The sum of two arrows of the same length halves the angle.
- walk on a line: Every point is start $+\thinspace t\cdot$ direction.

📖 **Not clear yet? Read:** [Lesson 3: Angles between lines](./00-learn.md#3-angles-between-lines) · [Lesson 2: A line is a walk](./00-learn.md#2-a-line-is-a-walk)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Sum of the directions. Then the point with $y=1$.**

**Step 1.** Dot: $-3+1+3=1\gt0$. Sum:

$$(1,-1,3)+(-3,-1,1)=(-2,-2,4)=-2\thinspace \underbrace{(1,1,-2)}_{\text{l = m = 1}}$$

(B) yes, (D) no.

**Step 2.** From $(1,0,1)$ one step to $y=1$: $(2,1,-1)$. $\alpha-\gamma=2+1=3$: (A) yes, (C) no.

**✅ Answer.** (A), (B)

**🔍 Does it make sense?** $1+1+9=9+1+1=11$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the difference: this is the bisector of the obtuse angle.
- **Remember:** First look at the sign of the dot product.

</details>

---

<a id="ja2"></a>
### JA2 · Mirror plane between two points

`JEE Advanced 2020 · Paper 2` · one or more correct · ★☆☆

![JA2 Mirror plane between two points](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$(3,2,-1)$ is the mirror image of $(1,0,-1)$ in the plane $\alpha x+\beta y+\gamma z=\delta$ with $\alpha+\gamma=1$. Which are true?

- **(A)** $\alpha+\beta=2$
- **(B)** $\delta-\gamma=3$
- **(C)** $\delta+\beta=4$
- **(D)** $\alpha+\beta+\gamma=\delta$

**What it tests:** Connection and middle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The connecting arrow is perpendicular to the plane. The middle point lies in the plane. That is all.

**2. What do the words tell me?**

- mirror image → connection $\parallel$ normal, middle in the plane

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Normal from the difference, $\delta$ from the middle.**

**4. Which concept, and why?**

- plane: $\vec n\cdot\vec r=c$. The arrow $\vec n$ is perpendicular to it. Distance of a point: put in, divide by $\lvert\vec n\rvert$.
- scale: The normal may be multiplied by a number: $\alpha+\gamma=1$ fixes it.

📖 **Not clear yet? Read:** [Lesson 8: Distance and mirror](./00-learn.md#8-distance-and-mirror) · [Lesson 6: A plane and its arrow](./00-learn.md#6-a-plane-and-its-arrow)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Normal from the difference, $\delta$ from the middle.**

**Step 1.** Difference $(2,2,0)$: normal $(\alpha,\beta,\gamma)=\underbrace{(1,1,0)}_{\text{scaled to alpha + gamma = 1}}$.

**Step 2.** Middle $(2,1,-1)$: $\delta=2+1+0=3$.

**Step 3.** (A) $2$: yes. (B) $3$: yes. (C) $4$: yes. (D) $2\ne3$: no.

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** $1+0=1$ and $3+2=5$: both $2$ away from $3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Putting one of the points into the plane instead of the middle.
- **Remember:** Mirror: difference and middle.

</details>

---

<a id="ja3"></a>
### JA3 · Which line can be an edge?

`JEE Advanced 2022 · Paper 1` · one or more correct · ★★★

![JA3 Which line can be an edge?](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$P_1:10x+15y+12z-60=0$ and $P_2:-2x+5y+4z-20=0$. Which lines can be an edge of some tetrahedron whose two faces lie on $P_1$ and $P_2$?

- **(A)** $\frac{x-1}0=\frac{y-1}0=\frac{z-1}5$
- **(B)** $\frac{x-6}{-5}=\frac y2=\frac z3$
- **(C)** $\frac x{-2}=\frac{y-4}5=\frac z4$
- **(D)** $\frac x1=\frac{y-4}{-2}=\frac z3$

**What it tests:** A tetrahedron has six edges. Where do they lie?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** One edge is the common line of both planes. Four edges lie in one of the two planes. The last one connects a corner in $P_1$ with a corner in $P_2$: it meets the planes in two **different** points. Only one kind is bad: a line that crosses the common line without lying in a plane.

**2. What do the words tell me?**

- can be an edge → lies in one plane, or meets the planes in two different points

**3. What do I want, and what is equal to what?**

- I want: Check four lines.
- **My strategy:** **Put each line into both planes. Compare the points.**

**4. Which concept, and why?**

- plane: $\vec n\cdot\vec r=c$. The arrow $\vec n$ is perpendicular to it. Distance of a point: put in, divide by $\lvert\vec n\rvert$.
- walk on a line: Every point is start $+\thinspace t\cdot$ direction.

📖 **Not clear yet? Read:** [Lesson 10: Two planes, one line, many planes](./00-learn.md#10-two-planes-one-line-many-planes) · [Lesson 9: Through the plane](./00-learn.md#9-through-the-plane)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Put each line into both planes. Compare the points.**

**Step 1.** Common line: $P_1-3P_2$ gives $16x=0$. So $x=0$.

**Step 2.** (A) $(1,1,z)$: $z=\frac{35}{12}$ and $z=\frac{17}4$: different: yes.

**Step 3.** (B) $(6-5t,2t,3t)$: $16t=0$ and $32t=32$: different: yes.

**Step 4.** (C) $(-2t,4+5t,4t)$: both give $\underbrace{t=0}_{\text{same point (0, 4, 0)}}$: no.

**Step 5.** (D) $(t,4-2t,3t)$: $P_2$ is fulfilled for all $t$: it lies in $P_2$: yes.

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** (D): $-2t+20-10t+12t=20$ ✓.

**🩺 Postmortem**

- **Where students slip:** (D): saying no because it also passes $(0,4,0)$. It lies in a face, so it is fine.
- **Remember:** Take a real box corner in your hand and count edges.

</details>

---

<a id="ja4"></a>
### JA4 · Diagonals of a cube

`JEE Advanced 2023 · Paper 1` · single correct · ★★☆

![JA4 Diagonals of a cube](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A cube has the corners $(x_1,x_2,x_3)$ with all $x_i\in\{0,1\}$. $F$ is the set of the twelve lines along the face diagonals, $S$ the set of the four lines along the main diagonals. The maximum of the shortest distance between a line of $F$ and a line of $S$ is

- **(A)** $\frac1{\sqrt6}$
- **(B)** $\frac1{\sqrt8}$
- **(C)** $\frac1{\sqrt3}$
- **(D)** $\frac1{\sqrt{12}}$

**What it tests:** Symmetry leaves two cases.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Take the main diagonal through $(0,0,0)$ and $(1,1,1)$. A face diagonal either meets it in a corner, or its direction looks like $(1,-1,0)$. All those are equal by symmetry.

**2. What do the words tell me?**

- maximum → only two different distances: $0$ and one other

**3. What do I want, and what is equal to what?**

- I want: The maximum.
- **My strategy:** **One example of the second case.**

**4. Which concept, and why?**

- shortest distance: $\frac{\lvert(\vec a_2-\vec a_1)\cdot(\vec d_1\times\vec d_2)\rvert}{\lvert\vec d_1\times\vec d_2\rvert}$
- symmetry: All corners of the cube are equal, so one main diagonal is enough.

📖 **Not clear yet? Read:** [Lesson 5: Two lines that miss each other](./00-learn.md#5-two-lines-that-miss-each-other) · [Lesson 3: Angles between lines](./00-learn.md#3-angles-between-lines)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **One example of the second case.**

**Step 1.** Main: $(1,1,1)$ through the origin. Face diagonal from $(1,0,0)$ to $(0,1,0)$: direction $(1,-1,0)$.

**Step 2.** 

$$(1,1,1)\times(1,-1,0)=(\underbrace{1}_{\text{0 + 1}},\underbrace{1}_{\text{1 - 0}},\underbrace{-2}_{\text{-1 - 1}})$$

**Step 3.** Distance:

$$\frac{(1,0,0)\cdot(1,1,-2)}{\sqrt6}=\frac1{\sqrt6}$$

**✅ Answer.** (A) $\frac1{\sqrt6}$

**🔍 Does it make sense?** The middle of this face diagonal has the distance $\frac1{\sqrt6}$ from the main diagonal ✓.

**🩺 Postmortem**

- **Where students slip:** Trying all $48$ pairs.
- **Remember:** Cube: use symmetry, then one pair.

</details>

---

<a id="ja5"></a>
### JA5 · A circle on the unit sphere

`JEE Advanced 2023 · Paper 1` · numerical value · ★★★

![JA5 A circle on the unit sphere](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

$P$ is the plane $\sqrt3x+2y+3z=16$. $S$ is the set of vectors $\alpha\hat i+\beta\hat j+\gamma\hat k$ with length $1$ whose end point has the distance $\frac72$ from $P$. $\vec u,\vec v,\vec w\in S$ are distinct with $\lvert\vec u-\vec v\rvert=\lvert\vec v-\vec w\rvert=\lvert\vec w-\vec u\rvert$. $V$ is the volume of the box with the sides $\vec u,\vec v,\vec w$. Find $\frac{80}{\sqrt3}V$.

**What it tests:** Points on a sphere with a fixed height: a circle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The plane has the distance $\frac{16}4=4$ from the origin. So the end points lie on a parallel plane at height $4-\frac72=\frac12$. This cuts a circle out of the sphere. The three points make an equilateral triangle in it.

**2. What do the words tell me?**

- equal distances → equilateral triangle in the circle
- volume of the box → $6$ times the pyramid

**3. What do I want, and what is equal to what?**

- I want: The number.
- **My strategy:** **Height, radius of the circle, triangle, pyramid.**

**4. Which concept, and why?**

- plane: $\vec n\cdot\vec r=c$. The arrow $\vec n$ is perpendicular to it. Distance of a point: put in, divide by $\lvert\vec n\rvert$.
- pyramid: $\frac13\cdot$ base $\cdot$ height, and the box is $6$ times as large.

📖 **Not clear yet? Read:** [Lesson 8: Distance and mirror](./00-learn.md#8-distance-and-mirror) · [Lesson 6: A plane and its arrow](./00-learn.md#6-a-plane-and-its-arrow)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Height, radius of the circle, triangle, pyramid.**

**Step 1.** Radius: $r=\sqrt{1-\frac14}=\frac{\sqrt3}2$, side $r\sqrt3=\frac32$.

**Step 2.** 

$$V=6\cdot\tfrac13\cdot\underbrace{\tfrac{\sqrt3}4\cdot\tfrac94}_{\text{triangle}}\cdot\underbrace{\tfrac12}_{\text{height}}=\frac{9\sqrt3}{16}$$

**Step 3.** $\frac{80}{\sqrt3}\cdot\frac{9\sqrt3}{16}=45$

**✅ Answer.** $45$

**🔍 Does it make sense?** The other side, height $\frac{15}2$, is outside the sphere ✓.

**🩺 Postmortem**

- **Where students slip:** Searching coordinates for $\vec u,\vec v,\vec w$.
- **Remember:** Fixed length and fixed height: circle.

</details>

---

<a id="ja6"></a>
### JA6 · Two parallel planes in words

`JEE Advanced 2024 · Paper 1` · one or more correct · ★★★

![JA6 Two parallel planes in words](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$P=(1,2,3)$, $Q=(4,2,7)$. $S$ is the set of points $X$ with $XP^2-XQ^2=50$, $T$ the set of points $Y$ with $YQ^2-YP^2=50$. Which are true?

- **(A)** There is a triangle of area $1$ with all corners in $S$
- **(B)** There are two distinct points $L,M$ in $T$ such that every point of the segment $LM$ is in $T$
- **(C)** There are infinitely many rectangles of perimeter $48$ with two corners in $S$ and two in $T$
- **(D)** There is a square of perimeter $48$ with two corners in $S$ and two in $T$

**What it tests:** The squares cancel: planes.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** In $XP^2-XQ^2$ the terms $x^2,y^2,z^2$ vanish. So $S$ and $T$ are planes perpendicular to $\vec{PQ}$. They lie on both sides of the middle of $PQ$. Their distance decides (C) and (D).

**2. What do the words tell me?**

- difference of squared distances constant → plane perpendicular to $\vec{PQ}$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Distance of the planes. Then think with pictures.**

**4. Which concept, and why?**

- shadow: $XP^2-XQ^2=2\thinspace \vec{MX}\cdot\vec{PQ}$ with the middle $M$.
- plane: $\vec n\cdot\vec r=c$. The arrow $\vec n$ is perpendicular to it. Distance of a point: put in, divide by $\lvert\vec n\rvert$.

📖 **Not clear yet? Read:** [Lesson 8: Distance and mirror](./00-learn.md#8-distance-and-mirror) · [Lesson 10: Two planes, one line, many planes](./00-learn.md#10-two-planes-one-line-many-planes)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Distance of the planes. Then think with pictures.**

**Step 1.** $\lvert PQ\rvert=5$:

$$2\cdot\underbrace{h}_{\text{height over the middle}}\cdot5=50\ \Rightarrow\ h=5$$

The planes are $10$ apart.

**Step 2.** (A) in a plane there are triangles of every area: yes. (B) a plane contains the segment: yes.

**Step 3.** (C) rectangle with sides $10$ (straight across) and $14$: infinitely many: yes.

**Step 4.** (D) square with side $12$: an edge in $S$, the other side goes **slanted** across: possible, as $12\gt10$: yes.

**✅ Answer.** (A), (B), (C), (D)

**🔍 Does it make sense?** $2(10+14)=48$ and $4\cdot12=48$ ✓.

**🩺 Postmortem**

- **Where students slip:** (D): thinking that the sides must be perpendicular to the planes.
- **Remember:** A longer side can lean, a shorter one cannot reach.

</details>

---

<a id="ja7"></a>
### JA7 · Walk, hit, turn, hit

`JEE Advanced 2024 · Paper 2` · one or more correct · ★★☆

![JA7 Walk, hit, turn, hit](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A line from $P(1,3,2)$ parallel to $\frac{x-2}1=\frac{y-4}2=\frac{z-6}1$ meets the plane $L_1:x-y+3z=6$ at $Q$. The line through $Q$ perpendicular to $L_1$ meets the plane $L_2:2x-y+z=-4$ at $R$. Which are true?

- **(A)** $PQ=\sqrt6$
- **(B)** $R=(1,6,3)$
- **(C)** The centroid of $PQR$ is $\big(\frac43,\frac{14}3,\frac53\big)$
- **(D)** The perimeter of $PQR$ is $\sqrt2+\sqrt6+\sqrt{11}$

**What it tests:** Two walks.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Start plus steps, put into the plane. Then a new direction: the normal of the first plane.

**2. What do the words tell me?**

- perpendicular to the plane → direction $(1,-1,3)$

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Find $Q$, find $R$, then read.**

**4. Which concept, and why?**

- walk on a line: Every point is start $+\thinspace t\cdot$ direction.
- plane: $\vec n\cdot\vec r=c$. The arrow $\vec n$ is perpendicular to it. Distance of a point: put in, divide by $\lvert\vec n\rvert$.

📖 **Not clear yet? Read:** [Lesson 9: Through the plane](./00-learn.md#9-through-the-plane)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Find $Q$, find $R$, then read.**

**Step 1.** $(1+t,3+2t,2+t)$ in $L_1$:

$$\underbrace{4+2t}_{\text{left side}}=6\ \Rightarrow\ t=1,\ Q=(2,5,3),\ PQ=\sqrt6$$

(A) yes.

**Step 2.** $(2+s,5-s,3+3s)$ in $L_2$: $2+6s=-4$, $s=-1$: $R=(1,6,0)$. (B) no.

**Step 3.** (C) centroid $\big(\frac43,\frac{14}3,\frac53\big)$: yes.

**Step 4.** (D) $QR=\sqrt{11}$, $PR=\sqrt{0+9+4}=\sqrt{13}$, not $\sqrt2$: no.

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** $R$ in $L_2$: $2-6+0=-4$ ✓.

**🩺 Postmortem**

- **Where students slip:** (B): the last coordinate looks right for $Q$.
- **Remember:** Test each point once in its plane.

</details>

---

<a id="ja8"></a>
### JA8 · Cut of two planes

`JEE Advanced 2025 · Paper 1` · one or more correct · ★★☆

![JA8 Cut of two planes](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$L_1$ is the intersection of $2x+3y+z=4$ and $x+2y+z=5$. $L_2$ passes through $P(2,-1,3)$ parallel to $L_1$ and meets the plane $M:2x+y-2z=6$ at $Q$. $R$ is the foot of the perpendicular from $P$ to $M$. Which are true?

- **(A)** $PQ=9\sqrt3$
- **(B)** $QR=15$
- **(C)** The area of $PQR$ is $\frac32\sqrt{234}$
- **(D)** The acute angle between $PQ$ and $PR$ is $\cos^{-1}\frac1{2\sqrt3}$

**What it tests:** A right triangle $PRQ$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** You need only two lengths: $PQ$ by walking, $PR$ as the distance from the plane. The right angle at $R$ gives the rest.

**2. What do the words tell me?**

- intersection of two planes → direction: cross product of the normals

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Direction, $PQ$, $PR$, then Pythagoras.**

**4. Which concept, and why?**

- two planes: the common line is perpendicular to both normals.
- plane: $\vec n\cdot\vec r=c$. The arrow $\vec n$ is perpendicular to it. Distance of a point: put in, divide by $\lvert\vec n\rvert$.

📖 **Not clear yet? Read:** [Lesson 10: Two planes, one line, many planes](./00-learn.md#10-two-planes-one-line-many-planes) · [Lesson 9: Through the plane](./00-learn.md#9-through-the-plane) · [Lesson 8: Distance and mirror](./00-learn.md#8-distance-and-mirror)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Direction, $PQ$, $PR$, then Pythagoras.**

**Step 1.** Direction: $(2,3,1)\times(1,2,1)=(1,-1,1)$.

**Step 2.** Put $(2+t,-1-t,3+t)$ into $M$: $-3-t=6$, $t=-9$. $PQ=9\sqrt3$: (A) yes.

**Step 3.** 

$$PR=\frac{\lvert4-1-6-6\rvert}3=3,\qquad QR=\sqrt{\underbrace{243}_{\text{PQ squared}}-9}=\sqrt{234}$$

(B) no. (C) $\frac12\cdot3\sqrt{234}$: yes.

**Step 4.** (D) $\cos=\frac3{9\sqrt3}=\frac1{3\sqrt3}$: no.

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** The paper prints A, C ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating the coordinates of $Q$ and $R$.
- **Remember:** Point, foot, hit point: a right triangle.

</details>

---

<a id="ja9"></a>
### JA9 · A plane from a line and a right angle

`JEE Advanced 2026 · Paper 1` · one or more correct · ★★☆

![JA9 A plane from a line and a right angle](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

The plane $P$ contains the line $\frac{x-1}2=\frac{y-3}3=\frac{z+2}1$ and is perpendicular to the plane $x+2y+3z=4$. $P_1$ is parallel to $P$ through $(4,2,2)$. Which are true?

- **(A)** $P$ has the equation $7x-5y+z=-10$
- **(B)** The distance between $P$ and $P_1$ is $30$
- **(C)** The distance of $P$ from the origin is $2\sqrt3$
- **(D)** The acute angle between $P$ and $2x+2y+z=3$ is $\cos^{-1}\frac1{3\sqrt3}$

**What it tests:** The normal is perpendicular to two known arrows.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** It is perpendicular to the direction of the line, and to the normal of the other plane. So a cross product gives it. After that only short formulas.

**2. What do the words tell me?**

- contains a line → normal $\perp$ direction, and one point
- perpendicular planes → normals are perpendicular

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Normal by cross product, then put in points.**

**4. Which concept, and why?**

- plane: $\vec n\cdot\vec r=c$. The arrow $\vec n$ is perpendicular to it. Distance of a point: put in, divide by $\lvert\vec n\rvert$.
- angle of planes: angle of their normals

📖 **Not clear yet? Read:** [Lesson 6: A plane and its arrow](./00-learn.md#6-a-plane-and-its-arrow) · [Lesson 7: Leaning](./00-learn.md#7-leaning)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Normal by cross product, then put in points.**

**Step 1.** 

$$(2,3,1)\times(1,2,3)=(\underbrace{9-2}_{\text{= 7}},\underbrace{1-6}_{\text{= -5}},\underbrace{4-3}_{\text{= 1}}),\quad7-15-2=-10$$

(A) yes.

**Step 2.** $P_1$: $28-10+2=20$. Distance $\frac{30}{\sqrt{75}}=2\sqrt3$: (B) no. Origin: $\frac{10}{\sqrt{75}}=\frac2{\sqrt3}$: (C) no.

**Step 3.** (D)

$$\frac{\underbrace{14-10+1}_{\text{dot product}}}{5\sqrt3\cdot3}=\frac1{3\sqrt3}:\ \text{yes}$$

**✅ Answer.** (A), (D)

**🔍 Does it make sense?** $14-15+1=0$ and $7-10+3=0$ ✓. The paper prints A, D.

**🩺 Postmortem**

- **Where students slip:** (B): forgetting to divide by $\sqrt{75}$.
- **Remember:** (B) and (C) exchange values: read which distance is asked.

</details>

---

<a id="ja10"></a>
### JA10 · The heights of a triangle in space

`JEE Advanced 2026 · Paper 2` · one or more correct · ★★★

![JA10 The heights of a triangle in space](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$L$ is the line through $P(1,2,-1)$ and $Q(2,3,1)$. $S$ is the foot of the perpendicular from $R(4,-1,5)$ to $L$. A line through $R$ meets $L$ at $T$ such that $S$ divides $PT$ internally with $PS:ST=1:2$. Which are true for the triangle $PRT$?

- **(A)** The orthocentre is $\big(\frac{23}5,-4,\frac{31}5\big)$
- **(B)** The orthocentre is $(4,3,5)$
- **(C)** The area is $6\sqrt5$
- **(D)** The area is $18\sqrt5$

**What it tests:** Use steps on $L$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** On $L$ let $P$ have the number $0$. The foot has a number, $T$ has three times this number. The area is half of $PT$ times $RS$. The orthocentre lies on $RS$.

**2. What do the words tell me?**

- $PS:ST=1:2$ → $PT=3\thinspace PS$
- orthocentre → crossing of two heights

**3. What do I want, and what is equal to what?**

- I want: Check four statements.
- **My strategy:** **Foot, $T$, area. Then a second height.**

**4. Which concept, and why?**

- foot: $t=\frac{(\vec p-\vec a)\cdot\vec d}{d^2}$: start $\vec a$, direction $\vec d$, point $\vec p$. The foot is $\vec a+t\vec d$.
- second height: from $P$, perpendicular to $RT$.

📖 **Not clear yet? Read:** [Lesson 11: The feet and the halves](./00-learn.md#11-the-feet-and-the-halves) · [Lesson 4: The way to a line](./00-learn.md#4-the-way-to-a-line)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Foot, $T$, area. Then a second height.**

**Step 1.** Foot:

$$t=\frac{(3,-3,6)\cdot(1,1,2)}6=\frac{\underbrace{12}_{\text{3 - 3 + 12}}}6=2\ \Rightarrow\ S=(3,4,3),\ T:\ t=6,\ (7,8,11)$$

**Step 2.** Area:

$$\tfrac12\cdot\underbrace{6\sqrt6}_{\text{PT}}\cdot\underbrace{\sqrt{30}}_{\text{RS}}=3\sqrt{180}=18\sqrt5$$

(D) yes, (C) no.

**Step 3.** Orthocentre $H=R+s(-1,5,-2)$, $\vec{RT}\parallel(1,3,2)$:

$$(3-s,-3+5s,6-2s)\cdot(1,3,2)=6+10s=0\ \Rightarrow\ s=-\tfrac35$$

**Step 4.** $H=\big(\frac{23}5,-4,\frac{31}5\big)$: (A) yes, (B) no.

**✅ Answer.** (A), (D)

**🔍 Does it make sense?** The paper prints A, D ✓. $S$ is on $RS$, but $H$ lies beyond $R$: the angle at $R$ is obtuse.

**🩺 Postmortem**

- **Where students slip:** Reading the ratio the other way round.
- **Remember:** Points on one line: work with their numbers.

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
