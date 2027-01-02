# Moving Charges and Magnetism — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $\mu_0=4\pi\times10^{-7}$ T m/A, $e=1.6\times10^{-19}$ C, proton: $\dfrac mq=1.04\times10^{-8}$ kg/C. We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [The northern lights station](https://namansinghpatel.github.io/JEE-Forge/play/moving-charges.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [A force that only turns](#1-a-plan-for-every-question)
2. [Straight on, or in a spiral](#crossed-fields)
3. [The force on a wire](#3-why-does-the-magnetic-force)
4. [The field of a current](#4-a-wire-and-a-circle-from-the)
5. [Walking away from a coil](#5-the-field-on-the-axis)
6. [Walk once around](#6-finite-solenoid)
7. [Two wires pull](#7-forces-between-two-moving-ch)
8. [The loop that turns](#torque)
9. [The shield of the Earth](#8-magnetic-fields-in-space)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 1. A force that only turns

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** circular motion needs a force to the centre: $\dfrac{mv^2}r$.<br>
**The next question:** how does a charge move in a magnetic field?

🎬 Two equal particles, one fast, one slow. They need the same time for a round.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Fast and slow, same time">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Charge in a magnetic field">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Force: $\vec F=q\thinspace\vec v\times\vec B$. It stands at a right angle to $\vec v$ **and** to $\vec B$. Size $qvB\sin\theta$.

**Step 2.** At a right angle to $\vec v$: no work, the speed stays. The force only **turns** the path.

**Step 3.** So a circle: $qvB=\dfrac{mv^2}r$.

**Step 4.** Radius $r=\dfrac{mv}{qB}=\dfrac{\sqrt{2mK}}{qB}=\dfrac1B\sqrt{\dfrac{2mV}q}$.

**Step 5.** Time for a round: $T=\dfrac{2\pi m}{qB}$. The speed is **not** in it!

**⭐ Result.** $r=\dfrac{mv}{qB},\qquad T=\dfrac{2\pi m}{qB}$

**📎 Also useful.**

**A plan for every question of this chapter**

| You see | Do |
|---|---|
| "moves in a circle" | $r=\frac{mv}{qB}$; compare with proportions |
| time asked | $T$, or share of the angle |
| "undeflected" | $v=\frac EB$, or $\vec v\parallel\vec B$ |
| bent wire, field at a point | cut into straight pieces and arcs |
| thick wire, solenoid, sheet | Ampère |
| bent wire, force, uniform field | straight line from end to end |
| loop in equilibrium | torques |

<a id="2-protons-deuterons-alphas"></a>

**Protons, deuterons, alphas**

| | $p$ | $d$ | $\alpha$ |
|---|---|---|---|
| $m$ | $1$ | $2$ | $4$ |
| $q$ | $1$ | $1$ | $2$ |
| $r$, same $v$ | $1$ | $2$ | $2$ |
| $r$, same $K$ | $1$ | $\sqrt2$ | $1$ |
| $r$, same voltage | $1$ | $\sqrt2$ | $\sqrt2$ |
| $T$ | $1$ | $2$ | $2$ |

Learn how to get the table, not the table.

- Field region with a straight edge: what goes in under an angle comes out under the same angle.

</details>

> 🟡 **Key idea:** Draw the centre of the circle: it lies at a right angle to $\vec v$, on the side of the force.

> 🟢 **Tip:** Comparing particles: write only what changes. Same voltage: $r\propto\sqrt{m/q}$.

> 🔴 **Careful:** Negative charge: turn the direction of the force round.



### ✋ Your turn

A proton with $10^6$ m/s in $0.1$ T. Radius?

<details><summary>💡 Hint</summary>

$\dfrac mq\cdot\dfrac vB$.

</details>

<details><summary>✅ Answer</summary>

$1.04\times10^{-8}\cdot10^7=\mathbf{10.4}$ **cm**.

</details>

### 🎓 Exam level

A charge enters a field region of width $d$ at a right angle to the edge. Its radius would be $r=2d$. By which angle is it deflected, and how long is it in the field (in units of $T$)?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Draw the centre.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\sin\theta=\dfrac dr=\dfrac12$: $\theta=\mathbf{30^\circ}$.

Time: $\dfrac{30}{360}T=\mathbf{\dfrac T{12}}$.

**🔍 Test.** For $d\ge r$ it could not get through at all: it would turn round. Here $d\lt r$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [M1](./02-solved-numericals.md#m1) · [M5](./02-solved-numericals.md#m5) · [A1](./02-solved-numericals.md#a1) · [A6](./02-solved-numericals.md#a6) · [A13](./02-solved-numericals.md#a13) · [A15](./02-solved-numericals.md#a15) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P12](./03-practice.md#p12) · [P14](./03-practice.md#p14) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P21](./03-practice.md#p21) · [P37](./03-practice.md#p37) · [P45](./03-practice.md#p45) · [JM4](./06-iit-jee.md#jm4) · [JM9](./06-iit-jee.md#jm9) · [JA1](./06-iit-jee.md#ja1) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** What if there is also an electric field, or the speed is slanted?

---

<a id="crossed-fields"></a>
## 🤿 2. Straight on, or in a spiral

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $qvB$ and $qE$.<br>
**The next question:** when does a charge go straight on although two forces act?

🎬 Three particles with different speeds. Only the green one goes straight.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Only one speed goes straight">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Crossed fields, helix, cyclotron">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\vec E$ and $\vec B$ at a right angle: the forces $qE$ and $qvB$ can cancel.

**Step 2.** $qE=qvB$: $v=\dfrac EB$. Mass and charge do not matter: a **velocity selector**.

**Step 3.** Slanted speed: the part along $\vec B$ stays, the part across makes the circle: a **helix**.

**Step 4.** Radius with $v\sin\theta$, pitch $=v\cos\theta\cdot T$.

**Step 5.** **Cyclotron:** because $T$ does not depend on $v$, a fixed alternating voltage kicks the ion at each gap.

**⭐ Result.** $v=\dfrac EB,\qquad\text{pitch}=v\cos\theta\cdot\dfrac{2\pi m}{qB}$

**📎 Also useful.**

- Cyclotron: $f=\dfrac{qB}{2\pi m}$, largest energy $K=\dfrac{q^2B^2R^2}{2m}$. Not for electrons: they become too fast, their mass grows.
- **Mass spectrometer:** first the selector, then a half circle: $m=\dfrac{qB\thinspace r}v$.
- **From rest** in crossed fields: a cycloid with the drift speed $\dfrac EB$, highest speed $\dfrac{2E}B$.
- $\vec E\parallel\vec B$: helix with growing pitch.
- Only $\vec E$ changes the energy.

</details>

> 🟡 **Key idea:** Split $\vec v$ into along $\vec B$ and across $\vec B$. Each part has its own simple motion.

> 🟢 **Tip:** "Undeflected" has three possible reasons: no field, $\vec v\parallel\vec B$, or $E=vB$.

> 🔴 **Careful:** Pitch uses $\cos\theta$, radius $\sin\theta$, with $\theta$ between $\vec v$ and $\vec B$.



### ✋ Your turn

$E=2\times10^4$ V/m, $B=0.01$ T, crossed. Which speed goes straight?

<details><summary>💡 Hint</summary>

$\dfrac EB$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2\times10^6}$ **m/s**.

</details>

### 🎓 Exam level

A proton ($10^6$ m/s) flies at $60^\circ$ to a field of $0.1$ T. Radius and pitch of the helix?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\sin$ and $\cos$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$r=1.04\times10^{-8}\cdot\dfrac{8.66\times10^5}{0.1}=\mathbf{9.0}$ **cm**.

$T=\dfrac{2\pi\cdot1.04\times10^{-8}}{0.1}=6.5\times10^{-7}$ s, pitch $5\times10^5\cdot T=\mathbf{33}$ **cm**.

**🔍 Test.** pitch $\div$ $2\pi r$ $=\cot60^\circ=0.58$: $\dfrac{33}{56.6}=0.58$. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [A2](./02-solved-numericals.md#a2) · [A9](./02-solved-numericals.md#a9) · [P15](./03-practice.md#p15) · [P30](./03-practice.md#p30) · [P34](./03-practice.md#p34) · [P36](./03-practice.md#p36) · [JM8](./06-iit-jee.md#jm8) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** In a wire many electrons move together. What does the wire feel?

---

<a id="3-why-does-the-magnetic-force"></a>
## 🤿 3. The force on a wire

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $I=\dfrac qt$.<br>
**The next question:** how large is the force on a wire, and who does the work in a motor?

🎬 Yellow charges run through the red wire. The field lifts it.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The field lifts a wire">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Force on a current">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Charge $q$ needs the time $\dfrac Lv$ for the length $L$: $qv=IL$.

**Step 2.** So $\vec F=I\thinspace\vec L\times\vec B$, size $ILB\sin\theta$.

**Step 3.** **Bent wire in a uniform field:** add all little arrows: only the straight line from end to end counts.

**Step 4.** A closed loop in a uniform field: total force $0$ (but it may turn).

**Step 5.** Floating wire: $ILB=mg$.

**⭐ Result.** $\vec F=I\thinspace\vec L\times\vec B$

**📎 Also useful.**

**Why does the magnetic force do no work, but a motor lifts loads?** On each electron the magnetic force has two parts: one along the wire's motion (it lifts), one against the drift of the electrons (it brakes). Together they do zero work. The **battery** must push the electrons against the brake. So the battery pays, the field only passes the energy on.

- Field not uniform (loop beside a long wire): cut into pieces. Equal pieces on both sides cancel, near and far side do not.
- Rod across a field that changes: $F=\int I B\thinspace dx$.

</details>

> 🟡 **Key idea:** Uniform field: replace every curve by the straight line from start to end.

> 🟢 **Tip:** Direction: $\vec L\times\vec B$ with the right hand, $\vec L$ along the current.

> 🔴 **Careful:** Wire along the field: no force.



### ✋ Your turn

$0.5$ m wire, $4$ A, $0.2$ T, $30^\circ$ between them. Force?

<details><summary>💡 Hint</summary>

$\sin30^\circ$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.2}$ **N**.

</details>

### 🎓 Exam level

(a) A half circle of wire ($R=10$ cm, $5$ A) lies at a right angle to $0.4$ T. Force? (b) A wire with $10$ g per metre shall float in $0.5$ T. Current?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Diameter. Weight.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $I\cdot2R\cdot B=5\cdot0.2\cdot0.4=\mathbf{0.4}$ **N**.

**(b)** $I=\dfrac{0.01\cdot10}{0.5}=\mathbf{0.2}$ **A**.

**🔍 Test.** (a) The full circle would give $0$: the other half gives $0.4$ N the other way. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [M4](./02-solved-numericals.md#m4) · [M13](./02-solved-numericals.md#m13) · [M15](./02-solved-numericals.md#m15) · [A14](./02-solved-numericals.md#a14) · [P8](./03-practice.md#p8) · [P24](./03-practice.md#p24) · [P27](./03-practice.md#p27) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39) · [JM5](./06-iit-jee.md#jm5) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** A wire does not only feel a field. It also makes one.

---

<a id="4-a-wire-and-a-circle-from-the"></a>
## 🤿 4. The field of a current

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** compass needles turn beside a wire.<br>
**The next question:** how strong is the field of a wire, a ring, an arc?

🎬 The red field arrows run round the wire. Near it they are long.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Circles around a current">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Biot-Savart, wire, arcs">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Biot and Savart:** each little piece gives $dB=\dfrac{\mu_0}{4\pi}\dfrac{I\thinspace dl\sin\theta}{r^2}$.

**Step 2.** Long wire: $\dfrac{\mu_0I}{2\pi r}$. Piece of wire: $\dfrac{\mu_0I}{4\pi d}(\sin\phi_1+\sin\phi_2)$. Half-endless: half.

**Step 3.** Centre of a ring: $\dfrac{\mu_0I}{2R}$ ($N$ turns: times $N$).

**Step 4.** **Arc:** share of the ring: $\dfrac\theta{2\pi}$.

**Step 5.** A piece that points at the point gives **nothing**.

**⭐ Result.** $B_{\text{wire}}=\dfrac{\mu_0I}{2\pi r},\qquad B_{\text{ring}}=\dfrac{\mu_0NI}{2R}$

**📎 Also useful.**

**A wire and a circle from the same wire.** Length $L$, current $I$: one turn gives $B=\dfrac{\mu_0I\pi}L$ and $m=\dfrac{IL^2}{4\pi}$. With $n$ turns the radius is $n$ times smaller:

- $B$ grows with $n^2$
- $m$ falls with $\frac1n$

**Shapes from straight pieces:** square with side $a$: centre $\dfrac{2\sqrt2\mu_0I}{\pi a}$.

- Electron in an atom: $I=\dfrac{ev}{2\pi r}$, a tiny ring.
- Spinning disc with surface charge: many rings, $B=\dfrac12\mu_0\sigma\omega R$ at the centre.

</details>

> 🟡 **Key idea:** Cut the wire into straight pieces and arcs, one field for each, then add as **vectors**.

> 🟢 **Tip:** $\dfrac{\mu_0}{2\pi}=2\times10^{-7}$. A wire with $10$ A at $1$ cm: $2\times10^{-4}$ T.

> 🔴 **Careful:** Which way? Into or out of the paper? Write a sign for each piece.



### ✋ Your turn

Long wire with $10$ A. Field at $5$ cm?

<details><summary>💡 Hint</summary>

$2\times10^{-7}\dfrac Ir$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{4\times10^{-5}}$ **T**, like the field of the Earth.

</details>

### 🎓 Exam level

A hairpin: a half circle ($R=10$ cm) with two long straight legs, $10$ A. Field at the centre of the half circle?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Three pieces, all the same direction.

</details>

<details><summary>✅ <b>Solution</b></summary>

Half circle $\dfrac{\mu_0I}{4R}=3.14\times10^{-5}$ T. Each leg $\dfrac{\mu_0I}{4\pi R}=1\times10^{-5}$ T.

Together $\mathbf{5.1\times10^{-5}}$ **T**.

**🔍 Test.** Both legs together are one long wire at the distance $R$: $2\times10^{-5}$ T. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [M6](./02-solved-numericals.md#m6) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M12](./02-solved-numericals.md#m12) · [M14](./02-solved-numericals.md#m14) · [A3](./02-solved-numericals.md#a3) · [A7](./02-solved-numericals.md#a7) · [A10](./02-solved-numericals.md#a10) · [P6](./03-practice.md#p6) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P22](./03-practice.md#p22) · [P28](./03-practice.md#p28) · [P31](./03-practice.md#p31) · [P33](./03-practice.md#p33) · [P44](./03-practice.md#p44) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM7](./06-iit-jee.md#jm7) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** So far in the middle of the ring. What about the axis?

---

<a id="5-the-field-on-the-axis"></a>
## 🤿 5. Walking away from a coil

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** field at the centre of a ring.<br>
**The next question:** how fast does the field fall along the axis?

🎬 The red point walks along the axis of the coil. Watch the height.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Along the axis of a coil">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Field on the axis of a coil">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** All pieces of the ring are equally far: $\sqrt{R^2+x^2}$.

**Step 2.** Their sideways parts cancel in pairs. Only the parts along the axis add.

**Step 3.** $B=\dfrac{\mu_0NIR^2}{2(R^2+x^2)^{3/2}}$.

**Step 4.** Compare with the centre: factor $\left(1+\dfrac{x^2}{R^2}\right)^{-3/2}$.

**Step 5.** Far away: $\dfrac{\mu_0}{4\pi}\dfrac{2m}{x^3}$ with $m=NIA$: the coil is a little **magnet**.

**⭐ Result.** $B(x)=\dfrac{\mu_0NIR^2}{2(R^2+x^2)^{3/2}}$

**📎 Also useful.**

| $x$ | $\frac R2$ | $R$ | $\sqrt3R$ | $3R$ |
|---|---|---|---|---|
| share | $0.72$ | $0.35$ | $\frac18$ | $0.032$ |

- Two coils at the distance $R$ (Helmholtz) give a nearly uniform field between them.
- The steepest fall is at $x=\dfrac R2$.

</details>

> 🟡 **Key idea:** Symmetry first: which parts cancel? Then only one direction is left to add.

> 🟢 **Tip:** Want the share $\dfrac18$: $\left(1+\dfrac{x^2}{R^2}\right)=4$.

> 🔴 **Careful:** $\dfrac32$, not $\dfrac12$ and not $1$.



### ✋ Your turn

Where on the axis is the field $\dfrac18$ of the centre?

<details><summary>💡 Hint</summary>

$1+\dfrac{x^2}{R^2}=4$.

</details>

<details><summary>✅ Answer</summary>

$x=\mathbf{\sqrt3R}$.

</details>

### 🎓 Exam level

A coil has $100$ turns, $R=10$ cm, $1$ A. Field at the centre and on the axis at $x=10$ cm?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$x=R$: factor $2^{-3/2}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

Centre: $\dfrac{4\pi\times10^{-7}\cdot100}{0.2}=\mathbf{6.3\times10^{-4}}$ **T**.

At $x=R$: $\div2.83$: $\mathbf{2.2\times10^{-4}}$ **T**.

**🔍 Test.** Table: $0.35\cdot6.3=2.2$. Right.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7) · [P23](./03-practice.md#p23)

⬇️ **Why go deeper?** There is a shortcut for everything symmetric: walk once around.

---

<a id="6-finite-solenoid"></a>
## 🤿 6. Walk once around

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** field lines run round currents.<br>
**The next question:** is there a way without adding thousands of pieces?

🎬 The red point walks along a closed way. Only on the lower side there is a field along its way.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Walk once around">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Ampere's law and solenoid">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Ampère:** walk along a closed line, add (field along the way) $\times$ (piece of way). The sum is $\mu_0\times$ the current **inside**.

**Step 2.** Choose a way on which $B$ is constant or zero.

**Step 3.** Long wire: circle: $B\cdot2\pi r=\mu_0I$.

**Step 4.** **Inside a thick wire:** only the share $\dfrac{r^2}{a^2}$ of the current counts: $B\propto r$.

**Step 5.** **Solenoid:** $BL=\mu_0\cdot nL\cdot I$: $B=\mu_0nI$.

**⭐ Result.** $\oint\vec B\cdot d\vec l=\mu_0I_{\text{inside}},\qquad B_{\text{solenoid}}=\mu_0nI$

**📎 Also useful.**

**Finite solenoid:**

$$B=\frac{\mu_0nI}2(\cos\theta_1+\cos\theta_2)$$

$\theta_1,\theta_2$: angles between the axis and the lines to the edges. Very long: both $0°$: $\mu_0nI$. At one end: $\cos90°=0$: half.

- **Toroid:** $B=\dfrac{\mu_0NI}{2\pi r}$, outside $0$.
- **Thick wire** (radius $a$): greatest at the surface. Inside $\dfrac{\mu_0Ir}{2\pi a^2}$, outside $\dfrac{\mu_0I}{2\pi r}$.
- **Large sheet** with $K$ ampere per metre of width: $\dfrac{\mu_0K}2$ on both sides, at every distance.
- **Hole** in a thick wire: whole wire minus a small wire. Inside the hole the field is uniform.
- Coaxial cable: outside $0$.

</details>

> 🟡 **Key idea:** Ampère is always true, but useful only with symmetry.

> 🟢 **Tip:** Inside a pipe (no current inside your circle): $B=0$.

> 🔴 **Careful:** $n$ is turns **per metre**: $n=\dfrac NL$.



### ✋ Your turn

Solenoid with $1000$ turns per metre, $2$ A. Field in the middle and at the end?

<details><summary>💡 Hint</summary>

$\mu_0nI$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2.5}$ **mT** and $\mathbf{1.26}$ **mT**.

</details>

### 🎓 Exam level

A thick wire ($a=2$ cm) carries $50$ A, evenly spread. Field at $1$ cm, at $2$ cm and at $4$ cm from the axis?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Inside, surface, outside.

</details>

<details><summary>✅ <b>Solution</b></summary>

Surface: $2\times10^{-7}\cdot\dfrac{50}{0.02}=\mathbf{5\times10^{-4}}$ **T**.

$1$ cm: half: $\mathbf{2.5\times10^{-4}}$ **T**. $4$ cm: half: $\mathbf{2.5\times10^{-4}}$ **T**.

**🔍 Test.** Inside it grows like $r$, outside it falls like $\dfrac1r$: both times half at half and double the radius. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B11](./02-solved-numericals.md#b11) · [M8](./02-solved-numericals.md#m8) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [A12](./02-solved-numericals.md#a12) · [P29](./03-practice.md#p29) · [P32](./03-practice.md#p32) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [JM3](./06-iit-jee.md#jm3) · [JA2](./06-iit-jee.md#ja2) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** A wire makes a field, another wire feels it. So wires pull at each other.

---

<a id="7-forces-between-two-moving-ch"></a>
## 🤿 7. Two wires pull

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $B=\dfrac{\mu_0I}{2\pi d}$ and $F=ILB$.<br>
**The next question:** why do two parallel wires move towards each other?

🎬 Left: same direction, they attract. Right: opposite, they repel.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Parallel currents attract">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Force between parallel currents">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Wire 1 makes the field $\dfrac{\mu_0I_1}{2\pi d}$ at the place of wire 2.

**Step 2.** Wire 2 feels $I_2LB$: $\dfrac FL=\dfrac{\mu_0I_1I_2}{2\pi d}$.

**Step 3.** **Same direction attracts**, opposite repels. (The other way round than with charges!)

**Step 4.** Zero field: between the wires for equal directions, outside on the side of the weaker one for opposite ones.

**Step 5.** Three wires: add the forces as arrows.

**⭐ Result.** $\dfrac FL=\dfrac{\mu_0I_1I_2}{2\pi d}$

**📎 Also useful.**

**Forces between two moving charges.** Two equal charges fly side by side with $v$. Magnetic to electric force:

$$\frac{F_m}{F_e}=\mu_0\varepsilon_0v^2=\frac{v^2}{c^2}$$

For wires the electric forces cancel (the wire is neutral), and the tiny magnetic part is left, but from $10^{23}$ electrons.

- For many years the ampere was defined by this force: $2\times10^{-7}$ N per metre at $1$ A and $1$ m.

</details>

> 🟡 **Key idea:** One makes the field, the other feels it. Never mix the two roles.

> 🟢 **Tip:** $2\times10^{-7}\cdot\dfrac{I_1I_2}d$ is all you need.

> 🔴 **Careful:** Charges: equal repel. Currents: equal directions **attract**.



### ✋ Your turn

Two wires, $10$ cm apart, $5$ A each, same direction. Force per metre?

<details><summary>💡 Hint</summary>

$2\times10^{-7}\cdot\dfrac{25}{0.1}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{5\times10^{-5}}$ **N/m**, attraction.

</details>

### 🎓 Exam level

Two long wires, $12$ cm apart, carry $2$ A and $4$ A. Where is the field zero (a) for the same, (b) for opposite directions?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac{I_1}{r_1}=\dfrac{I_2}{r_2}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** Between: $\dfrac2x=\dfrac4{12-x}$: $\mathbf4$ **cm** from the $2$ A wire.

**(b)** Outside, beside the weaker one: $\dfrac2x=\dfrac4{12+x}$: $\mathbf{12}$ **cm** from the $2$ A wire.

**🔍 Test.** (b) Distances $12$ and $24$ cm: $\dfrac2{12}=\dfrac4{24}$. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6)

⬇️ **Why go deeper?** A loop in a field feels no total force, but it turns. This drives every motor and every pointer.

---

<a id="torque"></a>
## 🤿 8. The loop that turns

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** torque, closed loop.<br>
**The next question:** how does a pointer show a current?

🎬 The green moment swings about the direction of the field, like a compass needle.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: A loop turns into the field">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Torque, galvanometer, meters">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Two sides of the loop are pushed in opposite directions: a **torque**.

**Step 2.** Magnetic moment $\vec m=NI\vec A$, along the normal. $\vec\tau=\vec m\times\vec B$.

**Step 3.** Energy $U=-mB\cos\theta$. Stable if $\vec m$ points along $\vec B$.

**Step 4.** **Galvanometer:** spring against torque: $\phi=\dfrac{NAB}kI$. The angle shows the current.

**Step 5.** **Ammeter:** small shunt side by side. **Voltmeter:** large resistance in a row.

**⭐ Result.** $S=\dfrac{I_gG}{I-I_g},\qquad R=\dfrac V{I_g}-G$

**📎 Also useful.**

- Current sensitivity $\dfrac\phi I=\dfrac{NAB}k$, voltage sensitivity $\dfrac\phi V=\dfrac{NAB}{kG}$. More turns: more $G$, too, so the voltage sensitivity does not grow.
- **Spinning charge:** $\dfrac mL=\dfrac q{2M}$ for a body with charge and mass spread in the same way.
- Small swings of a coil: $T=2\pi\sqrt{\dfrac I{mB}}$ ($I$: moment of inertia).
- A radial field (curved poles) keeps $\sin\theta=1$.

</details>

> 🟡 **Key idea:** A current loop is a small magnet. Everything about magnets follows.

> 🟢 **Tip:** Ammeter: same voltage on shunt and coil. $n$ times the range: $S=\dfrac G{n-1}$.

> 🔴 **Careful:** $\theta$ is measured from the **normal**, not from the plane of the loop.



### ✋ Your turn

$G=50\ \Omega$, full scale at $2$ mA. Make a voltmeter for $10$ V.

<details><summary>💡 Hint</summary>

$\dfrac V{I_g}-G$.

</details>

<details><summary>✅ Answer</summary>

$5000-50=\mathbf{4950}\ \Omega$ in a row.

</details>

### 🎓 Exam level

(a) The same galvanometer as an ammeter for $2$ A. Shunt? (b) A coil with $100$ turns, $10\ \mathrm{cm^2}$, $0.5$ A in $0.2$ T. Greatest torque?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Same voltage. $mB$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $S=\dfrac{0.002\cdot50}{1.998}=\mathbf{0.05\ \Omega}$.

**(b)** $m=100\cdot0.5\cdot10^{-3}=0.05\ \mathrm{A\thinspace m^2}$, $\tau=\mathbf{0.01}$ **N m**.

**🔍 Test.** (a) $1000$ times the range: $\dfrac{50}{999}$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M11](./02-solved-numericals.md#m11) · [A8](./02-solved-numericals.md#a8) · [A11](./02-solved-numericals.md#a11) · [P7](./03-practice.md#p7) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P13](./03-practice.md#p13) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [P35](./03-practice.md#p35) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43) · [JM6](./06-iit-jee.md#jm6) · [JM10](./06-iit-jee.md#jm10) · [JA7](./06-iit-jee.md#ja7) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** The largest magnet we live on is the Earth. What does it do with flying particles?

---

<a id="8-magnetic-fields-in-space"></a>
## 🤿 9. The shield of the Earth

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** helix and $r=\dfrac{mv}{qB}$.<br>
**The next question:** why do northern lights glow near the poles?

🎬 The yellow particle runs in a spiral along the field, turns back near the pole and runs to the other side.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Trapped between the poles">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Magnetic fields in space">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Aurora:** particles from the Sun run in helices along the field of the Earth and hit the air near the poles.

**Step 2.** **Magnetic mirror:** where field lines come together, the pitch shrinks to zero and the particle turns round.

**Step 3.** So charged particles are trapped in the Van Allen belts.

**Step 4.** **Cosmic rays:** a proton with $10^{12}$ eV in the field of the galaxy ($10^{-10}$ T) has a radius of about $3\times10^{13}$ m, $200$ times the distance to the Sun.

**Step 5.** So we cannot see where it came from.

**⭐ Result.** mirror: $\dfrac{\sin^2\alpha}B$ stays constant

**📎 Also useful.**

- **Hall thrusters** of satellites hold their electrons with a magnetic field, while the ions fly out and push.
- Mars lost its strong field long ago. Since then the solar wind has carried away much of its air.

</details>

> 🟡 **Key idea:** A magnetic field guides charges like rails: along it they are free, across it they are caught.

> 🔵 **Note:** For very fast particles $r=\dfrac p{qB}$ with $p\approx\dfrac Ec$.



### ✋ Your turn

Proton with $10^{12}$ eV, $B=10^{-10}$ T. Radius?

<details><summary>💡 Hint</summary>

$r=\dfrac E{cqB}$: the $e$ cancels.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{10^{12}}{3\times10^8\cdot10^{-10}}=\mathbf{3.3\times10^{13}}$ **m**.

</details>

### 🎓 Exam level

Where the field is $B_0$, a trapped particle moves at $30^\circ$ to it. At which field does it turn back?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

At the turning point $\alpha=90^\circ$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{\sin^230^\circ}{B_0}=\dfrac1B$: $B=\mathbf{4B_0}$.

**🔍 Test.** A particle that runs nearly along the field (small $\alpha$) would need a very strong field: it does not turn back and hits the air. That is the aurora. Right.

</details>

🎯 **More of this kind:** [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The force turns | 1, 2, 9 | At a right angle to the speed: circles, helices, mirrors; no work. |
| Currents make fields | 4, 5, 6 | Add pieces, or walk once around. |
| Currents feel fields | 3, 7, 8 | Wires are pushed, parallel ones attract, loops turn like compass needles. |

### 🏁 The last dive

Protons are accelerated from rest with $2000$ V. (a) Their speed? (b) They shall go straight through crossed fields with $B=0.1$ T. Which $E$? (c) Now $E$ is switched off. Radius? (d) Time for a full circle? (e) Alpha particles with the same voltage instead: radius? (f) The field comes from a long solenoid with $2000$ turns per metre. Which current?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Energy $qV$ (last chapters).
2. Selector (depth 2).
3. Circle (depth 1).
4. $T$ (depth 1).
5. $\sqrt{m/q}$ (depth 1).
6. Ampère (depth 6).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $v=\sqrt{\dfrac{2V}{m/q}}=\sqrt{\dfrac{4000}{1.04\times10^{-8}}}=\mathbf{6.2\times10^5}$ **m/s**.

**(b)** $E=vB=\mathbf{6.2\times10^4}$ **V/m**.

**(c)** $1.04\times10^{-8}\cdot6.2\times10^6=\mathbf{6.4}$ **cm**.

**(d)** $\dfrac{2\pi\cdot1.04\times10^{-8}}{0.1}=\mathbf{6.5\times10^{-7}}$ **s**.

**(e)** $\sqrt2$ times: $\mathbf{9.1}$ **cm**.

**(f)** $I=\dfrac{0.1}{4\pi\times10^{-7}\cdot2000}=\mathbf{40}$ **A**.

**🔍 Does it make sense?** $2\pi r=0.405$ m, divided by $v$: $6.5\times10^{-7}$ s, as in (d). ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The northern lights station](https://namansinghpatel.github.io/JEE-Forge/play/moving-charges.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Right angle.** Is your force at a right angle to $\vec v$ and to $\vec B$?
- **Energy.** Did a magnetic field change the speed? Then something is wrong.
- **Size.** A wire gives microtesla to millitesla, not tesla.
- **Direction.** Into or out of the paper: written down for every piece?
- **Limit.** Far away the field must become small.

</details>

> 🟢 **Tip:** Your right hand is the best tool of this chapter. Use it on every question, also in the exam.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Electron:** turn the direction round.
> - [ ] $T$ does not depend on $v$.
> - [ ] **Energy:** only $\vec E$ changes it.
> - [ ] **Wire pointing** at the point: no field.
> - [ ] $\theta$ in the torque: from the **normal**.
> - [ ] **Arc:** share $\frac\theta{2\pi}$, $\theta$ in radians.
> - [ ] **End** of a solenoid: half.
> - [ ] Fields are **vectors**: add with directions.
> - [ ] $n$ is turns **per metre**.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
