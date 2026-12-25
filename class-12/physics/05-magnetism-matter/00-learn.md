# Magnetism and Matter — Learn It Step by Step

> **Start here if the chapter is new for you.** From a broken magnet to floating frogs: what magnets are, how they turn, and what a field does to copper, aluminium and iron.
> You need only: the magnetic moment of a loop $m=NIA$ and its torque (Chapter 4, lesson 10), and simple harmonic motion.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Break a magnet](#l1) 🎬
2. [The field around a magnet](#l2) 🎬
3. [Two fields at one place](#l3) 🎬
4. [Turning a magnet](#l4)
5. [The swinging needle](#l5) 🎬
6. [What happens inside: H, M, B](#l6)
7. [One number for a material](#l7)
8. [Three families](#l8) 🎬
9. [Heat against order](#l9) 🎬
10. [Iron remembers](#l10) 🎬
11. [The Earth is a magnet](#l11) 🎬
12. [Cut, bend, combine](#l12)
13. [Why magnets pull](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Break a magnet

![1. Break a magnet](./assets/learn/l1.webp)

🎬 **Moving picture.** However often you cut: every piece has its own N and S.

![Moving picture: cut](./assets/anim/cut.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Break a bar magnet in the middle. You would expect one piece with N and one with S. You get two complete magnets! Break again: four. It never ends.


**🤔 Think**

1. A magnet is made of tiny current loops (electrons in atoms). Each loop has two sides: N and S. So there is no single pole.
2. Put loops one behind the other: neighbours join like in a solenoid. A bar magnet **is** a solenoid.
3. Its strength: **moment** $m=NIA$, or with pole strength and length: $m=q_m\cdot2l$. Arrow from S to N.
4. Cut **across**: same end faces, half the length: $q_m$ stays, $m$ half.
5. Cut **along**: half the face, same length: $q_m$ half, $m$ half.
6. Lines: outside N to S, inside S to N: closed. So through every closed surface: in = out.

**⭐ Result**

$$\boxed{m=q_m\cdot2l=NIA\qquad\oint\vec B\cdot d\vec S=0}$$

**🔍 Test it**

Two halves: $\frac m2+\frac m2=m$. Joined again, you have the old magnet. Correct.

**⚠️ A common wrong idea**

"A closed surface around the N pole has outgoing flux." The lines come back **through the iron** into the pole.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is there an electric Gauss law with $\frac q{\varepsilon_0}$, but a magnetic one with $0$?

*Answer:* There are single charges, but no single poles.

**Step 1 (easy).** $q_m=30$ A m, magnetic length $8$ cm. $m$?

*Answer:* $\mathbf{2.4\ A\thinspace m^2}$.

**Step 2 (medium).** A magnet is cut across into $5$ equal parts. Moment and pole strength of each?

*Answer:* $\mathbf{\frac m5}$**,** $\mathbf{q_m}$.

**Step 3 (hard).** A magnet is cut across **and** along (four equal parts). The same question?

*Answer:* Length half, face half: $\mathbf{\frac m4}$**,** $\mathbf{\frac{q_m}2}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--pole-strength) · [B7](./02-solved-numericals.md#b7--around-one-pole) · [B15](./02-solved-numericals.md#b15--cut-in-two) · [P1](./03-practice.md#p1--pole) · [P2](./03-practice.md#p2--crossing) · [P3](./03-practice.md#p3--loop) · [P8](./03-practice.md#p8--broken) · [P19](./03-practice.md#p19--four-parts) · [P22](./03-practice.md#p22--coil-as-a-magnet)

---

<a id="l2"></a>
## 2. The field around a magnet

![2. The field around a magnet](./assets/learn/l2.webp)

🎬 **Moving picture.** Walk around with a small compass. On the axis it points along m, on the side against m.

![Moving picture: walk](./assets/anim/walk.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Carry a small compass around a magnet. In front of the N pole it points away from the magnet. At the side it points **backwards**. And going away, the field dies quickly.


**🤔 Think**

1. The two poles nearly cancel each other far away. What is left falls with $\frac1{r^3}$, not $\frac1{r^2}$.
2. On the axis one pole is a bit nearer than the other: both effects add up to $2m$.
3. On the side both poles are equally far. Only the parts against $\vec m$ stay: $1m$.
4. In between: cut $\vec m$ into $m\cos\theta$ (you stand on its axis) and $m\sin\theta$ (you stand at its side): $\sqrt{(2\cos\theta)^2+\sin^2\theta}=\sqrt{1+3\cos^2\theta}$.

**⭐ Result**

$$\boxed{B_{axis}=\frac{\mu_0}{4\pi}\frac{2m}{r^3}\qquad B_{side}=\frac{\mu_0}{4\pi}\frac m{r^3}\qquad B=B_{side}\sqrt{1+3\cos^2\theta}}$$

**🔍 Test it**

$\theta=0$: $\sqrt4=2$. $\theta=90°$: $1$. Correct.

**⚠️ A common wrong idea**

Measuring $r$ from the pole. In these formulas it starts at the **centre**.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** At $r$ the field on the axis is $B$. Where on the side is it also $B$?

*Answer:* Nearer: at $\frac r{2^{1/3}}=0.79r$.

**Step 1 (easy).** $m=0.5\ \mathrm{A\thinspace m^2}$: $B$ on the axis at $10$ cm?

*Answer:* $10^{-7}\cdot\frac1{10^{-3}}=\mathbf{1.0\times10^{-4}}$ **T**.

**Step 2 (medium).** And on the side at $5$ cm?

*Answer:* $10^{-7}\cdot\frac{0.5}{1.25\times10^{-4}}=\mathbf{4.0\times10^{-4}}$ **T**.

**Step 3 (hard).** Where is the field $\sqrt2$ times that on the side, at the same distance?

*Answer:* $1+3\cos^2\theta=2$: $\cos\theta=\frac1{\sqrt3}$: $\mathbf{54.7°}$.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--on-the-axis) · [B3](./02-solved-numericals.md#b3--on-the-side) · [P4](./03-practice.md#p4--twice-as-far) · [P5](./03-practice.md#p5--axis-to-side) · [P16](./03-practice.md#p16--strong-magnet) · [M2](./02-solved-numericals.md#m2--between-axis-and-side) · [M3](./02-solved-numericals.md#m3--equal-fields) · [A2](./02-solved-numericals.md#a2--axis-and-side-at-once) · [A3](./02-solved-numericals.md#a3--field-across-the-magnet) · [P31](./03-practice.md#p31--direction-of-the-field) · [P32](./03-practice.md#p32--compare)

---

<a id="l3"></a>
## 3. Two fields at one place

![3. Two fields at one place](./assets/learn/l3.webp)

🎬 **Moving picture.** A second field at right angles turns the needle. The angle tells how strong it is.

![Moving picture: tangent](./assets/anim/tangent.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A compass points north. Bring a magnet from the side: the needle turns. The nearer, the more. The needle shows the direction of the **sum** of both fields.


**🤔 Think**

1. Needle = arrow of $\vec B_H+\vec B$.
2. At right angles: $\tan\theta=\frac B{B_H}$. That is a measuring instrument!
3. Opposite and equally strong: sum zero: **neutral point**. The needle does not know where to point.
4. N pole to the north: the magnet's field is against the Earth's on the **side**: neutral points there.
5. N pole to the south: they are on the **axis**.

**⭐ Result**

$$\boxed{B=B_H\tan\theta\qquad\text{neutral: }B_{magnet}=B_H}$$

**🔍 Test it**

$B=B_H$: $45°$. Correct.

**⚠️ A common wrong idea**

Learning by heart "axis or side". Better draw both arrows: they must be opposite.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where is a needle turned by $90°$?

*Answer:* Nowhere, as long as $B_H$ is there: $\tan\theta=\infty$. It only comes close.

**Step 1 (easy).** A needle turns by $30°$, $B_H=3\times10^{-5}$ T. The other field?

*Answer:* $\mathbf{1.7\times10^{-5}}$ T.

**Step 2 (medium).** A magnet with $m=0.8\ \mathrm{A\thinspace m^2}$, N pole to the south, $B_H=2\times10^{-5}$ T. Where are the neutral points?

*Answer:* On the axis: $r^3=\frac{10^{-7}\cdot1.6}{2\times10^{-5}}=8\times10^{-3}$: $\mathbf{20}$ **cm**.

**Step 3 (hard).** At this distance, but on the side: total field?

*Answer:* Magnet: $10^{-5}$ T, now along the Earth's field: $\mathbf{3\times10^{-5}}$ **T**.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12--null-point) · [M14](./02-solved-numericals.md#m14--tangent-galvanometer) · [P30](./03-practice.md#p30--moment-from-a-null-point) · [A9](./02-solved-numericals.md#a9--balanced-needle) · [P36](./03-practice.md#p36--turned-needle)

---

<a id="l4"></a>
## 4. Turning a magnet

![4. Turning a magnet](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Turn a compass needle away from north with your finger. You feel a push back. Turn it to the south: it stands still, but one touch and it swings round.


**🤔 Think**

1. As for a loop: $\tau=mB\sin\theta$, always **towards** the field.
2. To turn it away you do work. It is stored: $U=-mB\cos\theta$.
3. Lowest: along the field ($-mB$). Highest: against it ($+mB$).
4. Work from outside: $U_{end}-U_{start}$.
5. Let go: $U$ becomes motion: $\frac12I\omega^2=mB(\cos\theta_{end}-\cos\theta_{start})$.
6. A uniform field pulls N and S equally strong in opposite directions: no total force.

**⭐ Result**

$$\boxed{\tau=mB\sin\theta\qquad U=-mB\cos\theta\qquad W=mB(\cos\theta_1-\cos\theta_2)}$$

**🔍 Test it**

From $0°$ to $180°$: $2mB$. From $0°$ all the way round to $360°$: $0$. Correct.

**⚠️ A common wrong idea**

"At $90°$ it turns fastest, because there the torque is greatest" (coaching notes). There it speeds up most. **Fastest** it is at $0°$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** At which angle is the torque half of its greatest value?

*Answer:* $30°$ and $150°$.

**Step 1 (easy).** $m=0.5\ \mathrm{A\thinspace m^2}$, $B=0.2$ T, $30°$. Torque?

*Answer:* $\mathbf{0.05}$ N m.

**Step 2 (medium).** Work from $60°$ to $90°$ for this magnet?

*Answer:* $0.1\cdot(0.5-0)=\mathbf{0.05}$ J.

**Step 3 (hard).** It needs $W$ to turn a magnet from $0°$ to $60°$. Which torque holds it there?

*Answer:* $W=\frac12mB$, $\tau=\frac{\sqrt3}2mB=\mathbf{\sqrt3W}$.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--torque) · [B5](./02-solved-numericals.md#b5--two-equilibria) · [P6](./03-practice.md#p6--greatest-torque) · [P7](./03-practice.md#p7--zero-energy) · [P17](./03-practice.md#p17--turn-over) · [P23](./03-practice.md#p23--its-torque) · [M1](./02-solved-numericals.md#m1--work-of-turning) · [A8](./02-solved-numericals.md#a8--fastest-moment) · [P42](./03-practice.md#p42--released-at-right-angles)

---

<a id="l5"></a>
## 5. The swinging needle

![5. The swinging needle](./assets/learn/l5.webp)

🎬 **Moving picture.** Field four times as strong: twice as many swings.

![Moving picture: swing](./assets/anim/swing.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Tap a compass. It swings around north, slowly. Near a strong magnet it trembles quickly. A clock that measures fields!


**🤔 Think**

1. Small angle: $\sin\theta\approx\theta$: torque back $=-mB\theta$. Exactly like a spring.
2. $I\ddot\theta=-mB\theta$, so $\omega^2=\frac{mB}I$.
3. Strong field: fast. Heavy, long needle: slow.
4. Same needle: $B\propto\frac1{T^2}$.
5. Cut across in $n$ parts: mass $\frac1n$, length squared $\frac1{n^2}$: $I\to\frac I{n^3}$, $m\to\frac mn$: $T\to\frac Tn$.
6. Lying in a horizontal plane it feels only $B_H$.

**⭐ Result**

$$\boxed{T=2\pi\sqrt{\frac I{mB}}}$$

**🔍 Test it**

$\frac{\mathrm{kg\thinspace m^2}}{\mathrm{N\thinspace m}}=\mathrm{s^2}$. Correct.

**⚠️ A common wrong idea**

Mixing up $\omega=\sqrt{\frac{mB}I}$ (swings) with the speed of turning, which changes all the time.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Cut along the length: why does $T$ not change?

*Answer:* $I$ and $m$ both become half.

**Step 1 (easy).** $T=4$ s. The field becomes $16$ times as strong. $T$?

*Answer:* $\mathbf1$ s.

**Step 2 (medium).** At A a needle makes $10$, at B $20$ swings per minute. Ratio of the horizontal fields?

*Answer:* $\mathbf{1:4}$.

**Step 3 (hard).** A needle of mass $M$, moment $m$ gets a piece of brass of the same shape and mass fixed on it. New period?

*Answer:* $I$ double, $m$ the same: $\mathbf{\sqrt2T}$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--swinging-needle) · [P18](./03-practice.md#p18--faster) · [M4](./02-solved-numericals.md#m4--cut-across) · [M5](./02-solved-numericals.md#m5--cut-along) · [P20](./03-practice.md#p20--three-parts) · [P43](./03-practice.md#p43--old-magnet) · [A14](./02-solved-numericals.md#a14--two-cities)

---

<a id="l6"></a>
## 6. What happens inside: H, M, B

![6. What happens inside: H, M, B](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A coil with air: a weak magnet. Push an iron core in: hundreds of times stronger, with the same current! The iron answers. We must count two things: what the **coil** does and what the **iron** adds.


**🤔 Think**

1. Coil: $nI$ amperes for each metre. Call it $H$.
2. Material: its little loops add up to a current around the surface. For each metre: $M$ = moment per volume.
3. Both together make the field: $B=\mu_0(H+M)$.
4. $H$ is the same with or without core. $M$ is the answer.

**⭐ Result**

$$\boxed{H=nI\qquad M=\frac{m_{total}}V\qquad B=\mu_0(H+M)}$$

**🔍 Test it**

No material: $M=0$, $B=\mu_0nI$. The old formula. Correct.

**⚠️ A common wrong idea**

"$H$ and $B$ are the same in other units." Only in vacuum. In iron $M$ is much larger than $H$.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Unit of $M$: $\frac{\mathrm{A\thinspace m^2}}{\mathrm{m^3}}$. What does it say?

*Answer:* A/m: a current for each metre of length, as in a coil.

**Step 1 (easy).** $n=400\ \mathrm{m^{-1}}$, $I=5$ A. $H$?

*Answer:* $\mathbf{2000}$ A/m.

**Step 2 (medium).** In a core $H=500$ A/m, $M=3.99\times10^5$ A/m. $B$?

*Answer:* $4\pi\times10^{-7}\cdot3.995\times10^5=\mathbf{0.50}$ T.

**Step 3 (hard).** A magnet $1\times1\times5$ cm has $M=8\times10^5$ A/m. Its moment? Greatest torque in $0.5$ T?

*Answer:* $V=5\times10^{-6}$: $\mathbf{4.0\ A\thinspace m^2}$**,** $\mathbf{2.0}$ N m.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--core-in-a-coil) · [B10](./02-solved-numericals.md#b10--magnetisation) · [M9](./02-solved-numericals.md#m9--one-domain) · [M15](./02-solved-numericals.md#m15--magnet-as-a-coil) · [P11](./03-practice.md#p11--intensity) · [P25](./03-practice.md#p25--its-magnetisation) · [P39](./03-practice.md#p39--moment-of-an-atom)

---

<a id="l7"></a>
## 7. One number for a material

![7. One number for a material](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Some materials answer willingly, some hardly, some even against. How much they answer for each unit of $H$ is one number: $\chi$.


**🤔 Think**

1. Answer over question: $\chi=\frac MH$.
2. Put in: $B=\mu_0(H+\chi H)=\mu_0(1+\chi)H$.
3. Call $1+\chi=\mu_r$: how many times $B$ becomes larger with the material inside.
4. $\chi$ negative: answer against the question.
5. Extreme: $\chi=-1$: $B=0$. The **superconductor** throws the field out.

**⭐ Result**

$$\boxed{M=\chi H\qquad\mu_r=1+\chi\qquad B=\mu_0\mu_rH}$$

**🔍 Test it**

Vacuum: $\chi=0$, $\mu_r=1$. Correct.

**⚠️ A common wrong idea**

"$\mu_r$ of iron is a fixed number." It changes with $H$ and with what happened before (lesson 10).

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can $\mu_r$ be negative here?

*Answer:* No: $\chi\ge-1$.

**Step 1 (easy).** $\chi=2.3\times10^{-5}$. $\mu_r$ and kind?

*Answer:* $\mathbf{1.000023}$**, paramagnetic**.

**Step 2 (medium).** $H=200$ A/m gives $B=0.5$ T. $\mu_r$?

*Answer:* $\frac{0.5}{4\pi\times10^{-7}\cdot200}=\mathbf{2.0\times10^3}$.

**Step 3 (hard).** With a core the field of a coil is $0.02\%$ smaller. $\chi$?

*Answer:* $\mathbf{-2\times10^{-4}}$**, diamagnetic**.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--which-kind) · [M7](./02-solved-numericals.md#m7--ring-with-a-core) · [P9](./03-practice.md#p9--from-chi) · [P10](./03-practice.md#p10--units) · [P12](./03-practice.md#p12--superconductor) · [P24](./03-practice.md#p24--iron-core) · [P40](./03-practice.md#p40--from-b-and-h)

---

<a id="l8"></a>
## 8. Three families

![8. Three families](./assets/learn/l8.webp)

🎬 **Moving picture.** Copper goes away, aluminium comes a little, iron jumps. (The first two are drawn too large.)

![Moving picture: pull](./assets/anim/pull.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Everybody knows: iron sticks to a magnet, copper not. But look very carefully with a strong magnet: aluminium **is** pulled, a tiny bit. And copper and water are pushed **away**!


**🤔 Think**

1. In **every** atom the field disturbs the electrons. By Lenz the answer is against the field: **diamagnetic**, very weak.
2. Unpaired electrons: the atom is a small magnet itself. The field turns it a bit along itself: **paramagnetic**. Weak, too, because heat shakes.
3. In Fe, Co, Ni the neighbours hold each other parallel, millions of atoms together (**domain**). The field has only to turn whole crowds: **ferromagnetic**, very strong.
4. Pulled or pushed: only where the field **changes** from place to place.

**⭐ Result**

$$\boxed{\text{dia: }\chi\lt0\qquad\text{para: }\chi\gt0\text{, small}\qquad\text{ferro: }\chi\gg1}$$

**🔍 Test it**

Water pushed away: in $16$ T a frog floats. Done in 1997. Correct.

**⚠️ A common wrong idea**

"Diamagnetic materials are not magnetic at all." They answer, only against the field.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** All electrons in Cu⁺ are in pairs. Which kind?

*Answer:* Diamagnetic.

**Step 1 (easy).** Which kind: a rod that sets itself along a uniform field, weakly?

*Answer:* **Paramagnetic.**

**Step 2 (medium).** Liquid oxygen hangs between the poles of a magnet, liquid nitrogen falls through. Why?

*Answer:* O₂ has two unpaired electrons: **paramagnetic**. N₂: **diamagnetic**.

**Step 3 (hard).** A thin iron rod and a thin bismuth rod hang on threads in the same uniform field. How do they set themselves?

*Answer:* Iron **along**, bismuth **across** the field.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--sort-them) · [P15](./03-practice.md#p15--across-the-field) · [P26](./03-practice.md#p26--warm-bismuth) · [P44](./03-practice.md#p44--no-pull) · [A10](./02-solved-numericals.md#a10--true-or-not)

---

<a id="l9"></a>
## 9. Heat against order

![9. Heat against order](./assets/learn/l9.webp)

🎬 **Moving picture.** Hot: the arrows point everywhere. Cold: they follow the field.

![Moving picture: heat](./assets/anim/heat.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Children in a playground: the teacher calls "look at me!". If they are calm, all look. If they are wild, hardly anybody. Heat makes atoms wild.


**🤔 Think**

1. Paramagnet: field wants order ($mB$), heat wants disorder ($kT$). Order $\propto\frac{mB}{kT}$.
2. So $M\propto\frac BT$ and $\chi=\frac CT$ (**Curie**).
3. It cannot grow for ever: when all look the same way, $M$ is **saturated**.
4. Diamagnet: no small magnets that could get into disorder. Temperature does not matter.
5. Ferromagnet: at the **Curie temperature** heat wins over the neighbours. The domains are gone, it is only a paramagnet.

**⭐ Result**

$$\boxed{\chi=\frac CT\qquad\frac{M_1}{M_2}=\frac{B_1}{B_2}\cdot\frac{T_2}{T_1}}$$

**🔍 Test it**

Half the temperature: twice the order. Correct.

**⚠️ A common wrong idea**

Using °C. From $27$ °C to $54$ °C is not a doubling: $300$ K to $327$ K.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** An iron nail glows at $1100$ K. Does it stick to a magnet?

*Answer:* No. Above $1043$ K iron is paramagnetic.

**Step 1 (easy).** $\chi=3\times10^{-4}$ at $100$ K. At $300$ K?

*Answer:* $\mathbf{1\times10^{-4}}$.

**Step 2 (medium).** $M=6$ A/m at $0.3$ T and $2$ K. At $0.6$ T and $8$ K?

*Answer:* $6\cdot2\cdot\frac14=\mathbf3$ A/m.

**Step 3 (hard).** A salt has $5\%$ of saturation at $0.5$ T and $10$ K. At which $T$ has it $10\%$ in $2$ T?

*Answer:* $\frac BT$ must double: $0.1=\frac2T$: $T=\mathbf{20}$ **K**.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--cooling) · [M8](./02-solved-numericals.md#m8--cold-salt) · [P13](./03-practice.md#p13--half-of-it) · [P27](./03-practice.md#p27--field-and-temperature) · [P45](./03-practice.md#p45--very-cold) · [A13](./02-solved-numericals.md#a13--how-many-point-along)

---

<a id="l10"></a>
## 10. Iron remembers

![10. Iron remembers](./assets/learn/l10.webp)

🎬 **Moving picture.** B always comes later than H. That is hysteresis.

![Moving picture: hyst](./assets/anim/hyst.svg)

🎬 Domains along the field grow, the others shrink. Without a field a part of it stays.

![Moving picture: grow](./assets/anim/grow.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Stroke a needle with a magnet: it stays magnetic. Iron has a memory. Push a heavy cupboard and let go: it does not come back by itself. You must push it back, and both ways cost work.


**🤔 Think**

1. New iron: domains in all directions, sum zero.
2. Field on: domains along the field **grow** (their walls move), then the rest turns. All along: saturation.
3. Field off: the walls get stuck. A rest of $B$ stays: **retentivity**.
4. To make $B$ zero you need a field in the other direction: **coercivity**.
5. Once around costs energy: the **area** of the loop, for each cubic metre. It becomes heat.
6. Core of a transformer: $50$ loops every second: thin loop, please. Permanent magnet: fat loop.

**⭐ Result**

$$\boxed{\text{lost power}=\text{area}\times\text{volume}\times\text{cycles per second}}$$

**🔍 Test it**

Unit of the area: $\mathrm{T\cdot\frac Am}=\mathrm{\frac{N}{A\thinspace m}\cdot\frac Am=\frac J{m^3}}$. Correct.

**⚠️ A common wrong idea**

"Large retentivity is enough for a good magnet." Without a large coercivity it loses its field at the first shock.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How does one take the magnetism out of a watch?

*Answer:* Alternating field that slowly gets weaker: smaller and smaller loops, down to zero. Or heat above $T_C$.

**Step 1 (easy).** Area $100\ \mathrm{J/m^3}$, volume $2\times10^{-3}\ \mathrm{m^3}$, $50$ Hz. Lost power?

*Answer:* $\mathbf{10}$ W.

**Step 2 (medium).** Coercivity $2000$ A/m, solenoid with $10$ turns per cm. Current to make $B=0$?

*Answer:* $\frac{2000}{1000}=\mathbf2$ **A**.

**Step 3 (hard).** Loop: nearly a rectangle, $B=\pm1.2$ T, $H=\pm50$ A/m. Heat for one cycle in $1$ litre?

*Answer:* $2.4\cdot100=240\ \mathrm{J/m^3}$: $\mathbf{0.24}$ **J**.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--soft-or-hard) · [M10](./02-solved-numericals.md#m10--warm-core) · [M11](./02-solved-numericals.md#m11--make-it-zero) · [P28](./03-practice.md#p28--loss-in-a-core)

---

<a id="l11"></a>
## 11. The Earth is a magnet

![11. The Earth is a magnet](./assets/learn/l11.webp)

🎬 **Moving picture.** A needle that can tilt, carried from the south to the north. At the equator level, at the pole upright.

![Moving picture: dipn](./assets/anim/dipn.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Hang a needle so that it can tilt. In Delhi its north end points down into the ground, at about $42°$. At the magnetic pole it stands upright.


**🤔 Think**

1. The N end points north. So in the north lies a magnetic **south** pole.
2. The field goes into the ground at an angle: **dip** $\delta$, measured from the horizontal.
3. Right triangle: $B_H=B\cos\delta$, $B_V=B\sin\delta$.
4. A normal compass can only turn level: it feels $B_H$. At the pole $B_H=0$: useless.
5. Direction north of the compass and true north differ a bit: **declination**.
6. Needle in a wrong plane (angle $\varphi$): only $B_H\cos\varphi$ is left, $B_V$ stays: it looks steeper.

**⭐ Result**

$$\boxed{\tan\delta=\frac{B_V}{B_H}\qquad\tan\delta'=\frac{\tan\delta}{\cos\varphi}}$$

**🔍 Test it**

$\varphi=90°$: $\delta'=90°$: the needle stands upright, although the dip is smaller. Correct.

**⚠️ A common wrong idea**

"The north pole of the Earth's magnet is at the North Pole."

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is a compass needle for Europe a bit heavier at the south end?

*Answer:* To balance the dip of the north end.

**Step 1 (easy).** $B=0.5$ G, dip $37°$. $B_H$? ($\cos37°=0.8$)

*Answer:* $\mathbf{0.40}$ G.

**Step 2 (medium).** In the plane at $60°$ to the meridian a dip needle shows $60°$. True dip?

*Answer:* $\tan\delta=\sqrt3\cdot\frac12$: $\mathbf{40.9°}$.

**Step 3 (hard).** The Earth as a dipole: dip at the magnetic latitude $30°$?

*Answer:* From lesson 2: $\tan\delta=2\tan30°=1.155$: $\mathbf{49°}$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--earth) · [M13](./02-solved-numericals.md#m13--dip) · [P14](./03-practice.md#p14--dip-at-the-ends) · [P29](./03-practice.md#p29--dip) · [A5](./02-solved-numericals.md#a5--two-wrong-planes) · [P38](./03-practice.md#p38--wrong-plane)

---

<a id="l12"></a>
## 12. Cut, bend, combine

![12. Cut, bend, combine](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Tie two magnets to a cross and hang it up. Neither of them points north! The cross finds a compromise.


**🤔 Think**

1. Moments are vectors: $\vec m=\vec m_1+\vec m_2$. The **sum** points along the field.
2. Bent magnet: poles stay as strong, only their distance counts: $m=q_m\times$ straight distance.
3. Half circle: length $\pi R$, distance $2R$: $\frac{2m}\pi$.
4. Period: first new $I$ (add), then new $m$ (vectors).
5. Same support, once parallel ($T_+$), once opposite ($T_-$): $\frac{m_1+m_2}{m_1-m_2}=\frac{T_-^2}{T_+^2}$.

**⭐ Result**

$$\boxed{\vec m=\vec m_1+\vec m_2\qquad\frac{m_1}{m_2}=\frac{T_-^2+T_+^2}{T_-^2-T_+^2}}$$

**🔍 Test it**

$m_2=0$: both periods equal, ratio infinite. Correct.

**⚠️ A common wrong idea**

Adding periods or adding moments as numbers.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two equal magnets lie on each other, N on S. Period?

*Answer:* No swing: $m=0$.

**Step 1 (easy).** Magnets with $3$ and $4\ \mathrm{A\thinspace m^2}$ at right angles. Total moment?

*Answer:* $\mathbf{5\ A\thinspace m^2}$.

**Step 2 (medium).** Two equal magnets make $120°$. Total moment?

*Answer:* $\mathbf m$, in the middle between them.

**Step 3 (hard).** A thin magnet ($m$) is bent into a quarter of a circle. New moment?

*Answer:* Length $\frac{\pi R}2$, distance $\sqrt2R$: $\mathbf{\frac{2\sqrt2}\pi m=0.90m}$.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6--a-cross-of-two-magnets) · [P21](./03-practice.md#p21--halves-together) · [P33](./03-practice.md#p33--crossed-magnets) · [P35](./03-practice.md#p35--bent-in-the-middle) · [P37](./03-practice.md#p37--two-periods) · [A4](./02-solved-numericals.md#a4--sum-and-difference) · [A6](./02-solved-numericals.md#a6--bent-magnet)

---

<a id="l13"></a>
## 13. Why magnets pull

![13. Why magnets pull](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Hold two magnets. Far away: nothing. Then suddenly they jump together. A force that grows with $\frac1{r^4}$: half the distance, sixteen times the force.


**🤔 Think**

1. Uniform field: N pulled forward, S pulled back equally: only torque.
2. Field stronger at N than at S: a rest stays: $F=q_m\cdot\Delta B=q_m\cdot2l\frac{dB}{dx}=m\frac{dB}{dx}$.
3. Field of the other magnet: $\frac{2m_2}{r^3}$. Its change: $\frac{6m_2}{r^4}$.
4. A nail has no moment of its own. The field first makes it a magnet, then pulls it: $m=\frac{\chi VB}{\mu_0}$, so $F\propto B\frac{dB}{dx}$.
5. $\chi\lt0$: pushed to the weaker field. If this carries the weight: **floating**.
6. Energy tells the best arrangement: $U=-\vec m_1\cdot\vec B_2$. One behind the other: $-2u$. Side by side, opposite: $-u$ ($u=\frac{\mu_0}{4\pi}\frac{m_1m_2}{r^3}$).

**⭐ Result**

$$\boxed{F=m\frac{dB}{dx}\qquad F=\frac{\mu_0}{4\pi}\frac{6m_1m_2}{r^4}\qquad F=\frac{\chi V}{\mu_0}B\frac{dB}{dx}}$$

**🔍 Test it**

$-\frac{dU}{dr}$ of $-\frac{2k}{r^3}$ is $-\frac{6k}{r^4}$: attraction. Correct.

**⚠️ A common wrong idea**

"The stronger the field, the stronger the pull." The **change** of the field decides. In the middle of a long coil a nail is not pulled at all.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a magnet pull a nail with both of its poles?

*Answer:* The nail becomes a magnet along the field, whichever way the field points.

**Step 1 (easy).** $m=2\ \mathrm{A\thinspace m^2}$, $\frac{dB}{dx}=0.5$ T/m. Force?

*Answer:* $\mathbf{1.0}$ **N**.

**Step 2 (medium).** Two short magnets, $2\ \mathrm{A\thinspace m^2}$ each, $20$ cm apart on one line. Force?

*Answer:* $10^{-7}\cdot\frac{24}{1.6\times10^{-3}}=\mathbf{1.5\times10^{-3}}$ N.

**Step 3 (hard).** Graphite ($\chi=-4.5\times10^{-4}$, $\rho=2250\ \mathrm{kg/m^3}$) shall float. Which $B\frac{dB}{dz}$? ($g=10$)

*Answer:* $\frac{\mu_0\rho g}{\lvert\chi\rvert}=\mathbf{63\ T^2/m}$. Strong small magnets can do that.

</details>

🎯 **More of this kind:** [P34](./03-practice.md#p34--half-the-distance) · [P41](./03-practice.md#p41--pulled-magnet) · [A1](./02-solved-numericals.md#a1--two-magnets-on-a-line) · [A7](./02-solved-numericals.md#a7--rod-and-disc) · [A11](./02-solved-numericals.md#a11--pulled-aluminium) · [A12](./02-solved-numericals.md#a12--floating-water) · [A15](./02-solved-numericals.md#a15--which-arrangement)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
