# Oscillations — Concepts

> **Class 11 · Physics · Chapter 12** — harmonic motion, phase, energy, springs, pendulums, damping and resonance
> **Prerequisites:** forces and energy (Chapters 3 and 4), rotation (Chapter 5), derivatives of sine and cosine
> **JEE weightage:** Very high: one or two questions in every JEE Main paper. In Advanced often mixed with rotation, collisions or friction.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [What is a harmonic motion?](#1-what-is-a-harmonic-motion)
2. [The equation and the phase](#2-the-equation-and-the-phase)
3. [Velocity and acceleration](#3-velocity-and-acceleration)
4. [The circle behind it](#4-the-circle-behind-it)
5. [Energy](#5-energy)
6. [Springs](#6-springs)
7. [Simple pendulum](#7-simple-pendulum)
8. [Pendulum in a lift, car or liquid](#8-pendulum-in-a-lift-car-or-li)
9. [Damping](#9-damping)
10. [Forced oscillation and resonance](#10-forced-oscillation-and-reson)

**Advanced (JEE Main & Advanced depth):**

11. [Finding the period of any system](#11-finding-the-period-of-any-sy)
12. [Bodies that swing, turn and roll](#12-bodies-that-swing-turn-and-r)
13. [Adding two oscillations](#13-adding-two-oscillations)
14. [When something changes on the way](#14-when-something-changes-on-th)
15. [🔭 Go deeper: which problem trains which idea](#15-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Oscillations concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "is it simple harmonic?" | can you write $a=-\omega^2x$? | [1](#1-what-is-a-harmonic-motion) |
| an equation $x=A\sin(\omega t+\varphi)$ | read $A$, $\omega$, $\varphi$ | [2](#2-the-equation-and-the-phase) |
| "greatest speed", "speed at $x=...$" | $A\omega$, $\omega\sqrt{A^2-x^2}$ | [3](#3-velocity-and-acceleration) |
| "how long from ... to ..." | angle on the circle | [4](#4-the-circle-behind-it) |
| "energy", "kinetic = potential" | $\frac12kA^2$, $U=\frac12kx^2$ | [5](#5-energy) |
| springs joined, a spring cut | find the one $k$ that replaces them | [6](#6-springs) |
| pendulum, clock, Moon | $T=2\pi\sqrt{\frac Lg}$ | [7](#7-simple-pendulum) |
| pendulum in a lift or car | effective gravity | [8](#8-pendulum-in-a-lift-car-or-li) |
| "dies away", "falls to half in" | same factor in equal times | [9](#9-damping) |
| "pushed with a frequency", "resonance" | driver frequency against own frequency | [10](#10-forced-oscillation-and-reson) |
| "find the period of small oscillations" of anything | push by $x$, find the force back | [11](#11-finding-the-period-of-any-sy) |
| swinging rod, rolling ball | $\frac{I}{mgd}$, or energy with spin | [12](#12-bodies-that-swing-turn-and-r) |
| $\sin$ plus $\cos$, two oscillations | add arrows | [13](#13-adding-two-oscillations) |
| lump falls on, string cut, wall, friction | new centre, new $\omega$, new start values | [14](#14-when-something-changes-on-th) |

</details>

---

<a id="1-what-is-a-harmonic-motion"></a>
## 1. What is a harmonic motion?

![1. What is a harmonic motion?](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Periodic:** repeats after the time $T$. **Oscillation:** to and fro about a centre.

**Simple harmonic motion (SHM):** the force pulls back to the centre and grows evenly with the distance.
$$\boxed{F=-kx\qquad a=-\omega^2x}$$

$$\omega=\sqrt{\frac km},\qquad T=\frac{2\pi}\omega,\qquad f=\frac1T$$

- $T$ does **not** depend on the amplitude
- not harmonic: a bouncing ball (constant $a$), a planet

> [!TIP]
> Test: write $a$ as a function of $x$. Only $a=-(\text{positive number})\cdot x$ is harmonic. The number is $\omega^2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- The question is whether a motion is harmonic, or how large $\omega$ is.
- Method: push by $x$, write the force. If it is $-(\text{number})\cdot x$, it is harmonic.

**When does it fail?** Coming back again and again is not enough. A bouncing ball is periodic but not harmonic.

**Do not mix it up with.** $a=-\omega^2x$: the number in front is $\omega^2$, not $\omega$.

**Small example.** $a=-25x$. Period?

$\omega=5$, $T=\dfrac{2\pi}5=1.26$ s.

**30-second question.** $a=-25x+50$. Still harmonic?

<details><summary>Answer</summary>

Yes, with the centre at $x=2$.

</details>

</details>

📖 [Lesson 1: Why does it swing at all?](./00-learn.md#l1) · ✏️ [B13](./02-solved-numericals.md#b13) [M13](./02-solved-numericals.md#m13) · 🎓 [JM4](./06-iit-jee.md#jm4)

---

<a id="2-the-equation-and-the-phase"></a>
## 2. The equation and the phase

![2. The equation and the phase](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{x=A\sin(\omega t+\varphi)}$$

$A$ amplitude, $\omega t+\varphi$ phase, $\varphi$ phase at $t=0$.

| Start | Equation |
|---|---|
| at the centre, moving to $+$ | $A\sin\omega t$ |
| at rest at $+A$ | $A\cos\omega t$ |

**From the start values** $x_0$, $v_0$:
$$A=\sqrt{x_0^2+\frac{v_0^2}{\omega^2}}$$

**Phase difference:** $x_2=A\sin(\omega t+\varphi)$ with $\varphi\gt0$ is **ahead**. Its curve lies further **left**.

> [!WARNING]
> $\tan\varphi$ alone gives two answers. Look at the signs of $x_0$ and $v_0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- An equation is given, or $x(t)$ must be written from the start values.

**When does it fail?** $\varphi$ from $\tan\varphi$ alone may land in the wrong quadrant.

**Do not mix it up with.** $\omega$ is in rad/s. $f=\dfrac\omega{2\pi}$ is in Hz.

**Small example.** $x=4\cos(\pi t)$ cm. Period and start?

$T=2$ s, starts at $+4$ cm at rest.

**30-second question.** Starts at the centre: sine or cosine?

<details><summary>Answer</summary>

Sine.

</details>

</details>

📖 [Lesson 4: Who is ahead? The phase](./00-learn.md#l4) · ✏️ [B2](./02-solved-numericals.md#b2) [B14](./02-solved-numericals.md#b14) [M1](./02-solved-numericals.md#m1)

---

<a id="3-velocity-and-acceleration"></a>
## 3. Velocity and acceleration

![3. Velocity and acceleration](./assets/cards/c3.webp)

🎬 **Moving picture.** Watch the arrows. The velocity is greatest in the middle. The force always points to the centre and is greatest at the ends.

![Moving picture: spring](./assets/anim/spring.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$v=A\omega\cos\omega t,\qquad a=-A\omega^2\sin\omega t$$

$$\boxed{v=\pm\omega\sqrt{A^2-x^2}}$$

| Place | $v$ | $a$ |
|---|---|---|
| centre | greatest, $A\omega$ | $0$ |
| ends | $0$ | greatest, $A\omega^2$ |

- $v$ is $90^\circ$ ahead of $x$, $a$ is $180^\circ$ from $x$
- $v$ against $x$: an ellipse. $a$ against $x$: a falling straight line, slope $-\omega^2$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Speed or acceleration at a place, or their greatest values.

**When does it fail?** $v=\omega r$ is for circles. Here $v$ changes all the time.

**Do not mix it up with.** Speed greatest in the **centre**, acceleration greatest at the **ends**.

**Small example.** $A=10$ cm, $\omega=5$. Speed at $6$ cm?

$5\sqrt{100-36}=40$ cm/s.

**30-second question.** Where is $a=0$?

<details><summary>Answer</summary>

In the centre.

</details>

</details>

📖 [Lesson 3: Fast in the middle, pushed at the ends](./00-learn.md#l3) · ✏️ [B3](./02-solved-numericals.md#b3) [B4](./02-solved-numericals.md#b4) [M2](./02-solved-numericals.md#m2) [M4](./02-solved-numericals.md#m4) [M5](./02-solved-numericals.md#m5) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM10](./06-iit-jee.md#jm10)

---

<a id="4-the-circle-behind-it"></a>
## 4. The circle behind it

![4. The circle behind it](./assets/cards/c4.webp)

🎬 **Moving picture.** A point on a circle, its shadow, and the sine curve that the shadow draws.

![Moving picture: circle](./assets/anim/circle.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A point runs with constant speed on a circle of radius $A$. Its shadow on a diameter makes a harmonic motion.

**Times** are angles: $360^\circ$ belongs to $T$.

| Way | Time |
|---|---|
| $0\to\dfrac A2$ | $\dfrac T{12}$ |
| $\dfrac A2\to A$ | $\dfrac T6$ |
| $0\to\dfrac A{\sqrt2}$ | $\dfrac T8$ |

> [!TIP]
> Questions about "after which time" or "when do they meet": draw the circle.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- A **time** between two places is asked.

**When does it fail?** Half the way does not take half the time.

**Do not mix it up with.** Start at the centre: use $\sin$. Start at the end: use $\cos$.

**Small example.** From the end $A$ to $\dfrac A2$?

$\cos\omega t=\tfrac12$, $60°$: $\dfrac T6$.

**30-second question.** From the centre to $\dfrac A{\sqrt2}$?

<details><summary>Answer</summary>

$45°$: $\dfrac T8$.

</details>

</details>

📖 [Lesson 2: The circle behind it](./00-learn.md#l2), [Lesson 4: Who is ahead? The phase](./00-learn.md#l4) · ✏️ [B12](./02-solved-numericals.md#b12) [A1](./02-solved-numericals.md#a1) [A14](./02-solved-numericals.md#a14) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA4](./06-iit-jee.md#ja4) [JA5](./06-iit-jee.md#ja5)

---

<a id="5-energy"></a>
## 5. Energy

![5. Energy](./assets/cards/c5.webp)

🎬 **Moving picture.** The green and the blue bar change into each other. Their sum never changes.

![Moving picture: energy](./assets/anim/energy.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{E=\frac12kA^2=\frac12m\omega^2A^2}$$

$$U=\frac12kx^2,\qquad K=\frac12k(A^2-x^2)$$

- equal at $x=\pm\dfrac A{\sqrt2}$, not at $\dfrac A2$
- at $\dfrac A2$: $U=\dfrac14E$, $K=\dfrac34E$
- $K$ and $U$ change with the frequency $2f$. When one is greatest, the other is zero
- mean values: both $\dfrac E2$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Amplitude, speed and place are linked without time.

**When does it fail?** With friction the total energy falls.

**Do not mix it up with.** $K$ and $U$ change with **twice** the frequency.

**Small example.** $E=0.2$ J. $U$ at $x=\dfrac A2$?

A quarter: $0.05$ J.

**30-second question.** And $K$ there?

<details><summary>Answer</summary>

$0.15$ J.

</details>

</details>

📖 [Lesson 6: Energy to and fro](./00-learn.md#l6) · ✏️ [B7](./02-solved-numericals.md#b7) [B8](./02-solved-numericals.md#b8) [B15](./02-solved-numericals.md#b15) [A5](./02-solved-numericals.md#a5) · 🎓 [JM2](./06-iit-jee.md#jm2) [JM3](./06-iit-jee.md#jm3) [JM6](./06-iit-jee.md#jm6)

---

<a id="6-springs"></a>
## 6. Springs

![6. Springs](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{T=2\pi\sqrt{\frac mk}}$$

| Springs | $k$ |
|---|---|
| side by side, or block between two | $k_1+k_2$ |
| end to end | $\dfrac{k_1k_2}{k_1+k_2}$ |
| cut into $n$ equal parts, one part | $nk$ |

**Hanging:** gravity only shifts the centre by $\Delta L=\dfrac{mg}k$. The period stays:
$$T=2\pi\sqrt{\frac{\Delta L}g}$$

**Two free blocks:** use $\mu=\dfrac{m_1m_2}{m_1+m_2}$ for $m$.

> [!WARNING]
> $x$ counts from the new centre, not from the relaxed spring.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- One or more springs hold a body.

**When does it fail?** Gravity does not change the period. It only shifts the centre.

**Do not mix it up with.** Side by side: $k$ **adds**. End to end: softer.

**Small example.** $300$ and $600$ N/m end to end. $k$?

$\dfrac{300(600)}{900}=200$ N/m.

**30-second question.** A body is between two springs, one on each side. Which case?

<details><summary>Answer</summary>

Side by side: $k_1+k_2$.

</details>

</details>

📖 [Lesson 7: Two springs, one block](./00-learn.md#l7) · ✏️ [B1](./02-solved-numericals.md#b1) [B9](./02-solved-numericals.md#b9) [B10](./02-solved-numericals.md#b10) [B11](./02-solved-numericals.md#b11) [M8](./02-solved-numericals.md#m8) [M10](./02-solved-numericals.md#m10) · 🎓 [JM7](./06-iit-jee.md#jm7) [JM9](./06-iit-jee.md#jm9) [JA1](./06-iit-jee.md#ja1)

---

<a id="7-simple-pendulum"></a>
## 7. Simple pendulum

![7. Simple pendulum](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{T=2\pi\sqrt{\frac Lg}}$$

$L$ from the axis to the **centre** of the bob. No $m$, and no amplitude (up to about $10^\circ$).

**Why?** The force $-mg\sin\theta\approx-mg\theta=-\dfrac{mg}Lx$.

- seconds pendulum: $T=2$ s, $L\approx1$ m
- small changes: $\dfrac{\Delta T}T=\dfrac12\dfrac{\Delta L}L-\dfrac12\dfrac{\Delta g}g$

> [!NOTE]
> Larger swings take a little longer: at $30^\circ$ about $1.7\thinspace \%$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- A small body on a thread swings a little.

**When does it fail?** Only for small angles, and only if the thread is light.

**Do not mix it up with.** The mass does not matter, $L$ is measured to the **centre** of the ball.

**Small example.** $T$ doubles. $L$?

Four times as long.

**30-second question.** A pendulum clock goes slow. Make the pendulum longer or shorter?

<details><summary>Answer</summary>

Shorter.

</details>

</details>

📖 [Lesson 8: The pendulum](./00-learn.md#l8) · ✏️ [B5](./02-solved-numericals.md#b5) [B6](./02-solved-numericals.md#b6) [M11](./02-solved-numericals.md#m11) [A12](./02-solved-numericals.md#a12) · 🎓 [JM8](./06-iit-jee.md#jm8) [JA8](./06-iit-jee.md#ja8) [JA10](./06-iit-jee.md#ja10)

---

<a id="8-pendulum-in-a-lift-car-or-li"></a>
## 8. Pendulum in a lift, car or liquid

![8. Pendulum in a lift, car or liquid](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Use the **effective** gravity:
$$T=2\pi\sqrt{\frac L{g_{\text{eff}}}}$$

| Case | $g_{\text{eff}}$ |
|---|---|
| lift, acceleration $a$ up | $g+a$ |
| lift, acceleration $a$ down | $g-a$ |
| free fall, satellite | $0$: no swinging |
| car, acceleration $a$ | $\sqrt{g^2+a^2}$ |
| smooth slope $\theta$, car rolls down freely | $g\cos\theta$ |
| in a liquid (no friction) | $g\left(1-\dfrac{\rho_l}{\rho_b}\right)$ |

> [!TIP]
> A **spring** oscillator does not care about any of this. No $g$ in its period.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- The point where it hangs accelerates, or the ball swings in a liquid.

**When does it fail?** Constant velocity changes nothing.

**Do not mix it up with.** Lift: add or subtract. Car: Pythagoras.

**Small example.** Lift going down with $a=\dfrac g2$. $T$?

$g_{eff}=\dfrac g2$: $\sqrt2$ times longer.

**30-second question.** A **spring** oscillator in the same lift?

<details><summary>Answer</summary>

Its period does not change.

</details>

</details>

📖 [Lesson 9: A pendulum in a lift, a bus, on a slope](./00-learn.md#l9) · ✏️ [M6](./02-solved-numericals.md#m6) · 🎓 [JM8](./06-iit-jee.md#jm8)

---

<a id="9-damping"></a>
## 9. Damping

![9. Damping](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Friction $-bv$ (air, oil):
$$\boxed{x=Ae^{-\gamma t}\cos(\omega't+\varphi),\quad\gamma=\frac b{2m}}$$

$$\omega'=\sqrt{\frac km-\gamma^2}$$

- the amplitude falls by the same **factor** in equal times
- the energy falls faster: $E\propto e^{-2\gamma t}$
- strong damping: it creeps back without swinging

> [!NOTE]
> Weak damping hardly changes the period.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- Clue words: "amplitude falls", "dies away".

**When does it fail?** For dry friction the amplitude falls by equal **steps**, not by a factor.

**Do not mix it up with.** The energy falls as the **square** of the amplitude.

**Small example.** Amplitude $\to\dfrac13$ in $5$ s. After $10$ s?

$\dfrac19$.

**30-second question.** And the energy after $5$ s?

<details><summary>Answer</summary>

$\dfrac19$.

</details>

</details>

📖 [Lesson 12: Dying away and being pushed](./00-learn.md#l12) · ✏️ [M12](./02-solved-numericals.md#m12) [A9](./02-solved-numericals.md#a9) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA7](./06-iit-jee.md#ja7)

---

<a id="10-forced-oscillation-and-reson"></a>
## 10. Forced oscillation and resonance

![10. Forced oscillation and resonance](./assets/cards/c10.webp)

🎬 **Moving picture.** One bar shakes three pendulums. Only the one with the right length swings strongly.

![Moving picture: resonance](./assets/anim/resonance.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

An outer force with the frequency $\omega$ drives the body. After a while it swings with the frequency of the **driver**.

$$A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+4\gamma^2\omega^2}}$$

**Resonance:** $\omega\approx\omega_0$. The amplitude becomes very large if the damping is weak.

- swing, radio, microwave, musical instruments
- soldiers do not march in step on a bridge

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Something outside pushes with its own rhythm.

**When does it fail?** After a while the body swings with the frequency of the **driver**, not with its own.

**Do not mix it up with.** Resonance: both frequencies (almost) equal. Little friction: high, narrow peak.

**Small example.** A bridge has $2$ Hz. Steps of soldiers at which rate are dangerous?

$2$ steps per second.

**30-second question.** How do you push a swing best?

<details><summary>Answer</summary>

In its own rhythm, in the direction of motion.

</details>

</details>

📖 [Lesson 12: Dying away and being pushed](./00-learn.md#l12) · ✏️ [M12](./02-solved-numericals.md#m12) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA7](./06-iit-jee.md#ja7)

---

<a id="11-finding-the-period-of-any-sy"></a>
## 11. Finding the period of any system

![11. Finding the period of any system](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Way 1, force:** shift by $x$, find the force that pulls back, write $F=-Kx$. Then $\omega^2=\dfrac Km$.

**Way 2, torque:** turn by $\theta$, write $\tau=-C\theta$. Then $\omega^2=\dfrac CI$.

**Way 3, energy:** write $E=\dfrac12Kx^2+\dfrac12Mv^2$. Then $\omega^2=\dfrac KM$. Best for rolling bodies and pulleys.

**Way 4, potential energy:** at a minimum $x_0$: $k=U''(x_0)$.

| System | $T$ |
|---|---|
| floating body, depth $d$ in the liquid | $2\pi\sqrt{d/g}$ |
| liquid of length $L$ in a U-tube | $2\pi\sqrt{L/2g}$ |
| gas behind a piston | $2\pi\sqrt{mV/\gamma pA^2}$ |
| tunnel through the Earth | $2\pi\sqrt{R/g}$ |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Any system: floating body, liquid, gas piston, a valley in $U(x)$.
- Force method or energy method. Energy is easier when something rolls.

**When does it fail?** Only for small $x$, where the force is in proportion to $x$.

**Do not mix it up with.** From energy: $\tfrac12m_{eff}v^2+\tfrac12k_{eff}x^2$: read both numbers.

**Small example.** $U=3x^2$, $m=1.5$ kg. $\omega$?

$k=U''=6$, $\omega=\sqrt4=2$ rad/s.

**30-second question.** How do you find $k$ from a curve $U(x)$?

<details><summary>Answer</summary>

Second derivative at the lowest point.

</details>

</details>

📖 [Lesson 10: Find the period of anything](./00-learn.md#l10) · ✏️ [M14](./02-solved-numericals.md#m14) [M15](./02-solved-numericals.md#m15) [A7](./02-solved-numericals.md#a7) [A10](./02-solved-numericals.md#a10) [A15](./02-solved-numericals.md#a15) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM6](./06-iit-jee.md#jm6) [JM9](./06-iit-jee.md#jm9)

---

<a id="12-bodies-that-swing-turn-and-r"></a>
## 12. Bodies that swing, turn and roll

![12. Bodies that swing, turn and roll](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Any body about an axis**, $d$ = distance to the centre of mass:
$$\boxed{T=2\pi\sqrt{\frac I{mgd}}}$$

| Body | $T$ |
|---|---|
| rod about its end | $2\pi\sqrt{\dfrac{2L}{3g}}$ |
| ring about its rim, own plane | $2\pi\sqrt{\dfrac{2R}g}$ |
| disc about its rim, own plane | $2\pi\sqrt{\dfrac{3R}{2g}}$ |

**Rolling with a spring at the axis:** effective mass $m\left(1+\dfrac{I}{mR^2}\right)$: cylinder $\dfrac32m$, ball $\dfrac75m$.

**Ball in a bowl:** $T=2\pi\sqrt{\dfrac{7(R-r)}{5g}}$.

> [!TIP]
> Twisting wire: $T=2\pi\sqrt{\dfrac IC}$. No $g$, and any angle is allowed.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- The swinging body is not a point.

**When does it fail?** $T=2\pi\sqrt{\dfrac Lg}$ is for a point mass, not for a rod.

**Do not mix it up with.** $I$ about the **axis**, $d$ from the axis to the centre of mass.

**Small example.** Ring of radius $R$ hung on a nail. Period?

$I=2mR^2$, $d=R$: $T=2\pi\sqrt{\dfrac{2R}g}$.

**30-second question.** Rolling without slipping: which energy must you add?

<details><summary>Answer</summary>

The spin, $\tfrac12I\omega^2$.

</details>

</details>

📖 [Lesson 10: Find the period of anything](./00-learn.md#l10) · ✏️ [M7](./02-solved-numericals.md#m7) [A3](./02-solved-numericals.md#a3) [A4](./02-solved-numericals.md#a4) [A6](./02-solved-numericals.md#a6) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM6](./06-iit-jee.md#jm6) [JM9](./06-iit-jee.md#jm9)

---

<a id="13-adding-two-oscillations"></a>
## 13. Adding two oscillations

![13. Adding two oscillations](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Same line, same $\omega$:** add arrows (phasors).

$$A=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\varphi},\qquad\tan\alpha=\frac{A_2\sin\varphi}{A_1+A_2\cos\varphi}$$

**At right angles, same $\omega$:**

| Phase difference | Path |
|---|---|
| $0^\circ$ or $180^\circ$ | straight line |
| $90^\circ$ | ellipse, for $A_1=A_2$ a circle |

**Slightly different frequencies:** beats (Chapter 13).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- Two oscillations act on one body.

**When does it fail?** Arrows work only for equal frequencies.

**Do not mix it up with.** Along one line: add arrows. At right angles: an ellipse.

**Small example.** $6\sin\omega t+8\cos\omega t$. Amplitude?

$\sqrt{36+64}=10$.

**30-second question.** Two equal amplitudes cancel. Phase difference?

<details><summary>Answer</summary>

$180°$.

</details>

</details>

📖 [Lesson 11: Two swings at once: add the arrows](./00-learn.md#l11) · ✏️ [M9](./02-solved-numericals.md#m9) [A11](./02-solved-numericals.md#a11) · 🎓 [JA7](./06-iit-jee.md#ja7)

---

<a id="14-when-something-changes-on-th"></a>
## 14. When something changes on the way

![14. When something changes on the way](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Rule:** find the new centre and the new $\omega$. Take $x$ and $v$ at this moment. Then
$$A_{new}=\sqrt{x^2+\frac{v^2}{\omega_{new}^2}}$$

- lump sticks at the centre: momentum is kept, $A_{new}=A\sqrt{\dfrac m{m+m'}}$
- lump sticks at the end: $A$ stays
- constant force $F$: centre shifts by $\dfrac Fk$
- wall at a distance: cut the time out of the circle
- **dry friction:** centre shifts by $\dfrac{\mu mg}k$ against the motion. Each half swing loses $\dfrac{2\mu mg}k$. The period stays.

> [!WARNING]
> Collision: energy is not kept. Do the momentum step first.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- During the motion something changes: mass, force, spring, a wall.
- Always three questions: new centre? new $\omega$? place and speed at this moment?

**When does it fail?** Do not keep the old amplitude.

**Do not mix it up with.** A lump sticks: momentum is kept, **energy** is not.

**Small example.** Mass is added gently to a swinging block just at its turning point. Amplitude?

Speed zero there, same centre: unchanged.

**30-second question.** And the period?

<details><summary>Answer</summary>

Longer, as $m$ is larger.

</details>

</details>

📖 [Lesson 13: Something changes on the way](./00-learn.md#l13) · ✏️ [M3](./02-solved-numericals.md#m3) [A2](./02-solved-numericals.md#a2) [A8](./02-solved-numericals.md#a8) [A9](./02-solved-numericals.md#a9) [A13](./02-solved-numericals.md#a13) · 🎓 [JM3](./06-iit-jee.md#jm3) [JM10](./06-iit-jee.md#jm10) [JA4](./06-iit-jee.md#ja4)

---

<a id="15-go-deeper-which-problem-trai"></a>
## 15. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Harmonic or not | [B1](./02-solved-numericals.md#b1--spring-and-block), [B13](./02-solved-numericals.md#b13--is-it-harmonic), [P1](./03-practice.md#p1--period), [P2](./03-practice.md#p2--mains) | [P39](./03-practice.md#p39--bouncing-ball) | [A5](./02-solved-numericals.md#a5--statements-about-harmonic-motion), [P35](./03-practice.md#p35--what-is-true) |
| Equation, phase | [B2](./02-solved-numericals.md#b2--reading-an-equation), [B14](./02-solved-numericals.md#b14--phase), [P15](./03-practice.md#p15--phase-after-t6) | [M1](./02-solved-numericals.md#m1--from-the-start-values), [M13](./02-solved-numericals.md#m13--sine-squared), [P26](./03-practice.md#p26--shifted-centre) | [A14](./02-solved-numericals.md#a14--passing-each-other) |
| Velocity, acceleration | [B3](./02-solved-numericals.md#b3--greatest-values), [B4](./02-solved-numericals.md#b4--speed-at-a-place), [P3](./03-practice.md#p3--greatest-values), [P12](./03-practice.md#p12--acceleration), [P14](./03-practice.md#p14--at-the-left-end) | [M2](./02-solved-numericals.md#m2--two-speeds), [M4](./02-solved-numericals.md#m4--box-on-a-shaking-table), [M5](./02-solved-numericals.md#m5--coin-on-a-platform), [P18](./03-practice.md#p18--speed-at-half-way) | [P43](./03-practice.md#p43--from-v-squared) |
| Circle and times | [B12](./02-solved-numericals.md#b12--not-at-half-time), [P13](./03-practice.md#p13--a-quarter) | [P16](./03-practice.md#p16--from-a-to-a2) | [A1](./02-solved-numericals.md#a1--pendulum-and-wall), [A14](./02-solved-numericals.md#a14--passing-each-other), [P31](./03-practice.md#p31--wall-at-the-centre), [P44](./03-practice.md#p44--through-the-middle) |
| Energy | [B7](./02-solved-numericals.md#b7--energy), [B8](./02-solved-numericals.md#b8--half-and-half), [B15](./02-solved-numericals.md#b15--twice-the-amplitude), [P7](./03-practice.md#p7--half-the-amplitude), [P8](./03-practice.md#p8--energy-at-a2) | [M14](./02-solved-numericals.md#m14--from-the-potential-energy), [P30](./03-practice.md#p30--potential-energy) | [P41](./03-practice.md#p41--force-with-x-cubed) |
| Springs | [B9](./02-solved-numericals.md#b9--two-springs), [B10](./02-solved-numericals.md#b10--half-a-spring), [B11](./02-solved-numericals.md#b11--from-the-extension), [P9](./03-practice.md#p9--four-times-the-mass), [P10](./03-practice.md#p10--three-in-a-row) | [M8](./02-solved-numericals.md#m8--two-blocks-on-a-spring), [M10](./02-solved-numericals.md#m10--spring-on-a-slope), [P19](./03-practice.md#p19--extension), [P20](./03-practice.md#p20--cut-one-to-two), [P21](./03-practice.md#p21--between-two-springs), [P22](./03-practice.md#p22--unknown-mass) | [A8](./02-solved-numericals.md#a8--force-for-a-short-time), [A13](./02-solved-numericals.md#a13--the-string-is-cut), [P40](./03-practice.md#p40--heavy-spring) |
| Pendulum | [B5](./02-solved-numericals.md#b5--seconds-pendulum), [B6](./02-solved-numericals.md#b6--on-the-moon), [P4](./03-practice.md#p4--short-pendulum), [P11](./03-practice.md#p11--heavier-bob) | [M6](./02-solved-numericals.md#m6--pendulum-on-the-move), [M11](./02-solved-numericals.md#m11--meeting-again), [P23](./03-practice.md#p23--high-above-the-ground), [P27](./03-practice.md#p27--lift-going-down) | [A12](./02-solved-numericals.md#a12--clock-with-large-swings), [P42](./03-practice.md#p42--together-again) |
| Swinging bodies | [P11](./03-practice.md#p11--heavier-bob) | [M7](./02-solved-numericals.md#m7--swinging-rod), [P24](./03-practice.md#p24--ring-on-a-nail) | [A3](./02-solved-numericals.md#a3--ball-in-a-bowl), [A4](./02-solved-numericals.md#a4--rolling-cylinder-and-spring), [A6](./02-solved-numericals.md#a6--matching-periods), [A7](./02-solved-numericals.md#a7--rod-between-springs), [P33](./03-practice.md#p33--rod-on-a-nail), [P34](./03-practice.md#p34--shortest-period), [P37](./03-practice.md#p37--disc-on-its-rim), [P38](./03-practice.md#p38--rolling-ball-and-spring) |
| Other systems | [P1](./03-practice.md#p1--period) | [M15](./02-solved-numericals.md#m15--liquid-in-a-u-tube) | [A10](./02-solved-numericals.md#a10--gas-as-a-spring), [A15](./02-solved-numericals.md#a15--a-vibrating-molecule), [P45](./03-practice.md#p45--breathing-stars) |
| Damping, resonance | [P7](./03-practice.md#p7--half-the-amplitude) | [M12](./02-solved-numericals.md#m12--dying-away), [P28](./03-practice.md#p28--damping), [P29](./03-practice.md#p29--bumps-in-the-road) | [A9](./02-solved-numericals.md#a9--oscillation-with-dry-friction) |
| Adding | [B14](./02-solved-numericals.md#b14--phase) | [M9](./02-solved-numericals.md#m9--adding-two-oscillations), [P25](./03-practice.md#p25--one-sum) | [A11](./02-solved-numericals.md#a11--motion-in-two-directions) |
| Sudden changes | [B15](./02-solved-numericals.md#b15--twice-the-amplitude) | [M3](./02-solved-numericals.md#m3--a-lump-falls-on-the-block) | [A2](./02-solved-numericals.md#a2--bullet-into-the-block), [A8](./02-solved-numericals.md#a8--force-for-a-short-time), [A9](./02-solved-numericals.md#a9--oscillation-with-dry-friction), [A13](./02-solved-numericals.md#a13--the-string-is-cut), [P32](./03-practice.md#p32--falling-on-a-spring) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c16.webp)

> Harmonic: $a=-\omega^2x$. Then $x=A\sin(\omega t+\varphi)$, $v=\omega\sqrt{A^2-x^2}$, $E=\frac12kA^2$, and $T=\frac{2\pi}\omega$ does not depend on $A$. Spring: $\omega^2=\frac km$. Pendulum: $\omega^2=\frac gL$. Any body: $\omega^2=\frac{mgd}I$. Times are angles on the circle. If something changes, take $x$ and $v$ at this moment and use the new centre and the new $\omega$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
