# Ray Optics — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Turned by a mirror · [JM2](#jm2) A mirror under water · [JM3](#jm3) A little more power · [JM4](#jm4) Deeper than it looks · [JM5](#jm5) Convex and concave together · [JM6](#jm6) Twice as large on the screen · [JM7](#jm7) A telescope at rest · [JM8](#jm8) Three times as large and upside down · [JM9](#jm9) A symmetric prism · [JM10](#jm10) The image runs

**🟥 JEE Advanced** — [JA1](#ja1) Two lenses in a row · [JA2](#ja2) The least bent colour · [JA3](#ja3) Four pairs of lenses · [JA4](#ja4) Through many layers · [JA5](#ja5) Two prisms side by side · [JA6](#ja6) Image at rest · [JA7](#ja7) Once around in a glass ball · [JA8](#ja8) A lens at the bottom of a beaker · [JA9](#ja9) Between two mirrors in glass · [JA10](#ja10) Lens between two mirrors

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
| real image, lens | other side: lengths add |
| real image, mirror | same side: lengths subtract |
| light runs towards a point behind the lens | $u$ positive |
| touching lenses | powers add |
| mirror in a liquid | $f$ stays |
| least deviation | symmetric, $r=\frac A2$ |
| image at the place of the object | light goes back its own way |
| moves along the axis | speed × $m^2$ |

Make a small sketch, write the **signs** next to it, then go **surface by surface**. The image of one is the object of the next.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Turned by a mirror

`JEE Main 2023 · 11 April, Shift 2` · single correct · ★☆☆

![JM1 Turned by a mirror](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

A ray is reflected at a plane mirror with the angle of reflection $30^\circ$. By which angle is the ray turned?

- **(A)** $140^\circ$
- **(B)** $130^\circ$
- **(C)** $120^\circ$
- **(D)** $110^\circ$

**What it tests:** Turned from its old direction.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Without the mirror the ray would go straight on. We compare the new direction with this straight line.

**2. What do the words tell me?**

- angle of reflection → counted from the normal
- $30^\circ$ → so $60^\circ$ to the mirror
- turned → angle between old and new direction

**3. What do I want, and what is equal to what?**

- I want: The deviation.
- **My strategy:** **Straight back would be $180^\circ$. Take away the angle between the two rays.**

**4. Which concept, and why?**

- $\delta=180^\circ-2i$: $2i$ is the angle between the arriving and the leaving ray.

📖 **Not clear yet? Read:** [Lesson 1: Mirrors and signs](./00-learn.md#1-mirrors-and-signs)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Straight back would be $180^\circ$. Take away the angle between the two rays.**

**Step 1.** Angle:

$$\delta=\underbrace{180^\circ}_{\text{straight back}}-\underbrace{2\cdot30^\circ}_{\text{between the rays}}=120^\circ$$

**✅ Answer.** (C) $120^\circ$

**🔍 Does it make sense?** Hitting straight on ($i=0$): turned by $180^\circ$ ✓. Just touching ($i=90^\circ$): not turned ✓.

**🩺 Postmortem**

- **Where students slip:** Giving $60^\circ$, the angle between the rays.
- **Remember:** Plane mirror: $\delta=180^\circ-2i$.

</details>

---

<a id="jm2"></a>
### JM2 · A mirror under water

`JEE Main 2025 · 23 January, Shift 2` · single correct · ★☆☆

![JM2 A mirror under water](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

A concave mirror has the focal length $f$ in air. It is put into a liquid of the refractive index $\mu$. Its focal length is now

- **(A)** $\mu f$
- **(B)** $f$
- **(C)** $\dfrac f\mu$
- **(D)** $\dfrac f{\mu-1}$

**What it tests:** Reflection does not care.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** A mirror throws light back at equal angles, in air as in water. Nothing is bent. So the rays meet at the same place.

**2. What do the words tell me?**

- mirror → only reflection, no refraction
- refractive index → changes speed and colour path, not the angle of reflection
- focal length → half of the radius

**3. What do I want, and what is equal to what?**

- I want: The new focal length.
- **My strategy:** **Ask: does the formula contain the refractive index?**

**4. Which concept, and why?**

- $f=\dfrac R2$: Only the form of the mirror counts.

📖 **Not clear yet? Read:** [Lesson 1: Mirrors and signs](./00-learn.md#1-mirrors-and-signs) · [Lesson 6: Lenses](./00-learn.md#6-lenses)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Ask: does the formula contain the refractive index?**

**Step 1.** Compare:

$$\underbrace{\text{angle in = angle out}}_{\text{no index inside}}\quad\Rightarrow\quad f=\dfrac R2\text{ stays}$$

**✅ Answer.** (B) $f$

**🔍 Does it make sense?** A lens would change: it works by bending. ✓

**🩺 Postmortem**

- **Where students slip:** Using the lens formula with $\frac{\mu_g}{\mu}$.
- **Remember:** Mirror: $f$ stays. Lens in a liquid: $f$ changes.

</details>

---

<a id="jm3"></a>
### JM3 · A little more power

`JEE Main 2025 · 24 January, Shift 1` · single correct · ★☆☆

![JM3 A little more power](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

The power of a lens grows by $0.1$ D from $2.5$ D. The relative decrease of its focal length is

- **(A)** $0.04$
- **(B)** $0.1$
- **(C)** $0.40$
- **(D)** $0.01$

**What it tests:** One over: same percent, other sign.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Power and focal length are partners: one over the other. If one grows by a small part, the other shrinks by the same part.

**2. What do the words tell me?**

- $0.1$ of $2.5$ → relative change of the power
- relative decrease → size of $\frac{\Delta f}f$
- small change → relative changes are equal in size

**3. What do I want, and what is equal to what?**

- I want: $\frac{\Delta f}f$.
- **My strategy:** **Relative change of $f$ = relative change of $P$.**

**4. Which concept, and why?**

- $f=\dfrac1P$, so $\dfrac{\Delta f}f=-\dfrac{\Delta P}P$: For small changes.

📖 **Not clear yet? Read:** [Lesson 7: Powers and chains](./00-learn.md#7-powers-and-chains)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Relative change of $f$ = relative change of $P$.**

**Step 1.** Part:

$$\dfrac{\Delta f}f=\dfrac{\underbrace{0.1}_{\text{change}}}{\underbrace{2.5}_{\text{power}}}=0.04$$

**✅ Answer.** (A) $0.04$

**🔍 Does it make sense?** Exactly: $f$ from $40$ cm to $38.46$ cm, that is $3.8\thinspace \%$ ✓.

**🩺 Postmortem**

- **Where students slip:** Calculating both focal lengths and rounding too early.
- **Remember:** $y=\frac1x$: same percent, opposite sign.

</details>

---

<a id="jm4"></a>
### JM4 · Deeper than it looks

`JEE Main 2023 · 31 January, Shift 2` · single correct · ★☆☆

![JM4 Deeper than it looks](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

A microscope is focused on an object at the bottom of a bucket. Then a liquid of the index $\frac53$ is poured in. The microscope must be raised by $30$ cm to see it sharp again. The height of the liquid is

- **(A)** $50$ cm
- **(B)** $18$ cm
- **(C)** $75$ cm
- **(D)** $12$ cm

**What it tests:** How much does the bottom rise?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Under the liquid the bottom seems to lie higher. The microscope follows this seeming place.

**2. What do the words tell me?**

- raised by $30$ cm → seeming rise of the bottom
- index $\frac53$ → seen depth $\frac35$ of the real one
- height → real depth $h$

**3. What do I want, and what is equal to what?**

- I want: $h$.
- **My strategy:** **Real depth $-$ seen depth = rise.**

**4. Which concept, and why?**

- $h_{seen}=\dfrac h\mu$: Looking straight down.

📖 **Not clear yet? Read:** [Lesson 3: Not as deep as it looks](./00-learn.md#3-not-as-deep-as-it-looks)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Real depth $-$ seen depth = rise.**

**Step 1.** Rise:

$$\underbrace{h}_{\text{real}}-\underbrace{\dfrac35h}_{\text{seen}}=\dfrac25h=30\ \mathrm{cm}$$

**✅ Answer.** (C) $75$ cm

**🔍 Does it make sense?** Seen depth $45$ cm, real $75$ cm: difference $30$ ✓.

**🩺 Postmortem**

- **Where students slip:** Setting the seen depth to $30$: this gives $50$ cm, option (A).
- **Remember:** Rise $=h\left(1-\frac1\mu\right)$.

</details>

---

<a id="jm5"></a>
### JM5 · Convex and concave together

`JEE Main 2025 · 8 April, Shift 2` · single correct · ★★☆

![JM5 Convex and concave together](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A convex lens ($30$ cm) and a concave lens ($20$ cm) touch each other. An object is $20$ cm to the left. The distance of the image from the lenses in cm is

- **(A)** $\dfrac{60}7$
- **(B)** $15$
- **(C)** $45$
- **(D)** $30$

**What it tests:** First one lens out of two.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The concave lens is stronger. Together they spread the light. The image is virtual, on the side of the object.

**2. What do the words tell me?**

- touch → powers add
- concave → negative focal length
- $20$ cm to the left → $u=-20$

**3. What do I want, and what is equal to what?**

- I want: $v$.
- **My strategy:** **Add the powers, then the lens formula.**

**4. Which concept, and why?**

- $P=\dfrac1f=P_1+P_2$: Thin lenses in contact: powers add.
- $\dfrac1v-\dfrac1u=\dfrac1f$, $\ m=\dfrac vu$: Lens. Count along the light: the object on the left has a negative $u$.

📖 **Not clear yet? Read:** [Lesson 6: Lenses](./00-learn.md#6-lenses) · [Lesson 7: Powers and chains](./00-learn.md#7-powers-and-chains)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Add the powers, then the lens formula.**

**Step 1.** Together:

$$\dfrac1f=\underbrace{\dfrac1{30}}_{\text{convex}}-\underbrace{\dfrac1{20}}_{\text{concave}}=-\dfrac1{60}$$

**Step 2.** $\dfrac1v=\dfrac1f+\dfrac1u=-\dfrac1{60}-\dfrac1{20}=-\dfrac1{15}$, so $v=-15$ cm.

**✅ Answer.** (B) $15$

**🔍 Does it make sense?** Virtual image nearer than the object: typical for a diverging lens ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the minus of $u$: this gives $30$, option (D).
- **Remember:** Write the signs before the numbers.

</details>

---

<a id="jm6"></a>
### JM6 · Twice as large on the screen

`JEE Main 2024 · 30 January, Shift 1` · numerical value · ★☆☆

![JM6 Twice as large on the screen](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

A convex lens makes a real image twice as large as the object. Object and image are $45$ cm apart. Find the focal length in cm.

**What it tests:** Share the distance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** A real image lies on the other side of the lens. Twice as large means: twice as far from the lens as the object.

**2. What do the words tell me?**

- real → on the other side: the distances add
- twice → $v=2u$ (as lengths)
- $45$ cm → $u+v$

**3. What do I want, and what is equal to what?**

- I want: $f$.
- **My strategy:** **Split $45$ into one part and two parts.** Then the lens formula.

**4. Which concept, and why?**

- $\dfrac1f=\dfrac1u+\dfrac1v$: Convex lens and real image, with positive lengths.

📖 **Not clear yet? Read:** [Lesson 6: Lenses](./00-learn.md#6-lenses)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Split $45$ into one part and two parts.** Then the lens formula.

**Step 1.** Parts:

$$\underbrace{u}_{\text{one part}}+\underbrace{2u}_{\text{two parts}}=45\quad\Rightarrow\quad u=15,\ v=30$$

**Step 2.** $\dfrac1f=\dfrac1{15}+\dfrac1{30}=\dfrac1{10}$.

**✅ Answer.** $10$ cm

**🔍 Does it make sense?** The object is between $f$ and $2f$: the image is larger ✓.

**🩺 Postmortem**

- **Where students slip:** Taking the difference $v-u=45$: that would be a virtual image.
- **Remember:** Real: add. Virtual: subtract.

</details>

---

<a id="jm7"></a>
### JM7 · A telescope at rest

`JEE Main 2022 · 28 July, Shift 1` · single correct · ★☆☆

![JM7 A telescope at rest](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

A telescope in normal adjustment is $30$ cm long (from lens to lens) and magnifies $2$ times. The focal length of the objective is

- **(A)** $20$ cm
- **(B)** $30$ cm
- **(C)** $10$ cm
- **(D)** $15$ cm

**What it tests:** Sum and ratio.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** In normal adjustment the eye is relaxed: the two focal points fall together. So the length is the sum of the focal lengths.

**2. What do the words tell me?**

- normal adjustment → length $=f_o+f_e$
- magnifies $2$ times → $\frac{f_o}{f_e}=2$
- objective → the longer one

**3. What do I want, and what is equal to what?**

- I want: $f_o$.
- **My strategy:** **Split $30$ in the ratio $2:1$.**

**4. Which concept, and why?**

- $M=\dfrac{f_o}{f_e}$, $\ L=f_o+f_e$: Telescope for a relaxed eye.

📖 **Not clear yet? Read:** [Lesson 11: The telescope](./00-learn.md#11-the-telescope)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Split $30$ in the ratio $2:1$.**

**Step 1.** Parts:

$$\underbrace{f_o}_{\text{two parts}}+\underbrace{f_e}_{\text{one part}}=30\quad\Rightarrow\quad f_o=20,\ f_e=10$$

**✅ Answer.** (A) $20$ cm

**🔍 Does it make sense?** $20:10=2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Giving $10$ cm, the eyepiece.
- **Remember:** Large objective length, short eyepiece: strong magnification.

</details>

---

<a id="jm8"></a>
### JM8 · Three times as large and upside down

`JEE Main 2025 · 28 January, Shift 2` · single correct · ★★☆

![JM8 Three times as large and upside down](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A concave mirror makes an image with the magnification $-3$. Object and image are $20$ cm apart. The radius of curvature of the mirror is

- **(A)** $3.75$ cm
- **(B)** $15$ cm
- **(C)** $7.5$ cm
- **(D)** $30$ cm

**What it tests:** Read the minus.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Minus means upside down, so the image is real. For a mirror a real image is in front, on the same side as the object. So the distances subtract.

**2. What do the words tell me?**

- $-3$ → real, $v=3u$ (as lengths)
- $20$ cm apart → $v-u=20$
- radius → $R=2f$

**3. What do I want, and what is equal to what?**

- I want: $R$.
- **My strategy:** **Find $u$ and $v$, then $f$, then double it.**

**4. Which concept, and why?**

- $\dfrac1f=\dfrac1u+\dfrac1v$: Concave mirror and real image, with positive lengths.

📖 **Not clear yet? Read:** [Lesson 1: Mirrors and signs](./00-learn.md#1-mirrors-and-signs)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Find $u$ and $v$, then $f$, then double it.**

**Step 1.** Distance:

$$\underbrace{3u}_{\text{image}}-\underbrace{u}_{\text{object}}=20\quad\Rightarrow\quad u=10,\ v=30$$

**Step 2.** $\dfrac1f=\dfrac1{10}+\dfrac1{30}=\dfrac4{30}$, so $f=7.5$ and $R=15$ cm.

**✅ Answer.** (B) $15$ cm

**🔍 Does it make sense?** The object at $10$ cm lies between $f=7.5$ and $R=15$: larger real image ✓.

**🩺 Postmortem**

- **Where students slip:** Stopping at $f=7.5$, option (C). Or adding the distances as for a lens.
- **Remember:** Mirror: real image on the same side.

</details>

---

<a id="jm9"></a>
### JM9 · A symmetric prism

`JEE Main 2025 · 23 January, Shift 2` · single correct · ★★☆

![JM9 A symmetric prism](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

A glass prism has the refractive index $\sqrt3$. Its angle of least deviation is equal to the angle of the prism. The angle of the prism is

- **(A)** $60^\circ$
- **(B)** $50^\circ$
- **(C)** $58^\circ$
- **(D)** $48^\circ$

**What it tests:** One formula, one trick with sine.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** At the least deviation the ray goes symmetrically through the prism. Then one formula connects index, prism angle and deviation.

**2. What do the words tell me?**

- least deviation → symmetric ray
- $\delta_m=A$ → $\frac{A+\delta_m}2=A$
- $\sqrt3$ → $2\cos\frac A2$

**3. What do I want, and what is equal to what?**

- I want: $A$.
- **My strategy:** **Put $\delta_m=A$ into the formula** and use $\sin A=2\sin\frac A2\cos\frac A2$.

**4. Which concept, and why?**

- $n\sin\dfrac A2=\sin\dfrac{A+\delta_m}2$: Prism at the least deviation: the ray runs symmetrically, $r=\frac A2$ on both sides.

📖 **Not clear yet? Read:** [Lesson 8: The prism](./00-learn.md#8-the-prism)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Put $\delta_m=A$ into the formula** and use $\sin A=2\sin\frac A2\cos\frac A2$.

**Step 1.** Formula:

$$\sqrt3=\dfrac{\underbrace{2\sin\frac A2\cos\frac A2}_{\text{sin A}}}{\sin\frac A2}=2\cos\dfrac A2$$

**Step 2.** $\cos\dfrac A2=\dfrac{\sqrt3}2$, so $\dfrac A2=30^\circ$.

**✅ Answer.** (A) $60^\circ$

**🔍 Does it make sense?** Check: $\frac{\sin60^\circ}{\sin30^\circ}=\sqrt3$ ✓.

**🩺 Postmortem**

- **Where students slip:** Giving $30^\circ$, the half angle.
- **Remember:** $\delta_m=A$: $\ n=2\cos\frac A2$.

</details>

---

<a id="jm10"></a>
### JM10 · The image runs

`JEE Main 2020 · 3 September, Shift 2` · numerical value · ★★☆

![JM10 The image runs](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

An object is $30$ cm from a concave mirror, its image $10$ cm. The object moves along the axis with $9$ cm/s. Find the speed of the image at this moment in cm/s.

**What it tests:** Speeds go with the square.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** When the object moves, the image moves too. How fast depends on the magnification, and it enters squared.

**2. What do the words tell me?**

- $30$ and $10$ cm → magnification $\frac13$
- along the axis → length along the axis: $m^2$
- at this moment → later the factor is different

**3. What do I want, and what is equal to what?**

- I want: The speed of the image.
- **My strategy:** **Speed of the image = $m^2$ × speed of the object.**

**4. Which concept, and why?**

- $v_{image}=\left(\dfrac vu\right)^2v_{object}$: From the mirror formula: $-\frac{dv}{v^2}-\frac{du}{u^2}=0$.

📖 **Not clear yet? Read:** [Lesson 1: Mirrors and signs](./00-learn.md#1-mirrors-and-signs) · [Lesson 13: Moving, twice sharp, layers](./00-learn.md#13-moving-twice-sharp-layers)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Speed of the image = $m^2$ × speed of the object.**

**Step 1.** Factor:

$$v_{image}=\underbrace{\Big(\dfrac{10}{30}\Big)^2}_{\text{magnification squared}}\cdot9=1$$

**✅ Answer.** $1$ cm/s

**🔍 Does it make sense?** The small image moves slowly. At the centre of curvature both would be equally fast. ✓

**🩺 Postmortem**

- **Where students slip:** Using $m$ instead of $m^2$: $3$ cm/s. This is for a motion across the axis.
- **Remember:** Across the axis: $m$. Along the axis: $m^2$.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Two lenses in a row

`JEE Advanced 2021 · Paper 1` · single correct · ★★☆

![JA1 Two lenses in a row](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

An object is $10$ cm in front of a convex lens. A concave lens is $10$ cm behind it. All radii are $20$ cm, the index of both lenses is $1.5$. The total magnification is

- **(A)** $0.4$
- **(B)** $0.8$
- **(C)** $1.3$
- **(D)** $1.6$

**What it tests:** Image of the first = object of the second.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** The object is inside the focal length, so the first lens makes an enlarged virtual image. For the second lens this image is an ordinary object, farther away.

**2. What do the words tell me?**

- radii $20$ cm, $1.5$ → $f=+20$ and $-20$ cm
- $10$ cm in front → inside the focal length: virtual image
- total → magnifications multiply

**3. What do I want, and what is equal to what?**

- I want: $m_1\cdot m_2$.
- **My strategy:** **Lens by lens.** Count the new distance from the second lens.

**4. Which concept, and why?**

- $\dfrac1f=(n-1)\left(\dfrac1{R_1}-\dfrac1{R_2}\right)$: Both sides equal: $f=\frac{R}{2(n-1)}=20$ cm.
- $\dfrac1v-\dfrac1u=\dfrac1f$, $\ m=\dfrac vu$: Lens. Count along the light: the object on the left has a negative $u$.

📖 **Not clear yet? Read:** [Lesson 6: Lenses](./00-learn.md#6-lenses) · [Lesson 7: Powers and chains](./00-learn.md#7-powers-and-chains)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Lens by lens.** Count the new distance from the second lens.

**Step 1.** First: $\dfrac1{v_1}=\dfrac1{20}-\dfrac1{10}=-\dfrac1{20}$: $v_1=-20$, $m_1=2$.

**Step 2.** For the second lens: $u_2=-(20+10)=-30$. $\ \dfrac1{v_2}=-\dfrac1{20}-\dfrac1{30}=-\dfrac1{12}$: $v_2=-12$.

**Step 3.** Total:

$$m=\underbrace{2}_{\text{first lens}}\cdot\underbrace{\dfrac{-12}{-30}}_{\text{second lens}}=0.8$$

**✅ Answer.** (B) $0.8$

**🔍 Does it make sense?** The convex lens enlarges, the concave one reduces. Upright, because it is positive. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $20$ cm as the object distance of the second lens: the $10$ cm between the lenses is missing.
- **Remember:** Chain: $u_2=v_1-d$, with signs.

</details>

---

<a id="ja2"></a>
### JA2 · The least bent colour

`JEE Advanced 2026 · Paper 2` · single correct · ★★☆

![JA2 The least bent colour](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

A thin prism has the angle $6^\circ$. Its index depends on the wavelength: $n=\alpha\lambda+\dfrac\beta{\lambda^2}$ with $\alpha=3\ \mathrm{\mu m^{-1}}$, $\beta=0.096\ \mathrm{\mu m^2}$. For one wavelength the least deviation $D_m$ is smallest. How large is it there?

- **(A)** $6.4^\circ$
- **(B)** $4.8^\circ$
- **(C)** $3.2^\circ$
- **(D)** $2.4^\circ$

**What it tests:** Lowest point of a curve.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** A thin prism bends the more, the larger the index. The index first falls with the wavelength, then rises. At the lowest point the ray is bent least.

**2. What do the words tell me?**

- thin prism → $D_m=(n-1)A$
- smallest → slope of $n(\lambda)$ zero
- $6^\circ$ → multiply at the end

**3. What do I want, and what is equal to what?**

- I want: $D_m$ at the lowest point.
- **My strategy:** **Smallest $n$ first:** derivative zero. Then $(n-1)A$.

**4. Which concept, and why?**

- $D_m=(n-1)A$: Thin prism, small angles.

📖 **Not clear yet? Read:** [Lesson 8: The prism](./00-learn.md#8-the-prism) · [Lesson 9: Colours](./00-learn.md#9-colours)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Smallest $n$ first:** derivative zero. Then $(n-1)A$.

**Step 1.** Slope zero:

$$\underbrace{\alpha}_{\text{rising part}}=\underbrace{\dfrac{2\beta}{\lambda^3}}_{\text{falling part}}\quad\Rightarrow\quad\lambda^3=\dfrac{0.192}3=0.064,\ \lambda=0.4\ \mathrm{\mu m}$$

**Step 2.** $n=3\cdot0.4+\dfrac{0.096}{0.16}=1.2+0.6=1.8$.

**Step 3.** $D_m=0.8\cdot6^\circ=4.8^\circ$.

**✅ Answer.** (B) $4.8^\circ$

**🔍 Does it make sense?** Neighbours: $n=1.88$ at $0.5\ \mathrm{\mu m}$, and $n=1.97$ at $0.3\ \mathrm{\mu m}$. Both larger ✓.

**🩺 Postmortem**

- **Where students slip:** Using $n\cdot A$ instead of $(n-1)A$.
- **Remember:** Smallest or largest: derivative zero.

</details>

---

<a id="ja3"></a>
### JA3 · Four pairs of lenses

`JEE Advanced 2022 · Paper 1` · matching list · ★★☆

![JA3 Four pairs of lenses](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

Two lenses are $5$ cm apart, the object is $20$ cm in front of the first. Focal lengths (cm): I: $+10,+15$; II: $+10,-10$; III: $+10,-20$; IV: $-20,+10$. Where is the final image, seen from lens 2? P: $7.5$ right; Q: $60$ right; R: $30$ left; S: $6$ right; T: $30$ right.

- **(A)** I→P, II→R, III→Q, IV→T
- **(B)** I→Q, II→P, III→T, IV→S
- **(C)** I→P, II→T, III→R, IV→Q
- **(D)** I→T, II→S, III→Q, IV→R

**What it tests:** The object may lie behind the lens.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** In I to III the first lens would make an image $20$ cm behind it. But the second lens stands in the way after $5$ cm. The light runs towards a point $15$ cm behind lens 2.

**2. What do the words tell me?**

- object $20$ cm, $f=10$ → image at $2f=20$ cm
- $5$ cm apart → $15$ cm behind lens 2: $u_2=+15$
- IV → the first image is virtual, at $-10$

**3. What do I want, and what is equal to what?**

- I want: $v_2$ four times.
- **My strategy:** **One first image for I, II, III.** Then only $\frac1{v}=\frac1{f_2}+\frac1{u_2}$.

**4. Which concept, and why?**

- $\dfrac1v-\dfrac1u=\dfrac1f$, $\ m=\dfrac vu$: Lens. Count along the light: the object on the left has a negative $u$.

📖 **Not clear yet? Read:** [Lesson 6: Lenses](./00-learn.md#6-lenses) · [Lesson 7: Powers and chains](./00-learn.md#7-powers-and-chains)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **One first image for I, II, III.** Then only $\frac1{v}=\frac1{f_2}+\frac1{u_2}$.

**Step 1.** With $u_2=+15$:

$$\text{I: }\dfrac1v=\underbrace{\dfrac1{15}}_{\text{lens 2}}+\underbrace{\dfrac1{15}}_{\text{object behind}}\ \Rightarrow\ v=7.5$$

P.

**Step 2.** II: $-\dfrac1{10}+\dfrac1{15}=-\dfrac1{30}$: $30$ left, R. III: $-\dfrac1{20}+\dfrac1{15}=\dfrac1{60}$: $60$ right, Q.

**Step 3.** IV: $\dfrac1{v_1}=-\dfrac1{20}-\dfrac1{20}$: $v_1=-10$, $u_2=-15$. $\ \dfrac1{10}-\dfrac1{15}=\dfrac1{30}$: $30$ right, T.

**✅ Answer.** (A) I→P, II→R, III→Q, IV→T

**🔍 Does it make sense?** A stronger concave lens (II) spreads the light completely, a weaker one (III) only moves the image away ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $u_2=-15$ in I to III. The light is still running together: $u_2$ is positive.
- **Remember:** Light runs towards a point behind the lens: virtual object, $u$ positive.

</details>

---

<a id="ja4"></a>
### JA4 · Through many layers

`JEE Advanced 2022 · Paper 2` · numerical value · ★★☆

![JA4 Through many layers](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A unit consists of three layers: air ($h=\frac13$ cm), a layer of the index $\sqrt{\frac32}$ and one of the index $\sqrt3$, both with the thickness $d=\frac{\sqrt3-1}2$ cm. $n$ units lie on top of each other. A ray starts at the top and has $60^\circ$ to the normal in air. It leaves below after going $l=\frac8{\sqrt3}$ cm to the side. Find $n$.

**What it tests:** Every unit does the same.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** After each unit the ray is in air again, with the same $60^\circ$. So every unit moves it by the same distance to the side.

**2. What do the words tell me?**

- parallel layers → $n\sin\theta$ stays the same everywhere
- $n$ equal units → $l=n\cdot$ shift of one unit
- thickness → shift = thickness × $\tan$

**3. What do I want, and what is equal to what?**

- I want: The shift of one unit.
- **My strategy:** **Angle in each layer, then add thickness × tangent.**

**4. Which concept, and why?**

- $n_1\sin i=n_2\sin r$: Bending at a surface. Angles are counted from the normal.
- shift $=$ thickness $\cdot\tan r$: Right triangle in each layer.

📖 **Not clear yet? Read:** [Lesson 2: Bending](./00-learn.md#2-bending) · [Lesson 13: Moving, twice sharp, layers](./00-learn.md#13-moving-twice-sharp-layers)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Angle in each layer, then add thickness × tangent.**

**Step 1.** First layer: $\sin r_1=\dfrac{\sqrt3/2}{\sqrt{3/2}}=\dfrac1{\sqrt2}$, $45^\circ$. Second: $\sin r_2=\dfrac{\sqrt3/2}{\sqrt3}=\dfrac12$, $30^\circ$.

**Step 2.** One unit:

$$\underbrace{\dfrac13\tan60^\circ}_{\text{air}}+\underbrace{\dfrac{\sqrt3-1}2\Big(1+\dfrac1{\sqrt3}\Big)}_{\text{two layers}}=\dfrac1{\sqrt3}+\dfrac1{\sqrt3}=\dfrac2{\sqrt3}$$

**Step 3.** $n=\dfrac{8/\sqrt3}{2/\sqrt3}=4$.

**✅ Answer.** $4$

**🔍 Does it make sense?** $(\sqrt3-1)(\sqrt3+1)=2$: this is why $d$ looks so odd ✓.

**🩺 Postmortem**

- **Where students slip:** Using $\sin$ instead of $\tan$ for the shift.
- **Remember:** Parallel layers: compare every layer directly with air.

</details>

---

<a id="ja5"></a>
### JA5 · Two prisms side by side

`JEE Advanced 2024 · Paper 2` · numerical value · ★★☆

![JA5 Two prisms side by side](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

Two equilateral prisms stand with parallel sides next to each other, the second one upside down. Indices: $\sqrt{\frac32}$ and $\sqrt3$. A ray enters the first at the angle $\theta$ so that it has the least deviation in the second. Then $\theta=\sin^{-1}\left[\sqrt{\frac32}\sin\frac\pi\beta\right]$. Find $\beta$.

**What it tests:** Walk backwards.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** We know everything about the second prism: the ray is symmetric there. From this we go back to the first prism, surface by surface.

**2. What do the words tell me?**

- least deviation in the second → inside $30^\circ$ on both sides
- parallel sides → leaving angle of 1 = entering angle of 2
- equilateral → $r_1+r_2=60^\circ$

**3. What do I want, and what is equal to what?**

- I want: $r_1$ in the first prism.
- **My strategy:** **Backwards:** $30^\circ$ → entering angle of prism 2 → $r_2$ → $r_1$.

**4. Which concept, and why?**

- $n_1\sin i=n_2\sin r$: Bending at a surface. Angles are counted from the normal.
- $r_1+r_2=A$: Inside every prism.

📖 **Not clear yet? Read:** [Lesson 2: Bending](./00-learn.md#2-bending) · [Lesson 8: The prism](./00-learn.md#8-the-prism)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Backwards:** $30^\circ$ → entering angle of prism 2 → $r_2$ → $r_1$.

**Step 1.** Prism 2: $\sin i=\sqrt3\sin30^\circ$, so $i=60^\circ$. The ray leaves prism 1 with $60^\circ$.

**Step 2.** Prism 1: $\sqrt{\frac32}\sin r_2=\sin60^\circ$, so $\sin r_2=\frac1{\sqrt2}$, $r_2=45^\circ$.

**Step 3.** So

$$r_1=\underbrace{60^\circ}_{\text{prism angle}}-\underbrace{45^\circ}_{\text{at the exit}}=15^\circ=\dfrac\pi{12}$$

**✅ Answer.** $\beta=12$

**🔍 Does it make sense?** $\sin\theta=1.22\cdot0.259=0.317$: a flat entry of $18^\circ$, possible ✓.

**🩺 Postmortem**

- **Where students slip:** Assuming least deviation in the first prism too.
- **Remember:** Known at the end: calculate backwards.

</details>

---

<a id="ja6"></a>
### JA6 · Image at rest

`JEE Advanced 2022 · Paper 2` · numerical value · ★★★

![JA6 Image at rest](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

An object moves with $15$ cm/s towards a concave mirror ($f=10$ cm). The mirror moves too, along the axis. When they are $30$ cm apart, the image is at rest for a moment (seen from the ground). Find the speed of the mirror.

**What it tests:** Whose view are we in?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** The mirror formula holds in the view of the mirror. There the object comes closer, and the image runs away from the mirror. If the mirror runs after it with the same speed, the image stands still for the ground.

**2. What do the words tell me?**

- seen from the ground → add the speed of the mirror
- $30$ cm, $f=10$ → image at $15$ cm, $m^2=\frac14$
- at rest → both parts cancel

**3. What do I want, and what is equal to what?**

- I want: $V_m$.
- **My strategy:** **In the view of the mirror: image speed = $m^2$ × object speed.** Then back to the ground.

**4. Which concept, and why?**

- $\dfrac1v+\dfrac1u=\dfrac1f$, $\ m=-\dfrac vu$: Mirror. Concave mirror: in front everything is negative ($u$, $v$, $f$).
- $v_{image}=m^2\thinspace v_{object}$, opposite direction: Speeds relative to the mirror. The object comes nearer, the image goes away.

📖 **Not clear yet? Read:** [Lesson 1: Mirrors and signs](./00-learn.md#1-mirrors-and-signs) · [Lesson 13: Moving, twice sharp, layers](./00-learn.md#13-moving-twice-sharp-layers) · [Class 11 Kinematics, Lesson 9: Sit on the other one: relative velocity](../../../class-11/physics/02-kinematics/00-learn.md#9-sit-on-the-other-one-relative-velocity)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **In the view of the mirror: image speed = $m^2$ × object speed.** Then back to the ground.

**Step 1.** $\dfrac1v=\dfrac1{10}-\dfrac1{30}=\dfrac1{15}$: $m=\dfrac{15}{30}=\dfrac12$.

**Step 2.** The mirror moves in the same direction as the object, with $V$. Relative speed $15-V$. Image at rest:

$$\underbrace{V}_{\text{mirror}}=\underbrace{\dfrac14(15-V)}_{\text{image, relative to the mirror}}\quad\Rightarrow\quad5V=15$$

**✅ Answer.** $3$ cm/s

**🔍 Does it make sense?** Relative to the mirror the object has $12$, the image $3$ cm/s. The mirror moves with $3$ in the other direction: rest ✓.

**🩺 Postmortem**

- **Where students slip:** Using $\frac14\cdot15=3.75$: the object speed relative to the mirror is smaller.
- **Remember:** Formulas of a mirror count in its own view.

</details>

---

<a id="ja7"></a>
### JA7 · Once around in a glass ball

`JEE Advanced 2024 · Paper 1` · matching list · ★★★

![JA7 Once around in a glass ball](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A ray enters a sphere of the index $n$ (angle of incidence $\theta_0$, of refraction $\phi_0$), is reflected once at the back and leaves again. The total deviation is $\alpha$. P: $n=2$, $\alpha=180^\circ$: all possible $\theta_0$. Q: $n=\sqrt3$, $\alpha=180^\circ$: $\theta_0$. R: the same: $\phi_0$. S: $n=\sqrt2$, $\theta_0=45^\circ$: $\alpha$. Values: (1) $30^\circ$ and $0^\circ$, (2) $60^\circ$ and $0^\circ$, (3) $45^\circ$ and $0^\circ$, (4) $150^\circ$, (5) $0^\circ$

- **(A)** P→5, Q→2, R→1, S→4
- **(B)** P→5, Q→1, R→2, S→4
- **(C)** P→3, Q→2, R→1, S→4
- **(D)** P→3, Q→1, R→2, S→5

**What it tests:** Three turns, one sum.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** This is how a rainbow is made. The ray is turned three times: on entering, on being reflected, on leaving. We add the three turns.

**2. What do the words tell me?**

- enters and leaves → each time turned by $\theta_0-\phi_0$
- reflected → turned by $180^\circ-2\phi_0$
- $\alpha=180^\circ$ → the ray comes back the same way

**3. What do I want, and what is equal to what?**

- I want: The condition for $180^\circ$.
- **My strategy:** **Add the turns: $\alpha=180^\circ+2\theta_0-4\phi_0$.** For $180^\circ$: $\theta_0=2\phi_0$.

**4. Which concept, and why?**

- $n_1\sin i=n_2\sin r$: Bending at a surface. Angles are counted from the normal.
- $\sin2\phi=2\sin\phi\cos\phi$: Makes the condition easy.

📖 **Not clear yet? Read:** [Lesson 2: Bending](./00-learn.md#2-bending) · [Lesson 9: Colours](./00-learn.md#9-colours)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Add the turns: $\alpha=180^\circ+2\theta_0-4\phi_0$.** For $180^\circ$: $\theta_0=2\phi_0$.

**Step 1.** Condition with Snell:

$$\underbrace{2\sin\phi_0\cos\phi_0}_{\text{sine of the double angle}}=\underbrace{n\sin\phi_0}_{\text{Snell}}\quad\Rightarrow\quad\phi_0=0\ \text{ or }\ \cos\phi_0=\dfrac n2$$

**Step 2.** $n=2$: $\cos\phi_0=1$, also $0$. P: only $0^\circ$ (5).

**Step 3.** $n=\sqrt3$: $\phi_0=30^\circ$, $\theta_0=60^\circ$. Q: (2), R: (1).

**Step 4.** S: $\sin\phi_0=\dfrac{\sin45^\circ}{\sqrt2}=\dfrac12$, $30^\circ$. $\ \alpha=180+90-120=150^\circ$ (4).

**✅ Answer.** (A) P→5, Q→2, R→1, S→4

**🔍 Does it make sense?** $\theta_0=0$ (straight at the centre) always comes straight back ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing by $\sin\phi_0$ and losing the solution $0^\circ$.
- **Remember:** Before dividing: can the factor be zero?

</details>

---

<a id="ja8"></a>
### JA8 · A lens at the bottom of a beaker

`JEE Advanced 2024 · Paper 1` · one or more correct · ★★☆

![JA8 A lens at the bottom of a beaker](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

A beaker has a thin plano-convex glass base ($n=1.60$, radius $9$ cm, curved side up). The flat underside is a mirror. A liquid of the index $n$ is filled in just up to the top of the glass. A point object at the height $h$ has its image at its own place. Which pairs are correct?

- **(A)** $n=1.42$, $h=50$ cm
- **(B)** $n=1.35$, $h=36$ cm
- **(C)** $n=1.45$, $h=65$ cm
- **(D)** $n=1.48$, $h=85$ cm

**What it tests:** The light must go back its own way.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** The image lies on the object if the rays return the same way. For this they must hit the flat mirror at right angles. So they are parallel inside the glass.

**2. What do the words tell me?**

- image at its own place → rays hit the mirror at a right angle
- flat mirror → rays parallel to the axis: object at the focal point
- liquid → a second thin lens, plano-concave

**3. What do I want, and what is equal to what?**

- I want: $h$ as a function of $n$.
- **My strategy:** **Focal length of glass lens + liquid lens. $h$ is equal to it.**

**4. Which concept, and why?**

- $\dfrac1f=\dfrac{n_{glass}-1}R-\dfrac{n-1}R$: Two thin lenses in contact. The liquid lens is hollow on the side of the glass: minus.

📖 **Not clear yet? Read:** [Lesson 6: Lenses](./00-learn.md#6-lenses) · [Lesson 7: Powers and chains](./00-learn.md#7-powers-and-chains) · [Lesson 12: Silvered, cut, wet](./00-learn.md#12-silvered-cut-wet)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Focal length of glass lens + liquid lens. $h$ is equal to it.**

**Step 1.** Together:

$$\dfrac1h=\underbrace{\dfrac{0.60}9}_{\text{glass}}-\underbrace{\dfrac{n-1}9}_{\text{liquid}}=\dfrac{1.60-n}9\quad\Rightarrow\quad h=\dfrac9{1.60-n}$$

**Step 2.** $n=1.42$: $\dfrac9{0.18}=50$. **(A) true.** $n=1.35$: $\dfrac9{0.25}=36$. **(B) true.**

**Step 3.** $n=1.45$: $60$, not $65$. **(C) false.** $n=1.48$: $75$, not $85$. **(D) false.**

**✅ Answer.** (A), (B)

**🔍 Does it make sense?** $n=1.60$: glass and liquid are optically the same, no lens at all, $h\to\infty$ ✓.

**🩺 Postmortem**

- **Where students slip:** Setting $h=2f$, as for a curved mirror.
- **Remember:** Lens with a flat mirror behind it: object at $f$.

</details>

---

<a id="ja9"></a>
### JA9 · Between two mirrors in glass

`JEE Advanced 2025 · Paper 2` · one or more correct · ★★★

![JA9 Between two mirrors in glass](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

Two equal concave mirrors (focal length $f$) face each other. In the middle stands a glass slab (thickness $t$, index $n_0$). A point source $S$ sits in the centre of the slab. For which distances of the mirrors does an image form at $S$?

- **(A)** $4f+\left(1-\dfrac1{n_0}\right)t$
- **(B)** $2f+\left(1-\dfrac1{n_0}\right)t$
- **(C)** $4f+(n_0-1)t$
- **(D)** $2f+(n_0-1)t$

**What it tests:** Two ways to come home.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** Either the light goes back its own way after one mirror. Or it leaves the first mirror parallel, crosses over, and the second mirror collects it at $S$.

**2. What do the words tell me?**

- source inside the glass → seen from outside it seems nearer: $\frac t{2n_0}$ instead of $\frac t2$
- back its own way → $S$ at the centre of curvature: $2f$
- parallel → $S$ at the focal point: $f$

**3. What do I want, and what is equal to what?**

- I want: The distance $D$ of the mirrors.
- **My strategy:** **Seen distance from $S$ to a mirror = $2f$ or = $f$.**

**4. Which concept, and why?**

- seen distance $=\dfrac D2-\dfrac t2+\dfrac t{2n_0}$: Half the glass counts only with $\frac1{n_0}$, as in water.

📖 **Not clear yet? Read:** [Lesson 1: Mirrors and signs](./00-learn.md#1-mirrors-and-signs) · [Lesson 3: Not as deep as it looks](./00-learn.md#3-not-as-deep-as-it-looks)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Seen distance from $S$ to a mirror = $2f$ or = $f$.**

**Step 1.** Way 1:

$$\underbrace{\dfrac D2-\dfrac t2\Big(1-\dfrac1{n_0}\Big)}_{\text{seen distance}}=\underbrace{2f}_{\text{centre of curvature}}\quad\Rightarrow\quad D=4f+\Big(1-\dfrac1{n_0}\Big)t$$

**(A) true.**

**Step 2.** Way 2: the same with $f$: $D=2f+\left(1-\dfrac1{n_0}\right)t$. The parallel light is not changed by the slab. **(B) true.**

**Step 3.** $(n_0-1)t$ is the extra way of the light in glass, not the shift of the image. **(C), (D) false.**

**✅ Answer.** (A), (B)

**🔍 Does it make sense?** Without glass ($t=0$): $4f$ and $2f$ ✓.

**🩺 Postmortem**

- **Where students slip:** Mixing up the shift $\left(1-\frac1n\right)t$ with the path difference $(n-1)t$ of wave optics.
- **Remember:** Shift of an image: $\left(1-\frac1n\right)t$. Extra optical path: $(n-1)t$.

</details>

---

<a id="ja10"></a>
### JA10 · Lens between two mirrors

`JEE Advanced 2023 · Paper 1` · numerical value · ★★★

![JA10 Lens between two mirrors](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

On one axis stand: concave mirror $M_1$ (radius $20$ cm), convex lens $L$ ($f=10$ cm), concave mirror $M_2$ (radius $24$ cm). $L$ and $M_2$ are $20$ cm apart, the point object $S$ is in the middle between them. The distance between $L$ and $M_1$ is $\frac n7$ cm, and one of the images falls on $S$. Find $n$.

**What it tests:** Follow the light, step by step.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Light that first goes to $M_2$ comes back and passes the lens. If it then hits $M_1$ so that it returns its own way, it ends at $S$ again.

**2. What do the words tell me?**

- $S$ $10$ cm from $M_2$, $f_2=12$ → inside the focal length: virtual image behind $M_2$
- returns its own way → light aims at the centre of curvature of $M_1$
- $\frac n7$ → sevenths will come out

**3. What do I want, and what is equal to what?**

- I want: The place of $M_1$.
- **My strategy:** **$S$ → $M_2$ → $L$ → point $X$. Put the centre of curvature of $M_1$ at $X$.**

**4. Which concept, and why?**

- $\dfrac1v+\dfrac1u=\dfrac1f$, $\ m=-\dfrac vu$: Mirror. Concave mirror: in front everything is negative ($u$, $v$, $f$).
- $\dfrac1v-\dfrac1u=\dfrac1f$, $\ m=\dfrac vu$: Lens. Count along the light: the object on the left has a negative $u$.

📖 **Not clear yet? Read:** [Lesson 1: Mirrors and signs](./00-learn.md#1-mirrors-and-signs) · [Lesson 6: Lenses](./00-learn.md#6-lenses) · [Lesson 7: Powers and chains](./00-learn.md#7-powers-and-chains)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **$S$ → $M_2$ → $L$ → point $X$. Put the centre of curvature of $M_1$ at $X$.**

**Step 1.** $M_2$ (lengths): $\dfrac1v=\dfrac1{12}-\dfrac1{10}=-\dfrac1{60}$: virtual, $60$ cm behind $M_2$. That is $80$ cm from $L$.

**Step 2.** Lens: $\dfrac1{x}=\dfrac1{10}-\dfrac1{80}=\dfrac7{80}$, so $x=\dfrac{80}7$ cm on the other side.

**Step 3.** Centre of curvature there:

$$\underbrace{\dfrac{80}7}_{\text{to X}}+\underbrace{20}_{\text{radius of M1}}=\dfrac{220}7\quad\Rightarrow\quad n=220$$

**✅ Answer.** $n=220$ (also accepted: $80$ and $150$)

**🔍 Does it make sense?** The light comes back exactly the way it went, over $M_2$ to $S$ ✓.

**🩺 Postmortem**

- **Where students slip:** Starting only with the light that goes from $S$ directly to the lens.
- **Remember:** An image on the object: look for a way that the light goes back.

> Other ways home: **$n=80$**: $X$ lies directly on $M_1$. A point on a mirror is its own image, and the light goes back symmetrically. **$n=150$**: light goes from $S$ (focal point of $L$) through the lens and runs parallel. $M_1$ collects it $10$ cm in front of itself. If this point is $X$, the light goes over $L$ and $M_2$ back to $S$: $\frac{80}7+10=\frac{150}7$. As far as we know, all three values were accepted.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Ray Optics, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2021 Paper 1, 2022 Papers 1 and 2, 2023 Paper 1, 2024 Papers 1 and 2, 2025 Paper 2, 2026 Paper 2. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. All ten are retold from the official papers. The answers of 2025 and 2026 are printed there and agree. The papers of 2021 to 2024 print no answers; there we rely on our own calculation.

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
