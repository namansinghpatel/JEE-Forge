# Moving Charges and Magnetism — Learn It Step by Step

> **Start here if the chapter is new for you.** From the strange sideways push on a flying charge to motors, coils and galvanometers.
> You need only: circular motion ($\frac{mv^2}r$ to the centre), the cross product (or your right hand), and that a current is charge per second.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [The sideways push](#l1)
2. [Round and round](#l2) 🎬
3. [A screw through space](#l3) 🎬
4. [Sorting and speeding up](#l4) 🎬
5. [A wire full of flying charges](#l5)
6. [A current makes a field](#l6) 🎬
7. [Loops and arcs](#l7)
8. [Ampère: walk around the current](#l8)
9. [Two wires talk to each other](#l9) 🎬
10. [A loop wants to turn](#l10) 🎬
11. [Measuring with a coil](#l11)
12. [Edges and crossed fields](#l12) 🎬
13. [Adding up: spinning charges, holes, sheets](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. The sideways push

![1. The sideways push](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Kick a ball and a wind from the side bends its way. A magnetic field does this with a flying charge. But this wind is strange: it pushes only if the charge **moves**, and always exactly to the side, never forward or back.


**🤔 Think**

1. Charge at rest: nothing. Fast charge: strong push. So $F\propto v$.
2. Only the motion **across** the field lines counts: $v\sin\theta$. Along the lines: nothing.
3. Together: $F=qvB\sin\theta$.
4. Direction: right hand, fingers along $\vec v$, bend to $\vec B$, the thumb shows the push on a **positive** charge.
5. Electron: the other way.
6. Push always sideways: it cannot make the charge faster. **No work.**

**⭐ Result**

$$\boxed{\vec F=q\thinspace \vec v\times\vec B\qquad F=qvB\sin\theta}$$

**🔍 Test it**

Unit: $\mathrm{C\cdot\frac ms\cdot\frac{N}{A\thinspace m}}=\mathrm N$. Correct.

**⚠️ A common wrong idea**

"The charge is pulled along the field lines to a pole." An electric field does that. The magnetic push is **across** the lines.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A charge flies through a region without being bent. Must $B$ be zero?

*Answer:* No. It may fly along the field lines.

**Step 1 (easy).** $q=1.6\times10^{-19}$ C, $v=10^6$ m/s, $B=0.1$ T, right angle. Force?

*Answer:* $\mathbf{1.6\times10^{-14}}$ **N**.

**Step 2 (medium).** A proton flies up, the field points north. Direction of the force?

*Answer:* Up $\times$ north: $\hat k\times\hat j=-\hat i$: **west**.

**Step 3 (hard).** $\vec v=(3\hat i+4\hat k)\times10^5$ m/s, $\vec B=0.2\thinspace \hat k$ T, $q=1\ \mathrm{\mu C}$. Force?

*Answer:* $\hat i\times\hat k=-\hat j$: $10^{-6}\cdot3\times10^5\cdot0.2=\mathbf{0.06}$ **N along** $\mathbf{-y}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--cross-product) · [P1](./03-practice.md#p1--along-the-field) · [P2](./03-practice.md#p2--unit) · [P3](./03-practice.md#p3--alpha) · [P4](./03-practice.md#p4--work) · [P14](./03-practice.md#p14--direction) · [A9](./02-solved-numericals.md#a9--constant-velocity)

---

<a id="l2"></a>
## 2. Round and round

![2. Round and round](./assets/learn/l2.webp)

🎬 **Moving picture.** The fast particle runs a larger circle, but both come back at the same time.

![Moving picture: spin](./assets/anim/spin.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Swing a stone on a string: the string always pulls to the centre, and the stone runs in a circle. The magnetic push is such an invisible string.


**🤔 Think**

1. The push is always at right angles to $\vec v$: exactly what a circle needs.
2. $qvB=\frac{mv^2}r$, so $r=\frac{mv}{qB}$.
3. Time for one turn: $T=\frac{2\pi r}v=\frac{2\pi m}{qB}$. The $v$ has disappeared!
4. Twice as fast: way twice as long, speed twice as large, same time.
5. Compare particles: write $r$ with what is **equal**: same energy: $mv=\sqrt{2mK}$. Same voltage: $K=qV$.

**⭐ Result**

$$\boxed{r=\frac{mv}{qB}=\frac{\sqrt{2mK}}{qB}\qquad T=\frac{2\pi m}{qB}}$$

**🔍 Test it**

Heavier: harder to bend, larger circle. Stronger field: smaller circle. The formula says so. Correct.

**⚠️ A common wrong idea**

"In a stronger field the charge gets faster." Only its circle gets smaller.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A particle runs in a circle. $B$ is doubled. $r$, $T$, $K$?

*Answer:* $r$ half, $T$ half, $K$ the same.

**Step 1 (easy).** Proton, $v=10^6$ m/s, $B=0.1$ T. Radius? ($\frac{m}{e}=1.04\times10^{-8}$)

*Answer:* $\frac{1.04\times10^{-8}\cdot10^6}{0.1}=\mathbf{0.10}$ m.

**Step 2 (medium).** Proton and deuteron with equal momentum: ratio of radii? Of times?

*Answer:* $\mathbf{1:1}$; $T\propto m$: $\mathbf{1:2}$.

**Step 3 (hard).** A particle leaves a visible track with $r=10$ cm, then crosses a lead plate, and has $r=5$ cm. Which part of its energy is left?

*Answer:* $K\propto r^2$: $\mathbf{\frac14}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--electron-in-a-circle) · [B9](./02-solved-numericals.md#b9--how-often) · [P5](./03-practice.md#p5--twice-the-speed) · [P12](./03-practice.md#p12--true-or-false) · [P16](./03-practice.md#p16--same-speed) · [P17](./03-practice.md#p17--same-momentum) · [P18](./03-practice.md#p18--same-voltage) · [P45](./03-practice.md#p45--weigh-the-electron) · [M1](./02-solved-numericals.md#m1--three-nuclei)

---

<a id="l3"></a>
## 3. A screw through space

![3. A screw through space](./assets/learn/l3.webp)

🎬 **Moving picture.** Across the field: a circle. Along the field: straight on. Together: a helix.

![Moving picture: helix](./assets/anim/helix.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A fly walks evenly along a rolling pin that turns. Its way is a screw. A charge that enters the field at an angle does the same.


**🤔 Think**

1. Cut the speed in two parts: $v\sin\theta$ across, $v\cos\theta$ along $\vec B$.
2. The part across makes the circle: $r=\frac{mv\sin\theta}{qB}$.
3. The part along feels nothing and goes on evenly.
4. In one turn (time $T$) it moves on by the **pitch** $p=v\cos\theta\cdot T$.
5. $\theta=90°$: only a circle. $\theta=0$: only a line.

**⭐ Result**

$$\boxed{r=\frac{mv\sin\theta}{qB}\qquad p=v\cos\theta\cdot\frac{2\pi m}{qB}}$$

**🔍 Test it**

$\frac pr=2\pi\cot\theta$. For $90°$: $0$, no moving on. Correct.

**⚠️ A common wrong idea**

$T=\frac{2\pi m}{qB\sin\theta}$. The time does not depend on the angle at all.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two particles start with different angles in the same field, same speed. Which one ends its first turn earlier?

*Answer:* Both at the same time.

**Step 1 (easy).** $v\cos\theta=2\times10^5$ m/s, $T=10^{-6}$ s. Pitch?

*Answer:* $\mathbf{0.2}$ m.

**Step 2 (medium).** $\theta=45°$: pitch divided by radius?

*Answer:* $\mathbf{2\pi}$.

**Step 3 (hard).** $r=2$ cm, $p=12.6$ cm. Find $\theta$.

*Answer:* $\cot\theta=\frac{12.6}{2\pi\cdot2}=1.0$: $\mathbf{45°}$.

</details>

🎯 **More of this kind:** [P34](./03-practice.md#p34--shape-of-a-helix) · [M2](./02-solved-numericals.md#m2--helix)

---

<a id="l4"></a>
## 4. Sorting and speeding up

![4. Sorting and speeding up](./assets/learn/l4.webp)

🎬 **Moving picture.** The field bends, the gap makes faster. Every half circle takes the same time.

![Moving picture: cyclo](./assets/anim/cyclo.svg)

🎬 Electric push up, magnetic push down. Only one speed goes straight.

![Moving picture: select](./assets/anim/select.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A sieve for speeds: from one side pushes an electric field, from the other the magnetic one. Too slow: the electric push wins. Too fast: the magnetic one wins. Only one speed goes through.


**🤔 Think**

1. Electric push $qE$, the same for every speed. Magnetic push $qvB$, grows with $v$.
2. Balance: $qE=qvB$, so $v=\frac EB$. Charge and mass do not matter.
3. Behind it a second field $B'$: now $r=\frac{mv}{qB'}$ sorts the **masses**.
4. **Cyclotron:** a magnetic field cannot speed up. So a voltage in a gap does it, again and again.
5. Because $T$ does not depend on $v$, an even alternating voltage always fits.
6. The end: $r=R$, so $K=\frac{q^2B^2R^2}{2m}$. The voltage only decides how **many** turns are needed.

**⭐ Result**

$$\boxed{v=\frac EB\qquad K_{max}=\frac{q^2B^2R^2}{2m}}$$

**🔍 Test it**

Unit of $\frac EB$: $\frac{\mathrm{V/m}}{\mathrm{T}}=\frac{\mathrm{N/C}}{\mathrm{N\thinspace s/(C\thinspace m)}}=\frac ms$. Correct.

**⚠️ A common wrong idea**

"A higher voltage gives a higher final energy." The final energy is set by $B$ and $R$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** In a velocity selector an electron flies straight. Would a proton with the same speed, too?

*Answer:* Yes. Both pushes turn round.

**Step 1 (easy).** $E=3\times10^4$ V/m, $B=0.1$ T. Which speed?

*Answer:* $\mathbf{3\times10^5}$ m/s.

**Step 2 (medium).** In a cyclotron $R$ is doubled. Final energy?

*Answer:* $\mathbf4$ times.

**Step 3 (hard).** A cyclotron for protons gives $10$ MeV. The same field and radius for $\alpha$ particles?

*Answer:* $\frac{q^2}m$: $\frac44=1$: $\mathbf{10}$ **MeV** (with half the frequency).

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--straight-through) · [P15](./03-practice.md#p15--not-in-the-cyclotron) · [P30](./03-practice.md#p30--selector-and-circle) · [M3](./02-solved-numericals.md#m3--cyclotron)

---

<a id="l5"></a>
## 5. A wire full of flying charges

![5. A wire full of flying charges](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In a wire billions of charges drift. Each one is pushed sideways. They push the wire along: that is every electric motor, every loudspeaker.


**🤔 Think**

1. Charge in a piece of length $L$: $Q$. It passes in the time $t=\frac Lv$, so $I=\frac Qt$ and $Qv=IL$.
2. $F=QvB\sin\theta=BIL\sin\theta$.
3. Direction: as for positive charges moving with the current.
4. Bent wire in a **uniform** field: add all little $d\vec l$. The sum is the straight arrow from beginning to end.
5. Closed loop: beginning = end: total force zero (but it may turn).

**⭐ Result**

$$\boxed{\vec F=I\thinspace \vec L\times\vec B\qquad F=BIL\sin\theta}$$

**🔍 Test it**

$1$ A, $1$ m, $1$ T: $1$ N. That is how one can define the tesla. Correct.

**⚠️ A common wrong idea**

Using the length of the curve for a bent wire. For a half circle it is $2R$, not $\pi R$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Must the wire be charged to feel the force?

*Answer:* No. It is neutral, but only the electrons move.

**Step 1 (easy).** $B=0.5$ T, $I=4$ A, $L=0.3$ m, right angle. Force?

*Answer:* $\mathbf{0.6}$ N.

**Step 2 (medium).** A wire goes $3$ m east, then $4$ m north, $I=2$ A, $B=0.1$ T vertical. Force?

*Answer:* End to end $5$ m: $\mathbf{1.0}$ **N**.

**Step 3 (hard).** A rod of $50$ g and $20$ cm hangs on two threads in a vertical field $0.5$ T. With $I$ the threads make $45°$. Find $I$ ($g=10$).

*Answer:* $BIL=mg\tan45°=0.5$: $I=\mathbf5$ **A**.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--wire-at-an-angle) · [P8](./03-practice.md#p8--wire-along-the-field) · [P24](./03-practice.md#p24--rod-on-a-slope) · [P38](./03-practice.md#p38--wave-of-wire) · [M4](./02-solved-numericals.md#m4--floating-wire) · [M13](./02-solved-numericals.md#m13--curved-wire)

---

<a id="l6"></a>
## 6. A current makes a field

![6. A current makes a field](./assets/learn/l6.webp)

🎬 **Moving picture.** Needles around a wire. When the current turns round, all needles turn round.

![Moving picture: rings](./assets/anim/rings.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Oersted saw it by chance: a compass beside a wire turns when the current is switched on. The field does not point to the wire and not away from it. It runs **around** it.


**🤔 Think**

1. Every piece $d\vec l$ of the wire gives a bit of field (Biot–Savart): larger for more current, $\frac1{r^2}$ weaker with distance, zero straight ahead.
2. Add all pieces of a long wire: $B=\frac{\mu_0I}{2\pi d}$: only $\frac1d$, because far pieces help.
3. Short wire: factor $\frac{\sin\alpha+\sin\beta}2$. $\alpha,\beta$: how far you must turn your eyes from the nearest point to the ends.
4. Direction: right thumb along $I$, fingers show the circles.
5. Several wires: add the arrows, not the numbers.

**⭐ Result**

$$\boxed{B=\frac{\mu_0I}{2\pi d}=2\times10^{-7}\thinspace \frac Id\qquad\text{short: }B=\frac{\mu_0I}{4\pi d}(\sin\alpha+\sin\beta)}$$

**🔍 Test it**

Very long: $\alpha=\beta=90°$: $\frac{\mu_0I}{4\pi d}\cdot2$. Correct.

**⚠️ A common wrong idea**

"The field points towards the wire like the electric field of a charged wire."

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where is the field of a wire at a point on its own straight line?

*Answer:* Zero: $d\vec l$ and $\hat r$ are parallel.

**Step 1 (easy).** $10$ A, distance $5$ cm. $B$?

*Answer:* $\mathbf{4\times10^{-5}}$ T.

**Step 2 (medium).** Two long wires cross at right angles (insulated), each $I$. $B$ at the distance $d$ from both, in their plane?

*Answer:* Both fields stand at right angles to the plane: $\mathbf0$ **or** $\mathbf{\frac{\mu_0I}{\pi d}}$, depending on the quadrant.

**Step 3 (hard).** A wire of length $2d$, point at the distance $d$ from its middle. $B$?

*Answer:* $\alpha=\beta=45°$: $\mathbf{\frac{\sqrt2\mu_0I}{4\pi d}}$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--long-wire) · [B5](./02-solved-numericals.md#b5--power-line) · [P6](./03-practice.md#p6--near-a-cable) · [P19](./03-practice.md#p19--half-way) · [P20](./03-practice.md#p20--half-way-opposite) · [P31](./03-practice.md#p31--hexagon) · [M6](./02-solved-numericals.md#m6--square-loop) · [A7](./02-solved-numericals.md#a7--triangle)

---

<a id="l7"></a>
## 7. Loops and arcs

![7. Loops and arcs](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Bend the wire to a ring. Now all its pieces send their field through the middle in the **same** direction. A small magnet is born.


**🤔 Think**

1. All pieces have the same distance $R$ from the centre, and stand at right angles to $\hat r$.
2. Total length $2\pi R$: $B=\frac{\mu_0}{4\pi}\frac{I\cdot2\pi R}{R^2}=\frac{\mu_0I}{2R}$.
3. Only a part of the ring: only its **share** $\frac\theta{2\pi}$.
4. Straight pieces pointing at the centre: nothing.
5. On the axis: weaker by $\left(1+\frac{x^2}{R^2}\right)^{-3/2}$. Far away $\frac1{x^3}$, like a dipole.
6. $n$ turns from the same wire: $n$ times the current, $\frac1n$ of the radius: $n^2$ times the field.

**⭐ Result**

$$\boxed{B=\frac{\mu_0NI}{2R}\qquad\text{arc: }\frac{\mu_0I}{2R}\cdot\frac\theta{2\pi}\qquad\text{axis: }\frac{\mu_0NIR^2}{2(R^2+x^2)^{3/2}}}$$

**🔍 Test it**

$x=0$ in the last formula: $\frac{\mu_0I}{2R}$. Correct.

**⚠️ A common wrong idea**

Mixing up $\frac{\mu_0I}{2R}$ (ring) and $\frac{\mu_0I}{2\pi R}$ (wire). The ring is stronger by $\pi$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two half circles in a ring carry $\frac I2$ each, from A to the opposite point B. $B$ in the centre?

*Answer:* Zero: their fields are opposite.

**Step 1 (easy).** $N=50$, $I=2$ A, $R=6.28$ cm. $B$?

*Answer:* $\frac{4\pi\times10^{-7}\cdot100}{0.1256}=\mathbf{10^{-3}}$ T.

**Step 2 (medium).** Three quarters of a ring, ends joined to straight wires that point at the centre. $B$?

*Answer:* $\mathbf{\frac{3\mu_0I}{8R}}$.

**Step 3 (hard).** A long straight wire has a round loop (radius $R$) bent into it, touching the line, same plane, both fields in the same direction. $B$ in the centre?

*Answer:* $\mathbf{\frac{\mu_0I}{2R}\left(1+\frac1\pi\right)}$.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--coil) · [P7](./03-practice.md#p7--small-loop) · [P21](./03-practice.md#p21--quarter-circle) · [P22](./03-practice.md#p22--two-turns) · [P23](./03-practice.md#p23--far-on-the-axis) · [P35](./03-practice.md#p35--crossed-loops) · [M5](./02-solved-numericals.md#m5--half-a-circle) · [M7](./02-solved-numericals.md#m7--on-the-axis) · [M12](./02-solved-numericals.md#m12--hairpin) · [A10](./02-solved-numericals.md#a10--two-arcs)

---

<a id="l8"></a>
## 8. Ampère: walk around the current

![8. Ampère: walk around the current](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Walk once around a wire and add up how much the field helps you along the way. Close to the wire: strong field, short way. Far away: weak field, long way. The sum is always the same!


**🤔 Think**

1. On a circle: $B\cdot2\pi r=\frac{\mu_0I}{2\pi r}\cdot2\pi r=\mu_0I$. No $r$.
2. It holds for every closed way: $\oint\vec B\cdot d\vec l=\mu_0I$ with the current **inside** the way.
3. Use it only where $B$ is constant on the way (symmetry).
4. Inside a thick wire: enclosed share $\frac{r^2}{R^2}$: $B\propto r$.
5. **Solenoid:** way with one side inside, one outside. $Bl=\mu_0(nl)I$: $B=\mu_0nI$, the same everywhere inside.
6. Toroid: $B\cdot2\pi r=\mu_0NI$.

**⭐ Result**

$$\boxed{\oint\vec B\cdot d\vec l=\mu_0I\qquad B_{solenoid}=\mu_0nI\qquad B_{inside\ wire}=\frac{\mu_0Ir}{2\pi R^2}}$$

**🔍 Test it**

Thick wire at $r=R$: inside formula $\frac{\mu_0I}{2\pi R}$, outside formula the same. They meet. Correct.

**⚠️ A common wrong idea**

Coaching notes: "so the magnetic field is conservative". A conservative field gives **zero** on every closed way. Here it gives $\mu_0I$.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A closed way encloses $3$ A up and $3$ A down. Is $B=0$ on it?

*Answer:* Not necessarily. Only the **sum** along the way is zero.

**Step 1 (easy).** Solenoid with $1000$ turns on $0.5$ m, $2$ A. $B$?

*Answer:* $4\pi\times10^{-7}\cdot2000\cdot2=\mathbf{5.0\times10^{-3}}$ T.

**Step 2 (medium).** Thick wire, $R=2$ mm: at $1$ mm the field is $B_0$. At $4$ mm?

*Answer:* At $R$: $2B_0$, at $2R$: $\mathbf{B_0}$.

**Step 3 (hard).** Coaxial cable: inner wire $I$ (radius $a$), thin shell $-I$ (radius $b$). $B$ for $a\lt r\lt b$ and for $r\gt b$?

*Answer:* $\mathbf{\frac{\mu_0I}{2\pi r}}$**;** $\mathbf0$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--solenoid) · [B11](./02-solved-numericals.md#b11--toroid) · [P10](./03-practice.md#p10--turns-and-current) · [P32](./03-practice.md#p32--thick-pipe) · [P40](./03-practice.md#p40--at-the-end) · [P41](./03-practice.md#p41--coaxial-cable) · [M8](./02-solved-numericals.md#m8--inside-a-thick-wire) · [A12](./02-solved-numericals.md#a12--short-solenoid)

---

<a id="l9"></a>
## 9. Two wires talk to each other

![9. Two wires talk to each other](./assets/learn/l9.webp)

🎬 **Moving picture.** Same direction: they attract. Opposite: they repel.

![Moving picture: pair](./assets/anim/pair.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two charges of the same sign repel. Two currents in the same direction **attract**. Lightning rods made of thin pipe have been crushed in this way.


**🤔 Think**

1. Wire 1 makes at wire 2 the field $B_1=\frac{\mu_0I_1}{2\pi d}$.
2. Wire 2 feels $F=B_1I_2L$.
3. So $\frac FL=\frac{\mu_0I_1I_2}{2\pi d}$, and by Newton the same on wire 1.
4. Direction: use your hand once: same direction: towards each other.
5. Zero field between equal directions, outside for opposite ones (nearer to the weaker current).

**⭐ Result**

$$\boxed{\frac FL=\frac{\mu_0I_1I_2}{2\pi d}\qquad\text{same: attract, opposite: repel}}$$

**🔍 Test it**

Symmetric in $I_1,I_2$: Newton's third law. Correct.

**⚠️ A common wrong idea**

"The poster shows equal currents that push each other away." The poster is wrong.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The turns of a coil carry the same current. Does the coil get shorter or longer?

*Answer:* Shorter: neighbouring turns attract.

**Step 1 (easy).** Two wires with $10$ A each, $2$ cm apart. Force per metre?

*Answer:* $2\times10^{-7}\cdot\frac{100}{0.02}=\mathbf{10^{-3}}$ N.

**Step 2 (medium).** $I_1=2$ A and $I_2=8$ A, same direction, $10$ cm apart. Where is $B=0$?

*Answer:* $\frac2x=\frac8{10-x}$: $\mathbf2$ **cm from the** $\mathbf2$ **A wire**.

**Step 3 (hard).** The same with opposite directions?

*Answer:* Outside, beside the $2$ A wire: $\frac2x=\frac8{x+10}$: $\mathbf{3.3}$ **cm** from it.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--two-wires) · [P9](./03-practice.md#p9--there-and-back) · [P27](./03-practice.md#p27--floating-above) · [P44](./03-practice.md#p44--three-wires) · [M9](./02-solved-numericals.md#m9--where-is-it-zero)

---

<a id="l10"></a>
## 10. A loop wants to turn

![10. A loop wants to turn](./assets/learn/l10.webp)

🎬 **Moving picture.** Two forces turn the coil. The torque is zero when the green arrow lies along the field.

![Moving picture: coil](./assets/anim/coil.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A compass needle turns to the north. A current loop is a compass needle, too: its axis turns into the direction of the field.


**🤔 Think**

1. Rectangular loop, sides $a$, $b$. Two sides feel $BIb$, in opposite directions: no total force, but a torque.
2. Lever arms $\frac a2\sin\theta$ each: $\tau=BIb\cdot a\sin\theta=BIA\sin\theta$.
3. $N$ turns: $m=NIA$, **magnetic moment**, direction: thumb when the fingers follow the current.
4. $\theta$ is the angle between $\vec m$ and $\vec B$, **not** between the plane and $\vec B$.
5. Energy $U=-mB\cos\theta$: lowest when $\vec m$ lies along $\vec B$.

**⭐ Result**

$$\boxed{\vec m=NI\vec A\qquad\vec\tau=\vec m\times\vec B\qquad U=-mB\cos\theta}$$

**🔍 Test it**

Loop flat in the field lines: $\theta=90°$, greatest torque. Loop across the lines: forces only stretch it. Correct.

**⚠️ A common wrong idea**

"The plane makes $30°$ with the field, so $\sin30°$." The normal makes $60°$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A loop has $\vec m$ against $\vec B$. Torque? Equilibrium?

*Answer:* Zero, but unstable: a small push and it turns over.

**Step 1 (easy).** $N=10$, $I=2$ A, $A=0.05\ \mathrm{m^2}$, $B=0.4$ T. Greatest torque?

*Answer:* $m=1$: $\mathbf{0.4}$ N m.

**Step 2 (medium).** Work to turn this coil from $\theta=0$ to $90°$?

*Answer:* $mB=\mathbf{0.4}$ J.

**Step 3 (hard).** A wire of length $L$ is wound to $n$ turns and carries $I$. For which $n$ is the greatest torque largest?

*Answer:* $m=\frac{IL^2}{4\pi n}$: $\mathbf{n=1}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--torque) · [B15](./02-solved-numericals.md#b15--magnetic-moment) · [P11](./03-practice.md#p11--largest-torque) · [P28](./03-practice.md#p28--turn-it-over) · [P42](./03-practice.md#p42--folded-loop) · [P43](./03-practice.md#p43--swinging-coil) · [M10](./02-solved-numericals.md#m10--same-wire-two-shapes) · [A8](./02-solved-numericals.md#a8--swinging-frame)

---

<a id="l11"></a>
## 11. Measuring with a coil

![11. Measuring with a coil](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A small coil between magnets, held by a spring, with a pointer. More current: more torque: more deflection. That is a galvanometer. A sensitive one: a few milliampere and it is at the end of the scale.


**🤔 Think**

1. The magnet is shaped so that the field is always along the coil's plane: $\tau=NIAB$, no sine.
2. Spring: $\tau=k\varphi$. So $\varphi=\frac{NAB}kI$: an even scale.
3. **Ammeter:** most of the current must go around the coil: a small resistance $S$ **parallel** (shunt). Same voltage: $I_gG=(I-I_g)S$.
4. **Voltmeter:** only $I_g$ may flow at the full voltage: a large resistance in **series**: $V=I_g(G+R)$.
5. More turns: more torque, but also more resistance.

**⭐ Result**

$$\boxed{S=\frac{I_gG}{I-I_g}\qquad R=\frac V{I_g}-G}$$

**🔍 Test it**

Range equal to $I_g$: $S=\infty$, no shunt needed. Correct.

**⚠️ A common wrong idea**

Joining a voltmeter in series or an ammeter in parallel. The second one makes a short circuit.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which has the smaller resistance: an ammeter up to $1$ A or up to $10$ A (same galvanometer)?

*Answer:* The one up to $10$ A.

**Step 1 (easy).** $G=100\ \Omega$, $I_g=1$ mA. Voltmeter up to $1$ V?

*Answer:* $\mathbf{900\ \Omega}$ in series.

**Step 2 (medium).** $G=99\ \Omega$. Shunt so that $1\%$ of the current goes through $G$?

*Answer:* $S=\frac{99}{99}=\mathbf{1\ \Omega}$.

**Step 3 (hard).** A voltmeter up to $5$ V has $2000\ \Omega$. How to make it one up to $20$ V?

*Answer:* Total $8000\ \Omega$: $\mathbf{6000\ \Omega}$ **more in series**.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--make-a-voltmeter) · [B14](./02-solved-numericals.md#b14--make-an-ammeter) · [P13](./03-practice.md#p13--ten-times-the-range) · [P25](./03-practice.md#p25--voltmeter) · [P26](./03-practice.md#p26--ammeter) · [P29](./03-practice.md#p29--more-turns) · [M11](./02-solved-numericals.md#m11--less-deflection)

---

<a id="l12"></a>
## 12. Edges and crossed fields

![12. Edges and crossed fields](./assets/learn/l12.webp)

🎬 **Moving picture.** From rest: the electric force starts it, the magnetic force bends it back. A cycloid.

![Moving picture: drift](./assets/anim/drift.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A dog runs across a strip of ice of width $d$. On the ice it is always pushed to the side. If the strip is narrow, it comes out bent. If it is wide, it is turned round and comes back.


**🤔 Think**

1. Inside: a circle with $r=\frac{mv}{qB}$. Outside: a straight line, along the tangent.
2. Draw the centre! It lies on the line at right angles to $\vec v$.
3. Strip narrower than $r$: $\sin\theta=\frac dr$.
4. Time inside: the angle tells it: $t=\frac\theta{2\pi}T$.
5. $\vec E\parallel\vec B$: circle in one direction, falling in the other. Treat them apart.
6. $\vec E\perp\vec B$ from rest: energy $qEy=\frac12mv^2$ and sideways push $mv=qBy$ at the top. Divide: $v=\frac{2E}B$.

**⭐ Result**

$$\boxed{\sin\theta=\frac dr\qquad t=\frac{\theta m}{qB}\qquad v_{top}=\frac{2E}B,\ y_{top}=\frac{2mE}{qB^2}}$$

**🔍 Test it**

Average of $0$ and $\frac{2E}B$: $\frac EB$, exactly the drift speed. Correct.

**⚠️ A common wrong idea**

At the top of the cycloid $qE=qvB$? There $v=\frac{2E}B$: the magnetic force is **twice** the electric one, so it is bent back.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Does a particle come out of a magnetic strip slower?

*Answer:* No. Same speed, new direction.

**Step 1 (easy).** $d=\frac{\sqrt3}2r$. Angle of deflection?

*Answer:* $\mathbf{60°}$.

**Step 2 (medium).** A particle enters a wide field at $30°$ to the edge. Which angle can the way inside turn?

*Answer:* Centre and chord: it turns by $\mathbf{60°}$ **or** $\mathbf{300°}$, depending on the sign of the charge.

**Step 3 (hard).** Smallest $B$ that turns back a proton with $r_0=\frac{mv}{e}$ (in T m) in a strip of width $d$?

*Answer:* $r\le d$: $\mathbf{B=\frac{r_0}d}$.

</details>

🎯 **More of this kind:** [P36](./03-practice.md#p36--next-cusp) · [P37](./03-practice.md#p37--turned-back) · [A1](./02-solved-numericals.md#a1--edge-of-a-field) · [A2](./02-solved-numericals.md#a2--from-rest-in-crossed-fields) · [A6](./02-solved-numericals.md#a6--twice-as-fast) · [A13](./02-solved-numericals.md#a13--electrons-kept-away)

---

<a id="l13"></a>
## 13. Adding up: spinning charges, holes, sheets

![13. Adding up: spinning charges, holes, sheets](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A hole in a cheese is "cheese everywhere, minus a small cheese". With this trick the field in a cavity of a thick wire is found in two lines.


**🤔 Think**

1. **Spinning ring:** charge $q$ passes $f$ times per second: $I=qf$. Then use the loop formulas.
2. **Disc, ball:** cut into rings, integrate. Quick way for $m$: $\frac mL=\frac q{2M}$.
3. **Cavity:** full wire ($+J$) plus small wire ($-J$). Inside each: $\frac12\mu_0\vec J\times\vec r$. Subtract: $\frac12\mu_0\vec J\times\vec a$: constant.
4. **Sheet:** Ampère with a rectangle: $\frac12\mu_0K$ on both sides, opposite directions.
5. **Not uniform field:** cut the wire into small pieces, $dF=IB(x)dx$. Near a long wire $\ln$ appears.
6. Loop near a wire: only the two parallel sides matter.

**⭐ Result**

$$\boxed{m=\frac q{2M}L\qquad B_{cavity}=\tfrac12\mu_0Ja\qquad B_{sheet}=\tfrac12\mu_0K}$$

**🔍 Test it**

Cavity in the middle: $a=0$: $B=0$, as in a pipe. Correct.

**⚠️ A common wrong idea**

"In a hole flows no current, so $B=0$ there." The current around it still makes a field, if the hole is not in the middle.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Does the field between two sheets with **equal** current directions vanish?

*Answer:* Yes. Outside it is $\mu_0K$.

**Step 1 (easy).** A charge of $1\ \mathrm{\mu C}$ circles $1000$ times per second with $R=10$ cm. $m$?

*Answer:* $I=10^{-3}$ A: $m=10^{-3}\cdot\pi\cdot0.01=\mathbf{3.1\times10^{-5}}\ \mathrm{A\thinspace m^2}$.

**Step 2 (medium).** An electron circles in an atom with $L=\frac h{2\pi}$. $m$? ($h=6.63\times10^{-34}$)

*Answer:* $\frac{eh}{4\pi m_e}=\mathbf{9.3\times10^{-24}}\ \mathrm{A\thinspace m^2}$ (Bohr magneton).

**Step 3 (hard).** A square loop (side $a$, $I_2$) lies beside a long wire ($I_1$) with its near side at the distance $\frac a2$. Force?

*Answer:* $\frac{\mu_0I_1I_2a}{2\pi}\left(\frac2a-\frac2{3a}\right)=\mathbf{\frac{2\mu_0I_1I_2}{3\pi}}$.

</details>

🎯 **More of this kind:** [P33](./03-practice.md#p33--spinning-ring) · [P39](./03-practice.md#p39--square-near-a-wire) · [M14](./02-solved-numericals.md#m14--electron-in-the-atom) · [M15](./02-solved-numericals.md#m15--loop-beside-a-wire) · [A3](./02-solved-numericals.md#a3--spinning-disc) · [A4](./02-solved-numericals.md#a4--cavity) · [A5](./02-solved-numericals.md#a5--two-sheets) · [A11](./02-solved-numericals.md#a11--spinning-ball) · [A14](./02-solved-numericals.md#a14--rod-across-the-field) · [A15](./02-solved-numericals.md#a15--field-that-grows)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
