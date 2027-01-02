# Oscillations — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [The clock tower](https://namansinghpatel.github.io/JEE-Forge/play/oscillations.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The shadow of a circle](#shadow-of-a-circle)
2. [The force that calls back](#1-a-plan-for-every-question)
3. [Two purses](#energy-of-the-swing)
4. [Every valley is a parabola](#2-why-is-nearly-everything-har)
5. [The pendulum](#5-large-swings)
6. [The energy way](#3-the-energy-way)
7. [Jolts](#4-dry-friction-a-table-of-turn)
8. [Resonance](#7-resonance-good-and-bad)
9. [Two swings, and a whole star](#8-two-coupled-oscillators)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="shadow-of-a-circle"></a>
## 🤿 1. The shadow of a circle

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** a point on a circle turns with $\omega$.<br>
**The next question:** a swing is quick in the middle and slow at the ends. Which formula describes that?

🎬 The blue point runs round evenly. Its shadow, red, swings harmonically.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The shadow of a circle swings">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Circle and oscillation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Look at a turning wheel from the side: you see a point going up and down. Exactly like a weight on a spring!

**Step 2.** Angle after the time $t$: $\omega t$. Height: $x=A\sin\omega t$. $A$ is the **amplitude**.

**Step 3.** One turn is one period: $\omega=\dfrac{2\pi}T=2\pi f$.

**Step 4.** Speed: $v=\omega A\cos\omega t$. Acceleration: $a=-\omega^2A\sin\omega t=-\omega^2x$.

**Step 5.** **Times** you read from angles: from $0$ to $\dfrac A2$ is $30°$, so $\dfrac T{12}$. From $\dfrac A2$ to $A$ is $60°$: $\dfrac T6$.

**⭐ Result.** $$x=A\sin(\omega t+\varphi)\qquad a=-\omega^2x\qquad\omega=\frac{2\pi}T$$

**📎 Also useful.**

- The **phase** $\omega t+\varphi$ is the angle on the circle. $\varphi$ tells where it starts.
- Sum of two swings with the same $\omega$: add the arrows of both circles.
- $\sin^2\omega t$ swings with **half** the period.

</details>

> 🟡 **Key idea:** Draw the circle. Every question about times becomes a question about angles.

> 🟢 **Tip:** $\frac T{12},\frac T8,\frac T6$ from the centre: $\frac A2$, $\frac A{\sqrt2}$, $0.87A$.

> 🔴 **Careful:** Half of the way is **not** half of the time. And $\omega$ is in rad/s, $f=\frac\omega{2\pi}$.



### ✋ Your turn

A body swings with $T=12$ s. How long does it take from the centre to $\frac A2$, and from there to $A$?

<details><summary>💡 Hint</summary>

$30°$ and $60°$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf1$ **s** and $\mathbf2$ **s**.

</details>

### 🎓 Exam level

Two bodies swing on the same line with the same $A$ and $T$. They pass each other at $x=\dfrac A2$, in opposite directions. Find their phase difference.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two points on one circle with the same height.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Height $\dfrac A2$: angle $30°$ (going up) and $150°$ (going down).

**Step 2.** Difference $\mathbf{120°}$.

**🔍 Test.** Meeting in the centre would give $180°$, at the end $0°$. In between. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B12](./02-solved-numericals.md#b12) · [B14](./02-solved-numericals.md#b14) · [M1](./02-solved-numericals.md#m1) · [M9](./02-solved-numericals.md#m9) · [M11](./02-solved-numericals.md#m11) · [M13](./02-solved-numericals.md#m13) · [A11](./02-solved-numericals.md#a11) · [A14](./02-solved-numericals.md#a14) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P15](./03-practice.md#p15) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P25](./03-practice.md#p25) · [P42](./03-practice.md#p42) · [P44](./03-practice.md#p44) · [JM1](./06-iit-jee.md#jm1) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** A wheel has somebody who turns it. Who makes a **spring** swing like this?

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 2. The force that calls back

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $a=-\omega^2x$ for the shadow.<br>
**The next question:** which force makes exactly this motion?

🎬 Red: the force. It always points to the centre, and it is zero there.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: The farther away, the stronger it is pulled back">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Restoring force">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $F=ma=-m\omega^2x$: a force that points back and grows with the distance.

**Step 2.** That is the force of a spring: $F=-kx$! Compare: $k=m\omega^2$.

**Step 3.** So $\omega=\sqrt{\dfrac km}$, $T=2\pi\sqrt{\dfrac mk}$. The amplitude does **not** appear: large swings are faster and need the same time.

**Step 4.** A **hanging** weight: gravity only moves the centre down by $\dfrac{mg}k$. $T$ stays the same.

**Step 5.** So find the centre first: the place where the **total** force is zero. From there $x$ is counted.

**⭐ Result.** $$F=-kx\ \Rightarrow\ T=2\pi\sqrt{\frac mk}$$

**📎 Also useful.**

**A plan for every question:**

1. Where is the centre (total force zero)?
2. What is $\omega$? Force, torque or energy way.
3. What is $A$? The distance from the centre where $v=0$, or $\sqrt{x^2+\frac{v^2}{\omega^2}}$.
4. What is asked?

| Asked | Use |
|---|---|
| speed at a place | $\omega\sqrt{A^2-x^2}$ |
| time between two places | circle |
| greatest force, contact, slipping | $m\omega^2A$ |
| after a hit | momentum, then step 3 |

</details>

> 🟡 **Key idea:** Harmonic means: force back, in proportion to the distance. Show that, and you have $\omega$.

> 🟢 **Tip:** Hanging spring: the extension $d$ at rest gives the period at once: $T=2\pi\sqrt{\frac dg}$.

> 🔴 **Careful:** Most mistakes: the centre is **not** where the spring is relaxed.



### ✋ Your turn

A $1$ kg block on a spring with $k=100$ N/m. Period? And with twice the amplitude?

<details><summary>💡 Hint</summary>

$\omega=10$ /s.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.63}$ **s**, both times.

</details>

### 🎓 Exam level

In a U-tube stands a column of liquid, $0.8$ m long in all. It is disturbed and swings. Find the period.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Push one side down by $x$. What is the weight that calls back?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** One side is $x$ lower, the other $x$ higher: extra height $2x$, force $-\rho A\cdot2x\cdot g$.

**Step 2.** The whole column moves: $m=\rho AL$. So $\omega^2=\dfrac{2g}L=25$.

**Step 3.** $T=\dfrac{2\pi}5=\mathbf{1.26}$ **s**.

**🔍 Test.** Density and width have gone. Mercury would swing just as fast. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B11](./02-solved-numericals.md#b11) · [B13](./02-solved-numericals.md#b13) · [M10](./02-solved-numericals.md#m10) · [M15](./02-solved-numericals.md#m15) · [A3](./02-solved-numericals.md#a3) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P9](./03-practice.md#p9) · [P12](./03-practice.md#p12) · [P14](./03-practice.md#p14) · [P19](./03-practice.md#p19) · [P22](./03-practice.md#p22) · [P26](./03-practice.md#p26) · [P36](./03-practice.md#p36) · [JM2](./06-iit-jee.md#jm2) · [JM4](./06-iit-jee.md#jm4)

⬇️ **Why go deeper?** How fast is it at some place on the way? For that, ask the energy.

---

<a id="energy-of-the-swing"></a>
## 🤿 3. Two purses

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $\frac12kx^2$ and $\frac12mv^2$.<br>
**The next question:** where is it half as fast? Where are both energies equal?

🎬 Blue: energy in the spring. Red: energy of motion. Together always the green line.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Energy swings between two purses">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Energy of an oscillation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** At the end all is in the spring: $E=\dfrac12kA^2$.

**Step 2.** In the centre all is motion: $\dfrac12mv_{max}^2$, so $v_{max}=\omega A$.

**Step 3.** At any place: $\dfrac12mv^2=\dfrac12k(A^2-x^2)$.

**Step 4.** So $v=\omega\sqrt{A^2-x^2}$. No time needed.

**Step 5.** Equal shares at $x^2=\dfrac{A^2}2$: $x=0.71A$, not at half way.

**⭐ Result.** $$E=\frac12kA^2\qquad v=\omega\sqrt{A^2-x^2}\qquad A=\sqrt{x^2+\frac{v^2}{\omega^2}}$$

**📎 Also useful.**

- At half way ($x=\frac A2$): $75\ \%$ motion, speed $0.87\ v_{max}$.
- Each energy swings **twice** per period.
- Mean over the time: both $\frac14kA^2$.
- The graph of $v$ against $x$ is an ellipse.

</details>

> 🟡 **Key idea:** $E\propto A^2$. Twice the amplitude: four times the energy, twice the speed.

> 🟢 **Tip:** $A=\sqrt{x^2+\frac{v^2}{\omega^2}}$ finds the amplitude from one place and one speed. Needed again and again.

> 🔴 **Careful:** $x$ from the centre, and for a hanging spring the blue curve contains gravity already.



### ✋ Your turn

$A=5$ cm, $\omega=10$ /s. Greatest speed? Speed at $x=3$ cm?

<details><summary>💡 Hint</summary>

$3$-$4$-$5$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{50}$ **cm/s** and $\mathbf{40}$ **cm/s**.

</details>

### 🎓 Exam level

A body has the speed $8$ cm/s at $3$ cm from the centre and $6$ cm/s at $4$ cm. Find amplitude and period.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two equations, subtract them.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $64=\omega^2(A^2-9)$ and $36=\omega^2(A^2-16)$.

**Step 2.** Subtract: $28=7\omega^2$, $\omega=2$ /s, $T=\mathbf{3.14}$ **s**.

**Step 3.** $A^2=9+16=25$: $A=\mathbf5$ **cm**.

**🔍 Test.** $v_{max}=10$ cm/s, more than both. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [B15](./02-solved-numericals.md#b15) · [M2](./02-solved-numericals.md#m2) · [P3](./03-practice.md#p3) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P13](./03-practice.md#p13) · [P18](./03-practice.md#p18) · [P43](./03-practice.md#p43) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** Springs are clear. But why do atoms, bridges, guitar strings and stars all swing with the **same** formula?

---

<a id="2-why-is-nearly-everything-har"></a>
## 🤿 4. Every valley is a parabola

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** a force of the form $-kx$ swings harmonically. Force is minus the slope of $U$.<br>
**The next question:** what if the force is given by some wild curve?

🎬 Near the bottom the blue valley and the red parabola are the same.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Every valley looks like a parabola at its bottom">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Why nearly everything is harmonic">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A body at rest sits at the bottom of a valley of the potential energy, at $x_0$.

**Step 2.** Zoom in: near the bottom **every** smooth curve looks like a parabola.

**Step 3.** Formula: $U(x)\approx U_0+\dfrac12U''(x_0)(x-x_0)^2$. Compare with $\dfrac12kx^2$.

**Step 4.** So $k=U''(x_0)$, for **small** swings.

**Step 5.** Recipe: $U'=0$ gives the place, $U''$ gives the stiffness, $\omega=\sqrt{\dfrac{U''}m}$.

**⭐ Result.** $$U'(x_0)=0\qquad k=U''(x_0)\qquad\omega=\sqrt{\frac{U''(x_0)}m}$$

**📎 Also useful.**

- That is why chemists, engineers and astronomers use the same small formula.
- **Gas as a spring:** a piston on a closed gas: $k=\frac{KA^2}V$, with $K=p$ (slow) or $\gamma p$ (quick).
- No parabola at the bottom, for example $U\propto x^4$: **not** harmonic, and then $T$ depends on $A$.

</details>

> 🟡 **Key idea:** Small swings around rest are always harmonic. Large ones are not.

> 🟢 **Tip:** Force given instead of $U$: $k=-F'(x_0)$.

> 🔴 **Careful:** Put $x_0$ into $U''$, not $0$.



### ✋ Your turn

$U=2x^2-4x$ (in J and m), $m=1$ kg. Where is the centre, and how large is $\omega$?

<details><summary>💡 Hint</summary>

$U'=4x-4$, $U''=4$.

</details>

<details><summary>✅ Answer</summary>

$x_0=\mathbf1$ **m**, $\omega=\mathbf2$ **/s**.

</details>

### 🎓 Exam level

The energy of two atoms is $U=\dfrac a{x^2}-\dfrac bx$. Find the distance at rest and the stiffness $k$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Recipe: first and second derivative.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $U'=-\dfrac{2a}{x^3}+\dfrac b{x^2}=0$: $x_0=\mathbf{\dfrac{2a}b}$.

**Step 2.** $U''=\dfrac{6a}{x_0^4}-\dfrac{2b}{x_0^3}$.

**Step 3.** Put in: $\dfrac{6b^4}{16a^3}-\dfrac{2b^4}{8a^3}=\mathbf{\dfrac{b^4}{8a^3}}$.

**🔍 Test.** Positive, so it really is a valley. Both atoms move: take the reduced mass for $\omega$. Right.

</details>

🎯 **More of this kind:** [M14](./02-solved-numericals.md#m14) · [A10](./02-solved-numericals.md#a10) · [A15](./02-solved-numericals.md#a15) · [P30](./03-practice.md#p30) · [P39](./03-practice.md#p39) · [P41](./03-practice.md#p41) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** The best known swing of all is the pendulum. Is it harmonic, too?

---

<a id="5-large-swings"></a>
## 🤿 5. The pendulum

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** near the bottom every valley is a parabola.<br>
**The next question:** why do a child and a grown-up need the same time on a swing?

🎬 Heavy and light swing together. The short one is twice as fast.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Pendulum: only length and g count">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Pendulum">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Along the circle only $mg\sin\theta$ calls back.

**Step 2.** For small angles $\sin\theta\approx\theta=\dfrac xL$: $F=-\dfrac{mg}Lx$. Harmonic, $k=\dfrac{mg}L$.

**Step 3.** $T=2\pi\sqrt{\dfrac mk}=2\pi\sqrt{\dfrac Lg}$: the mass goes away.

**Step 4.** **Rod, ring, any body:** use torque. $mgd\sin\theta=-I\alpha$ gives $T=2\pi\sqrt{\dfrac I{mgd}}$, with $d$ from the axis to the centre of mass.

**Step 5.** In a lift or a braking bus take the **felt** gravity instead of $g$.

**⭐ Result.** $$T=2\pi\sqrt{\frac Lg}\qquad T=2\pi\sqrt{\frac I{mgd}}$$

**📎 Also useful.**

**Large swings** take longer, because $\sin\theta\lt\theta$: $T\approx T_0\left(1+\frac{\theta_0^2}{16}\right)$.

| Amplitude | $5°$ | $10°$ | $30°$ | $60°$ | $90°$ |
|---|---|---|---|---|---|
| $\frac T{T_0}$ | $1.0005$ | $1.002$ | $1.017$ | $1.073$ | $1.18$ |

**Best place to hang a body** ($I_c=mr^2$): $T=2\pi\sqrt{\frac{r^2+d^2}{gd}}$.

- Shortest period for $d=r$.
- Every other $T$ belongs to **two** distances with $d_1d_2=r^2$. Their sum is the length of the simple pendulum with the same $T$. So $g$ was measured very exactly.

</details>

> 🟡 **Key idea:** Spring period: no $g$. Pendulum period: no $m$.

> 🟢 **Tip:** $L=1$ m gives almost exactly $2$ s. Small changes: $\frac{\Delta T}T=\frac12\frac{\Delta L}L$.

> 🔴 **Careful:** $I$ about the **axis**: $I_c+md^2$. $L$ goes to the **centre of mass** of the bob.



### ✋ Your turn

A pendulum with $T=2$ s is taken to the Moon ($\frac g6$). Its period?

<details><summary>💡 Hint</summary>

$\frac1{\sqrt g}$.

</details>

<details><summary>✅ Answer</summary>

$2\sqrt6=\mathbf{4.9}$ **s**.

</details>

### 🎓 Exam level

A thin rod, $1.5$ m long, swings about its end. Find the period. Where must you put the axis for the shortest period?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$I=\frac13mL^2$, $d=\frac L2$. Then $d=r$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $T=2\pi\sqrt{\dfrac{mL^2/3}{mgL/2}}=2\pi\sqrt{\dfrac{2L}{3g}}=2\pi\sqrt{0.1}=\mathbf{2.0}$ **s**.

**Step 2.** $I_c=\dfrac1{12}mL^2$: $r=\dfrac L{\sqrt{12}}=0.29L=\mathbf{43}$ **cm** from the middle.

**🔍 Test.** Like a simple pendulum of $1$ m, which is $\frac23$ of the rod. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [A1](./02-solved-numericals.md#a1) · [A12](./02-solved-numericals.md#a12) · [P4](./03-practice.md#p4) · [P11](./03-practice.md#p11) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P27](./03-practice.md#p27) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P37](./03-practice.md#p37) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Real machines have several springs, wheels and blocks at once. Do we need all the forces?

---

<a id="3-the-energy-way"></a>
## 🤿 6. The energy way

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $E=\frac12kx^2+\frac12mv^2$ gives $\omega^2=\frac km$.<br>
**The next question:** a block, a wheel and a spring move together. What is $\omega$?

🎬 When the block sinks, the wheel turns and the spring gets longer. One $x$ tells everything.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Everything that moves together counts">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Systems with several parts">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Choose **one** coordinate $x$. Everything that moves is tied to it.

**Step 2.** Write the whole energy: $E=\dfrac12Kx^2+\dfrac12Mv^2$.

**Step 3.** Then $\omega=\sqrt{\dfrac KM}$. No tensions, no free-body diagrams.

**Step 4.** Here: $K=k$, and $M=m+\dfrac I{R^2}$, because the wheel has $\dfrac12I\dfrac{v^2}{R^2}$.

**Step 5.** Gravity only moves the centre. Leave it out and measure $x$ from the place of rest.

**⭐ Result.** $$E=\frac12Kx^2+\frac12Mv^2\ \Rightarrow\ \omega=\sqrt{\frac KM}$$

**📎 Also useful.**

- Springs in a row: $\frac1k=\frac1{k_1}+\frac1{k_2}$. Side by side, and also **between two walls**: $k=k_1+k_2$.
- Half a spring: $2k$. Cut $1:2$: $3k$ and $\frac32k$.
- Rolling cylinder on a spring: $M=\frac32m$.
- Two free blocks on one spring: $M=\mu=\frac{m_1m_2}{m_1+m_2}$.
- Heavy spring: a third of its mass counts.

</details>

> 🟡 **Key idea:** Stiffness on top, everything that must be moved below.

> 🟢 **Tip:** If $x$ of the spring is twice $x$ of the block, $K=4k$: squares!

> 🔴 **Careful:** Two springs on both sides of a block are "side by side", although they look like "in a row".



### ✋ Your turn

A spring is cut into halves. Both halves are put side by side under the same block. How does $T$ change?

<details><summary>💡 Hint</summary>

$2k+2k$.

</details>

<details><summary>✅ Answer</summary>

$4k$: **half** of the period.

</details>

### 🎓 Exam level

A $1$ kg block hangs on a string over a solid wheel of $2$ kg. The other end of the string is tied to a spring ($k=200$ N/m). Find the period.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\frac I{R^2}$ of a solid wheel.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac I{R^2}=\dfrac12\cdot2=1$ kg, $M=2$ kg.

**Step 2.** $\omega=\sqrt{\dfrac{200}2}=10$ /s.

**Step 3.** $T=\mathbf{0.63}$ **s**.

**🔍 Test.** Without the wheel $0.44$ s. More mass, slower. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [M8](./02-solved-numericals.md#m8) · [A4](./02-solved-numericals.md#a4) · [A7](./02-solved-numericals.md#a7) · [P10](./03-practice.md#p10) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P38](./03-practice.md#p38) · [P40](./03-practice.md#p40) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3) · [JA6](./06-iit-jee.md#ja6) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** All is calm so far. What if something falls on the block, or somebody pulls suddenly?

---

<a id="4-dry-friction-a-table-of-turn"></a>
## 🤿 7. Jolts

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $A=\sqrt{x^2+\frac{v^2}{\omega^2}}$.<br>
**The next question:** a lump falls on the swinging block. How does it go on?

🎬 At the moment of the hit place and speed are fixed. Then a new swing begins about a new centre.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: A lump falls on it: new mass, new centre, new swing">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Sudden changes">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In the moment of the jolt the place cannot jump. So ask: which $x$, which $v$ **just after** it?

**Step 2.** Lump sticks: momentum gives the new speed.

**Step 3.** Then new centre (is there more weight?), new $\omega$ (more mass).

**Step 4.** Measure $x$ from the **new** centre, and $A=\sqrt{x^2+\dfrac{v^2}{\omega^2}}$.

**Step 5.** **Sudden constant force:** the centre moves by $\dfrac Fk$. The body was at rest there, so this is its amplitude. Greatest way: $\dfrac{2F}k$.

**⭐ Result.** new centre $\to$ new $\omega$ $\to$ $A=\sqrt{x^2+\dfrac{v^2}{\omega^2}}$

**📎 Also useful.**

- **Contact:** a coin on a platform that swings up and down leaves it when $\omega^2A\gt g$. It leaves at the top.
- **Slipping:** box on a shaking table: $\omega^2A\gt\mu g$.
- **Dry friction:** it shifts the centre by $\frac{\mu mg}k$, always against the motion. So the amplitude falls **evenly**, by $\frac{4\mu mg}k$ per period. With friction $\propto v$ it falls by a constant **factor**.
- **Bouncing at a wall:** cut out the missing angle of the circle.

</details>

> 🟡 **Key idea:** Three questions after every jolt: new centre? new $\omega$? new $A$?

> 🟢 **Tip:** Lump of the same mass lands in the centre of a level swing: $v$ halves, $\omega$ falls by $\sqrt2$, so $A$ falls by $\sqrt2$.

> 🔴 **Careful:** Lands at the end: no speed is lost, $A$ stays (level swing). It is **not** the same as in the centre.



### ✋ Your turn

A block rests on a smooth table at a relaxed spring, $k=100$ N/m. Suddenly $10$ N pull at it, all the time. Amplitude? Greatest way?

<details><summary>💡 Hint</summary>

$\frac Fk$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{10}$ **cm** and $\mathbf{20}$ **cm**.

</details>

### 🎓 Exam level

A $1$ kg block on a rough table ($\mu=0.1$) at a spring with $k=100$ N/m is let go at $9$ cm. Where does it stop?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Friction shifts the centre by $1$ cm, against the motion. Make a table of turning points.

</details>

<details><summary>✅ <b>Solution</b></summary>

| Half swing | Centre | From | To |
|---|---|---|---|
| $1$ | $+1$ | $9$ | $-7$ |
| $2$ | $-1$ | $-7$ | $5$ |
| $3$ | $+1$ | $5$ | $-3$ |
| $4$ | $-1$ | $-3$ | $1$ |

At $\mathbf{+1}$ **cm** the spring pulls with $1$ N, just as much as friction can hold. It stays.

**🔍 Test.** It does not stop at the relaxed place in general. Each half swing costs $2$ cm. Right.

</details>

🎯 **More of this kind:** [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [A2](./02-solved-numericals.md#a2) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [A13](./02-solved-numericals.md#a13) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [JM3](./06-iit-jee.md#jm3) · [JM7](./06-iit-jee.md#jm7) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** Every real swing dies away. And sometimes the opposite happens: it grows, until the bridge breaks.

---

<a id="7-resonance-good-and-bad"></a>
## 🤿 8. Resonance

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** friction takes energy away.<br>
**The next question:** how can a child with small pushes bring a grown-up to swing high?

🎬 Left: amplitude for different drivers. Right: a small push in each swing, always at the right moment.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Push in step, and it grows">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Damping and resonance">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Friction $\propto v$: the amplitude falls by the same **factor** in equal times, $A=A_0e^{-bt/2m}$.

**Step 2.** Now push from outside with the frequency $\omega$. After a while the body swings with the frequency of the **driver**, not with its own.

**Step 3.** If you push in the direction of the motion, each push gives energy. Against the motion it takes some.

**Step 4.** Only if $\omega\approx\omega_0$ **all** pushes come at the right time. The amplitude grows and grows: **resonance**.

**Step 5.** It stops growing when friction eats as much per swing as you give.

**⭐ Result.** $$A=A_0e^{-bt/2m}\qquad\text{resonance: }\omega\approx\omega_0$$

**📎 Also useful.**

| Driver | Body |
|---|---|
| slow, $\omega\ll\omega_0$ | in step |
| $\omega=\omega_0$ | $90°$ behind |
| fast, $\omega\gg\omega_0$ | opposite |

- Weak damping: high, narrow peak. Strong damping: low and wide.
- **Good:** radio tuning, MRI in hospitals, violin.
- **Bad:** bridges, buildings in an earthquake, a washing machine at the wrong speed. Tall buildings contain a heavy pendulum that damps them.

</details>

> 🟡 **Key idea:** Not the strength of the push counts, but the right moment.

> 🟢 **Tip:** Energy $\propto A^2$: amplitude to half means energy to a quarter.

> 🔴 **Careful:** Damped swings fall by a factor, not by equal steps. (Dry friction: equal steps.)



### ✋ Your turn

The amplitude falls from $8$ cm to $4$ cm in $20$ s. After $60$ s?

<details><summary>💡 Hint</summary>

Three times half.

</details>

<details><summary>✅ Answer</summary>

$\mathbf1$ **cm**.

</details>

### 🎓 Exam level

A car of $1000$ kg stands on four springs with $2.5\cdot10^4$ N/m each. The road has bumps every $10$ m. At which speed does it shake most?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Time from bump to bump $=$ period of the car.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $k=10^5$ N/m, $\omega_0=\sqrt{\dfrac{10^5}{1000}}=10$ /s, $T=0.63$ s.

**Step 2.** $v=\dfrac{10}{0.63}=\mathbf{16}$ **m/s** $=57$ km/h.

**🔍 Test.** Drive faster, and it gets calmer again. That is really so on a washboard road. Right.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12) · [A5](./02-solved-numericals.md#a5) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P35](./03-practice.md#p35)

⬇️ **Why go deeper?** One swing can also push **another** one. What happens with two, or with a whole star?

---

<a id="8-two-coupled-oscillators"></a>
## 🤿 9. Two swings, and a whole star

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** $\omega=\sqrt{\frac KM}$.<br>
**The next question:** two equal blocks are joined by a spring. Do they still have one $\omega$?

🎬 Two calm ways to swing, and the wild one: the energy wanders from one block to the other.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Two swings share their energy">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Coupled oscillators">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **In step:** the middle spring keeps its length and does nothing: $\omega_1=\sqrt{\dfrac km}$.

**Step 2.** **Against each other:** the middle spring is pulled from both sides, so it counts twice: $\omega_2=\sqrt{\dfrac{k+2k'}m}$.

**Step 3.** Every other motion is a sum of these two.

**Step 4.** Push only one: both ways are there at once. They get out of step, and the energy wanders to the other block and back.

**Step 5.** Many in a chain: a **wave**. That is the next chapter.

**⭐ Result.** $$\omega_1=\sqrt{\frac km}\qquad\omega_2=\sqrt{\frac{k+2k'}m}$$

**📎 Also useful.**

**How astronomers use swings:**

- **The Sun** rings like a bell, with periods of about $5$ minutes and millions of ways at once. From the frequencies we know its density and temperature deep inside, as with ultrasound.
- **Cepheids** swell and shrink, with $T\propto\frac1{\sqrt\rho}$. Large bright ones are thin and slow. So the **period tells the true brightness**, and that gives the distance. In the 1920s Hubble showed in this way that the Andromeda nebula is a galaxy of its own.
- **Clocks:** a caesium clock counts $9\thinspace192\thinspace631\thinspace770$ swings for one second. Pulsars keep time nearly as well.
- **Gaps** in the belt of small planets: a body that goes round $3$ times while Jupiter goes once is pushed always at the same places. Resonance!

</details>

> 🟡 **Key idea:** A system with two blocks has two calm ways to swing, each with its own $\omega$.

> 🟢 **Tip:** Look for symmetry: in step, and against each other.

> 🔵 **Note:** Music: a string has very many such ways. Together they make the sound of a guitar.



### ✋ Your turn

In the picture $k'=1.5k$. How many times as fast is the swing "against each other"?

<details><summary>💡 Hint</summary>

$\frac{k+3k}k$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf2$ **times**.

</details>

### 🎓 Exam level

A star like the Sun would swell and shrink with a period of about $1$ hour. Estimate the period of a star with $4$ times the mass and $40$ times the radius.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$T\propto\frac1{\sqrt\rho}$, density from mass and volume.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac\rho{\rho_\odot}=\dfrac4{40^3}=\dfrac1{16000}$.

**Step 2.** $T=\sqrt{16000}\cdot1$ h $=126$ h $=\mathbf{5.3}$ **days**.

**🔍 Test.** The star that gave the Cepheids their name, Delta Cephei, really needs about $5.4$ days. Right.

</details>

🎯 **More of this kind:** [A6](./02-solved-numericals.md#a6) · [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The circle | 1, 3, 7 | Times are angles, and place with speed gives the amplitude. |
| Force back, in proportion | 2, 4, 5, 6 | Near rest everything is a spring: stiffness over mass. |
| In step | 8, 9 | Pushes at the right moment carry energy, from one swing to the next. |

### 🏁 The last dive

A $1$ kg block hangs at rest on a spring with $k=100$ N/m. A lump of $1$ kg falls on it from $0.8$ m above and sticks. Find the new centre, the new period, the amplitude, and the greatest force of the spring. Is the spring ever pressed?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Speed at the hit, then momentum (depth 7).
2. New centre: $\frac{2mg}k$ (depth 2). New $\omega$.
3. $A$ from $x$ and $v$ (depth 3).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Hit.** $v=\sqrt{2\cdot10\cdot0.8}=4$ m/s, together $2$ m/s.

**Centre (depth 2).** Before: $10$ cm stretched. Now: $\mathbf{20}$ **cm** stretched, so $10$ cm lower.

**Period.** $\omega=\sqrt{\dfrac{100}2}=7.07$ /s, $T=\mathbf{0.89}$ **s**.

**Amplitude (depths 3, 7).** $x=10$ cm, $v=2$ m/s: $A=\sqrt{0.01+\dfrac4{50}}=\sqrt{0.09}=\mathbf{30}$ **cm**.

**Force.** Lowest point: $20+30=50$ cm stretched, $\mathbf{50}$ **N**.

**Pressed?** Highest point: $20-30=-10$ cm. **Yes**, pressed by $10$ cm.

**🔍 Does it make sense?** $50$ N is $2.5$ times the weight of both. At the lowest point $a=\omega^2A=15\ \mathrm{m/s^2}$: $2(10+15)=50$ N. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The clock tower](https://namansinghpatel.github.io/JEE-Forge/play/oscillations.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Units.** $\sqrt{\frac km}$ and $\sqrt{\frac gL}$ must give $\frac1{\mathrm s}$.
- **Direction.** Stiffer: faster. Heavier or longer: slower.
- **Limits.** $v\le\omega A$, $|x|\le A$ always.
- **Extreme case.** $I=0$ for the wheel must give the simple formula.
- **Size.** $1$ m pendulum: $2$ s. Spring with $10$ cm extension at rest: $0.63$ s.

</details>

> 🟢 **Tip:** Write down centre, $\omega$ and $A$ first, in this order. After that every question is one line.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **$x$ from the centre,** not from the relaxed spring.
> - [ ] **$\omega$ in rad/s,** $f=\frac\omega{2\pi}$.
> - [ ] **Time $0\to\frac A2$** is $\frac T{12}$, not $\frac T8$.
> - [ ] **Equal energies** at $\frac A{\sqrt2}$.
> - [ ] **Half a spring:** $2k$.
> - [ ] **Spring period** has no $g$, **pendulum period** no $m$.
> - [ ] **Lump sticks:** new $\omega$ **and** new $A$.
> - [ ] **Sudden force:** amplitude $\frac Fk$, greatest way $\frac{2F}k$.
> - [ ] **$\sin^2\omega t$:** half the period.
> - [ ] **Two moving blocks:** reduced mass.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
