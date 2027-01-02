# Magnetism and Matter — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $\mu_0=4\pi\times10^{-7}$ T m/A, $\dfrac{\mu_0}{4\pi}=10^{-7}$. Near the Earth: $B\approx5\times10^{-5}$ T.

> 🎮 **Play the chapter:** [The compass of the lost expedition](https://namansinghpatel.github.io/JEE-Forge/play/magnetism-matter.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Every magnet is a little loop](#1-electric-and-magnetic-dipole)
2. [The needle that swings](#needle-in-a-field)
3. [Cut it, bend it](#cut-and-bend)
4. [The magnet under our feet](#earth-and-needle)
5. [Three kinds of matter](#2-why-is-copper-pushed-away-an)
6. [Heat against order](#3-how-weak-is-paramagnetism)
7. [B, H and M](#4-b-or-h)
8. [The memory of iron](#5-a-plan-for-every-question)
9. [Magnets around us](#6-magnets-around-us)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-electric-and-magnetic-dipole"></a>
## 🤿 1. Every magnet is a little loop

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** a current loop has the moment $m=NIA$.<br>
**The next question:** what does a bar magnet have in common with a loop?

🎬 The red points run along the field lines: outside from N to S.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Field lines of a magnet">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Field of a dipole">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Far away a bar magnet and a loop have the **same** field. Both have a moment $\vec m$, from S to N.

**Step 2.** On the axis: $B=\dfrac{\mu_0}{4\pi}\dfrac{2m}{r^3}$, along $\vec m$.

**Step 3.** On the side: $B=\dfrac{\mu_0}{4\pi}\dfrac m{r^3}$, **against** $\vec m$.

**Step 4.** In between: $\dfrac{\mu_0}{4\pi}\dfrac m{r^3}\sqrt{1+3\cos^2\theta}$.

**Step 5.** Pole strength $q_m=\dfrac m{2l}$, but a single pole was never found: $\oint\vec B\cdot d\vec A=0$.

**⭐ Result.** $B_{\text{axis}}=\dfrac{\mu_0}{4\pi}\dfrac{2m}{r^3},\qquad B_{\text{side}}=\dfrac{\mu_0}{4\pi}\dfrac m{r^3}$

**📎 Also useful.**

| | Electric | Magnetic |
|---|---|---|
| moment | $q\cdot2l$ | $q_m\cdot2l=NIA$ |
| axis | $\frac1{4\pi\varepsilon_0}\frac{2p}{r^3}$ | $\frac{\mu_0}{4\pi}\frac{2m}{r^3}$ |
| side | $\frac1{4\pi\varepsilon_0}\frac p{r^3}$ | $\frac{\mu_0}{4\pi}\frac m{r^3}$ |
| torque | $pE\sin\theta$ | $mB\sin\theta$ |
| single pole | charge exists | never found |
| lines **inside** | from $+$ to $-$ | from S to N |

The last row is the difference: far away both look the same, inside they are opposite.

- Long magnet, near one pole: $\dfrac{\mu_0}{4\pi}\dfrac{q_m}{r^2}$ for each pole, added as arrows.
- Force between two small magnets on a line: $\dfrac{\mu_0}{4\pi}\dfrac{6m_1m_2}{r^4}$.

</details>

> 🟡 **Key idea:** Axis $2$, side $1$ and backwards. $r^3$ below. That is most of the chapter.

> 🟢 **Tip:** Twice as far: $8$ times weaker.

> 🔴 **Careful:** $r$ is measured from the **centre** of the magnet, not from its end.



### ✋ Your turn

$m=2\ \mathrm{A\thinspace m^2}$. Field on the axis at $20$ cm?

<details><summary>💡 Hint</summary>

$10^{-7}\cdot\dfrac{2m}{r^3}$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{4\times10^{-7}}{0.008}=\mathbf{5\times10^{-5}}$ **T**, as strong as the Earth.

</details>

### 🎓 Exam level

Two small magnets with the same moment $m$ stand crosswise, both at the distance $r$ from $P$: $P$ lies on the axis of the first and on the side line of the second. Total field at $P$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two arrows at a right angle.

</details>

<details><summary>✅ <b>Solution</b></summary>

$2$ and $1$ parts at a right angle: $\sqrt5$.

$B=\mathbf{\sqrt5\thinspace\dfrac{\mu_0}{4\pi}\dfrac m{r^3}}$.

**🔍 Test.** The formula with $\theta=45^\circ$ for the combined moment $\sqrt2m$: $\sqrt2\sqrt{1+1.5}=\sqrt5$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B7](./02-solved-numericals.md#b7) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M15](./02-solved-numericals.md#m15) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P16](./03-practice.md#p16) · [P22](./03-practice.md#p22) · [P34](./03-practice.md#p34)

⬇️ **Why go deeper?** We know the field of a needle. What does a field do with a needle?

---

<a id="needle-in-a-field"></a>
## 🤿 2. The needle that swings

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $\vec\tau=\vec m\times\vec B$.<br>
**The next question:** how can you weigh a magnetic field with a clock?

🎬 The needle swings about the field direction. The green force always turns it back.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: A needle swings">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Torque, energy, swing">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Torque $mB\sin\theta$: greatest at $90^\circ$, zero at $0^\circ$ and $180^\circ$.

**Step 2.** Energy $U=-mB\cos\theta$. $0^\circ$ is stable, $180^\circ$ is not.

**Step 3.** Work to turn: $W=mB(\cos\theta_1-\cos\theta_2)$.

**Step 4.** Small swings: $I\alpha=-mB\theta$, so $T=2\pi\sqrt{\dfrac I{mB}}$.

**Step 5.** So $B\propto\dfrac1{T^2}$: count swings and you know the field.

**⭐ Result.** $U=-mB\cos\theta,\qquad T=2\pi\sqrt{\dfrac I{mB}}$

**📎 Also useful.**

- From $0^\circ$ to $60^\circ$: $W=\dfrac{mB}2$. To hold it there: $\tau=\dfrac{\sqrt3}2mB=\sqrt3\thinspace W$.
- Released at $90^\circ$: $\dfrac12I\omega^2=mB$ at the lowest energy.
- Two magnets together in one swing box: first $m_1+m_2$, then $m_1-m_2$: $\dfrac{m_1}{m_2}=\dfrac{T_2^2+T_1^2}{T_2^2-T_1^2}$.
- **Uniform** field: only turning, no pulling. To pull, the field must change from place to place.

</details>

> 🟡 **Key idea:** Same pattern as the pendulum: $mB$ takes the place of $mg\ell$.

> 🟢 **Tip:** Released from an angle: energy. Small swings: time formula.

> 🔴 **Careful:** Work from outside is $+\Delta U$, work of the field $-\Delta U$.



### ✋ Your turn

A needle swings in $2$ s at place A and in $1$ s at place B. Compare the fields.

<details><summary>💡 Hint</summary>

$B\propto\dfrac1{T^2}$.

</details>

<details><summary>✅ Answer</summary>

B is $\mathbf4$ times stronger there.

</details>

### 🎓 Exam level

Turning a magnet from $0^\circ$ to $60^\circ$ costs $0.8$ J. (a) Work from $0^\circ$ to $180^\circ$? (b) Torque to hold it at $60^\circ$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$mB$ first.

</details>

<details><summary>✅ <b>Solution</b></summary>

$mB(1-\frac12)=0.8$: $mB=1.6$ J.

**(a)** $2mB=\mathbf{3.2}$ **J**. **(b)** $1.6\cdot\dfrac{\sqrt3}2=\mathbf{1.39}$ **N m**.

**🔍 Test.** $\sqrt3\cdot0.8=1.39$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M1](./02-solved-numericals.md#m1) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P23](./03-practice.md#p23) · [P33](./03-practice.md#p33) · [P37](./03-practice.md#p37) · [P42](./03-practice.md#p42) · [JM6](./06-iit-jee.md#jm6) · [JM7](./06-iit-jee.md#jm7) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** What happens if you break the needle?

---

<a id="cut-and-bend"></a>
## 🤿 3. Cut it, bend it

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $m=q_m\cdot2l$.<br>
**The next question:** half a magnet: how strong is it, how fast does it swing?

🎬 Across or along: two different cuts, two different results.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Cut a magnet">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Cutting a magnet">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Pole strength $q_m$ goes with the **cross section**. Moment: $q_m\times$ length.

**Step 2.** **Across** in $n$ parts: $q_m$ stays, length $\dfrac1n$: $m\to\dfrac mn$.

**Step 3.** Inertia $\dfrac{ML^2}{12}\to\dfrac1{n^3}$. So $T\to\dfrac Tn$.

**Step 4.** **Along** in $n$ parts: $q_m\to\dfrac{q_m}n$, $m\to\dfrac mn$, inertia $\dfrac1n$: $T$ **stays**.

**Step 5.** **Bent:** only the straight line between the poles counts.

**⭐ Result.** across: $\dfrac mn,\ \dfrac Tn;\qquad$ along: $\dfrac mn,\ T$

**📎 Also useful.**

- Half circle: length $L=\pi R$, poles $2R$ apart: $m'=\dfrac{2m}\pi$.
- Bent in the middle to $60^\circ$: $\dfrac m2$. To $90^\circ$: $\dfrac m{\sqrt2}$.
- Two equal magnets as a cross: $\sqrt2m$.
- Two halves put together again with opposite directions: $m=0$, no swing.

</details>

> 🟡 **Key idea:** Ask three things in this order: pole strength, length, inertia.

> 🟢 **Tip:** Moments are arrows: put them together like forces.

> 🔴 **Careful:** Every piece has a N and a S pole again.



### ✋ Your turn

A magnet swings in $2$ s. It is cut across into $2$ equal parts. Time of one part?

<details><summary>💡 Hint</summary>

$\dfrac Tn$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf1$ **s**.

</details>

### 🎓 Exam level

A steel wire magnet (moment $m$) is bent to (a) a half circle, (b) a third of a circle ($120^\circ$). New moments?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Chord $\div$ arc.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{2R}{\pi R}m=\mathbf{0.64m}$.

**(b)** Chord $2R\sin60^\circ=\sqrt3R$, arc $\dfrac{2\pi}3R$: $\dfrac{3\sqrt3}{2\pi}m=\mathbf{0.83m}$.

**🔍 Test.** Less bent, more moment: $0.83\gt0.64$. A full circle: $0$. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [A4](./02-solved-numericals.md#a4) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [P8](./03-practice.md#p8) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P35](./03-practice.md#p35) · [JM8](./06-iit-jee.md#jm8)

⬇️ **Why go deeper?** The needle in your hand stands in the largest magnet around: the Earth.

---

<a id="earth-and-needle"></a>
## 🤿 4. The magnet under our feet

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** fields add as arrows.<br>
**The next question:** where does a compass point if there is a second field?

🎬 The orange field grows and shrinks. The red sum turns, and the needle with it.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Fields of needle and Earth">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Tangent law and dip">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The field of the Earth goes down at the **dip** $\delta$: $B_H=B\cos\delta$, $B_V=B\sin\delta$, $\tan\delta=\dfrac{B_V}{B_H}$.

**Step 2.** A compass feels only the flat part $B_H$.

**Step 3.** A second field $F$ at a right angle: $\tan\theta=\dfrac F{B_H}$: **tangent law**.

**Step 4.** Tangent galvanometer: $\dfrac{\mu_0NI}{2R}=B_H\tan\theta$.

**Step 5.** **Null point:** the magnet cancels $B_H$. N pole to the north: null points on the side; to the south: on the axis.

**⭐ Result.** $\tan\delta=\dfrac{B_V}{B_H},\qquad F=B_H\tan\theta$

**📎 Also useful.**

- Dip needle in a wrong plane (angle $\alpha$ to the meridian): $\tan\delta'=\dfrac{\tan\delta}{\cos\alpha}$, always **too large**.
- Two planes at a right angle: $\cot^2\delta=\cot^2\delta_1+\cot^2\delta_2$.
- Dipole model: $\tan\delta=2\tan\lambda$ with the magnetic latitude $\lambda$.
- Compare two cities with one needle: $T\propto\dfrac1{\sqrt{B_H}}$.

</details>

> 🟡 **Key idea:** Two fields, one needle: draw the two arrows, the needle is the diagonal.

> 🟢 **Tip:** $45^\circ$ means: both fields are equal.

> 🔴 **Careful:** Dip is measured from the **horizontal**.



### ✋ Your turn

Dip $60^\circ$, $B_H=0.2$ G. Total field?

<details><summary>💡 Hint</summary>

$\cos60^\circ$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.4}$ **G**.

</details>

### 🎓 Exam level

A dip needle shows $45^\circ$ in a vertical plane that stands $60^\circ$ off the meridian. What is the true dip?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

The plane sees only $B_H\cos60^\circ$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\tan45^\circ=\dfrac{B_V}{B_H\cos60^\circ}$: $\tan\delta=\cos60^\circ=\dfrac12$: $\delta=\mathbf{26.6^\circ}$.

**🔍 Test.** The wrong plane shows too much: $45^\circ\gt26.6^\circ$. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A3](./02-solved-numericals.md#a3) · [A5](./02-solved-numericals.md#a5) · [A14](./02-solved-numericals.md#a14) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P29](./03-practice.md#p29) · [P30](./03-practice.md#p30) · [P31](./03-practice.md#p31) · [P36](./03-practice.md#p36) · [P38](./03-practice.md#p38) · [JM3](./06-iit-jee.md#jm3)

⬇️ **Why go deeper?** Needles are made of iron, never of copper. Why?

---

<a id="2-why-is-copper-pushed-away-an"></a>
## 🤿 5. Three kinds of matter

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** electrons are tiny loops.<br>
**The next question:** why is copper pushed away and aluminium pulled?

🎬 Left: no moments of their own. Middle: free moments, always shaken. Right: neighbours hold together.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Three kinds of matter">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Dia, para, ferro">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Every** material answers a field with small moments **against** it: **diamagnetic**, very weak.

**Step 2.** Atoms with unpaired electrons have own moments. The field turns them a little: **paramagnetic**, weak, but mostly stronger than the first effect.

**Step 3.** In iron the neighbours hold each other parallel: whole **domains**: **ferromagnetic**, huge.

**Step 4.** Susceptibility $\chi$: small and negative / small and positive / in the thousands.

**Step 5.** In a field that changes from place to place: dia goes to the weak side, para and ferro to the strong side.

**⭐ Result.** $\chi\lt0$: dia, $\quad\chi\gt0$ small: para, $\quad\chi\gg1$: ferro

**📎 Also useful.**

| | dia | para | ferro |
|---|---|---|---|
| example | Cu, Bi, water | Al, O$_2$, Na | Fe, Co, Ni |
| $\mu_r$ | a little below $1$ | a little above $1$ | $10^3$ and more |
| with $T$ | no change | $\propto\frac1T$ | para above the Curie point |
| liquid in a U-tube between poles | falls | rises | |

- **Superconductor:** $\chi=-1$, $B=0$ inside: the perfect diamagnet.
- One domain: a cube of $1\ \mathrm{\mu m}$ holds about $10^{11}$ atoms, all parallel.

</details>

> 🟡 **Key idea:** Ask: does the atom have a moment of its own? Do the neighbours help each other?

> 🔵 **Note:** Dia is in everything. You only see it where nothing stronger is present.

> 🔴 **Careful:** "Weakly pushed away" does not mean "not magnetic".



### ✋ Your turn

$\mu_r=0.99998$. Which kind, and $\chi$?

<details><summary>💡 Hint</summary>

$\chi=\mu_r-1$.

</details>

<details><summary>✅ Answer</summary>

$\chi=-2\times10^{-5}$: **diamagnetic**.

</details>

### 🎓 Exam level

Three rods hang in a strong, uneven field. Rod 1 moves slowly to the stronger side, rod 2 jumps there, rod 3 moves slowly to the weaker side. (a) Kinds? (b) Which changes when it becomes warmer?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Table.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** para, ferro, dia.

**(b)** Para gets weaker ($\dfrac1T$), ferro too and becomes para above its Curie point. Dia stays.

**🔍 Test.** Aluminium, iron, bismuth would do exactly this. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B12](./02-solved-numericals.md#b12) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [P12](./03-practice.md#p12) · [P32](./03-practice.md#p32) · [P44](./03-practice.md#p44) · [JM1](./06-iit-jee.md#jm1) · [JA1](./06-iit-jee.md#ja1) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** How weak is paramagnetism, and what does the cold do?

---

<a id="3-how-weak-is-paramagnetism"></a>
## 🤿 6. Heat against order

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** heat shakes atoms with the energy $kT$.<br>
**The next question:** why are paramagnets so weak in a warm room?

🎬 When it is cold, the small magnets stand in line. Warm: wild.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Heat against order">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Curie law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** One atom, $1$ T: magnetic energy $\mu_BB\approx10^{-23}$ J.

**Step 2.** Heat at room temperature: $kT\approx4\times10^{-21}$ J, about $400$ times more.

**Step 3.** So the average order is below one in a thousand.

**Step 4.** **Curie:** $M=C\dfrac BT$, $\chi=\dfrac CT$. Cold and strong field: more order.

**Step 5.** Very cold: all stand in line, $M$ cannot grow any more (**saturation**).

**⭐ Result.** $\chi\thinspace T=\text{constant}$

**📎 Also useful.**

- At $1$ K the order is large.
- **Curie temperature** $T_C$ of iron: $770\ ^\circ$C. Above it: $\chi=\dfrac C{T-T_C}$.
- Diamagnets do not change with $T$: their moments are made by the field, not turned.
- Greatest magnetisation: number of atoms per volume $\times$ moment of one atom.

</details>

> 🟡 **Key idea:** Order comes from the field, disorder from heat. The ratio $\dfrac BT$ decides.

> 🟢 **Tip:** $\chi_1T_1=\chi_2T_2$, $T$ in **kelvin**.

> 🔴 **Careful:** Curie's law only as long as the order is small.



### ✋ Your turn

$\chi=3\times10^{-4}$ at $300$ K. And at $100$ K?

<details><summary>💡 Hint</summary>

$\chi T$ constant.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{9\times10^{-4}}$.

</details>

### 🎓 Exam level

A salt has $M=8$ A/m at $0.6$ T and $4$ K. What is $M$ at $0.2$ T and $16$ K?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$M\propto\dfrac BT$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$8\cdot\dfrac13\cdot\dfrac14=\mathbf{0.67}$ **A/m**.

**🔍 Test.** Weaker field and warmer: both make it smaller. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [A13](./02-solved-numericals.md#a13) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P39](./03-practice.md#p39) · [P45](./03-practice.md#p45) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** Now put matter into a coil. Which field is there?

---

<a id="4-b-or-h"></a>
## 🤿 7. B, H and M

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** a coil alone: $B=\mu_0nI$.<br>
**The next question:** what does an iron core add?

🎬 Blue: what the coil does. Red: what is there as soon as the iron is inside.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: B, H and M">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Core in a coil">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $H=nI$ asks: what does my **coil** do? (A/m)

**Step 2.** $M$ = moment per volume: what does the **matter** do? (A/m)

**Step 3.** $B=\mu_0(H+M)$: what is **really there**? (T)

**Step 4.** Simple materials: $M=\chi H$, so $B=\mu_0(1+\chi)H=\mu_0\mu_rH$.

**Step 5.** In vacuum $B=\mu_0H$, and nobody needs $H$.

**⭐ Result.** $B=\mu_0(H+M)=\mu_0\mu_rH,\qquad\mu_r=1+\chi$

**📎 Also useful.**

- $B$ asks: what force do charges feel?
- Between $H$ and $B$ stands the material.
- The magnet as a coil: $M$ is like a current of $M$ ampere per metre round the surface.
- Ring with a core: $n=\dfrac N{2\pi r}$.

</details>

> 🟡 **Key idea:** First $H=nI$ from the coil, then the matter.

> 🟢 **Tip:** With $\mu_r=1000$ the iron does $99.9\ \%$ of the work.

> 🔴 **Careful:** $H$ does **not** change when you push in a core.



### ✋ Your turn

$n=1000$ per metre, $2$ A, $\mu_r=500$. $H$ and $B$?

<details><summary>💡 Hint</summary>

$nI$.

</details>

<details><summary>✅ Answer</summary>

$H=\mathbf{2000}$ **A/m**, $B=4\pi\times10^{-7}\cdot500\cdot2000=\mathbf{1.26}$ **T**.

</details>

### 🎓 Exam level

In a rod $B=1.6$ T and $H=1000$ A/m. Find $\mu_r$, $\chi$ and $M$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\mu_r=\dfrac B{\mu_0H}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\mu_r=\dfrac{1.6}{1.257\times10^{-3}}=\mathbf{1273}$, $\chi=\mathbf{1272}$, $M=\chi H=\mathbf{1.27\times10^6}$ **A/m**.

**🔍 Test.** $\mu_0M=1.6$ T: nearly the whole field comes from the iron. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B10](./02-solved-numericals.md#b10) · [M7](./02-solved-numericals.md#m7) · [M10](./02-solved-numericals.md#m10) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P40](./03-practice.md#p40) · [JM4](./06-iit-jee.md#jm4) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** Switch the coil off. Iron remembers.

---

<a id="5-a-plan-for-every-question"></a>
## 🤿 8. The memory of iron

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** domains.<br>
**The next question:** why does a nail stay magnetic after you take the magnet away?

🎬 The green point runs round the loop. It goes back on another way than it came.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Hysteresis loop">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Hysteresis">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The field turns domains into line. Strong field: all in line, **saturation**.

**Step 2.** Back to $H=0$: some order stays: **remanence**.

**Step 3.** To delete it you need a field the other way: **coercivity**.

**Step 4.** Once round costs energy: the **area** of the loop, as heat per volume.

**Step 5.** **Soft iron:** narrow loop: electromagnets, transformers. **Steel, alnico:** wide loop: permanent magnets.

**⭐ Result.** heat per round = volume $\times$ area of the $B$-$H$ loop

**📎 Also useful.**

**A plan for every question of this chapter**

| You see | Do |
|---|---|
| short magnet, point | axis or side? then $\frac{2m}{r^3}$ or $\frac m{r^3}$ |
| released from an angle | energy |
| small swings | $T\propto\sqrt{\frac I{mB}}$, compare |
| cut magnet | first $q_m$, then length, then $I$ |
| core, $\mu_r$ | $H=nI$ first |
| cooled, heated | $\chi T$ = constant |
| needle turned by a second field | tangent law |

- Power lost: volume $\times$ area $\times$ frequency.
- To delete a bar magnet in a coil: $nI=H_c$.

</details>

> 🟡 **Key idea:** Remanence: how strong it stays. Coercivity: how hard it is to delete.

> 🔵 **Note:** Heat above the Curie point or hard knocks delete a magnet, too.

> 🔴 **Careful:** Electromagnet: you want small remanence **and** small coercivity.



### ✋ Your turn

A magnet has $H_c=3000$ A/m. Coil: $10$ cm, $100$ turns. Current to delete it?

<details><summary>💡 Hint</summary>

$nI=H_c$.

</details>

<details><summary>✅ Answer</summary>

$n=1000$ per metre: $\mathbf3$ **A**.

</details>

### 🎓 Exam level

A core ($200\ \mathrm{cm^3}$) loses $250\ \mathrm{J/m^3}$ per round at $50$ Hz. Power? A better steel has half the area. Saved energy in one day?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Volume $\times$ area $\times$ frequency.

</details>

<details><summary>✅ <b>Solution</b></summary>

$2\times10^{-4}\cdot250\cdot50=\mathbf{2.5}$ **W**.

Saved: $1.25$ W $\cdot24$ h $=\mathbf{30}$ **Wh**.

**🔍 Test.** Units: $\mathrm{m^3\cdot\frac J{m^3}\cdot\frac1s=W}$. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [A15](./02-solved-numericals.md#a15) · [P13](./03-practice.md#p13) · [P28](./03-practice.md#p28) · [P41](./03-practice.md#p41) · [P43](./03-practice.md#p43) · [JM2](./06-iit-jee.md#jm2) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** All of this is at work around us, in birds, trains and rocks.

---

<a id="6-magnets-around-us"></a>
## 🤿 9. Magnets around us

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** dia, para, ferro, memory.<br>
**The next question:** can a magnet lift a living frog?

🎬 The frog floats in a very strong coil: nothing holds it but its own water.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The floating frog and the Earth">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Magnets in nature and technology">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Floating frog:** water is diamagnetic. In $16$ T it is pushed up as strongly as its weight pulls it down.

**Step 2.** **Birds and turtles:** many animals feel the **dip** of the field, not the north pole.

**Step 3.** **Hard disk, bank card:** tiny regions of hard material, turned one way or the other: $0$ and $1$.

**Step 4.** **Maglev and MRI:** superconducting coils, not iron magnets.

**Step 5.** **The Earth changed its mind:** rocks on the sea floor show that north and south pole have changed places many times, last about $780{,}000$ years ago.

**⭐ Result.** force $\propto\chi\thinspace B\dfrac{dB}{dz}$: field **and** its change

**📎 Also useful.**

- To float water: $\dfrac{|\chi|}{\mu_0}B\dfrac{dB}{dz}=\rho g$ gives $B\dfrac{dB}{dz}\approx1400\ \mathrm{T^2/m}$.
- Hot lava loses its magnetism. When it cools below the Curie point, it writes down the direction of the field of that time.

</details>

> 🟡 **Key idea:** A uniform field only turns. To push or pull, the field must change from place to place.

> 🔵 **Note:** The geographic north pole lies near a magnetic **south** pole: that is why the N of the needle points there.



### ✋ Your turn

A turtle feels the dip $\tan\delta=2$. At which magnetic latitude does it swim?

<details><summary>💡 Hint</summary>

$\tan\delta=2\tan\lambda$.

</details>

<details><summary>✅ Answer</summary>

$\tan\lambda=1$: $\mathbf{45^\circ}$.

</details>

### 🎓 Exam level

Water: $\chi=-9\times10^{-6}$, $\rho=1000\ \mathrm{kg/m^3}$. Which $B\dfrac{dB}{dz}$ makes it float? With $B=16$ T: which change per metre?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Force per volume $=\rho g$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{1000\cdot10\cdot4\pi\times10^{-7}}{9\times10^{-6}}=\mathbf{1400\ T^2/m}$. So $\dfrac{1400}{16}=\mathbf{87}$ **T/m**.

**🔍 Test.** The field must fall from $16$ T nearly to zero within about $20$ cm. That is the size of such a coil. Right.

</details>

🎯 **More of this kind:** [A12](./02-solved-numericals.md#a12) · [P44](./03-practice.md#p44) · [JM3](./06-iit-jee.md#jm3)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| A magnet is an arrow | 1, 2, 3 | Moment $\vec m$: it makes a field, it turns, it adds like an arrow. |
| Fields add | 4, 7 | Earth + magnet, coil + matter. |
| Order against heat | 5, 6, 8 | Free moments, domains, memory. |

### 🏁 The last dive

A bar magnet has $m=4\ \mathrm{A\thinspace m^2}$ and the inertia $4\times10^{-5}\ \mathrm{kg\thinspace m^2}$. $B_H=4\times10^{-5}$ T. (a) Swing time in the field of the Earth? (b) Field on its axis at $20$ cm? (c) The magnet lies east-west: by which angle does a compass there turn? (d) Cut across into two halves: swing time of one half? (e) At which distance on the side line is its field equal to $B_H$? (f) Work to turn the whole magnet from north to south?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. $T$ (depth 2).
2. Axis (depth 1).
3. Tangent law (depth 4).
4. Cut (depth 3).
5. Side (depth 1, null point).
6. Energy (depth 2).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $2\pi\sqrt{\dfrac{4\times10^{-5}}{1.6\times10^{-4}}}=2\pi\cdot0.5=\mathbf{3.14}$ **s**.

**(b)** $10^{-7}\cdot\dfrac8{0.008}=\mathbf{1\times10^{-4}}$ **T**.

**(c)** $\tan\theta=\dfrac{10}4$: $\mathbf{68^\circ}$.

**(d)** $\dfrac T2=\mathbf{1.57}$ **s**.

**(e)** $r^3=\dfrac{10^{-7}\cdot4}{4\times10^{-5}}=0.01$: $r=\mathbf{21.5}$ **cm**.

**(f)** $2mB_H=\mathbf{3.2\times10^{-4}}$ **J**.

**🔍 Does it make sense?** At $20$ cm the side field is half of (b): $5\times10^{-5}$ T, a little more than $B_H$. So the place in (e) must be a little farther out. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The compass of the lost expedition](https://namansinghpatel.github.io/JEE-Forge/play/magnetism-matter.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Distance.** Is $r$ measured from the centre, with the power $3$?
- **Side.** Half the field and backwards?
- **Kelvin.** Before every $\chi T$.
- **Cut.** Pole strength, length, inertia: all three?
- **Size.** A bar magnet: millitesla nearby. Iron core: about $1$ to $2$ T, never $100$.

</details>

> 🟢 **Tip:** Draw $\vec m$ as an arrow from S to N into every picture. Then angles and signs come by themselves.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $\vec m$ from S to N.
> - [ ] Side: half the field and the **opposite** direction.
> - [ ] $r$ from the **centre** of the magnet.
> - [ ] Work from outside $=+\Delta U$.
> - [ ] Cut across: moment of inertia falls to $\frac1{n^3}$.
> - [ ] $\chi$ of a diamagnet does not change with $T$.
> - [ ] $H$ does not depend on the core.
> - [ ] Dip from the **horizontal**.
> - [ ] Temperature in kelvin.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
