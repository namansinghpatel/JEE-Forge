# Oscillations — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $g=10$ m/s² (or $\pi^2$ where stated). $x$ is measured from the **centre** (rest position). Angles in radian. Swings of pendulums are small, and there is no friction unless stated.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Spring and block · [B2](#b2) Reading an equation · [B3](#b3) Greatest values · [B4](#b4) Speed at a place · [B5](#b5) Seconds pendulum · [B6](#b6) On the Moon · [B7](#b7) Energy · [B8](#b8) Half and half · [B9](#b9) Two springs · [B10](#b10) Half a spring · [B11](#b11) From the extension · [B12](#b12) Not at half time · [B13](#b13) Is it harmonic? · [B14](#b14) Phase · [B15](#b15) Twice the amplitude

**🟡 Medium** — [M1](#m1) From the start values · [M2](#m2) Two speeds · [M3](#m3) A lump falls on the block · [M4](#m4) Box on a shaking table · [M5](#m5) Coin on a platform · [M6](#m6) Pendulum on the move · [M7](#m7) Swinging rod · [M8](#m8) Two blocks on a spring · [M9](#m9) Adding two oscillations · [M10](#m10) Spring on a slope · [M11](#m11) Meeting again · [M12](#m12) Dying away · [M13](#m13) Sine squared · [M14](#m14) From the potential energy · [M15](#m15) Liquid in a U-tube

**🔴 Advanced** — [A1](#a1) Pendulum and wall · [A2](#a2) Bullet into the block · [A3](#a3) Ball in a bowl · [A4](#a4) Rolling cylinder and spring · [A5](#a5) Statements about harmonic motion · [A6](#a6) Matching: periods · [A7](#a7) Rod between springs · [A8](#a8) Force for a short time · [A9](#a9) Oscillation with dry friction · [A10](#a10) Gas as a spring · [A11](#a11) Motion in two directions · [A12](#a12) Clock with large swings · [A13](#a13) The string is cut · [A14](#a14) Passing each other · [A15](#a15) A vibrating molecule

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Spring and block

![B1 Spring and block](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

A block of $0.5$ kg hangs on a spring with $k=200$ N/m. Find $\omega$ and the period.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- spring and mass → $\omega=\sqrt{\dfrac km}$

**2. Which idea, and why?** **Spring force** $-kx=ma$, so $a=-\dfrac kmx$.

📖 **Not clear yet? Read:** [Lesson 1: Why does it swing at all?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $\omega=\sqrt{\dfrac{200}{0.5}}=20$ rad/s.

**Step 2.** $T=\dfrac{2\pi}{20}=0.31$ s.

**✅ Answer.** $20$ rad/s; $0.31$ s

**🔍 Does it make sense?** Stiff spring, light block: quick. ✓

</details>

---

<a id="b2"></a>
### B2 · Reading an equation

![B2 Reading an equation](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

$x=5\sin\left(4\pi t+\dfrac\pi6\right)$ in cm and s. Find amplitude, period, frequency and the position at $t=0$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- $5\sin(4\pi t+\dfrac\pi6)$ → compare with $A\sin(\omega t+\varphi)$

**2. Which idea, and why?** **Each place in the equation has a name:** amplitude, $\omega$, start phase.

📖 **Not clear yet? Read:** [Lesson 2: The circle behind it](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $A=5$ cm, $\omega=4\pi$ rad/s.

**Step 2.** $T=\dfrac{2\pi}{4\pi}=0.5$ s, $f=\dfrac1T=2$ Hz.

**Step 3.** $x(0)=5\sin30°=2.5$ cm.

**✅ Answer.** $5$ cm; $0.5$ s; $2$ Hz; $2.5$ cm

**🔍 Does it make sense?** $|x(0)|$ is not larger than $A$. ✓

</details>

---

<a id="b3"></a>
### B3 · Greatest values

![B3 Greatest values](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

A body oscillates with $A=0.1$ m and $\omega=10$ rad/s. Find its greatest speed and greatest acceleration.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- "greatest speed", "greatest acceleration" → $A\omega$, $A\omega^2$

**2. Which idea, and why?** The circle behind it: speed $A\omega$ and acceleration $A\omega^2$ of the point on the circle.

📖 **Not clear yet? Read:** [Lesson 3: Fast in the middle, pushed at the ends](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $v_{max}=0.1(10)=1$ m/s.

**Step 2.** $a_{max}=0.1(100)=10\ \mathrm{m/s^2}$.

**✅ Answer.** $1$ m/s; $10$ m/s²

**🔍 Does it make sense?** Each step brings one more factor $\omega$. ✓

</details>

---

<a id="b4"></a>
### B4 · Speed at a place

![B4 Speed at a place](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

$A=5$ cm, $\omega=8$ rad/s. Find the speed at $x=3$ cm.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "speed at $x=3$ cm" → no time given: $v=\omega\sqrt{A^2-x^2}$

**2. Which idea, and why?** **Energy** links place and speed.

📖 **Not clear yet? Read:** [Lesson 3: Fast in the middle, pushed at the ends](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $\sqrt{25-9}=4$ cm.

**Step 2.** $v=8(4)=32$ cm/s.

**✅ Answer.** $32$ cm/s

**🔍 Does it make sense?** Less than $v_{max}=40$ cm/s. ✓

**🩺 Where students slip.** Using $\omega(A-x)=16$.

</details>

---

<a id="b5"></a>
### B5 · Seconds pendulum

![B5 Seconds pendulum](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

Find the period of a pendulum of $1$ m (take $g=\pi^2$ m/s²).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- "pendulum of $1$ m" → $T=2\pi\sqrt{\dfrac Lg}$
- $g=\pi^2$ → $\pi$ will cancel

**2. Which idea, and why?** The pull back is $mg\dfrac xL$: harmonic with $\omega^2=\dfrac gL$.

📖 **Not clear yet? Read:** [Lesson 8: The pendulum](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** $T=2\pi\sqrt{\dfrac1{\pi^2}}=2\pi\cdot\dfrac1\pi=2$ s.

**✅ Answer.** $2$ s

**🔍 Does it make sense?** One second to each side: hence "seconds pendulum". ✓

</details>

---

<a id="b6"></a>
### B6 · On the Moon

![B6 On the Moon](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

The same pendulum is taken to the Moon ($g/6$). Find its period.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "$g/6$" → only the factor matters

**2. Which idea, and why?** **$T\propto\dfrac1{\sqrt g}$:** weaker pull, slower swing.

📖 **Not clear yet? Read:** [Lesson 8: The pendulum](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** Factor $\sqrt6=2.45$.

**Step 2.** $T=2(2.45)=4.9$ s.

**✅ Answer.** $4.9$ s

**🔍 Does it make sense?** Slower on the Moon. ✓

**🩺 Where students slip.** Answering $12$ s without the root.

</details>

---

<a id="b7"></a>
### B7 · Energy

![B7 Energy](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

A spring ($k=80$ N/m) oscillates with $A=5$ cm. Find the total energy, and both kinds of energy at $x=3$ cm.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- "total energy" → at the turning point all is spring energy
- cm → change to metres

**2. Which idea, and why?** **$E=\tfrac12kA^2$** stays constant, $U=\tfrac12kx^2$.

📖 **Not clear yet? Read:** [Lesson 6: Energy to and fro](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** $E=40(0.05)^2=0.1$ J.

**Step 2.** $U=40(0.03)^2=0.036$ J.

**Step 3.** $K=0.1-0.036=0.064$ J.

**✅ Answer.** $0.1$ J; $U=0.036$ J, $K=0.064$ J

**🔍 Does it make sense?** $\dfrac UE=\left(\dfrac35\right)^2=0.36$. ✓

</details>

---

<a id="b8"></a>
### B8 · Half and half

![B8 Half and half](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

At which place is the kinetic energy equal to the potential energy?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- "kinetic = potential" → each is half of the total

**2. Which idea, and why?** **Energy:** $U=\dfrac E2$.

📖 **Not clear yet? Read:** [Lesson 6: Energy to and fro](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** $\tfrac12kx^2=\tfrac12\cdot\tfrac12kA^2$.

**Step 2.** $x^2=\dfrac{A^2}2$, $x=\pm\dfrac A{\sqrt2}=\pm0.71A$.

**✅ Answer.** $x=\pm\dfrac A{\sqrt2}$

**🔍 Does it make sense?** Farther out than half way, because $U$ grows slowly at first. ✓

**🩺 Where students slip.** Answering $\dfrac A2$.

</details>

---

<a id="b9"></a>
### B9 · Two springs

![B9 Two springs](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Two springs with $100$ N/m each carry a block of $0.5$ kg (a) side by side (b) end to end. Find the periods.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- "side by side" → both pull: stiffer
- "end to end" → both stretch: softer

**2. Which idea, and why?** First replace the two springs by **one** $k$.

📖 **Not clear yet? Read:** [Lesson 7: Two springs, one block](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** (a) $k=100+100=200$ N/m: $T=2\pi\sqrt{\dfrac{0.5}{200}}=0.31$ s.

**Step 2.** (b) $k=\dfrac{100}2=50$ N/m: $T=2\pi\sqrt{\dfrac{0.5}{50}}=0.63$ s.

**✅ Answer.** (a) $0.31$ s (b) $0.63$ s

**🔍 Does it make sense?** $k$ is $4$ times smaller, $T$ twice as long. ✓

</details>

---

<a id="b10"></a>
### B10 · Half a spring

![B10 Half a spring](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

A spring is cut into two equal halves. A block oscillates on one half. How does its period change?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- "cut into two equal halves" → half the length, double $k$

**2. Which idea, and why?** Each half stretches only half as much under the same force.

📖 **Not clear yet? Read:** [Lesson 7: Two springs, one block](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $k'=2k$.

**Step 2.** $T'=2\pi\sqrt{\dfrac m{2k}}=\dfrac T{\sqrt2}$.

**✅ Answer.** $\dfrac T{\sqrt2}$

**🔍 Does it make sense?** Stiffer, so quicker. ✓

**🩺 Where students slip.** Thinking $k$ is halved too.

</details>

---

<a id="b11"></a>
### B11 · From the extension

![B11 From the extension](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

A block stretches a spring by $10$ cm when it hangs at rest. Find the period of its oscillation. ($g=10$ m/s²)

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- "stretches by $10$ cm at rest" → $k\Delta L=mg$: gives $\dfrac mk$
- neither $m$ nor $k$ is given → only their ratio is needed

**2. Which idea, and why?** **The extension at rest** already contains $\dfrac mk=\dfrac{\Delta L}g$.

📖 **Not clear yet? Read:** [Lesson 5: How long is one swing? It does not matter how far](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** $\dfrac mk=\dfrac{0.1}{10}=0.01\ \mathrm{s^2}$.

**Step 2.** $T=2\pi\sqrt{0.01}=0.63$ s.

**✅ Answer.** $0.63$ s

**🔍 Does it make sense?** The same as a pendulum with the length $\Delta L$. ✓

</details>

---

<a id="b12"></a>
### B12 · Not at half time

![B12 Not at half time](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

How long does a body need from the centre to $\dfrac A2$, and from there to $A$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- "how long from ... to ..." → angle on the circle

**2. Which idea, and why?** **The circle turns evenly**, the body does not move evenly.

📖 **Not clear yet? Read:** [Lesson 2: The circle behind it](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** Centre to $\dfrac A2$: $\sin\omega t=\tfrac12$, $30°$: $\dfrac{30}{360}T=\dfrac T{12}$.

**Step 2.** To $A$: from $30°$ to $90°$, $60°$: $\dfrac T6$.

**✅ Answer.** $\dfrac T{12}$; $\dfrac T6$

**🔍 Does it make sense?** Together $\dfrac T4$. The second half takes twice as long, as it gets slower. ✓

</details>

---

<a id="b13"></a>
### B13 · Is it harmonic?

![B13 Is it harmonic?](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Which of these is a simple harmonic motion: (a) $a=-4x$ (b) $a=+4x$ (c) $a=-4x^2$? Find its period.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- "simple harmonic" → $a=-(\text{positive number})\cdot x$

**2. Which idea, and why?** The acceleration must point **back** and be in proportion to $x$.

📖 **Not clear yet? Read:** [Lesson 1: Why does it swing at all?](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** (a) $-4x$: yes. (b) $+4x$: points away. (c) $-4x^2$: not in proportion to $x$.

**Step 2.** $\omega^2=4$, $\omega=2$, $T=\dfrac{2\pi}2=\pi$ s.

**✅ Answer.** (a), $T=\pi$ s

**🔍 Does it make sense?** (c) on the left side ($x\lt 0$) still pushes left: no swing. ✓

</details>

---

<a id="b14"></a>
### B14 · Phase

![B14 Phase](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

$x_1=A\sin\omega t$ and $x_2=A\cos\omega t$. Find the phase difference.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- sine and cosine → write both with the same function

**2. Which idea, and why?** **Phase** can be compared only between equal functions.

📖 **Not clear yet? Read:** [Lesson 4: Who is ahead? The phase](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $\cos\omega t=\sin(\omega t+90°)$.

**Step 2.** $x_2$ is $90°$ ahead.

**✅ Answer.** $90^\circ$, $x_2$ is ahead

**🔍 Does it make sense?** At $t=0$: $x_2$ is already at the top, $x_1$ only at the centre. ✓

</details>

---

<a id="b15"></a>
### B15 · Twice the amplitude

![B15 Twice the amplitude](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

The amplitude of a spring oscillator is doubled. What happens to $T$, $v_{\max}$ and $E$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- "amplitude is doubled" → look where $A$ appears

**2. Which idea, and why?** $T$ contains only $m$ and $k$.

📖 **Not clear yet? Read:** [Lesson 5: How long is one swing? It does not matter how far](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** $T=2\pi\sqrt{\dfrac mk}$: unchanged.

**Step 2.** $v_{max}=A\omega$: doubled.

**Step 3.** $E=\tfrac12kA^2$: four times.

**✅ Answer.** $T$ stays; $2v_{\max}$; $4E$

**🔍 Does it make sense?** Double way with double speed: same time. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · From the start values

![M1 From the start values](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

A body with $\omega=10$ rad/s is at $x=3$ cm at $t=0$ and moves with $-40$ cm/s. Find $x(t)=A\cos(\omega t+\varphi)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- place **and** velocity at $t=0$ → two equations for $A$ and $\varphi$
- velocity negative → decides the quadrant

**2. Which idea, and why?** $x_0=A\cos\varphi$, $v_0=-A\omega\sin\varphi$.

**3. My strategy.** Square and add for $A$. Then use $\cos\varphi$ **and** the sign of $\sin\varphi$.

📖 **Not clear yet? Read:** [Lesson 4: Who is ahead? The phase](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

**Step 1.** $\dfrac{v_0}\omega=-4$ cm. $A=\sqrt{3^2+4^2}=5$ cm.

**Step 2.** $\cos\varphi=\dfrac35$, $\sin\varphi=-\dfrac{-4}5=+0.8$.

**Step 3.** $\varphi=53°=0.93$: $x=5\cos(10t+0.93)$ cm.

**✅ Answer.** $x=5\cos(10t+0.93)$ cm

**🔍 Does it make sense?** $x(0)=5(0.6)=3$. ✓

**🩺 Where students slip.** Taking only $\tan\varphi$ and landing in the wrong quadrant.

</details>

---

<a id="m2"></a>
### M2 · Two speeds

![M2 Two speeds](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

A body has $8$ cm/s at $x=3$ cm and $6$ cm/s at $x=4$ cm. Find amplitude and period.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- two places, two speeds → two times $v^2=\omega^2(A^2-x^2)$

**2. Which idea, and why?** **Energy** at two places.

**3. My strategy.** Subtract: $A$ drops out and gives $\omega$. Then $A$.

📖 **Not clear yet? Read:** [Lesson 3: Fast in the middle, pushed at the ends](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

**Step 1.** $64-36=\omega^2(16-9)$, $\omega^2=4$, $\omega=2$ rad/s.

**Step 2.** $A^2=9+\dfrac{64}4=25$, $A=5$ cm.

**Step 3.** $T=\dfrac{2\pi}2=\pi$ s.

**✅ Answer.** $5$ cm; $\pi$ s

**🔍 Does it make sense?** At $4$ cm: $2\sqrt{25-16}=6$. ✓

**🩺 Where students slip.** Assuming that the speed falls evenly with $x$.

</details>

---

<a id="m3"></a>
### M3 · A lump falls on the block

![M3 A lump falls on the block](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

A block of $3$ kg oscillates on a spring with the amplitude $A$. A lump of $1$ kg falls on it from above and sticks (a) when it passes the centre (b) when it is at the turning point. Find the new amplitude.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "falls from above and sticks" → horizontal momentum is kept
- new mass $4$ kg → new $\omega$ as well

**2. Which idea, and why?** **Something changes:** ask for the speed just after, and for the new $\omega$.

**3. My strategy.** (a) $v'$ from momentum, then $A'=\dfrac{v'}{\omega'}$. (b) speed zero, nothing to lose.

📖 **Not clear yet? Read:** [Lesson 13: Something changes on the way](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

**Step 1.** (a) $3v=4v'$, $v'=\tfrac34v$.

**Step 2.** $\omega'=\sqrt{\dfrac k4}=\omega\sqrt{\dfrac34}$.

**Step 3.** $A'=\dfrac{\frac34v}{\omega\sqrt{3/4}}=\sqrt{\dfrac34}A=\dfrac{\sqrt3}2A$.

**Step 4.** (b) $v=0$: amplitude stays $A$.

**✅ Answer.** (a) $\dfrac{\sqrt3}2A$ (b) $A$

**🔍 Does it make sense?** Energy in (a): $\tfrac34$ of the old one, so $A^2$ also $\tfrac34$. ✓

**🩺 Where students slip.** Forgetting that $\omega$ changes as well.

</details>

---

<a id="m4"></a>
### M4 · Box on a shaking table

![M4 Box on a shaking table](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

A table moves to and fro with $\omega=10$ rad/s. The friction coefficient between box and table is $0.4$. Up to which amplitude does the box not slip?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- "does not slip" → friction must accelerate the box
- "up to which amplitude" → greatest acceleration at the limit

**2. Which idea, and why?** The box has the acceleration $\omega^2A$ at the ends. Friction gives at most $\mu g$.

**3. My strategy.** $\omega^2A=\mu g$.

📖 **Not clear yet? Read:** [Lesson 13: Something changes on the way](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

**Step 1.** $A=\dfrac{0.4(10)}{100}=0.04$ m $=4$ cm.

**✅ Answer.** $4$ cm

**🔍 Does it make sense?** Faster shaking allows less amplitude. ✓

**🩺 Where students slip.** Using the greatest speed.

</details>

---

<a id="m5"></a>
### M5 · Coin on a platform

![M5 Coin on a platform](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

A platform moves up and down with $A=10$ cm. From which frequency does a coin on it lose contact? Where does it happen?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- "up and down", "loses contact" → $N=0$
- "where" → where the acceleration points down most strongly

**2. Which idea, and why?** $N=m(g+a)$ with $a$ upward. Zero when the platform falls away with $g$.

**3. My strategy.** Downward acceleration is largest at the top: $\omega^2A=g$.

📖 **Not clear yet? Read:** [Lesson 13: Something changes on the way](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

**Step 1.** $\omega^2=\dfrac{10}{0.1}=100$, $\omega=10$ rad/s.

**Step 2.** $f=\dfrac{10}{2\pi}=1.6$ Hz, at the highest point.

**✅ Answer.** $1.6$ Hz, at the **highest** point

**🔍 Does it make sense?** On a swing you feel light at the top, heavy at the bottom. ✓

**🩺 Where students slip.** Looking at the lowest point. There the coin is pressed hardest.

</details>

---

<a id="m6"></a>
### M6 · Pendulum on the move

![M6 Pendulum on the move](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

A pendulum has $T=2$ s at rest. Find its period (a) in a lift that accelerates upwards with $2.5$ m/s² (b) in a car with $7.5$ m/s² (c) in a freely falling lift.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "accelerates upwards" → $g+a$
- "car" → sideways: $\sqrt{g^2+a^2}$
- "freely falling" → no effective gravity

**2. Which idea, and why?** **Effective gravity** replaces $g$ in the formula.

**3. My strategy.** $g_{eff}$ for each case, then $T\propto\dfrac1{\sqrt{g_{eff}}}$.

📖 **Not clear yet? Read:** [Lesson 9: A pendulum in a lift, a bus, on a slope](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

**Step 1.** (a) $12.5$, (b) $\sqrt{100+56.25}=12.5\ \mathrm{m/s^2}$.

**Step 2.** $T=2\sqrt{\dfrac{10}{12.5}}=1.79$ s in both.

**Step 3.** (c) $g_{eff}=0$: no swing.

**✅ Answer.** (a), (b) $1.79$ s (c) it does not swing

**🔍 Does it make sense?** Stronger pull, shorter period. ✓

**🩺 Where students slip.** Adding $g$ and $a$ in the car like numbers.

</details>

---

<a id="m7"></a>
### M7 · Swinging rod

![M7 Swinging rod](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

A thin rod of $1.5$ m swings about one end. Find the period of small swings.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- "thin rod about one end" → not a point mass

**2. Which idea, and why?** **Swinging body:** $T=2\pi\sqrt{\dfrac I{mgd}}$.

**3. My strategy.** $I$ about the end, $d$ to the middle.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

**Step 1.** $I=\tfrac13mL^2$, $d=\dfrac L2$.

**Step 2.** $T=2\pi\sqrt{\dfrac{2L}{3g}}=2\pi\sqrt{\dfrac{3}{30}}=1.99$ s.

**✅ Answer.** $2.0$ s

**🔍 Does it make sense?** Like a pendulum of $\tfrac23L=1$ m, and this has $2$ s. ✓

**🩺 Where students slip.** Using $L$ or $\dfrac L2$ in the formula of the simple pendulum.

</details>

---

<a id="m8"></a>
### M8 · Two blocks on a spring

![M8 Two blocks on a spring](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Blocks of $1$ kg and $3$ kg are joined by a spring ($300$ N/m) on a smooth table. They are pulled apart and released. Find $\omega$ and the ratio of the amplitudes.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- both blocks are free → both move
- "smooth table" → centre of mass at rest

**2. Which idea, and why?** **Reduced mass** replaces the two masses by one.

**3. My strategy.** $\mu$, then $\omega$. Amplitudes from $m_1A_1=m_2A_2$.

📖 **Not clear yet? Read:** [Lesson 7: Two springs, one block](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

**Step 1.** $\mu=\dfrac{1(3)}4=0.75$ kg.

**Step 2.** $\omega=\sqrt{\dfrac{300}{0.75}}=20$ rad/s.

**Step 3.** $A_1:A_2=3:1$.

**✅ Answer.** $20$ rad/s; $3:1$

**🔍 Does it make sense?** The light block moves farther. ✓

**🩺 Where students slip.** Using the sum of the masses.

</details>

---

<a id="m9"></a>
### M9 · Adding two oscillations

![M9 Adding two oscillations](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

Find amplitude and phase of (a) $3\sin\omega t+4\cos\omega t$ (b) $A\sin\omega t+A\sin(\omega t+60^\circ)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- same $\omega$ in both parts → one oscillation results
- phase difference $90°$ or $60°$ → angle between the arrows

**2. Which idea, and why?** **Arrows (phasors):** length = amplitude, angle = phase.

**3. My strategy.** (a) right-angled triangle. (b) two equal arrows: the sum lies in the middle.

📖 **Not clear yet? Read:** [Lesson 11: Two swings at once: add the arrows](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

**Step 1.** (a) $\cos$ is $90°$ ahead: $\sqrt{3^2+4^2}=5$, $\tan\varphi=\dfrac43$, $\varphi=53°$.

**Step 2.** (b) $2A\cos30°=\sqrt3A$, phase $30°$.

**✅ Answer.** (a) $5$, $53^\circ$ (b) $\sqrt3A$, $30^\circ$

**🔍 Does it make sense?** The sum is less than $7$ and less than $2A$. ✓

**🩺 Where students slip.** Adding the amplitudes.

</details>

---

<a id="m10"></a>
### M10 · Spring on a slope

![M10 Spring on a slope](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

A block on a smooth slope of $30^\circ$ hangs on a spring ($m=1$ kg, $k=100$ N/m). Find the extension at rest and the period.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "slope" → the constant pull $mg\sin30°$
- "period" → only $m$ and $k$

**2. Which idea, and why?** **A constant force shifts the centre**, nothing else.

**3. My strategy.** Extension from the balance. Period as for every spring.

📖 **Not clear yet? Read:** [Lesson 5: How long is one swing? It does not matter how far](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

**Step 1.** $100\Delta L=1(10)(0.5)$, $\Delta L=0.05$ m.

**Step 2.** $T=2\pi\sqrt{\dfrac1{100}}=0.63$ s.

**✅ Answer.** $5$ cm; $0.63$ s

**🔍 Does it make sense?** Hanging straight down: other extension, same period. ✓

**🩺 Where students slip.** Putting $g\sin\theta$ into the period of the spring.

</details>

---

<a id="m11"></a>
### M11 · Meeting again

![M11 Meeting again](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Two pendulums have the lengths $100$ cm and $121$ cm. They start together. After how many swings of the shorter one do they start together again?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- "start together again" → whole numbers of swings in the same time
- lengths $100$ and $121$ → perfect squares

**2. Which idea, and why?** $T\propto\sqrt L$, so $10:11$.

**3. My strategy.** The longer one makes exactly one swing less.

📖 **Not clear yet? Read:** [Lesson 2: The circle behind it](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

**Step 1.** $10n=11(n-1)$.

**Step 2.** $n=11$.

**✅ Answer.** $11$

**🔍 Does it make sense?** $11\cdot10=10\cdot11=110$. ✓

**🩺 Where students slip.** Using the ratio of the lengths.

</details>

---

<a id="m12"></a>
### M12 · Dying away

![M12 Dying away](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

The amplitude of a swing falls to half in $10$ s. What remains after $30$ s of the amplitude and of the energy?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "falls to half in $10$ s" → factor $\tfrac12$ every $10$ s
- amplitude **and** energy → $E\propto A^2$

**2. Which idea, and why?** **Exponential law:** equal factors in equal times.

**3. My strategy.** $30$ s are three steps. Square for the energy.

📖 **Not clear yet? Read:** [Lesson 12: Dying away and being pushed](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

**Step 1.** Amplitude: $\left(\tfrac12\right)^3=\tfrac18$.

**Step 2.** Energy: $\left(\tfrac18\right)^2=\tfrac1{64}$.

**✅ Answer.** $\dfrac18$ and $\dfrac1{64}$

**🔍 Does it make sense?** The energy dies twice as fast. ✓

**🩺 Where students slip.** Letting the energy fall like the amplitude.

</details>

---

<a id="m13"></a>
### M13 · Sine squared

![M13 Sine squared](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

A body moves with $x=A\sin^2\omega t$. Is this simple harmonic? Find centre, amplitude and period.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- $\sin^2$ → change it into $\cos$ of the double angle

**2. Which idea, and why?** A harmonic motion may have a **shifted centre**.

**3. My strategy.** $\sin^2\alpha=\dfrac{1-\cos2\alpha}2$, then read centre, amplitude, $\omega$.

📖 **Not clear yet? Read:** [Lesson 6: Energy to and fro](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

**Step 1.** $x=\dfrac A2-\dfrac A2\cos2\omega t$.

**Step 2.** Centre $\dfrac A2$, amplitude $\dfrac A2$.

**Step 3.** $T=\dfrac{2\pi}{2\omega}=\dfrac\pi\omega$.

**✅ Answer.** Yes: centre $\dfrac A2$, amplitude $\dfrac A2$, period $\dfrac\pi\omega$

**🔍 Does it make sense?** $x$ runs from $0$ to $A$. ✓

**🩺 Where students slip.** Answering $\dfrac{2\pi}\omega$.

</details>

---

<a id="m14"></a>
### M14 · From the potential energy

![M14 From the potential energy](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

A particle of $1$ kg has $U=4(1-\cos2x)$ (J, m). Find the period of small oscillations.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- $U(x)$ given, "small oscillations" → lowest point, parabola there

**2. Which idea, and why?** Near the bottom every valley looks like $\tfrac12kx^2$.

**3. My strategy.** Approximate the cosine, compare with $\tfrac12kx^2$.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

**Step 1.** $1-\cos2x\approx\dfrac{(2x)^2}2=2x^2$, $U\approx8x^2$.

**Step 2.** $\tfrac12k=8$, $k=16$ N/m.

**Step 3.** $\omega=\sqrt{16}=4$, $T=\dfrac{2\pi}4=1.6$ s.

**✅ Answer.** $\dfrac\pi2=1.6$ s

**🔍 Does it make sense?** $U''(0)=4\cdot4\cos0=16$. ✓

**🩺 Where students slip.** Taking $k=8$.

</details>

---

<a id="m15"></a>
### M15 · Liquid in a U-tube

![M15 Liquid in a U-tube](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

A liquid column of the total length $0.8$ m swings in a U-tube. Find the period.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "U-tube" → one side up by $x$, the other down by $x$

**2. Which idea, and why?** The weight of the extra column of height $2x$ pulls **all** the liquid back.

**3. My strategy.** Force $-\rho Ag(2x)$, mass $\rho AL$.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

**Step 1.** $\rho AL\ddot x=-2\rho Agx$, $\omega^2=\dfrac{2g}L$.

**Step 2.** $T=2\pi\sqrt{\dfrac{0.8}{20}}=1.26$ s.

**✅ Answer.** $1.26$ s

**🔍 Does it make sense?** Like a pendulum of half the length, $0.4$ m. ✓

**🩺 Where students slip.** Using $x$ instead of $2x$.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Pendulum and wall

![A1 Pendulum and wall](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A pendulum ($T=2$ s) is released at the small angle $\beta$. On the other side it hits a wall elastically at the angle $\dfrac\beta2$. Find the new period.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** The pendulum swings out on one side as usual. On the other side a wall stops it half way and sends it back.

**2. What do the words tell me?**

- "elastically" → it returns with the same speed: the missing part is just cut out
- "at $\dfrac\beta2$" → time from the circle

**3. What do I want, and what is my plan?**

- I want: The new period.
- **My strategy:** Add the times: free side and short side.

**4. Which idea, and why?** **Circle:** centre to half the amplitude is $30°$.

📖 **Not clear yet? Read:** [Lesson 13: Something changes on the way](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

**Step 1.** Free side, out and back: $\dfrac T2=1$ s.

**Step 2.** Centre to $\dfrac\beta2$: $\dfrac T{12}$, and back: together $\dfrac T6$.

**Step 3.** $\dfrac T2+\dfrac T6=\dfrac23T=1.33$ s.

**✅ Answer.** $\dfrac T2+\dfrac T6=\dfrac23T=1.33$ s

**🔍 Does it make sense?** Between $\dfrac T2$ and $T$. ✓

**🩺 Where students slip.** Taking $\dfrac T8$ for the way to $\dfrac\beta2$. The body is fast near the centre.

</details>

---

<a id="a2"></a>
### A2 · Bullet into the block

![A2 Bullet into the block](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A bullet of $10$ g with $200$ m/s sticks in a block of $0.99$ kg that rests on a smooth table at a spring with $100$ N/m. Find the amplitude and the time until the greatest compression.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** A bullet sticks in the block. Then the block runs against the spring.

**2. What do the words tell me?**

- "sticks" → momentum, energy is lost
- "amplitude", starts at the centre → $A=\dfrac v\omega$
- "time until the greatest compression" → $\dfrac T4$

**3. What do I want, and what is my plan?**

- I want: $A$ and the time.
- **My strategy:** Hit first, then the oscillation with the total mass.

**4. Which idea, and why?** **Two stages:** momentum for the hit, harmonic motion afterwards.

📖 **Not clear yet? Read:** [Lesson 13: Something changes on the way](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

**Step 1.** $0.01(200)=1\cdot v$, $v=2$ m/s.

**Step 2.** $\omega=\sqrt{\dfrac{100}1}=10$ rad/s.

**Step 3.** $A=\dfrac2{10}=0.2$ m.

**Step 4.** $\dfrac T4=\dfrac{2\pi}{40}=0.16$ s.

**✅ Answer.** $0.2$ m; $\dfrac T4=0.16$ s

**🔍 Does it make sense?** $\tfrac12(1)(4)=2=\tfrac12(100)(0.04)$ J. ✓

**🩺 Where students slip.** Using the energy of the bullet for the spring.

</details>

---

<a id="a3"></a>
### A3 · Ball in a bowl

![A3 Ball in a bowl](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A small solid ball rolls without slipping at the bottom of a round bowl. $R-r=0.5$ m. Find the period of small oscillations.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** A ball rolls to and fro at the bottom of a bowl. It swings like a pendulum but must also spin.

**2. What do the words tell me?**

- "rolls without slipping" → $K=\tfrac7{10}mv^2$
- $R-r$ → the centre of the ball moves on this circle

**3. What do I want, and what is my plan?**

- I want: The period.
- **My strategy:** Energy method: read the effective mass and the effective $k$.

**4. Which idea, and why?** **Energy** avoids the unknown friction force.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

**Step 1.** Height for the path $s$: $\dfrac{s^2}{2(R-r)}$.

**Step 2.** $E=\tfrac7{10}mv^2+\dfrac{mg}{2(R-r)}s^2$.

**Step 3.** $\omega^2=\dfrac{mg/(R-r)}{\frac75m}=\dfrac{5g}{7(R-r)}$.

**Step 4.** $T=2\pi\sqrt{\dfrac{7(0.5)}{50}}=1.66$ s.

**✅ Answer.** $2\pi\sqrt{\dfrac{7(R-r)}{5g}}=1.66$ s

**🔍 Does it make sense?** Sliding without friction: $1.40$ s. Spin makes it slower. ✓

**🩺 Where students slip.** Using the pendulum formula with $R-r$ and forgetting the spin.

</details>

---

<a id="a4"></a>
### A4 · Rolling cylinder and spring

![A4 Rolling cylinder and spring](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A solid cylinder of $4$ kg rolls without slipping on a horizontal floor. A spring ($600$ N/m) is fixed to its axis. Find the period.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A cylinder on a spring rolls to and fro. The spring pulls, and friction makes it turn.

**2. What do the words tell me?**

- "rolls without slipping" → $K=\tfrac34mv^2$
- "fixed to its axis" → spring extension = way of the centre

**3. What do I want, and what is my plan?**

- I want: The period.
- **My strategy:** Energy method: effective mass $\tfrac32m$.

**4. Which idea, and why?** **Energy:** static friction does no work.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

**Step 1.** $E=\tfrac12kx^2+\tfrac34mv^2=\tfrac12kx^2+\tfrac12\left(\tfrac32m\right)v^2$.

**Step 2.** $m_{eff}=6$ kg, $\omega=\sqrt{\dfrac{600}6}=10$ rad/s.

**Step 3.** $T=0.63$ s.

**✅ Answer.** $0.63$ s

**🔍 Does it make sense?** Without rolling $\omega=12.2$. Rolling is slower. ✓

**🩺 Where students slip.** Using $\sqrt{\dfrac km}$: this forgets the friction force.

</details>

---

<a id="a5"></a>
### A5 · Statements about harmonic motion

![A5 Statements about harmonic motion](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* For $x=A\sin\omega t$:<br>(A) Velocity is $90^\circ$ ahead of the displacement.<br>(B) $K$ and $U$ change with the frequency $2f$.<br>(C) The mean of $K$ over a period equals the mean of $U$.<br>(D) The body spends half of the time between $-\frac A2$ and $+\frac A2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** Four statements about one and the same harmonic motion.

**2. What do the words tell me?**

- "mean", "frequency $2f$" → $\sin^2$ and $\cos^2$
- "half of the time" → circle

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** Write $v$, $K$, $U$. For (D) use the angles.

**4. Which idea, and why?** **$K=E\cos^2\omega t$, $U=E\sin^2\omega t$.**

📖 **Not clear yet? Read:** [Lesson 13: Something changes on the way](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

**Step 1.** $v=A\omega\cos\omega t$: $90°$ ahead. **(A) true.**

**Step 2.** $\sin^2$ and $\cos^2$ contain $\cos2\omega t$. **(B) true.**

**Step 3.** Both have the mean $\dfrac E2$. **(C) true.**

**Step 4.** Between $\pm\dfrac A2$: $4\cdot\dfrac T{12}=\dfrac T3$. **(D) false.**

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** It hurries through the middle, so less than half the time. ✓

**🩺 Where students slip.** Thinking in equal distances in (D).

</details>

---

<a id="a6"></a>
### A6 · Matching: periods

![A6 Matching: periods](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Match the oscillation with its period.

| Oscillation | $T$ |
|---|---|
| (P) simple pendulum, length $L$ | (1) $2\pi\sqrt{\frac{3R}{2g}}$ |
| (Q) rod, length $L$, about its end | (2) $2\pi\sqrt{\frac Lg}$ |
| (R) disc, radius $R$, about its rim (in its own plane) | (3) $2\pi\sqrt{\frac L{2g}}$ |
| (S) liquid of length $L$ in a U-tube | (4) $2\pi\sqrt{\frac{2L}{3g}}$ |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** Four things that swing, each with its own shape.

**2. What do the words tell me?**

- point, rod, disc, liquid → different $I$ and $d$

**3. What do I want, and what is my plan?**

- I want: The fitting period.
- **My strategy:** $T=2\pi\sqrt{\dfrac I{mgd}}$ for P, Q, R. The force method for S.

**4. Which idea, and why?** **Swinging body**, $I$ about the axis.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

**Step 1.** P: $I=mL^2$, $d=L$ → 2.

**Step 2.** Q: $\tfrac13mL^2$, $\dfrac L2$ → 4.

**Step 3.** R: $\tfrac12mR^2+mR^2=\tfrac32mR^2$, $d=R$ → 1.

**Step 4.** S: $\omega^2=\dfrac{2g}L$ → 3.

**✅ Answer.** P→2, Q→4, R→1, S→3

**🔍 Does it make sense?** Each number is used once. ✓

**🩺 Where students slip.** Using $I$ about the centre of mass.

</details>

---

<a id="a7"></a>
### A7 · Rod between springs

![A7 Rod between springs](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A horizontal rod ($m$, $L$) can turn about its fixed middle. At each end there is an upright spring $k$ to the floor. Find $\omega$ of small oscillations. ($m=0.6$ kg, $k=40$ N/m)

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** A rod like a seesaw on two springs. Tilt it a little and both springs push it back.

**2. What do the words tell me?**

- "turn about its fixed middle" → torque and $I$
- spring at each end → arm $\dfrac L2$, change of length $\dfrac L2\theta$

**3. What do I want, and what is my plan?**

- I want: $\omega$.
- **My strategy:** Torque for a small angle, divide by $I$.

**4. Which idea, and why?** **$I\ddot\theta=-(\ldots)\theta$** is harmonic in the angle.

📖 **Not clear yet? Read:** [Lesson 7: Two springs, one block](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

**Step 1.** One spring: force $k\dfrac L2\theta$, torque $k\dfrac{L^2}4\theta$.

**Step 2.** Both: $\dfrac{kL^2}2\theta$.

**Step 3.** $\omega^2=\dfrac{kL^2/2}{mL^2/12}=\dfrac{6k}m=\dfrac{240}{0.6}=400$.

**Step 4.** $\omega=20$ rad/s.

**✅ Answer.** $20$ rad/s

**🔍 Does it make sense?** The length has cancelled. ✓

**🩺 Where students slip.** Using $2k$ and $m$ as for a block.

</details>

---

<a id="a8"></a>
### A8 · Force for a short time

![A8 Force for a short time](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A block at rest on a smooth table is fixed to a spring ($100$ N/m). A constant force of $10$ N suddenly acts for exactly half a period and then stops. Find the amplitude afterwards.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** A constant force pulls the block to a new centre. Just at the far end the force stops.

**2. What do the words tell me?**

- "constant force" → centre shifts to $\dfrac Fk$
- "exactly half a period" → it is at the far turning point, at rest

**3. What do I want, and what is my plan?**

- I want: The amplitude afterwards.
- **My strategy:** Two phases, each with its own centre. Start values of the second = end values of the first.

**4. Which idea, and why?** **Something changes:** new centre, place and speed at the change.

📖 **Not clear yet? Read:** [Lesson 13: Something changes on the way](./00-learn.md#l13)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

**Step 1.** Phase 1: centre $\dfrac{10}{100}=0.1$ m, starts at rest at $0$: amplitude $0.1$ m.

**Step 2.** After $\dfrac T2$: at $0.2$ m, at rest.

**Step 3.** Phase 2: centre $0$, start at rest at $0.2$ m: amplitude $0.2$ m.

**✅ Answer.** $0.2$ m

**🔍 Does it make sense?** Energy: $10(0.2)=2$ J $=\tfrac12(100)(0.04)$. ✓

**🩺 Where students slip.** Answering $0.1$ m, or thinking that the block returns to rest.

</details>

---

<a id="a9"></a>
### A9 · Oscillation with dry friction

![A9 Oscillation with dry friction](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A block ($1$ kg, $k=100$ N/m, $\mu=0.1$) is pulled $9$ cm from the relaxed position and released. Where does it stop, after which time and which total distance?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** The block swings, but dry friction takes the same bite from each half swing.

**2. What do the words tell me?**

- dry friction → constant size, direction against the motion
- "where does it stop" → at a turning point where the spring is too weak

**3. What do I want, and what is my plan?**

- I want: Place, time and total way.
- **My strategy:** Each half swing has a centre shifted by $\dfrac{\mu mg}k$. List the turning points.

**4. Which idea, and why?** **Constant force shifts the centre**, each half swing to the other side.

📖 **Not clear yet? Read:** [Lesson 12: Dying away and being pushed](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

**Step 1.** Shift: $\dfrac{0.1(1)(10)}{100}=1$ cm. So the distance shrinks by $2$ cm per half swing.

**Step 2.** $9\to-7\to5\to-3\to1$ cm.

**Step 3.** At $1$ cm: spring $1$ N, friction up to $1$ N: it stays.

**Step 4.** Time: $4\cdot\dfrac T2=2(0.628)=1.26$ s. Way: $16+12+8+4=40$ cm.

**✅ Answer.** At $+1$ cm; $1.26$ s; $40$ cm

**🔍 Does it make sense?** Energy: $\tfrac12(100)(0.09^2-0.01^2)=0.4$ J $=1(0.4)$. ✓

**🩺 Where students slip.** Letting the amplitude fall exponentially. That belongs to friction $\propto v$.

</details>

---

<a id="a10"></a>
### A10 · Gas as a spring

![A10 Gas as a spring](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* A piston ($1.4$ kg, $0.01$ m²) closes a horizontal cylinder with $0.01$ m³ of air at $10^5$ Pa. Outside there is the same pressure. Find $\omega$ of small, fast oscillations ($\gamma=1.4$).

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** The air in the cylinder works like a spring for the piston.

**2. What do the words tell me?**

- "fast" → no time for heat: adiabatic
- same pressure outside → rest position at the start

**3. What do I want, and what is my plan?**

- I want: $\omega$.
- **My strategy:** Push by $x$, find the change of pressure, then the force.

**4. Which idea, and why?** **Adiabat for small changes:** $dp=-\gamma\dfrac pV\thinspace dV$ with $dV=Ax$.

📖 **Not clear yet? Read:** [Lesson 10: Find the period of anything](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

**Step 1.** $F=A\thinspace dp=-\dfrac{\gamma pA^2}Vx$.

**Step 2.** $\omega^2=\dfrac{\gamma pA^2}{mV}=\dfrac{1.4(10^5)(10^{-4})}{1.4(0.01)}=1000$.

**Step 3.** $\omega=32$ rad/s, about $5$ Hz.

**✅ Answer.** $32$ rad/s

**🔍 Does it make sense?** Less air (smaller $V$) gives a stiffer spring. ✓

**🩺 Where students slip.** Using $\gamma=1$. The changes are fast.

</details>

---

<a id="a11"></a>
### A11 · Motion in two directions

![A11 Motion in two directions](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $x=4\sin\omega t$, $y=3\cos\omega t$ (cm). Find the path, the greatest and least speed and the angular momentum about the centre for the mass $m$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Get rid of the time: what do $\dfrac x4$ and $\dfrac y3$ give when you square and add them?

📖 **Not clear yet? Read:** [Lesson 11: Two swings at once: add the arrows](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Path from $\sin^2+\cos^2=1$. Speed from the derivatives. $L=m|x\dot y-y\dot x|$.

**Step 1.** $\dfrac{x^2}{16}+\dfrac{y^2}9=1$: an ellipse.

**Step 2.** $v^2=\omega^2(16\cos^2\omega t+9\sin^2\omega t)$: between $9\omega^2$ and $16\omega^2$, so $3\omega$ to $4\omega$.

**Step 3.** $x\dot y-y\dot x=-12\omega(\sin^2\omega t+\cos^2\omega t)=-12\omega$: $L=12m\omega$, constant.

**✅ Answer.** Ellipse; $4\omega$ and $3\omega$; $12m\omega$

**🔍 Does it make sense?** The force points to the centre, so $L$ must be constant. ✓

**🩺 Where students slip.** Thinking that the speed is constant as on a circle.

</details>

---

<a id="a12"></a>
### A12 · Clock with large swings

![A12 Clock with large swings](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For a pendulum with the amplitude $\theta_0$ (radian) $T\approx T_0\left(1+\dfrac{\theta_0^2}{16}\right)$. How many seconds per day does a clock with $\theta_0=10^\circ$ lose compared with very small swings?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

The formula needs the angle in **radian**. Then it is only a relative change, times the seconds of a day.

📖 **Not clear yet? Read:** [Lesson 8: The pendulum](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** $\dfrac{\theta_0^2}{16}\times86400$ s.

**Step 1.** $10°=0.1745$ rad, squared $0.0305$.

**Step 2.** $\dfrac{0.0305}{16}=1.9\times10^{-3}$.

**Step 3.** $1.9\times10^{-3}(86400)=165$ s.

**✅ Answer.** About $165$ s per day

**🔍 Does it make sense?** Good clocks swing only $2°$ to $3°$. ✓

**🩺 Where students slip.** Putting $10$ for $\theta_0$.

</details>

---

<a id="a13"></a>
### A13 · The string is cut

![A13 The string is cut](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Two blocks of $1$ kg each hang one below the other on a spring ($100$ N/m). The string between them is cut. Find amplitude and greatest speed of the upper block.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

At the moment of cutting the spring is stretched for **two** blocks. Where is the new centre for one block?

📖 **Not clear yet? Read:** [Lesson 9: A pendulum in a lift, a bus, on a slope](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Distance old rest position – new centre is the amplitude, since it starts at rest.

**Step 1.** Old extension $\dfrac{2mg}k=0.2$ m. New centre $\dfrac{mg}k=0.1$ m.

**Step 2.** Starts at rest: $A=0.1$ m.

**Step 3.** $\omega=\sqrt{\dfrac{100}1}=10$ rad/s, $v_{max}=A\omega=1$ m/s.

**✅ Answer.** $10$ cm; $1$ m/s

**🔍 Does it make sense?** The highest point is just the relaxed spring. ✓

**🩺 Where students slip.** Taking the relaxed spring as the centre.

</details>

---

<a id="a14"></a>
### A14 · Passing each other

![A14 Passing each other](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Two particles oscillate on the same line with equal $A$ and $T$. They pass each other at $x=\dfrac A2$, moving in opposite directions. Find the phase difference. After which time do they pass each other again?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

Draw the circle. Two points have the same $x=\dfrac A2$. Which one moves left, which one right?

📖 **Not clear yet? Read:** [Lesson 2: The circle behind it](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** Angles of the two points, their difference. Then turn both on until the $x$ are equal again.

**Step 1.** $\cos\alpha=\tfrac12$: $\alpha=\pm60°$.

**Step 2.** Phase difference: $120°$.

**Step 3.** Equal $x$ again when they lie symmetric to the axis again: after $180°$, $\dfrac T2$, at $-\dfrac A2$.

**✅ Answer.** $120^\circ$; $\dfrac T2$ (at $x=-\dfrac A2$)

**🔍 Does it make sense?** After half a period every $x$ has changed its sign, for both. ✓

**🩺 Where students slip.** Answering $60^\circ$.

</details>

---

<a id="a15"></a>
### A15 · A vibrating molecule

![A15 A vibrating molecule](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* The atoms of HCl are bound like by a spring with $480$ N/m. The reduced mass is $1.63\times10^{-27}$ kg. Find the frequency and the wavelength of the light that belongs to it.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

The two atoms swing against each other. Which single mass replaces both? It is already given.

📖 **Not clear yet? Read:** [Lesson 7: Two springs, one block](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** $\omega=\sqrt{\dfrac k\mu}$, $f=\dfrac\omega{2\pi}$, $\lambda=\dfrac cf$.

**Step 1.** $\omega=\sqrt{\dfrac{480}{1.63\times10^{-27}}}=5.4\times10^{14}$ rad/s.

**Step 2.** $f=\dfrac{5.4\times10^{14}}{6.28}=8.6\times10^{13}$ Hz.

**Step 3.** $\lambda=\dfrac{3\times10^8}{8.6\times10^{13}}=3.5\times10^{-6}$ m: infrared.

**✅ Answer.** $8.6\times10^{13}$ Hz; $3.5\ \mu\text{m}$ (infrared)

**🔍 Does it make sense?** Visible light is below $0.8\ \mu$m. Molecules absorb heat radiation. ✓

**🩺 Where students slip.** Forgetting to divide $\omega$ by $2\pi$.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
