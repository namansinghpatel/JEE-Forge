# Conic Sections — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Farthest point of a circle · [JM2](#jm2) Touching one axis, cutting the other · [JM3](#jm3) A right angle at the vertex · [JM4](#jm4) Divide a focal chord · [JM5](#jm5) Slope from the directrix · [JM6](#jm6) Two distances from the foci · [JM7](#jm7) Circles inside a circle · [JM8](#jm8) A hyperbola shares the foci · [JM9](#jm9) Equilateral in a hyperbola · [JM10](#jm10) Focus and eccentricity give all

**🟥 JEE Advanced** — [JA1](#ja1) A circle through the centre · [JA2](#ja2) Tangent through a special point · [JA3](#ja3) A point on the directrix · [JA4](#ja4) Mirror property in numbers · [JA5](#ja5) A ring of coins · [JA6](#ja6) Common tangents make a trapezium · [JA7](#ja7) Two tangents from outside · [JA8](#ja8) Remove the parameter · [JA9](#ja9) Four curves, four points · [JA10](#ja10) Ellipse, hyperbola and a parabola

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
| touches a line | distance from the centre $=r$ |
| greatest, least distance from a circle | $d\pm r$ |
| chord of a circle | $r$, $d$, half chord |
| focal chord | $t_1t_2=-1$ |
| right angle at the vertex | $t_1t_2=-4$ |
| point on the directrix | perpendicular tangents, focal chord |
| common tangent | equate the conditions for $c$ |
| constant sum (difference) of distances | ellipse (hyperbola) |

Ask first: is there a **special place** (focus, directrix, axis, centre)? It replaces a page of algebra.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Farthest point of a circle

`JEE Main 2026 · 5 April, Shift 1` · single correct · ★☆☆

![JM1 Farthest point of a circle](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

$P$ moves on the circle $x^2+y^2-6x-8y+21=0$. The greatest distance of $P$ from the vertex of the parabola $x^2+6x+y+13=0$ is

- **(A)** $8$
- **(B)** $10$
- **(C)** $12$
- **(D)** $9$

**What it tests:** Centre distance plus radius.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Read centre and radius, read the vertex. The farthest point lies behind the centre.

**2. What do the words tell me?**

- vertex → complete the square
- greatest distance → $d+r$

**3. What do I want, and what is equal to what?**

- I want: Greatest distance.
- **My strategy:** **Complete squares, twice.**

**4. Which concept, and why?**

- circle: $x^2+y^2+2gx+2fy+c=0$: centre $(-g,-f)$, $r^2=g^2+f^2-c$.

📖 **Not clear yet? Read:** [Lesson 2: The circle: Pythagoras, always](./00-learn.md#2-the-circle-pythagoras-always) · [Lesson 3: Circle and line: only d counts](./00-learn.md#3-circle-and-line-only-d-counts)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Complete squares, twice.**

**Step 1.** Circle: centre $(3,4)$, $r^2=9+16-21=4$. Parabola:

$$y=-(\underbrace{x+3}_{\text{zero at -3}})^2-4\ \Rightarrow\ (-3,-4)$$

**Step 2.** Distance:

$$\underbrace{\sqrt{6^2+8^2}}_{\text{centre}}+\underbrace{2}_{\text{radius}}=12$$

**✅ Answer.** (C) $12$

**🔍 Does it make sense?** The least distance would be $8$, option (A) ✓.

**🩺 Postmortem**

- **Where students slip:** Sign slip in the vertex.
- **Remember:** Point and circle: $d\pm r$.

</details>

---

<a id="jm2"></a>
### JM2 · Touching one axis, cutting the other

`JEE Main 2026 · 6 April, Shift 2` · single correct · ★★☆

![JM2 Touching one axis, cutting the other](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

The circle $C$ has its centre in the first quadrant, touches the $x$-axis at a distance of $3$ from the origin and cuts a chord of length $6\sqrt3$ from the $y$-axis. The length of its chord on $x-y=3$ is

- **(A)** $8$
- **(B)** $6$
- **(C)** $6\sqrt2$
- **(D)** $8\sqrt2$

**What it tests:** Two chords, one formula.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Touching at $(3,0)$: the centre is $(3,r)$. The chord on the $y$-axis has the distance $3$ from the centre: this gives $r$.

**2. What do the words tell me?**

- touches the $x$-axis → centre height $=r$
- intercept on the $y$-axis → chord with $d=3$

**3. What do I want, and what is equal to what?**

- I want: Chord length.
- **My strategy:** **$r$ from the first chord, then the second chord.**

**4. Which concept, and why?**

- chord: Length $2\sqrt{r^2-d^2}$, $d$ = distance of the line from the centre.

📖 **Not clear yet? Read:** [Lesson 3: Circle and line: only d counts](./00-learn.md#3-circle-and-line-only-d-counts)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **$r$ from the first chord, then the second chord.**

**Step 1.** Radius:

$$r^2=\underbrace{3^2}_{\text{distance}}+\underbrace{(3\sqrt3)^2}_{\text{half chord}}=36\ \Rightarrow\ \text{centre }(3,6)$$

**Step 2.** Second:

$$d=\frac{|3-6-3|}{\sqrt2}=3\sqrt2,\qquad 2\sqrt{36-18}=6\sqrt2$$

**✅ Answer.** (C) $6\sqrt2$

**🔍 Does it make sense?** $d\lt r$: $4.2\lt6$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the full chord instead of the half.
- **Remember:** Every chord: right triangle with $r$, $d$, half chord.

</details>

---

<a id="jm3"></a>
### JM3 · A right angle at the vertex

`JEE Main 2026 · 22 January, Shift 1` · single correct · ★☆☆

![JM3 A right angle at the vertex](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

The chord from $P_1(x_1,y_1)$ to $P_2(x_2,y_2)$ of $y^2=12x$ subtends a right angle at the vertex. Then $x_1x_2-y_1y_2$ is

- **(A)** $280$
- **(B)** $288$
- **(C)** $292$
- **(D)** $284$

**What it tests:** Use t.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** With $(3t^2,6t)$ the slopes from the vertex are $\frac2t$. Right angle: product of the slopes $-1$.

**2. What do the words tell me?**

- right angle at the vertex → $\frac2{t_1}\cdot\frac2{t_2}=-1$

**3. What do I want, and what is equal to what?**

- I want: $x_1x_2-y_1y_2$.
- **My strategy:** **$t_1t_2=-4$, then insert.**

**4. Which concept, and why?**

- parabola with $t$: $y^2=4ax$: point $(at^2,2at)$. Ends of a focal chord: $t_1t_2=-1$.

📖 **Not clear yet? Read:** [Lesson 5: The parabola: equally far](./00-learn.md#5-the-parabola-equally-far) · [Lesson 13: Mirrors and chords through the focus](./00-learn.md#13-mirrors-and-chords-through-the-focus)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **$t_1t_2=-4$, then insert.**

**Step 1.** Insert:

$$\underbrace{9(t_1t_2)^2}_{\text{x1 x2}}-\underbrace{36\thinspace t_1t_2}_{\text{y1 y2}}=144+144=288$$

**✅ Answer.** (B) $288$

**🔍 Does it make sense?** Right angle means $x_1x_2+y_1y_2=0$: $144-144=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Mixing with the focal chord: there $t_1t_2=-1$.
- **Remember:** Vertex $90^\circ$: $t_1t_2=-4$. Focal chord: $t_1t_2=-1$.

</details>

---

<a id="jm4"></a>
### JM4 · Divide a focal chord

`JEE Main 2026 · 21 January, Shift 2` · single correct · ★★☆

![JM4 Divide a focal chord](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

One end of a focal chord of $y^2=16x$ is $(16,16)$. $P(\alpha,\beta)$ divides the chord internally in the ratio $5:2$. The minimum of $\alpha+\beta$ is

- **(A)** $5$
- **(B)** $7$
- **(C)** $22$
- **(D)** $16$

**What it tests:** The other end, then two divisions.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The ratio $5:2$ can be counted from either end. So there are two points. The word minimum tells you to compare.

**2. What do the words tell me?**

- focal chord → $t_1t_2=-1$
- minimum value → two possible points

**3. What do I want, and what is equal to what?**

- I want: Smaller $\alpha+\beta$.
- **My strategy:** **Other end with $t=-\frac12$. Then both divisions.**

**4. Which concept, and why?**

- parabola with $t$: $y^2=4ax$: point $(at^2,2at)$. Ends of a focal chord: $t_1t_2=-1$.
- division: Weights cross over.

📖 **Not clear yet? Read:** [Lesson 5: The parabola: equally far](./00-learn.md#5-the-parabola-equally-far) · [Lesson 13: Mirrors and chords through the focus](./00-learn.md#13-mirrors-and-chords-through-the-focus)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Other end with $t=-\frac12$. Then both divisions.**

**Step 1.** Ends:

$$\underbrace{(16,16)}_{\text{t = 2}},\qquad\underbrace{(1,-4)}_{\text{t = -1/2}}$$

**Step 2.** Sums of the coordinates: $32$ and $-3$.

$$\underbrace{\tfrac{5\cdot(-3)+2\cdot32}7=7}_{\text{near the lower end}}\qquad\underbrace{\tfrac{5\cdot32+2\cdot(-3)}7=22}_{\text{near the upper end}}$$

**✅ Answer.** (B) $7$

**🔍 Does it make sense?** (C) $22$ is the other case ✓.

**🩺 Postmortem**

- **Where students slip:** Counting the ratio only from the given end.
- **Remember:** Sum of coordinates can be divided directly.

</details>

---

<a id="jm5"></a>
### JM5 · Slope from the directrix

`JEE Main 2026 · 5 April, Shift 2` · single correct · ★★☆

![JM5 Slope from the directrix](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

The directrix of $y^2=8x$ cuts the $x$-axis in $A$. $B(\alpha,\beta)$, $\alpha\gt1$, lies on the parabola, and $AB$ has the slope $\frac35$. $BC$ is a focal chord. Six times the area of $ABC$ is

- **(A)** $80$
- **(B)** $160$
- **(C)** $174$
- **(D)** $192$

**What it tests:** Find t, then C is free.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** $A$ is $(-2,0)$. The slope condition gives two values of $t$. The hint $\alpha\gt1$ takes one of them.

**2. What do the words tell me?**

- directrix → $x=-2$
- $\alpha\gt1$ → chooses $t$

**3. What do I want, and what is equal to what?**

- I want: $6\cdot$ area.
- **My strategy:** **$t$ of $B$, $-\frac1t$ for $C$, area with the focal axis.**

**4. Which concept, and why?**

- parabola with $t$: $y^2=4ax$: point $(at^2,2at)$. Ends of a focal chord: $t_1t_2=-1$.

📖 **Not clear yet? Read:** [Lesson 5: The parabola: equally far](./00-learn.md#5-the-parabola-equally-far) · [Lesson 13: Mirrors and chords through the focus](./00-learn.md#13-mirrors-and-chords-through-the-focus)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **$t$ of $B$, $-\frac1t$ for $C$, area with the focal axis.**

**Step 1.** Slope:

$$\frac{4t}{2t^2+2}=\frac35\ \Rightarrow\ 3t^2-10t+3=0\ \Rightarrow\ t=\underbrace{3}_{\text{x = 18}},\ \underbrace{\tfrac13}_{\text{x = 2/9: out}}$$

**Step 2.** $B(18,12)$, $C(\frac29,-\frac43)$. Base $AS=4$ on the axis:

$$\text{area}=\tfrac12\cdot\underbrace{4}_{\text{A to focus}}\cdot\underbrace{\big(12+\tfrac43\big)}_{\text{heights of B and C}}=\tfrac{80}3\ \Rightarrow\ 160$$

**✅ Answer.** (B) $160$

**🔍 Does it make sense?** The two values of $t$ are reciprocals: $B$ and the mirror image of $C$ ✓.

**🩺 Postmortem**

- **Where students slip:** Area with three coordinate pairs: possible, but longer.
- **Remember:** Focal chord: split the triangle along the axis.

</details>

---

<a id="jm6"></a>
### JM6 · Two distances from the foci

`JEE Main 2026 · 22 January, Shift 2` · single correct · ★★☆

![JM6 Two distances from the foci](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

$S,S^\prime$ are the foci of $\frac{x^2}{25}+\frac{y^2}9=1$. $P(\alpha,\beta)$ lies on it in the first quadrant with $(SP)^2+(S^\prime P)^2-SP\cdot S^\prime P=37$. Then $\alpha^2+\beta^2$ is

- **(A)** $13$
- **(B)** $15$
- **(C)** $11$
- **(D)** $17$

**What it tests:** The sum is known.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** $SP+S^\prime P=10$. With this the condition gives the product, and then both distances.

**2. What do the words tell me?**

- foci → sum $=2a=10$
- $p^2+q^2-pq$ → $(p+q)^2-3pq$

**3. What do I want, and what is equal to what?**

- I want: $\alpha^2+\beta^2$.
- **My strategy:** **Product, distances, then $\alpha$ from $SP=a-e\alpha$.**

**4. Which concept, and why?**

- ellipse: $SP+S^\prime P=2a$, $c=ae$, $b^2=a^2-c^2$.

📖 **Not clear yet? Read:** [Lesson 7: The ellipse: a string and two pins](./00-learn.md#7-the-ellipse-a-string-and-two-pins)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Product, distances, then $\alpha$ from $SP=a-e\alpha$.**

**Step 1.** Product:

$$\underbrace{100}_{\text{sum squared}}-3pq=37\ \Rightarrow\ pq=21\ \Rightarrow\ 3\text{ and }7$$

**Step 2.** $5-\frac45\alpha=3$ gives $\alpha=\frac52$.

$$\beta^2=9\Big(1-\tfrac14\Big)=\tfrac{27}4,\qquad\alpha^2+\beta^2=\tfrac{25+27}4=13$$

**✅ Answer.** (A) $13$

**🔍 Does it make sense?** Median formula: $3^2+7^2=2(13+16)=58$ ✓.

**🩺 Postmortem**

- **Where students slip:** Setting up two square roots.
- **Remember:** Median: $SP^2+S^\prime P^2=2(OP^2+c^2)$.

</details>

---

<a id="jm7"></a>
### JM7 · Circles inside a circle

`JEE Main 2026 · 2 April, Shift 2` · numerical value · ★★★

![JM7 Circles inside a circle](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

$A$ is $(3,0)$. Circles with the variable diameter $AB$ touch $x^2+y^2=36$ from inside. $C$ is the locus of $B$, with eccentricity $e$. Find $72e^2$.

**What it tests:** A sum of two distances.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Let $M$ be the centre of the small circle. $OM=6-MA$. Double the picture from $A$: twice $OM$ is the distance of $B$ from $(-3,0)$.

**2. What do the words tell me?**

- touches from inside → centre distance $=6-$ radius
- locus → look for a constant sum

**3. What do I want, and what is equal to what?**

- I want: $72e^2$.
- **My strategy:** **$2OM+2MA=12$ is a string around two pins.**

**4. Which concept, and why?**

- ellipse: $SP+S^\prime P=2a$, $c=ae$, $b^2=a^2-c^2$.
- middle line: $M$ middle of $AB$, $O$ middle of $AA^\prime$: $A^\prime B=2\thinspace OM$.

📖 **Not clear yet? Read:** [Lesson 4: Two circles](./00-learn.md#4-two-circles) · [Lesson 7: The ellipse: a string and two pins](./00-learn.md#7-the-ellipse-a-string-and-two-pins)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **$2OM+2MA=12$ is a string around two pins.**

**Step 1.** String:

$$\underbrace{A^\prime B}_{\text{2 OM}}+\underbrace{AB}_{\text{2 MA}}=12\ \Rightarrow\ a=6,\ c=3,\ e=\tfrac12$$

**Step 2.** $72e^2=18$

**✅ Answer.** $18$

**🔍 Does it make sense?** $A$ and $A^\prime$ are the foci ✓.

**🩺 Postmortem**

- **Where students slip:** Coordinates for $B$ and two square roots.
- **Remember:** Constant sum of distances: ellipse.

</details>

---

<a id="jm8"></a>
### JM8 · A hyperbola shares the foci

`JEE Main 2026 · 21 January, Shift 1` · single correct · ★☆☆

![JM8 A hyperbola shares the foci](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A hyperbola has the same foci as $\frac{x^2}{36}+\frac{y^2}{16}=1$ and the eccentricity $5$. The length of its latus rectum is

- **(A)** $\frac{96}{\sqrt5}$
- **(B)** $24\sqrt5$
- **(C)** $12$
- **(D)** $16$

**What it tests:** c goes from one to the other.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Only $c$ is common. For the ellipse subtract, for the hyperbola the roles change.

**2. What do the words tell me?**

- same foci → same $c$
- eccentricity $5$ → $a=\frac c5$

**3. What do I want, and what is equal to what?**

- I want: $\frac{2b^2}a$.
- **My strategy:** **$c^2$ from the ellipse, then $a$, then $b^2$.**

**4. Which concept, and why?**

- hyperbola: $|SP-S^\prime P|=2a$, $c=ae$, $b^2=c^2-a^2$, latus rectum $\frac{2b^2}a$.

📖 **Not clear yet? Read:** [Lesson 9: The hyperbola: a constant difference](./00-learn.md#9-the-hyperbola-a-constant-difference) · [Lesson 7: The ellipse: a string and two pins](./00-learn.md#7-the-ellipse-a-string-and-two-pins)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **$c^2$ from the ellipse, then $a$, then $b^2$.**

**Step 1.** Values:

$$c^2=\underbrace{36-16}_{\text{ellipse}}=20,\quad a^2=\tfrac{20}{25}=\tfrac45,\quad b^2=\underbrace{20-\tfrac45}_{\text{hyperbola}}=\tfrac{96}5$$

**Step 2.** Length:

$$\frac{2b^2}a=\frac{192}5\cdot\frac{\sqrt5}2=\frac{96}{\sqrt5}$$

**✅ Answer.** (A) $\frac{96}{\sqrt5}$

**🔍 Does it make sense?** $e=5$ is very open: a long latus rectum is right ✓.

**🩺 Postmortem**

- **Where students slip:** Using $b^2=a^2-c^2$ for the hyperbola.
- **Remember:** Ellipse: $a$ is the largest. Hyperbola: $c$ is the largest.

</details>

---

<a id="jm9"></a>
### JM9 · Equilateral in a hyperbola

`JEE Main 2026 · 23 January, Shift 2` · single correct · ★★☆

![JM9 Equilateral in a hyperbola](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

$PQ$ is a chord of $\frac{x^2}4-\frac{y^2}{b^2}=1$, perpendicular to the $x$-axis, and $OPQ$ is equilateral ($O$ centre). The eccentricity is $\sqrt3$. The area of $OPQ$ is

- **(A)** $2\sqrt3$
- **(B)** $\frac{11}5$
- **(C)** $\frac{8\sqrt3}5$
- **(D)** $\frac95$

**What it tests:** Thirty degrees above the axis.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The axis halves the angle at $O$. So $P$ lies on the line with $30^\circ$: $y=\frac x{\sqrt3}$.

**2. What do the words tell me?**

- equilateral, symmetric → $P$ at $30^\circ$
- $e=\sqrt3$ → $b^2=a^2(e^2-1)=8$

**3. What do I want, and what is equal to what?**

- I want: Area.
- **My strategy:** **Insert $y=\frac x{\sqrt3}$.**

**4. Which concept, and why?**

- hyperbola: $|SP-S^\prime P|=2a$, $c=ae$, $b^2=c^2-a^2$, latus rectum $\frac{2b^2}a$.

📖 **Not clear yet? Read:** [Lesson 9: The hyperbola: a constant difference](./00-learn.md#9-the-hyperbola-a-constant-difference)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Insert $y=\frac x{\sqrt3}$.**

**Step 1.** Insert:

$$\frac{x^2}4-\underbrace{\frac{x^2}{24}}_{\text{y squared over 8}}=1\ \Rightarrow\ x^2=\frac{24}5$$

**Step 2.** Area:

$$x\cdot y=\frac{x^2}{\sqrt3}=\frac{24}{5\sqrt3}=\frac{8\sqrt3}5$$

**✅ Answer.** (C) $\frac{8\sqrt3}5$

**🔍 Does it make sense?** Asymptote slope $\sqrt2\gt\frac1{\sqrt3}$: the line meets the curve ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $60^\circ$ for $P$.
- **Remember:** Symmetric to the axis: halve the angle.

</details>

---

<a id="jm10"></a>
### JM10 · Focus and eccentricity give all

`JEE Main 2026 · 5 April, Shift 1` · single correct · ★☆☆

![JM10 Focus and eccentricity give all](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A focus of $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ is $S(4,0)$, the eccentricity is $\frac45$. $P(3,\alpha)$ lies on the ellipse, $O$ is the origin. The area of $POS$ is

- **(A)** $\frac{12}5$
- **(B)** $\frac{14}5$
- **(C)** $\frac{24}5$
- **(D)** $\frac{48}5$

**What it tests:** Base on the axis.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** $a$, $b$, height of $P$, done.

**2. What do the words tell me?**

- $S(4,0)$ → $c=4$, base $OS=4$
- $e=\frac45$ → $a=5$

**3. What do I want, and what is equal to what?**

- I want: Area.
- **My strategy:** **$a=5$, $b=3$, then the height at $x=3$.**

**4. Which concept, and why?**

- ellipse: $SP+S^\prime P=2a$, $c=ae$, $b^2=a^2-c^2$.

📖 **Not clear yet? Read:** [Lesson 7: The ellipse: a string and two pins](./00-learn.md#7-the-ellipse-a-string-and-two-pins)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **$a=5$, $b=3$, then the height at $x=3$.**

**Step 1.** Height:

$$\alpha^2=9\Big(1-\underbrace{\tfrac9{25}}_{\text{x = 3}}\Big)\ \Rightarrow\ |\alpha|=\tfrac{12}5$$

**Step 2.** Area:

$$\tfrac12\cdot4\cdot\tfrac{12}5=\tfrac{24}5$$

**✅ Answer.** (C) $\frac{24}5$

**🔍 Does it make sense?** $3,4,5$ everywhere ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $\frac12\cdot8$: the base is $OS$, not $SS^\prime$.
- **Remember:** $c=ae$ first.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · A circle through the centre

`JEE Advanced 2020 · Paper 2` · numerical value · ★★★

![JA1 A circle through the centre](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

$O$ is the centre of $x^2+y^2=r^2$, $r\gt\frac{\sqrt5}2$. $PQ$ is a chord on the line $2x+4y=5$. The centre of the circumcircle of the triangle $OPQ$ lies on $x+2y=4$. Find $r$.

**What it tests:** Everything stands on one line.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Both lines are parallel. By symmetry the circumcentre lies on the perpendicular from $O$ to the chord, direction $(1,2)$. So it is fixed.

**2. What do the words tell me?**

- circumcentre of $OPQ$ → on the perpendicular bisector of $PQ$, which passes $O$
- $P$, $Q$ on both circles → the common chord

**3. What do I want, and what is equal to what?**

- I want: $r$.
- **My strategy:** **Circumcentre, its circle, common chord with $x^2+y^2=r^2$.**

**4. Which concept, and why?**

- common chord: Subtract the two circle equations.

📖 **Not clear yet? Read:** [Lesson 4: Two circles](./00-learn.md#4-two-circles) · [Lesson 12: Families of circles](./00-learn.md#12-families-of-circles) · [Lesson 3: Circle and line: only d counts](./00-learn.md#3-circle-and-line-only-d-counts)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Circumcentre, its circle, common chord with $x^2+y^2=r^2$.**

**Step 1.** Centre $(t,2t)$ on $x+2y=4$: $t=\frac45$. Circle through $O$:

$$x^2+y^2-\underbrace{\tfrac85}_{\text{2t}}x-\underbrace{\tfrac{16}5}_{\text{4t}}y=0$$

**Step 2.** Common chord: $\frac85x+\frac{16}5y=r^2$. Compare with $2x+4y=5$ times $\frac45$:

$$r^2=\underbrace{5\cdot\tfrac45}_{\text{same line}}=4\ \Rightarrow\ r=2$$

**✅ Answer.** $2$

**🔍 Does it make sense?** $r\gt\frac{\sqrt5}2=1.12$: the line really cuts ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating $P$ and $Q$.
- **Remember:** Two circles: subtract, get the chord.

</details>

---

<a id="ja2"></a>
### JA2 · Tangent through a special point

`JEE Advanced 2020 · Paper 2` · one or more correct · ★★★

![JA2 Tangent through a special point](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

$a\gt1$, $0\lt b\lt a$. $P$ in the first quadrant lies on $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$. The tangent at $P$ passes through $(1,0)$, the normal at $P$ cuts equal intercepts on the axes. $\Delta$ is the area of the triangle formed by the tangent, the normal and the $x$-axis, $e$ the eccentricity. Which are true?

- **(A)** $1\lt e\lt\sqrt2$
- **(B)** $\sqrt2\lt e\lt2$
- **(C)** $\Delta=a^4$
- **(D)** $\Delta=b^4$

**What it tests:** Two hints for P.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** Point on the tangent gives $x_1$. Equal intercepts mean slope $-1$ for the normal, so the tangent has slope $1$: this gives $y_1$.

**2. What do the words tell me?**

- tangent through $(1,0)$ → $\frac{x_1}{a^2}=1$
- equal intercepts → normal slope $-1$

**3. What do I want, and what is equal to what?**

- I want: $e$ and $\Delta$.
- **My strategy:** **$P=(a^2,b^2)$. Then insert into the curve.**

**4. Which concept, and why?**

- T: Tangent at $P$: $\frac{xx_1}{a^2}-\frac{yy_1}{b^2}=1$.

📖 **Not clear yet? Read:** [Lesson 10: Tangents of the hyperbola, and xy = c²](./00-learn.md#10-tangents-of-the-hyperbola-and-xy--c²) · [Lesson 11: One recipe for all: T and S₁](./00-learn.md#11-one-recipe-for-all-t-and-s₁)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **$P=(a^2,b^2)$. Then insert into the curve.**

**Step 1.** Slope $1$:

$$\underbrace{\frac{b^2x_1}{a^2y_1}}_{\text{slope of the tangent}}=1\ \Rightarrow\ y_1=b^2,\quad P=(a^2,b^2)\ \Rightarrow\ a^2-b^2=1$$

**Step 2.** Eccentricity:

$$e^2=1+\underbrace{\tfrac{b^2}{a^2}}_{\text{below 1}}\ \Rightarrow\ 1\lt e\lt\sqrt2:\ \text{(A) true}$$

**Step 3.** Area: base from $1$ to $a^2+b^2$, that is $2b^2$, height $b^2$:

$$\Delta=\tfrac12\cdot2b^2\cdot b^2=b^4:\ \text{(D) true}$$

**✅ Answer.** (A), (D)

**🔍 Does it make sense?** Slopes $1$ and $-1$: a right isosceles triangle, base twice the height ✓.

**🩺 Postmortem**

- **Where students slip:** Missing the equal sign: equal intercepts with a positive sum give slope $-1$, not $1$.
- **Remember:** Equal intercepts: slope $-1$.

</details>

---

<a id="ja3"></a>
### JA3 · A point on the directrix

`JEE Advanced 2021 · Paper 2` · one or more correct · ★★☆

![JA3 A point on the directrix](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

$E$ is the parabola $y^2=8x$ with focus $F$. $P=(-2,4)$. $PQ$ and $PQ^\prime$ are tangents to $E$ at $Q$ and $Q^\prime$. Which are true?

- **(A)** Triangle $PFQ$ is right-angled.
- **(B)** Triangle $QPQ^\prime$ is right-angled.
- **(C)** The distance $PF$ is $5\sqrt2$.
- **(D)** $F$ lies on the line $QQ^\prime$.

**What it tests:** Where does P stand?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The directrix is $x=-2$. So $P$ stands on it. For such points three facts are known at once.

**2. What do the words tell me?**

- $P$ on the directrix → tangents are perpendicular, chord of contact passes the focus

**3. What do I want, and what is equal to what?**

- I want: True statements.
- **My strategy:** **Recognise the directrix. Then use the facts.**

**4. Which concept, and why?**

- point on the directrix: $\angle QPQ^\prime=90^\circ$, $QQ^\prime$ is a focal chord, $PF\perp QQ^\prime$.

📖 **Not clear yet? Read:** [Lesson 6: Tangent and normal of the parabola](./00-learn.md#6-tangent-and-normal-of-the-parabola) · [Lesson 11: One recipe for all: T and S₁](./00-learn.md#11-one-recipe-for-all-t-and-s₁) · [Lesson 13: Mirrors and chords through the focus](./00-learn.md#13-mirrors-and-chords-through-the-focus)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Recognise the directrix. Then use the facts.**

**Step 1.** Facts:

$$\underbrace{PQ\perp PQ^\prime}_{\text{(B) true}}\quad\underbrace{F\in QQ^\prime}_{\text{(D) true}}\quad\underbrace{PF\perp FQ}_{\text{(A) true}}$$

**Step 2.** Distance:

$$PF=\sqrt{\underbrace{4^2}_{\text{x}}+\underbrace{4^2}_{\text{y}}}=4\sqrt2\ne5\sqrt2:\ \text{(C) false}$$

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** Chord of contact: $4y=4(x-2)$, slope $1$; $PF$ has slope $-1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating $Q$ and $Q^\prime$ first.
- **Remember:** Test first: is the point on the directrix?

</details>

---

<a id="ja4"></a>
### JA4 · Mirror property in numbers

`JEE Advanced 2022 · Paper 2` · numerical value · ★★★

![JA4 Mirror property in numbers](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

$\frac{x^2}{100}-\frac{y^2}{64}=1$ has the foci $S$ (right) and $S_1$. $P$ lies on it in the first quadrant, $\angle SPS_1=\alpha\lt\frac\pi2$. The line through $S$ parallel to the tangent at $P$ meets $S_1P$ in $P_1$. $\delta$ is the distance of $P$ from $SP_1$, $\beta=S_1P$. Find the greatest integer $\le\frac{\beta\delta}9\sin\frac\alpha2$.

**What it tests:** The tangent halves the angle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** The tangent at $P$ is the bisector of $\angle SPS_1$. A parallel through $S$ then makes the angle $\frac\alpha2$ with $PS$. So $\delta$ is simply $PS\cdot\sin\frac\alpha2$.

**2. What do the words tell me?**

- tangent at $P$ → bisects $\angle SPS_1$
- $\delta$ → height in the triangle at $P$

**3. What do I want, and what is equal to what?**

- I want: The value.
- **My strategy:** **$\delta=PS\sin\frac\alpha2$. Then the cosine rule in $SPS_1$.**

**4. Which concept, and why?**

- hyperbola: $|SP-S^\prime P|=2a$, $c=ae$, $b^2=c^2-a^2$, latus rectum $\frac{2b^2}a$.
- cosine rule: $1-\cos\alpha=2\sin^2\frac\alpha2$

📖 **Not clear yet? Read:** [Lesson 9: The hyperbola: a constant difference](./00-learn.md#9-the-hyperbola-a-constant-difference) · [Lesson 10: Tangents of the hyperbola, and xy = c²](./00-learn.md#10-tangents-of-the-hyperbola-and-xy--c²) · [Lesson 13: Mirrors and chords through the focus](./00-learn.md#13-mirrors-and-chords-through-the-focus)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **$\delta=PS\sin\frac\alpha2$. Then the cosine rule in $SPS_1$.**

**Step 1.** Product:

$$\beta\delta\sin\tfrac\alpha2=\underbrace{\beta(\beta-20)}_{\text{PS1 times PS}}\sin^2\tfrac\alpha2$$

**Step 2.** Cosine rule:

$$\underbrace{656}_{\text{2c squared, 4 times 164}}=\underbrace{20^2}_{\text{difference squared}}+4\beta(\beta-20)\sin^2\tfrac\alpha2\ \Rightarrow\ \beta(\beta-20)\sin^2\tfrac\alpha2=64$$

**Step 3.** $\frac{64}9=7.1$, greatest integer $7$

**✅ Answer.** $7$

**🔍 Does it make sense?** $64=b^2$: the known product of the focal perpendiculars ✓.

**🩺 Postmortem**

- **Where students slip:** Searching for $P$: it stays free.
- **Remember:** Tangent halves the angle between the focal rays.

</details>

---

<a id="ja5"></a>
### JA5 · A ring of coins

`JEE Advanced 2022 · Paper 2` · one or more correct · ★★★

![JA5 A ring of coins](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A circle $G$ of radius $R$ is surrounded by $n$ equal circles of radius $r$. Each touches $G$ from outside, and each touches its two neighbours. Which are true?

- **(A)** If $n=4$, then $(\sqrt2-1)r\lt R$.
- **(B)** If $n=5$, then $r\lt R$.
- **(C)** If $n=8$, then $(\sqrt2-1)r\lt R$.
- **(D)** If $n=12$, then $\sqrt2(\sqrt3+1)r\gt R$.

**What it tests:** One triangle is enough.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** Join the centre of $G$ with two neighbours: an isosceles triangle with sides $R+r$, base $2r$ and the angle $\frac{2\pi}n$.

**2. What do the words tell me?**

- touch from outside → centre distance $=$ sum of radii
- ring of $n$ → angle $\frac{2\pi}n$

**3. What do I want, and what is equal to what?**

- I want: True statements.
- **My strategy:** **$(R+r)\sin\frac\pi n=r$.**

**4. Which concept, and why?**

- halve the triangle: Half base over side $=\sin$ of the half angle.

📖 **Not clear yet? Read:** [Lesson 4: Two circles](./00-learn.md#4-two-circles) · [Trigonometry, Lesson 7: Twice the angle, half the angle](../08-trigonometry/00-learn.md#7-twice-the-angle-half-the-angle)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **$(R+r)\sin\frac\pi n=r$.**

**Step 1.** Ratio:

$$\frac{R+r}r=\frac1{\sin(\pi/n)}=\underbrace{\sqrt2}_{\text{n = 4}},\ \underbrace{1.70}_{\text{5}},\ \underbrace{2.61}_{\text{8}},\ \underbrace{\sqrt2(\sqrt3+1)}_{\text{12}}$$

**Step 2.** (A) $R=(\sqrt2-1)r$, equal, not smaller: **false**. (B) $R=0.70r$: $r\lt R$ **false**.

**Step 3.** (C) $R=1.61r\gt0.41r$: **true**. (D) $R+r=\sqrt2(\sqrt3+1)r$, so $R$ is smaller: **true**.

**✅ Answer.** (C), (D)

**🔍 Does it make sense?** For $n=6$: $R=r$, the well-known coins ✓.

**🩺 Postmortem**

- **Where students slip:** (A): equality is not $\lt$.
- **Remember:** Ring of circles: $\sin\frac\pi n=\frac r{R+r}$.

</details>

---

<a id="ja6"></a>
### JA6 · Common tangents make a trapezium

`JEE Advanced 2023 · Paper 1` · one or more correct · ★★★

![JA6 Common tangents make a trapezium](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$T_1$ and $T_2$ are the common tangents of the ellipse $\frac{x^2}6+\frac{y^2}3=1$ and the parabola $y^2=12x$. $T_1$ touches the parabola at $A_1$ and the ellipse at $A_2$, $T_2$ touches the parabola at $A_4$ and the ellipse at $A_3$. Which are true?

- **(A)** The area of $A_1A_2A_3A_4$ is $35$.
- **(B)** The area of $A_1A_2A_3A_4$ is $36$.
- **(C)** $T_1$ and $T_2$ meet the $x$-axis at $(-3,0)$.
- **(D)** $T_1$ and $T_2$ meet the $x$-axis at $(-6,0)$.

**What it tests:** One slope for both.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Write the tangent condition for each curve and set them equal. The picture is symmetric to the $x$-axis: the four points make a trapezium.

**2. What do the words tell me?**

- common tangent → same $m$ and same $c$
- symmetric → $T_2$ is the mirror image

**3. What do I want, and what is equal to what?**

- I want: Area and meeting point.
- **My strategy:** **$\frac3m$ for the parabola, $6m^2+3$ for the ellipse.**

**4. Which concept, and why?**

- tangent condition: $y=mx+c$ touches: $c=\frac am$ (parabola), $c^2=a^2m^2+b^2$ (ellipse), $c^2=a^2m^2-b^2$ (hyperbola), $c^2=r^2(1+m^2)$ (circle).
- points of contact: Parabola $\big(\frac a{m^2},\frac{2a}m\big)$; ellipse $\big(-\frac{a^2m}c,\frac{b^2}c\big)$.

📖 **Not clear yet? Read:** [Lesson 6: Tangent and normal of the parabola](./00-learn.md#6-tangent-and-normal-of-the-parabola) · [Lesson 7: The ellipse: a string and two pins](./00-learn.md#7-the-ellipse-a-string-and-two-pins) · [Lesson 11: One recipe for all: T and S₁](./00-learn.md#11-one-recipe-for-all-t-and-s₁)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **$\frac3m$ for the parabola, $6m^2+3$ for the ellipse.**

**Step 1.** Slope:

$$\underbrace{\tfrac9{m^2}}_{\text{c squared, parabola}}=\underbrace{6m^2+3}_{\text{ellipse}}\ \Rightarrow\ m^2=1,\quad y=\pm(x+3)$$

**Step 2.** Points: $A_1(3,6)$, $A_2(-2,1)$ and mirror images. Area:

$$\tfrac12(\underbrace{12}_{\text{at x = 3}}+\underbrace{2}_{\text{at x = -2}})\cdot\underbrace{5}_{\text{width}}=35$$

**Step 3.** Both tangents meet the axis at $(-3,0)$.

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** $2m^4+m^2-3=0$ has only $m^2=1$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the factor two in the parallel sides.
- **Remember:** Common tangent: equate the two values of $c$.

</details>

---

<a id="ja7"></a>
### JA7 · Two tangents from outside

`JEE Advanced 2024 · Paper 1` · single correct · ★★★

![JA7 Two tangents from outside](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

From a point $S(p,q)$ in the first quadrant outside $\frac{x^2}9+\frac{y^2}4=1$ two tangents are drawn. One touches at an end of the minor axis, the other at $T$ in the fourth quadrant. $R$ is the vertex with positive $x$, $O$ the centre, and the area of $ORT$ is $\frac32$. Then

- **(A)** $q=2$, $p=3\sqrt3$
- **(B)** $q=2$, $p=4\sqrt3$
- **(C)** $q=1$, $p=5\sqrt3$
- **(D)** $q=1$, $p=6\sqrt3$

**What it tests:** First tangent is horizontal.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** At the end of the minor axis the tangent is horizontal: $q=2$. The area gives the height of $T$, so $T$ is known.

**2. What do the words tell me?**

- end of the minor axis → tangent $y=2$
- area $\frac32$ → height of $T$: $1$ below the axis

**3. What do I want, and what is equal to what?**

- I want: $p$ and $q$.
- **My strategy:** **$q$, then $T$, then its tangent at height $2$.**

**4. Which concept, and why?**

- T: Tangent at $(x_1,y_1)$: $\frac{xx_1}9+\frac{yy_1}4=1$.

📖 **Not clear yet? Read:** [Lesson 7: The ellipse: a string and two pins](./00-learn.md#7-the-ellipse-a-string-and-two-pins) · [Lesson 8: The ellipse is a pressed circle](./00-learn.md#8-the-ellipse-is-a-pressed-circle) · [Lesson 11: One recipe for all: T and S₁](./00-learn.md#11-one-recipe-for-all-t-and-s₁)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **$q$, then $T$, then its tangent at height $2$.**

**Step 1.** $T$: $\frac12\cdot3\cdot|y|=\frac32$, so $y=-1$ and

$$x=3\sqrt{1-\tfrac14}=\underbrace{\tfrac{3\sqrt3}2}_{\text{fourth quadrant}}$$

**Step 2.** Tangent at $T$ with $y=2$:

$$\underbrace{\frac{\sqrt3}6p}_{\text{x part}}-\underbrace{\frac12}_{\text{2 times -1 over 4}}=1\ \Rightarrow\ p=3\sqrt3$$

**✅ Answer.** (A) $q=2$, $p=3\sqrt3$

**🔍 Does it make sense?** $q=2$ leaves only (A) and (B) ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the end $(0,-2)$: then $S$ would not be in the first quadrant.
- **Remember:** Area with a base on the axis gives a height.

</details>

---

<a id="ja8"></a>
### JA8 · Remove the parameter

`JEE Advanced 2025 · Paper 2` · single correct · ★★☆

![JA8 Remove the parameter](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

$S$ is the locus of the meeting point of the lines $4x-3y=12\alpha$ and $4\alpha x+3\alpha y=12$, $\alpha\ne0$ real. $T$ is the tangent to $S$ through $(p,0)$ and $(0,q)$, $q\gt0$, parallel to $4x-\frac3{\sqrt2}y=0$. Then $pq$ is

- **(A)** $-6\sqrt2$
- **(B)** $-3\sqrt2$
- **(C)** $-9\sqrt2$
- **(D)** $-12\sqrt2$

**What it tests:** Multiply the two lines.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** In one line stands $\alpha$, in the other $\frac1\alpha$. The product removes it.

**2. What do the words tell me?**

- locus with a parameter → eliminate $\alpha$
- parallel → slope $\frac{4\sqrt2}3$
- $q\gt0$ → chooses one of two tangents

**3. What do I want, and what is equal to what?**

- I want: $pq$.
- **My strategy:** **Hyperbola, tangent condition, intercepts.**

**4. Which concept, and why?**

- tangent condition: $y=mx+c$ touches: $c=\frac am$ (parabola), $c^2=a^2m^2+b^2$ (ellipse), $c^2=a^2m^2-b^2$ (hyperbola), $c^2=r^2(1+m^2)$ (circle).

📖 **Not clear yet? Read:** [Lesson 10: Tangents of the hyperbola, and xy = c²](./00-learn.md#10-tangents-of-the-hyperbola-and-xy--c²) · [Lesson 11: One recipe for all: T and S₁](./00-learn.md#11-one-recipe-for-all-t-and-s₁) · [Straight Lines, Lesson 13: The path of a moving point](../06-straight-lines/00-learn.md#13-the-path-of-a-moving-point)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Hyperbola, tangent condition, intercepts.**

**Step 1.** Product:

$$(\underbrace{4x-3y}_{\text{12 alpha}})(\underbrace{4x+3y}_{\text{12 over alpha}})=144\ \Rightarrow\ \frac{x^2}9-\frac{y^2}{16}=1$$

**Step 2.** Tangent:

$$c^2=9\cdot\underbrace{\tfrac{32}9}_{\text{slope squared}}-16=16\ \Rightarrow\ q=4,\quad p=-\frac4m=-\frac3{\sqrt2}$$

**Step 3.** 

$$pq=-\frac{12}{\sqrt2}=-6\sqrt2$$

**✅ Answer.** (A) $-6\sqrt2$

**🔍 Does it make sense?** Positive slope and positive $q$: $p$ must be negative ✓.

**🩺 Postmortem**

- **Where students slip:** Using $a^2m^2+b^2$ of the ellipse.
- **Remember:** Parameter in two lines: multiply or divide.

</details>

---

<a id="ja9"></a>
### JA9 · Four curves, four points

`JEE Advanced 2026 · Paper 1` · matching list · ★★★

![JA9 Four curves, four points](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

P: the circle with centre $(1,2)$ touching $3x+4y=1$. Q: the common tangent with positive slope of $x^2+y^2=2$ and $y^2=8x$. R: the normal of $3x^2+4y^2=48$ at the end $M$ (first quadrant) of a latus rectum. S: the hyperbola with centre at the origin, a focus $(5,0)$ and a directrix $5x+16=0$. They pass through 1 $(1,1)$, 2 $(7,9)$, 3 $(3,2)$, 4 $(2,5)$, 5 $(8,3\sqrt3)$.

- **(A)** P-3, Q-4, R-1, S-2
- **(B)** P-3, Q-2, R-1, S-5
- **(C)** P-3, Q-2, R-4, S-5
- **(D)** P-4, Q-1, R-2, S-3

**What it tests:** Four short questions.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Each part needs one formula. After two sure pairs often only one option is left.

**2. What do the words tell me?**

- touching a line → radius = distance
- directrix → $\frac{a^2}c=\frac{16}5$

**3. What do I want, and what is equal to what?**

- I want: Four pairs.
- **My strategy:** **Equation, then test the points.**

**4. Which concept, and why?**

- tangent condition: $y=mx+c$ touches: $c=\frac am$ (parabola), $c^2=a^2m^2+b^2$ (ellipse), $c^2=a^2m^2-b^2$ (hyperbola), $c^2=r^2(1+m^2)$ (circle).
- directrix: $x=\pm\frac{a^2}c$

📖 **Not clear yet? Read:** [Lesson 3: Circle and line: only d counts](./00-learn.md#3-circle-and-line-only-d-counts) · [Lesson 6: Tangent and normal of the parabola](./00-learn.md#6-tangent-and-normal-of-the-parabola) · [Lesson 7: The ellipse: a string and two pins](./00-learn.md#7-the-ellipse-a-string-and-two-pins) · [Lesson 9: The hyperbola: a constant difference](./00-learn.md#9-the-hyperbola-a-constant-difference)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Equation, then test the points.**

**Step 1.** P: $r=\frac{|3+8-1|}5=2$. Point $(3,2)$: distance $2$ ✓. Q:

$$\underbrace{\tfrac4{m^2}}_{\text{parabola}}=\underbrace{2(1+m^2)}_{\text{circle}}\ \Rightarrow\ m=1,\ y=x+2:\ (7,9)$$

**Step 2.** R: $a^2=16$, $b^2=12$, $M(2,3)$.

$$\underbrace{-\tfrac{3\cdot2}{4\cdot3}=-\tfrac12}_{\text{tangent slope}}\ \Rightarrow\ y-3=2(x-2):\ (1,1)$$

**Step 3.** S: $a^2=5\cdot\frac{16}5=16$, $b^2=25-16=9$.

$$\tfrac{64}{16}-\tfrac{27}9=1:\ (8,3\sqrt3)$$

**✅ Answer.** (B) P-3, Q-2, R-1, S-5

**🔍 Does it make sense?** Q and S alone would already fix the option ✓.

**🩺 Postmortem**

- **Where students slip:** Slope of the tangent instead of the normal in R.
- **Remember:** Matching: begin with the shortest parts.

</details>

---

<a id="ja10"></a>
### JA10 · Ellipse, hyperbola and a parabola

`JEE Advanced 2026 · Paper 2` · numerical value · ★★★

![JA10 Ellipse, hyperbola and a parabola](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

$E$ is $\frac{x^2}{18}+\frac{y^2}{12}=1$. $H$ is the hyperbola with the same foci whose eccentricity is the reciprocal of that of $E$. $P$ and $Q$ are the points of $H$ and $\sqrt5\thinspace y=x^2$ in the first quadrant, $d$ is their distance. $d^2=a+b\sqrt5$ with integers $a,b$. Find $a-b$.

**What it tests:** Never calculate the roots of roots.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** $H$ from $c$ and $e$. Then replace $x^2$ by $\sqrt5y$: a quadratic in $y$. For the distance you need only sums and products.

**2. What do the words tell me?**

- same foci → $c^2=6$
- reciprocal → $e=\sqrt3$
- first quadrant → $x\gt0$ for both

**3. What do I want, and what is equal to what?**

- I want: $a-b$.
- **My strategy:** **$H$, quadratic in $y$, then $d^2$ with sum and product.**

**4. Which concept, and why?**

- hyperbola: $|SP-S^\prime P|=2a$, $c=ae$, $b^2=c^2-a^2$, latus rectum $\frac{2b^2}a$.
- square of a difference: $(u-v)^2=u^2+v^2-2uv$

📖 **Not clear yet? Read:** [Lesson 9: The hyperbola: a constant difference](./00-learn.md#9-the-hyperbola-a-constant-difference) · [Lesson 5: The parabola: equally far](./00-learn.md#5-the-parabola-equally-far) · [Quadratic Equations, Lesson 3: Sum and product: roots without solving](../02-quadratic-equations/00-learn.md#3-sum-and-product-roots-without-solving)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **$H$, quadratic in $y$, then $d^2$ with sum and product.**

**Step 1.** $H$: $a^2=\frac{6}{3}=2$, $b^2=4$.

$$\underbrace{\tfrac{\sqrt5y}2}_{\text{x squared over 2}}-\tfrac{y^2}4=1\ \Rightarrow\ y^2-2\sqrt5y+4=0\ \Rightarrow\ y=\sqrt5\pm1$$

**Step 2.** $x^2=\sqrt5y=5\pm\sqrt5$, product $x_1^2x_2^2=20$.

$$d^2=\underbrace{10-2\sqrt{20}}_{\text{x part}}+\underbrace{2^2}_{\text{y part}}=14-4\sqrt5$$

**Step 3.** $a-b=14+4=18$

**✅ Answer.** $18$

**🔍 Does it make sense?** $d^2=5.06\gt0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $b=4$: the sign belongs to $b$.
- **Remember:** $2x_1x_2=2\sqrt{x_1^2x_2^2}$.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** Ten questions from 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** Ten questions from 2020 to 2026. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The papers up to 2024 were printed without answers, so these answers are our own work; for 2025 and 2026 they were compared with the answers printed in the paper.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style as above, and
> tag each with its difficulty and which conic it tests.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
