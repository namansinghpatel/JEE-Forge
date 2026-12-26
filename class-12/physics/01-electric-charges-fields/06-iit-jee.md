# Electric Charges and Fields — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) A third sphere visits · [JM2](#jm2) Where nobody wins · [JM3](#jm3) In front of and beside a dipole · [JM4](#jm4) Half a ring · [JM5](#jm5) Pushed away from the wall · [JM6](#jm6) The same angle in water · [JM7](#jm7) An electron is pulled aside · [JM8](#jm8) Around a charged wire · [JM9](#jm9) A field that grows · [JM10](#jm10) A charge on the lid

**🟥 JEE Advanced** — [JA1](#ja1) Ice cream with a charge · [JA2](#ja2) Pairs of dipoles · [JA3](#ja3) Hit the target in the field · [JA4](#ja4) Through the side of a can · [JA5](#ja5) A wire above a rectangle · [JA6](#ja6) A wire through a ball · [JA7](#ja7) A turning dipole near a ball · [JA8](#ja8) A ball in a can · [JA9](#ja9) A disc that thins out · [JA10](#ja10) Dipole, charge and spring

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
| identical spheres touch | same share for both |
| field zero between | set both fields equal, take the root |
| in a liquid | push $\frac FK$, weight minus buoyancy |
| flies through a field | throw with $a=\frac{qE}m$ |
| charge on a face | complete the cube |
| flux through a part | which part of all directions? |
| cap, lid | part $\frac{1-\cos\theta}2$ |
| density $\sigma(r)$ | add rings $2\pi r\thinspace dr$ |

Two families: **forces and fields** (arrows, balance, flight) and **flux** (which charge is inside, which part of the directions). In flux tasks do not integrate, count.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · A third sphere visits

`JEE Main 2024 · 6 April, Shift 2` · single correct · ★☆☆

![JM1 A third sphere visits](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

Two identical metal spheres $P$ and $S$, each with the charge $Q$, repel each other with $16$ N. A third identical sphere without charge touches first $P$, then $S$, and is taken away. The new force between $P$ and $S$ is

- **(A)** $1$ N
- **(B)** $6$ N
- **(C)** $12$ N
- **(D)** $4$ N

**What it tests:** Charge is shared at every contact.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** The third sphere arrives empty. It takes some charge from $P$, brings it along to $S$ and shares again.

**2. What do the words tell me?**

- identical spheres → after the contact both have the same charge
- without charge → starts with $0$
- first $P$, then $S$ → two sharings, one after the other

**3. What do I want, and what is equal to what?**

- I want: The new force.
- **My strategy:** **Follow the charge step by step.** The force changes like the product of the charges.

**4. Which concept, and why?**

- after contact: $\dfrac{q_1+q_2}2$ each: Same size, same share.
- $F=\dfrac{kq_1q_2}{r^2}$: Coulomb’s law, $k=\dfrac1{4\pi\epsilon_0}=9\times10^9$.

📖 **Not clear yet? Read:** [Lesson 2: Charging without touching](./00-learn.md#2-charging-without-touching) · [Lesson 3: How strong is the force?](./00-learn.md#3-how-strong-is-the-force)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Follow the charge step by step.** The force changes like the product of the charges.

**Step 1.** With $P$: $\dfrac{Q+0}2=\dfrac Q2$ each.

**Step 2.** With $S$: $\dfrac{\frac Q2+Q}2=\dfrac34Q$ each.

**Step 3.** Force:

$$F=16\cdot\underbrace{\dfrac12}_{\text{P}}\cdot\underbrace{\dfrac34}_{\text{S}}=6\ \mathrm N$$

**✅ Answer.** (B) $6$ N

**🔍 Does it make sense?** Both charges became smaller, so the force did too. ✓

**🩺 Postmortem**

- **Where students slip:** Giving $S$ also $\frac Q2$: this gives $4$ N, option (D). But the visitor is not empty the second time.
- **Remember:** $F\propto q_1q_2$: multiply the factors.

</details>

---

<a id="jm2"></a>
### JM2 · Where nobody wins

`JEE Main 2025 · 2 April, Shift 1` · single correct · ★☆☆

![JM2 Where nobody wins](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

A charge $+q$ is at the origin, a charge $+9q$ at $(d,0,0)$. At which point between them is the electric field zero?

- **(A)** $\left(\frac{3d}4,0,0\right)$
- **(B)** $\left(\frac d4,0,0\right)$
- **(C)** $\left(\frac{4d}3,0,0\right)$
- **(D)** $\left(\frac d3,0,0\right)$

**What it tests:** Two fields of equal strength.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** Between two positive charges the fields push against each other. Somewhere they are equally strong. This place is near the weaker charge.

**2. What do the words tell me?**

- between them → the two fields are opposite
- field zero → both are equally large
- $q$ and $9q$ → root of $9$ is $3$: three times the distance

**3. What do I want, and what is equal to what?**

- I want: The distance $x$ from $q$.
- **My strategy:** **Field of $q$ = field of $9q$.** Take the root on both sides.

**4. Which concept, and why?**

- $E=\dfrac{kq}{r^2}$: Field of a point charge.

📖 **Not clear yet? Read:** [Lesson 5: A force that waits: the field](./00-learn.md#5-a-force-that-waits-the-field)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Field of $q$ = field of $9q$.** Take the root on both sides.

**Step 1.** Equal:

$$\underbrace{\dfrac{kq}{x^2}}_{\text{from q}}=\underbrace{\dfrac{9kq}{(d-x)^2}}_{\text{from 9q}}\quad\Rightarrow\quad\dfrac1x=\dfrac3{d-x}$$

**Step 2.** $d-x=3x$, so $x=\dfrac d4$.

**✅ Answer.** (B) $\left(\frac d4,0,0\right)$

**🔍 Does it make sense?** Distances $\frac d4$ and $\frac{3d}4$: ratio $3$, squared $9$. ✓

**🩺 Postmortem**

- **Where students slip:** Giving the distance from the larger charge: $\frac{3d}4$, option (A).
- **Remember:** Zero point: nearer to the smaller charge, distances like the roots.

</details>

---

<a id="jm3"></a>
### JM3 · In front of and beside a dipole

`JEE Main 2024 · 5 April, Shift 2` · numerical value · ★☆☆

![JM3 In front of and beside a dipole](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A short dipole makes the field $E$ at the point $P$ on its axis, at the distance $r$. At the point $R$ on the equatorial line, at the distance $2r$, the field is $\dfrac Ex$. Find $x$.

**What it tests:** Two effects: place and distance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** In front of a dipole the field is twice as strong as beside it. And with the distance it dies quickly, with the third power.

**2. What do the words tell me?**

- axis → $\frac{2kp}{r^3}$
- equatorial line → $\frac{kp}{r^3}$
- distance $2r$ → third power: $2^3=8$

**3. What do I want, and what is equal to what?**

- I want: The factor $x$.
- **My strategy:** **Place gives a factor $2$, distance gives a factor $8$.** Multiply.

**4. Which concept, and why?**

- $E_{\text{axis}}=\dfrac{2kp}{r^3}$, $\ E_{\text{side}}=\dfrac{kp}{r^3}$: On the axis along $\vec p$, sideways against $\vec p$ and half as large.

📖 **Not clear yet? Read:** [Lesson 8: Plus and minus together: the dipole](./00-learn.md#8-plus-and-minus-together-the-dipole)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Place gives a factor $2$, distance gives a factor $8$.** Multiply.

**Step 1.** Ratio:

$$x=\underbrace{2}_{\text{axis to side}}\cdot\underbrace{2^3}_{\text{double distance}}=16$$

**✅ Answer.** $x=16$

**🔍 Does it make sense?** $\frac{2kp}{r^3}$ against $\frac{kp}{8r^3}$: ratio $16$. ✓

**🩺 Postmortem**

- **Where students slip:** Using the square of the distance as for one charge. For a dipole it is the third power.
- **Remember:** Dipole: $\frac1{r^3}$; axis twice the side.

</details>

---

<a id="jm4"></a>
### JM4 · Half a ring

`JEE Main 2026 · 6 April, Shift 1` · single correct · ★★☆

![JM4 Half a ring](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

A thin half ring of the radius $35$ cm has the charge $Q$, spread evenly. At its centre the field is $100$ V/m. $Q$ in nC is ($\epsilon_0=8.85\times10^{-12}$, $\pi=3.14$)

- **(A)** $2.14$
- **(B)** $2.44$
- **(C)** $3.25$
- **(D)** $0.7$

**What it tests:** Field of an arc.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** Every small piece of the ring pushes away from itself. Left and right cancel. Only the part along the axis of symmetry stays.

**2. What do the words tell me?**

- half ring → the sideways parts cancel in pairs
- centre → all pieces are equally far away
- spread evenly → charge per length $\lambda=\frac Q{\pi R}$

**3. What do I want, and what is equal to what?**

- I want: $Q$.
- **My strategy:** **Use the field of the half ring** and solve for $Q$.

**4. Which concept, and why?**

- $E=\dfrac{2k\lambda}R$ with $\lambda=\dfrac Q{\pi R}$: Adding the axis parts of a half ring gives the factor $2$.

📖 **Not clear yet? Read:** [Lesson 9: Many small charges: ring, arc, wire](./00-learn.md#9-many-small-charges-ring-arc-wire)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Use the field of the half ring** and solve for $Q$.

**Step 1.** Together:

$$E=\underbrace{\dfrac{2k}{R}}_{\text{half ring}}\cdot\underbrace{\dfrac Q{\pi R}}_{\text{charge per length}}\quad\Rightarrow\quad Q=\dfrac{\pi R^2E}{2k}$$

**Step 2.** $Q=\dfrac{3.14\cdot0.35^2\cdot100}{2\cdot9\times10^9}=2.14\times10^{-9}$ C.

**✅ Answer.** (A) $2.14$

**🔍 Does it make sense?** If the whole charge sat at one point: $\frac{kQ}{R^2}=157$ V/m. The ring gives less, because parts cancel. ✓

**🩺 Postmortem**

- **Where students slip:** Using $\frac{kQ}{R^2}$: this forgets the directions.
- **Remember:** Arc with the angle $\theta$: $E=\frac{2k\lambda}R\sin\frac\theta2$. Half ring: $\sin90^\circ=1$.

</details>

---

<a id="jm5"></a>
### JM5 · Pushed away from the wall

`JEE Main 2024 · 1 February, Shift 2` · numerical value · ★★☆

![JM5 Pushed away from the wall](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A charged wall makes an even field of $2\times10^4$ N/C at right angles to it. A particle of $2$ g hangs at the wall on a silk thread of $20$ cm and rests at a distance of $10$ cm from the wall. Its charge is $\dfrac1{\sqrt x}\ \mathrm{\mu C}$. Find $x$. ($g=10\ \mathrm{m/s^2}$)

**What it tests:** Three forces in balance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The field pushes the particle away from the wall, the weight pulls it down, the thread holds both.

**2. What do the words tell me?**

- thread $20$ cm, distance $10$ cm → $\sin\theta=\frac12$, so $\theta=30^\circ$
- rests → forces are balanced
- even field → force $qE$, the same everywhere

**3. What do I want, and what is equal to what?**

- I want: $q$.
- **My strategy:** **Sideways force : weight = $\tan\theta$.**

**4. Which concept, and why?**

- $\tan\theta=\dfrac{qE}{mg}$: The thread points along the sum of both forces.

📖 **Not clear yet? Read:** [Lesson 5: A force that waits: the field](./00-learn.md#5-a-force-that-waits-the-field) · [Class 11 Laws of Motion, Lesson 4: Forces come in pairs](../../../class-11/physics/03-laws-of-motion/00-learn.md#4-forces-come-in-pairs)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Sideways force : weight = $\tan\theta$.**

**Step 1.** Balance:

$$\underbrace{q\cdot2\times10^4}_{\text{push of the wall}}=\underbrace{2\times10^{-3}\cdot10}_{\text{weight}}\cdot\tan30^\circ$$

**Step 2.** $q=\dfrac{0.02}{2\times10^4\cdot\sqrt3}=\dfrac{1}{\sqrt3}\times10^{-6}$ C.

**✅ Answer.** $x=3$

**🔍 Does it make sense?** About $0.58\ \mathrm{\mu C}$, a typical charge from rubbing. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $\tan\theta=\frac{10}{20}$. The thread is the long side, so $\frac{10}{20}$ is the sine.
- **Remember:** Hanging body with a sideways force: $\tan\theta=\frac{\text{sideways}}{\text{weight}}$.

</details>

---

<a id="jm6"></a>
### JM6 · The same angle in water

`JEE Main 2024 · 1 February, Shift 1` · numerical value · ★★☆

![JM6 The same angle in water](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

Two identical charged spheres hang on equally long threads from one point. In water the angle between the threads stays the same. Density of the spheres $1.5$ g/cc, of water $1$ g/cc. Find the dielectric constant of water in this problem.

**What it tests:** Two forces become weaker by the same factor.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Water weakens the electric push. But it also lifts the spheres, so they seem lighter. The angle is the same, so both must have become weaker by the same factor.

**2. What do the words tell me?**

- angle stays the same → $\frac{\text{push}}{\text{weight}}$ is the same
- dielectric constant $K$ → push becomes $\frac FK$
- densities → buoyancy takes away $\frac{1}{1.5}$ of the weight

**3. What do I want, and what is equal to what?**

- I want: $K$.
- **My strategy:** **Factor of the push = factor of the weight.**

**4. Which concept, and why?**

- $F_{\text{water}}=\dfrac FK$: Coulomb force in a medium.
- $W_{\text{water}}=W\left(1-\dfrac{\rho_w}{\rho}\right)$: Weight minus buoyancy.

📖 **Not clear yet? Read:** [Lesson 3: How strong is the force?](./00-learn.md#3-how-strong-is-the-force) · [Class 11 Fluids, Lesson 6: Narrow means fast](../../../class-11/physics/08-mechanical-properties-of-fluids/00-learn.md#6-narrow-means-fast)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Factor of the push = factor of the weight.**

**Step 1.** Same factor:

$$\underbrace{\dfrac1K}_{\text{push}}=\underbrace{1-\dfrac1{1.5}}_{\text{weight}}=\dfrac13$$

**✅ Answer.** $K=3$

**🔍 Does it make sense?** In water the spheres weigh only a third. So a third of the push is enough. ✓ (Real water has about $80$; this is only a number for the task.)

**🩺 Postmortem**

- **Where students slip:** Forgetting the buoyancy: then no $K$ except $1$ would fit.
- **Remember:** $K=\dfrac{\rho}{\rho-\rho_{\text{liquid}}}$.

</details>

---

<a id="jm7"></a>
### JM7 · An electron is pulled aside

`JEE Main 2025 · 22 January, Shift 1` · single correct · ★★☆

![JM7 An electron is pulled aside](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

An electron flies between two plates of the length $10$ cm. Its velocity along the plates is $10^6$ m/s. The field between the plates is $9.1$ V/cm. When it leaves, its velocity across the plates is ($m=9.1\times10^{-31}$ kg, $e=1.6\times10^{-19}$ C)

- **(A)** $1\times10^6$ m/s
- **(B)** $16\times10^6$ m/s
- **(C)** $16\times10^4$ m/s
- **(D)** $0$

**What it tests:** Like a stone thrown sideways.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Along the plates nothing pulls: it flies on evenly. Across the plates the field pulls all the time: it gets faster and faster.

**2. What do the words tell me?**

- velocity along the plates → stays the same, gives the time
- $9.1$ V/cm → $910$ V/m
- leaves → after the time $\frac{\text{length}}{\text{speed}}$

**3. What do I want, and what is equal to what?**

- I want: The velocity across.
- **My strategy:** **Time from the flight along, speed from the acceleration across.**

**4. Which concept, and why?**

- $a=\dfrac{eE}m$: Force $eE$ on the electron.
- $v=at$: Starts with zero across.

📖 **Not clear yet? Read:** [Lesson 7: Flying through a field](./00-learn.md#7-flying-through-a-field) · [Class 11 Kinematics, Lesson 7: Two motions at the same time](../../../class-11/physics/02-kinematics/00-learn.md#7-two-motions-at-the-same-time)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Time from the flight along, speed from the acceleration across.**

**Step 1.** Time: $t=\dfrac{0.1}{10^6}=10^{-7}$ s.

**Step 2.** Across:

$$v=\underbrace{\dfrac{1.6\times10^{-19}\cdot910}{9.1\times10^{-31}}}_{\text{acceleration}}\cdot\underbrace{10^{-7}}_{\text{time}}=16\times10^6\ \mathrm{m/s}$$

**✅ Answer.** (B) $16\times10^6$ m/s

**🔍 Does it make sense?** $a=1.6\times10^{14}\ \mathrm{m/s^2}$: enormous, because the electron is so light. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting that $9.1$ V/cm is $910$ V/m.
- **Remember:** Field across a path: a projectile with $a=\frac{qE}m$ instead of $g$.

</details>

---

<a id="jm8"></a>
### JM8 · Around a charged wire

`JEE Main 2024 · 30 January, Shift 2` · single correct · ★★☆

![JM8 Around a charged wire](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A particle with the charge $-q$ and the mass $m$ circles with the radius $r$ around a very long wire with the charge per length $+\lambda$. The time $T$ for one round is ($k$: Coulomb’s constant)

- **(A)** $T^2=\dfrac{4\pi^2m}{2k\lambda q}r^3$
- **(B)** $T=\dfrac1{2\pi r}\sqrt{\dfrac m{2k\lambda q}}$
- **(C)** $T=\dfrac1{2\pi}\sqrt{\dfrac{2k\lambda q}m}$
- **(D)** $T=2\pi r\sqrt{\dfrac m{2k\lambda q}}$

**What it tests:** The pull is the centripetal force.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The positive wire pulls the negative particle. This pull bends its path into a circle, like gravity for a satellite.

**2. What do the words tell me?**

- very long wire → field $\frac{2k\lambda}r$
- circles → pull = centripetal force
- one round → $T=\frac{2\pi r}v$

**3. What do I want, and what is equal to what?**

- I want: $T$.
- **My strategy:** **Pull of the wire = $\frac{mv^2}r$.** From $v$ to $T$.

**4. Which concept, and why?**

- $E=\dfrac{\lambda}{2\pi\epsilon_0r}=\dfrac{2k\lambda}r$: Long line of charge, from Gauss’s law.
- $F=\dfrac{mv^2}r$: Needed for a circle.

📖 **Not clear yet? Read:** [Lesson 12: The clever surface: wire, sheet, ball](./00-learn.md#12-the-clever-surface-wire-sheet-ball) · [Class 11 Laws of Motion, Lesson 9: Tied together: strings and pulleys](../../../class-11/physics/03-laws-of-motion/00-learn.md#9-tied-together-strings-and-pulleys)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Pull of the wire = $\frac{mv^2}r$.** From $v$ to $T$.

**Step 1.** Set equal:

$$\underbrace{q\cdot\dfrac{2k\lambda}r}_{\text{pull}}=\underbrace{\dfrac{mv^2}r}_{\text{for the circle}}\quad\Rightarrow\quad v=\sqrt{\dfrac{2k\lambda q}m}$$

**Step 2.** $T=\dfrac{2\pi r}v=2\pi r\sqrt{\dfrac m{2k\lambda q}}$.

**✅ Answer.** (D) $T=2\pi r\sqrt{\dfrac m{2k\lambda q}}$

**🔍 Does it make sense?** The speed is the same for every radius, so $T$ grows evenly with $r$. ✓

**🩺 Postmortem**

- **Where students slip:** Using $\frac{1}{r^2}$ for the field of the wire. A long wire has $\frac1r$.
- **Remember:** Long wire: $v$ does not depend on $r$.

</details>

---

<a id="jm9"></a>
### JM9 · A field that grows

`JEE Main 2024 · 9 April, Shift 2` · numerical value · ★★☆

![JM9 A field that grows](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

In a region the field is $\vec E=2x\thinspace \hat i$ (N/C, $x$ in m). A cube with the edge $2$ m stands with one corner at the origin and its edges along the axes. Find the flux through the cube in $\mathrm{N\thinspace m^2/C}$.

**What it tests:** Which faces does the field cross?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The field runs only along $x$. It goes through the left and the right face. It slides along the other four.

**2. What do the words tell me?**

- along $\hat i$ → four faces have no flux
- left face at $x=0$ → field zero
- right face at $x=2$ → field $4$ N/C

**3. What do I want, and what is equal to what?**

- I want: The total flux.
- **My strategy:** **Out through the right face minus in through the left face.**

**4. Which concept, and why?**

- $\Phi=EA$: Field at right angles to the face.

📖 **Not clear yet? Read:** [Lesson 10: Counting the lines: flux](./00-learn.md#10-counting-the-lines-flux) · [Lesson 11: Gauss: lines tell the charge](./00-learn.md#11-gauss-lines-tell-the-charge)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Out through the right face minus in through the left face.**

**Step 1.** Sum:

$$\Phi=\underbrace{(2\cdot2)\cdot2^2}_{\text{right: out}}-\underbrace{0\cdot2^2}_{\text{left: in}}=16$$

**✅ Answer.** $16\ \mathrm{N\thinspace m^2/C}$

**🔍 Does it make sense?** More goes out than comes in. So there is positive charge inside: $16\thinspace \epsilon_0$. ✓

**🩺 Postmortem**

- **Where students slip:** Saying the flux is zero because the same field goes in and out. That is true only for an even field.
- **Remember:** Flux not zero = charge inside.

</details>

---

<a id="jm10"></a>
### JM10 · A charge on the lid

`JEE Main 2023 · 29 January, Shift 1` · single correct · ★★★

![JM10 A charge on the lid](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A cuboid has the edges $2L\times2L\times L$. A charge $q$ sits in the middle of a face $S$ of the area $4L^2$. The flux through the face opposite to $S$ is

- **(A)** $\dfrac q{2\epsilon_0}$
- **(B)** $\dfrac q{3\epsilon_0}$
- **(C)** $\dfrac q{12\epsilon_0}$
- **(D)** $\dfrac q{6\epsilon_0}$

**What it tests:** Complete the picture to a cube.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The charge sits on the surface. Put a second equal box on top. Then the charge is in the middle of a cube, and all six faces are equal.

**2. What do the words tell me?**

- $2L\times2L\times L$ → half of a cube with the edge $2L$
- middle of the face $S$ → centre of the full cube
- opposite face → one of the six faces of the full cube

**3. What do I want, and what is equal to what?**

- I want: The flux through one face.
- **My strategy:** **Double the box: the charge is in the centre of a cube.** One face gets a sixth.

**4. Which concept, and why?**

- $\Phi=\dfrac{q_{\text{inside}}}{\epsilon_0}$: Gauss: all field lines of the charge inside must come out through the closed surface.
- By symmetry equal parts get equal flux.: The charge does not prefer any side.

📖 **Not clear yet? Read:** [Lesson 11: Gauss: lines tell the charge](./00-learn.md#11-gauss-lines-tell-the-charge)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Double the box: the charge is in the centre of a cube.** One face gets a sixth.

**Step 1.** One of six:

$$\Phi=\underbrace{\dfrac q{\epsilon_0}}_{\text{all lines}}\cdot\underbrace{\dfrac16}_{\text{one face}}$$

**✅ Answer.** (D) $\dfrac q{6\epsilon_0}$

**🔍 Does it make sense?** The original box gets $\frac{q}{2\epsilon_0}$: the opposite face $\frac16$, the four half sides $4\cdot\frac1{12}$. Together $\frac12$. ✓

**🩺 Postmortem**

- **Where students slip:** Taking a sixth of the half: $\frac{q}{12\epsilon_0}$, option (C). The opposite face belongs completely to the cube.
- **Remember:** Charge on a face, an edge, a corner: complete it to a full cube.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Ice cream with a charge

`JEE Advanced 2022 · Paper 2` · numerical value · ★☆☆

![JA1 Ice cream with a charge](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

A closed surface consists of a cone (height $h$, radius $R$, tip down) and a hemisphere of the radius $R$ on top. A charge $q$ sits in the centre of the circle where they meet. The flux through the cone surface is $\dfrac{nq}{6\epsilon_0}$. Find $n$.

**What it tests:** Half of the lines.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** From the charge, lines run evenly in all directions. Half go up through the hemisphere, half go down. All that go down must cross the cone.

**2. What do the words tell me?**

- closed surface → Gauss: all lines come out
- centre of the circle → half up, half down
- height $h$ → does not matter

**3. What do I want, and what is equal to what?**

- I want: The flux through the cone.
- **My strategy:** **Count directions, not areas:** the cone catches exactly the lower half.

**4. Which concept, and why?**

- $\Phi=\dfrac{q_{\text{inside}}}{\epsilon_0}$: Gauss: all field lines of the charge inside must come out through the closed surface.
- By symmetry equal parts get equal flux.: The charge does not prefer any side.

📖 **Not clear yet? Read:** [Lesson 10: Counting the lines: flux](./00-learn.md#10-counting-the-lines-flux) · [Lesson 11: Gauss: lines tell the charge](./00-learn.md#11-gauss-lines-tell-the-charge)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Count directions, not areas:** the cone catches exactly the lower half.

**Step 1.** Half:

$$\underbrace{\dfrac12\cdot\dfrac q{\epsilon_0}}_{\text{lower half}}=\dfrac{n\thinspace q}{6\epsilon_0}\quad\Rightarrow\quad n=3$$

**✅ Answer.** $n=3$

**🔍 Does it make sense?** A pointed or a flat cone: every line that goes down still crosses it. ✓

**🩺 Postmortem**

- **Where students slip:** Trying to integrate over the cone. The shape does not count.
- **Remember:** Flux from a point charge depends only on the part of all directions.

</details>

---

<a id="ja2"></a>
### JA2 · Pairs of dipoles

`JEE Advanced 2025 · Paper 1` · matching list · ★★☆

![JA2 Pairs of dipoles](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

Two equal dipoles $p$ are $2r$ apart along $x$. $X$ is the middle. Match the pictures P, Q, R, S with the field at $X$. (1) $0$; (2) $-\dfrac p{2\pi\epsilon_0r^3}\hat j$; (3) $-\dfrac p{4\pi\epsilon_0r^3}(\hat i-\hat j)$; (4) $\dfrac p{4\pi\epsilon_0r^3}(2\hat i-\hat j)$; (5) $\dfrac p{\pi\epsilon_0r^3}\hat i$

- **(A)** P→3, Q→1, R→2, S→4
- **(B)** P→4, Q→5, R→3, S→1
- **(C)** P→2, Q→1, R→4, S→5
- **(D)** P→2, Q→1, R→3, S→5

**What it tests:** Axis or side, and the direction.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** Every dipole makes its own field at $X$. A standing dipole has $X$ at its side. A lying dipole has $X$ on its axis.

**2. What do the words tell me?**

- arrow up or down → $X$ is beside it: field $\frac{kp}{r^3}$ **against** the arrow
- arrow along $x$ → $X$ is on the axis: field $\frac{2kp}{r^3}$ **along** the arrow
- two dipoles → add as arrows

**3. What do I want, and what is equal to what?**

- I want: The field at $X$ for each pair.
- **My strategy:** **Write one field per dipole, then add.** Short name: $\frac{kp}{r^3}=e$.

**4. Which concept, and why?**

- $E_{\text{axis}}=\dfrac{2kp}{r^3}$, $\ E_{\text{side}}=\dfrac{kp}{r^3}$: On the axis along $\vec p$, sideways against $\vec p$ and half as large.

📖 **Not clear yet? Read:** [Lesson 8: Plus and minus together: the dipole](./00-learn.md#8-plus-and-minus-together-the-dipole)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Write one field per dipole, then add.** Short name: $\frac{kp}{r^3}=e$.

**Step 1.** P:

$$\underbrace{-e\thinspace \hat j}_{\text{left}}\underbrace{-e\thinspace \hat j}_{\text{right}}=-2e\thinspace \hat j=-\dfrac p{2\pi\epsilon_0r^3}\hat j$$

This is (2).

**Step 2.** Q: $-e\hat j+e\hat j=0$. This is (1).

**Step 3.** R: $-e\hat j$ from the standing one, $+2e\hat i$ from the lying one: (4).

**Step 4.** S: $2e\hat i+2e\hat i=4e\hat i=\dfrac p{\pi\epsilon_0r^3}\hat i$: (5).

**✅ Answer.** (C) P→2, Q→1, R→4, S→5

**🔍 Does it make sense?** The strongest field is in S, where $X$ is on both axes. ✓

**🩺 Postmortem**

- **Where students slip:** Turning the axis field round for the right dipole in S. In front of and behind a dipole the field points **along** $\vec p$.
- **Remember:** Axis: along $\vec p$, double. Side: against $\vec p$, single.

</details>

---

<a id="ja3"></a>
### JA3 · Hit the target in the field

`JEE Advanced 2020 · Paper 1` · one or more correct · ★★☆

![JA3 Hit the target in the field](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A field of $400\sqrt3$ N/C points down. A positive particle ($\frac qm=10^{10}$ C/kg) starts with $2\sqrt{10}\times10^6$ m/s at the angle $\theta$ above the horizontal. The target $T$ is $5$ m away at the same height. Then

- **(A)** it hits $T$ at $45^\circ$
- **(B)** it hits $T$ at $30^\circ$ or at $60^\circ$
- **(C)** the time can be $\sqrt{\frac56}\ \mathrm{\mu s}$ or $\sqrt{\frac52}\ \mathrm{\mu s}$
- **(D)** the time is $\sqrt{\frac53}\ \mathrm{\mu s}$

**What it tests:** A throw with another g.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The field pulls the particle down with a constant force. This is an ordinary throw, only with a gigantic $g$. Weight does not matter here.

**2. What do the words tell me?**

- field down, positive charge → acceleration down $a=\frac{qE}m$
- same height → range formula $\frac{u^2\sin2\theta}a$
- $45^\circ$ or $30^\circ/60^\circ$ → test which one gives $5$ m

**3. What do I want, and what is equal to what?**

- I want: The angles and the times.
- **My strategy:** **Replace $g$ by $a=\frac{qE}m$** in the formulas of the throw.

**4. Which concept, and why?**

- $R=\dfrac{u^2\sin2\theta}a$: Range.
- $t=\dfrac{2u\sin\theta}a$: Time of flight.

📖 **Not clear yet? Read:** [Lesson 7: Flying through a field](./00-learn.md#7-flying-through-a-field) · [Class 11 Kinematics, Lesson 7: Two motions at the same time](../../../class-11/physics/02-kinematics/00-learn.md#7-two-motions-at-the-same-time)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Replace $g$ by $a=\frac{qE}m$** in the formulas of the throw.

**Step 1.** $a=10^{10}\cdot400\sqrt3=4\sqrt3\times10^{12}\ \mathrm{m/s^2}$.

**Step 2.** Range:

$$5=\underbrace{\dfrac{4\times10^{13}}{4\sqrt3\times10^{12}}}_{\text{u squared over a}}\cdot\sin2\theta\quad\Rightarrow\quad\sin2\theta=\dfrac{\sqrt3}2$$

**Step 3.** $2\theta=60^\circ$ or $120^\circ$: $\theta=30^\circ$ or $60^\circ$. **(B) true, (A) false.**

**Step 4.** $\theta=30^\circ$: $t=\dfrac{2\sqrt{10}\times10^6}{4\sqrt3\times10^{12}}=\sqrt{\frac56}\ \mathrm{\mu s}$. For $60^\circ$ it is $\sqrt3$ times as long: $\sqrt{\frac52}\ \mathrm{\mu s}$. **(C) true, (D) false.**

**✅ Answer.** (B), (C)

**🔍 Does it make sense?** At $45^\circ$ it would fly $5.8$ m, too far. ✓

**🩺 Postmortem**

- **Where students slip:** Finding only $30^\circ$. $\sin2\theta$ has two solutions: the flat and the high path.
- **Remember:** $\theta$ and $90^\circ-\theta$ give the same range.

</details>

---

<a id="ja4"></a>
### JA4 · Through the side of a can

`JEE Advanced 2024 · Paper 2` · numerical value · ★★☆

![JA4 Through the side of a can](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A charge sits in the centre $P$ of a cylinder. The edges of top and bottom are seen from $P$ under the angle $\theta$ to the axis. For $\theta=30^\circ$ the flux through the curved surface is $\Phi$. For $\theta=60^\circ$ it is $\dfrac\Phi{\sqrt n}$. Find $n$.

**What it tests:** Flux through a cap.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Some lines leave through the lids, the rest through the side. A wide angle means large lids: less is left for the side.

**2. What do the words tell me?**

- closed can → all lines come out: lids + side
- angle $\theta$ → each lid catches a cone of directions
- curved surface → the rest

**3. What do I want, and what is equal to what?**

- I want: The ratio of the two fluxes.
- **My strategy:** **Side = all $-$ two lids.** The part of a cone with the half angle $\theta$ is $\frac{1-\cos\theta}2$.

**4. Which concept, and why?**

- $\Phi=\dfrac{q_{\text{inside}}}{\epsilon_0}$: Gauss: all field lines of the charge inside must come out through the closed surface.
- part in a cone $=\dfrac{1-\cos\theta}2$: Area of a cap on a sphere, $2\pi R^2(1-\cos\theta)$, over the whole sphere $4\pi R^2$.

📖 **Not clear yet? Read:** [Lesson 10: Counting the lines: flux](./00-learn.md#10-counting-the-lines-flux) · [Lesson 11: Gauss: lines tell the charge](./00-learn.md#11-gauss-lines-tell-the-charge)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Side = all $-$ two lids.** The part of a cone with the half angle $\theta$ is $\frac{1-\cos\theta}2$.

**Step 1.** Side:

$$\Phi_{side}=\dfrac q{\epsilon_0}\Big(1-\underbrace{2\cdot\dfrac{1-\cos\theta}2}_{\text{two lids}}\Big)=\dfrac q{\epsilon_0}\cos\theta$$

**Step 2.** Ratio: $\dfrac{\cos60^\circ}{\cos30^\circ}=\dfrac{1/2}{\sqrt3/2}=\dfrac1{\sqrt3}$.

**✅ Answer.** $n=3$

**🔍 Does it make sense?** $\theta\to0$: a very long can, all goes through the side: $\cos0=1$. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the lid part as $\frac{\theta}{180^\circ}$. Directions in space go with $1-\cos\theta$, not with the angle.
- **Remember:** Cone with half angle $\theta$: part $\frac{1-\cos\theta}2$.

</details>

---

<a id="ja5"></a>
### JA5 · A wire above a rectangle

`JEE Advanced 2015 · Paper 1` · numerical value · ★★☆

![JA5 A wire above a rectangle](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A very long line charge $\lambda$ runs parallel to the long side of a flat rectangle, at the height $\frac{\sqrt3}2a$ above its centre line. The rectangle has the width $a$ and the length $L$. The flux through it is $\dfrac{\lambda L}{n\epsilon_0}$. Find $n$.

**What it tests:** A slice of the full circle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The lines leave the wire evenly to all sides, like spokes of a wheel. The rectangle catches the spokes within a certain angle.

**2. What do the words tell me?**

- very long wire → lines at right angles to the wire, evenly around
- length $L$ → this piece has the charge $\lambda L$
- height $\frac{\sqrt3}2a$, half width $\frac a2$ → half angle: $\tan\alpha=\frac1{\sqrt3}$

**3. What do I want, and what is equal to what?**

- I want: The part of the full circle.
- **My strategy:** **Part of the angle = part of the flux.**

**4. Which concept, and why?**

- $\Phi=\dfrac{q_{\text{inside}}}{\epsilon_0}$: Gauss: all field lines of the charge inside must come out through the closed surface.
- part $=\dfrac{2\alpha}{360^\circ}$: For a wire the lines spread in a plane, so the plain angle counts.

📖 **Not clear yet? Read:** [Lesson 11: Gauss: lines tell the charge](./00-learn.md#11-gauss-lines-tell-the-charge) · [Lesson 12: The clever surface: wire, sheet, ball](./00-learn.md#12-the-clever-surface-wire-sheet-ball)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Part of the angle = part of the flux.**

**Step 1.** $\tan\alpha=\dfrac{a/2}{\sqrt3a/2}=\dfrac1{\sqrt3}$, so $\alpha=30^\circ$, the full opening is $60^\circ$.

**Step 2.** Part:

$$\Phi=\underbrace{\dfrac{\lambda L}{\epsilon_0}}_{\text{all lines}}\cdot\underbrace{\dfrac{60^\circ}{360^\circ}}_{\text{our slice}}$$

**✅ Answer.** $n=6$

**🔍 Does it make sense?** Six such rectangles around the wire form a closed hexagon. ✓

**🩺 Postmortem**

- **Where students slip:** Using $1-\cos\alpha$ here. That is for a point charge. For a long wire the plain angle counts.
- **Remember:** Point charge: cone. Long wire: slice of a cake.

</details>

---

<a id="ja6"></a>
### JA6 · A wire through a ball

`JEE Advanced 2018 · Paper 2` · one or more correct · ★★☆

![JA6 A wire through a ball](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

A very long thin non-conducting wire, parallel to $z$, with the charge per length $\lambda$ pierces a thin non-conducting spherical shell of the radius $R$ (not through the centre $O$). The wire enters and leaves at $P$ and $Q$, and the angle $POQ$ is $120^\circ$. Then

- **(A)** the flux through the shell is $\dfrac{\sqrt3R\lambda}{\epsilon_0}$
- **(B)** the $z$ part of the field is zero everywhere on the shell
- **(C)** the flux through the shell is $\dfrac{\sqrt2R\lambda}{\epsilon_0}$
- **(D)** the field is at right angles to the shell everywhere

**What it tests:** Only the piece inside counts.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** The shell is only a surface to count lines. Lines come out from the piece of wire inside. The field of the wire always points straight away from the wire.

**2. What do the words tell me?**

- pierces → the piece $PQ$ is inside
- $120^\circ$ → chord $PQ=2R\sin60^\circ$
- parallel to $z$ → the field has no part along $z$

**3. What do I want, and what is equal to what?**

- I want: Flux and direction of the field.
- **My strategy:** **Gauss: charge inside = $\lambda\times$ chord.** For the direction: field at right angles to the wire.

**4. Which concept, and why?**

- $\Phi=\dfrac{q_{\text{inside}}}{\epsilon_0}$: Gauss: all field lines of the charge inside must come out through the closed surface.
- $E=\dfrac{\lambda}{2\pi\epsilon_0r}=\dfrac{2k\lambda}r$: Long line of charge, from Gauss’s law.

📖 **Not clear yet? Read:** [Lesson 11: Gauss: lines tell the charge](./00-learn.md#11-gauss-lines-tell-the-charge) · [Lesson 12: The clever surface: wire, sheet, ball](./00-learn.md#12-the-clever-surface-wire-sheet-ball)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Gauss: charge inside = $\lambda\times$ chord.** For the direction: field at right angles to the wire.

**Step 1.** Charge inside:

$$\Phi=\dfrac{\lambda}{\epsilon_0}\cdot\underbrace{2R\sin60^\circ}_{\text{chord PQ}}=\dfrac{\sqrt3\thinspace R\lambda}{\epsilon_0}$$

**(A) true, (C) false.**

**Step 2.** The field points sideways from the wire, never along $z$. **(B) true.**

**Step 3.** “At right angles to the shell” would mean: away from $O$. But it points away from the wire. **(D) false.**

**✅ Answer.** (A), (B)

**🔍 Does it make sense?** Through the centre the chord would be $2R$. Here it is $1.73R$, a little shorter. ✓

**🩺 Postmortem**

- **Where students slip:** Taking only half of the chord, $R\sin60^\circ$. Draw the triangle $OPQ$, halve it, and double the side again.
- **Remember:** Chord with the central angle $\varphi$: $2R\sin\frac\varphi2$.

</details>

---

<a id="ja7"></a>
### JA7 · A turning dipole near a ball

`JEE Advanced 2024 · Paper 2` · one or more correct · ★★☆

![JA7 A turning dipole near a ball](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A spherical shell (radius $R$) has the charge per area $\sigma$, spread evenly. A small dipole $p_0$ (moment of inertia $I$) is held at the distance $r$ from the centre and can turn. At first it makes a small angle $\theta$ with the line from the centre outwards. It is released. Which are correct? (Take $\sigma$ positive.)

- **(A)** it swings at every finite $r$
- **(B)** it swings at every finite $r$ larger than $R$
- **(C)** at $r=2R$: $\omega=\sqrt{\dfrac{2\sigma p_0}{\epsilon_0I}}$
- **(D)** at $r=10R$: $\omega=\sqrt{\dfrac{\sigma p_0}{100\epsilon_0I}}$

**What it tests:** Field of a shell, then a compass needle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** The field turns the dipole towards its own direction, like a compass needle. It swings to and fro. But this works only where there is a field.

**2. What do the words tell me?**

- shell → inside no field, outside like a point charge
- small angle → back-turning like a pendulum
- $r=2R$, $r=10R$ → the field gets weaker with $r^2$

**3. What do I want, and what is equal to what?**

- I want: Where it swings, and how fast.
- **My strategy:** **First the field at $r$, then $\omega=\sqrt{\frac{p_0E}I}$.**

**4. Which concept, and why?**

- $E=\dfrac{\sigma R^2}{\epsilon_0r^2}$ for $r\gt R$, inside $0$: Gauss with $Q=4\pi R^2\sigma$.
- $\tau=-p_0E\theta$, so $\omega=\sqrt{\dfrac{p_0E}I}$: Same form as for a spring.

📖 **Not clear yet? Read:** [Lesson 8: Plus and minus together: the dipole](./00-learn.md#8-plus-and-minus-together-the-dipole) · [Lesson 12: The clever surface: wire, sheet, ball](./00-learn.md#12-the-clever-surface-wire-sheet-ball) · [Class 11 Oscillations, Lesson 1: Why does it swing at all?](../../../class-11/physics/12-oscillations/00-learn.md#1-why-does-it-swing-at-all)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **First the field at $r$, then $\omega=\sqrt{\frac{p_0E}I}$.**

**Step 1.** Inside the shell there is no field and nothing turns. **(A) false.** Outside always. **(B) true.**

**Step 2.** At $2R$:

$$\omega^2=\dfrac{p_0}I\cdot\underbrace{\dfrac{\sigma}{4\epsilon_0}}_{\text{E at 2R}}$$

not $\dfrac{2\sigma p_0}{\epsilon_0I}$. **(C) false.**

**Step 3.** At $10R$: $E=\dfrac\sigma{100\epsilon_0}$, so $\omega=\sqrt{\dfrac{\sigma p_0}{100\epsilon_0I}}$. **(D) true.**

**✅ Answer.** (B), (D)

**🔍 Does it make sense?** Farther away: weaker field, slower swing. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the inside of the shell in (A).
- **Remember:** Dipole in a field: $\omega=\sqrt{\frac{pE}I}$.

</details>

---

<a id="ja8"></a>
### JA8 · A ball in a can

`JEE Advanced 2019 · Paper 1` · one or more correct · ★★★

![JA8 A ball in a can](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

A shell of the radius $R$ carries the charge $Q$, spread evenly. $\Phi$ is the flux through a closed cylinder (height $h$, radius $r$) with the same centre. Which are correct?

- **(A)** $h\gt2R$ and $r\gt R$: $\Phi=\dfrac Q{\epsilon_0}$
- **(B)** $h\lt\dfrac{8R}5$ and $r=\dfrac{3R}5$: $\Phi=0$
- **(C)** $h\gt2R$ and $r=\dfrac{4R}5$: $\Phi=\dfrac Q{5\epsilon_0}$
- **(D)** $h\gt2R$ and $r=\dfrac{3R}5$: $\Phi=\dfrac Q{5\epsilon_0}$

**What it tests:** How much of the shell is inside the can?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** The charge sits only on the skin of the ball. A narrow can cuts out two small caps, above and below. If the can is too short, it reaches no skin at all.

**2. What do the words tell me?**

- shell → charge only at the distance $R$ from the centre
- $h$ larger than $2R$ → the can reaches beyond the ball
- $r=\frac{3R}5$ → $\sin\theta=\frac35$, $\cos\theta=\frac45$

**3. What do I want, and what is equal to what?**

- I want: The charge inside.
- **My strategy:** **Find the part of the skin inside the can.** Two caps: $2\cdot\frac{1-\cos\theta}2=1-\cos\theta$.

**4. Which concept, and why?**

- $\Phi=\dfrac{q_{\text{inside}}}{\epsilon_0}$: Gauss: all field lines of the charge inside must come out through the closed surface.
- cap part $=\dfrac{1-\cos\theta}2$: Area of a cap over the area of the sphere.

📖 **Not clear yet? Read:** [Lesson 11: Gauss: lines tell the charge](./00-learn.md#11-gauss-lines-tell-the-charge) · [Lesson 12: The clever surface: wire, sheet, ball](./00-learn.md#12-the-clever-surface-wire-sheet-ball)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Find the part of the skin inside the can.** Two caps: $2\cdot\frac{1-\cos\theta}2=1-\cos\theta$.

**Step 1.** (A): can wider and higher than the ball: all of $Q$ inside. **True.**

**Step 2.** (B): the can with $r=\frac{3R}5$ meets the skin at the height $\frac45R$. If $h$ is smaller than $2\cdot\frac45R=\frac{8R}5$, it stays inside the ball: no charge. **True.**

**Step 3.** (D):

$$\underbrace{1-\cos\theta=1-\dfrac45}_{\text{two caps}}=\dfrac15\quad\Rightarrow\quad\Phi=\dfrac Q{5\epsilon_0}$$

**True.**

**Step 4.** (C): $\sin\theta=\frac45$, $\cos\theta=\frac35$: part $\frac25$, not $\frac15$. **False.**

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** A wider can catches more: $\frac25$ is larger than $\frac15$. ✓

**🩺 Postmortem**

- **Where students slip:** Mixing sine and cosine: $r=R\sin\theta$, the height is $R\cos\theta$.
- **Remember:** $3,4,5$ triangle: know both $\frac35$ and $\frac45$.

</details>

---

<a id="ja9"></a>
### JA9 · A disc that thins out

`JEE Advanced 2020 · Paper 1` · numerical value · ★★★

![JA9 A disc that thins out](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

A disc of the radius $R$ has the charge per area $\sigma(r)=\sigma_0\left(1-\dfrac rR\right)$. The flux through a large sphere around the whole disc is $\Phi_0$. The flux through a sphere of the radius $\dfrac R4$ with the same centre is $\Phi$. Find $\dfrac{\Phi_0}\Phi$.

**What it tests:** Add the charge ring by ring.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The disc is dense in the middle and thin at the edge. The small sphere encloses only the middle part. Flux means charge inside.

**2. What do the words tell me?**

- flux → $\Phi_0:\Phi$ = charge inside : charge inside
- $\sigma(r)$ → changes with $r$: cut into rings
- sphere of $\frac R4$ → cuts out the disc up to $r=\frac R4$

**3. What do I want, and what is equal to what?**

- I want: The ratio of the two charges.
- **My strategy:** **Charge of a ring = density × length × width.** Add from the middle to the edge.

**4. Which concept, and why?**

- $\Phi=\dfrac{q_{\text{inside}}}{\epsilon_0}$: Gauss: all field lines of the charge inside must come out through the closed surface.
- $dq=\sigma(r)\cdot2\pi r\thinspace dr$: A ring cut open is a thin strip.

📖 **Not clear yet? Read:** [Lesson 9: Many small charges: ring, arc, wire](./00-learn.md#9-many-small-charges-ring-arc-wire) · [Lesson 11: Gauss: lines tell the charge](./00-learn.md#11-gauss-lines-tell-the-charge)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Charge of a ring = density × length × width.** Add from the middle to the edge.

**Step 1.** Up to $r$:

$$q(r)=\int\sigma_0\Big(1-\dfrac rR\Big)\cdot\underbrace{2\pi r\thinspace dr}_{\text{ring}}=2\pi\sigma_0\Big(\dfrac{r^2}2-\dfrac{r^3}{3R}\Big)$$

**Step 2.** All, $r=R$: $\dfrac12-\dfrac13=\dfrac16$ (times $2\pi\sigma_0R^2$).

**Step 3.** Middle, $r=\frac R4$: $\dfrac1{32}-\dfrac1{192}=\dfrac5{192}$.

**Step 4.** Ratio: $\dfrac16\cdot\dfrac{192}5=6.4$.

**✅ Answer.** $6.4$

**🔍 Does it make sense?** With an even density it would be $4^2=16$. Here the middle is denser, so the ratio is smaller. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the $r$ in $2\pi r\thinspace dr$.
- **Remember:** Density changes with $r$: rings on a disc, shells in a ball.

</details>

---

<a id="ja10"></a>
### JA10 · Dipole, charge and spring

`JEE Advanced 2020 · Paper 1` · numerical value · ★★★

![JA10 Dipole, charge and spring](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

A charge $q$ (mass $m$) sits at the end of a spring $k$ with practically no natural length. The other end is fixed at the origin, on a smooth table. A small dipole at the origin, pointing at $q$, stretches the spring to the length $l$. Pulled out a little and released, the charge swings with the frequency $\dfrac1\delta\sqrt{\dfrac km}$. Find $\delta$.

**What it tests:** A small shift changes both forces.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** The spring pulls back, the dipole pushes away. At $l$ they are equal. A little farther out the spring pulls more and the dipole pushes less. Both bring the charge back.

**2. What do the words tell me?**

- no natural length → spring force $kx$ with the full length
- dipole points at $q$ → push $\frac{C}{x^3}$
- stretches to $l$ → balance: $kl=\frac C{l^3}$

**3. What do I want, and what is equal to what?**

- I want: The frequency.
- **My strategy:** **Find how fast the total force changes with $x$.** This is the effective spring constant.

**4. Which concept, and why?**

- $F=\dfrac{C}{x^3}-kx$: $C$ contains $q$, $p$ and Coulomb’s constant.
- frequency $=\dfrac1{2\pi}\sqrt{\dfrac{k_{\text{eff}}}m}$: With $k_{\text{eff}}=-\dfrac{dF}{dx}$.

📖 **Not clear yet? Read:** [Lesson 8: Plus and minus together: the dipole](./00-learn.md#8-plus-and-minus-together-the-dipole) · [Class 11 Oscillations, Lesson 1: Why does it swing at all?](../../../class-11/physics/12-oscillations/00-learn.md#1-why-does-it-swing-at-all)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Find how fast the total force changes with $x$.** This is the effective spring constant.

**Step 1.** Balance: $C=kl^4$.

**Step 2.** Change of the force:

$$k_{\text{eff}}=\underbrace{k}_{\text{spring}}+\underbrace{\dfrac{3C}{l^4}=3k}_{\text{dipole}}=4k$$

**Step 3.** Frequency: $\dfrac1{2\pi}\sqrt{\dfrac{4k}m}=\dfrac1\pi\sqrt{\dfrac km}$.

**✅ Answer.** $\delta=\pi\approx3.14$

**🔍 Does it make sense?** Faster than the spring alone, because the dipole helps. ✓

**🩺 Postmortem**

- **Where students slip:** Using $\omega$ instead of the frequency: a factor $2\pi$ is lost.
- **Remember:** Power law $\frac C{x^n}$ against a spring without natural length: $k_{\text{eff}}=(n+1)k$.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Electrostatics I (Charges, Field and Gauss’s Law), papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2015 Paper 1, 2018 Paper 2, 2019 Paper 1, 2020 Paper 1, 2022 Paper 2, 2024 Paper 2, 2025 Paper 1. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The answer of 2025 is printed in the official paper and agrees. The official papers of 2020 to 2024 print no answers; there we rely on our own calculation. The questions of 2015, 2018 and 2019 are retold from public collections, so the order of the options can differ.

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
