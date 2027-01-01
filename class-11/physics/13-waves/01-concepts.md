# Waves — Concepts

> **Class 11 · Physics · Chapter 13** — running waves, speed of waves, superposition, standing waves, strings and pipes, beats, Doppler effect
> **Prerequisites:** oscillations and phase (Chapter 12), tension, gases ($\gamma$, Chapters 10 and 11)
> **JEE weightage:** High: one question in nearly every JEE Main paper (strings, pipes, beats, Doppler) and a regular in Advanced.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [What is a wave?](#1-what-is-a-wave)
2. [Equation of a running wave](#2-equation-of-a-running-wave)
3. [Phase and particle speed](#3-phase-and-particle-speed)
4. [Speed of waves](#4-speed-of-waves)
5. [Intensity and loudness](#5-intensity-and-loudness)
6. [Superposition and interference](#6-superposition-and-interferen)
7. [Reflection](#7-reflection)
8. [Standing waves](#8-standing-waves)
9. [Strings](#9-strings)
10. [Pipes](#10-pipes)
11. [Beats](#11-beats)
12. [Doppler effect](#12-doppler-effect)

**Advanced (JEE Main & Advanced depth):**

13. [Ropes that change](#13-ropes-that-change)
14. [Energy of waves](#14-energy-of-waves)
15. [Doppler effect: harder cases](#15-doppler-effect-harder-cases)
16. [Sound as pressure, shock waves](#16-sound-as-pressure-shock-wave)
17. [🔭 Go deeper: which problem trains which idea](#17-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Waves concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "find the wavelength", $f$ given | $v=f\lambda$ | [1](#1-what-is-a-wave) |
| an equation $y=A\sin(kx-\omega t)$ | read $k$, $\omega$, the sign | [2](#2-equation-of-a-running-wave) |
| "speed of a particle", "phase difference" | $A\omega$; $\frac{2\pi}\lambda\Delta x$ | [3](#3-phase-and-particle-speed) |
| string, gas or rod, speed asked | stiffness ÷ inertia under a root | [4](#4-speed-of-waves) |
| "decibel", "how loud", "farther away" | $I\propto\frac1{r^2}$, $10\lg$ | [5](#5-intensity-and-loudness) |
| two waves meet, "greatest and least intensity" | add amplitudes, then square | [6](#6-superposition-and-interferen) |
| a pulse at an end or a joint | reflection, upside down or not | [7](#7-reflection) |
| $\sin kx\cos\omega t$, "nodes" | standing wave, node distance $\frac\lambda2$ | [8](#8-standing-waves) |
| string fixed at both ends | $f_n=\frac{nv}{2L}$ | [9](#9-strings) |
| pipe open or closed | node at the closed, antinode at the open end | [10](#10-pipes) |
| "beats per second" | $|f_1-f_2|$, then decide which is higher | [11](#11-beats) |
| source or listener moves | Doppler, towards makes it higher | [12](#12-doppler-effect) |
| hanging rope, load on a rope | $v$ changes: $f$ stays | [13](#13-ropes-that-change) |
| "energy of a vibrating string", part that goes on | $\propto A^2\omega^2$ | [14](#14-energy-of-waves) |
| echo from a wall, wind, circle, passing by | Doppler in steps | [15](#15-doppler-effect-harder-cases) |
| "faster than sound" | cone, $\sin\theta=\frac v{v_s}$ | [16](#16-sound-as-pressure-shock-wave) |

</details>

---

<a id="1-what-is-a-wave"></a>
## 1. What is a wave?

![1. What is a wave?](./assets/cards/c1.webp)

🎬 **Moving picture.** A sound wave in air. Look at one red layer: it stays at its place while the dense zones run on.

![Moving picture: sound](./assets/anim/sound.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A wave carries **energy**, not matter. Every particle only swings in its place.

| Kind | Particles swing | Example |
|---|---|---|
| transverse | at right angles to the wave | string, light |
| longitudinal | along the wave | sound in air |

**Mechanical** waves need matter. **Light** and radio do not.

$$\boxed{v=f\lambda=\frac\lambda T}$$

- $f$ comes from the **source** and stays in every medium
- $v$ comes from the **medium**
- $\lambda$ follows from both

> [!NOTE]
> Transverse waves need stiffness against shear. So there is no transverse sound in air or water. Water surface waves are a mixture: the particles go in circles.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- $v$, $f$, $\lambda$: two are given.

**When does it fail?** The matter does not travel with the wave, only the pattern and the energy.

**Do not mix it up with.** $f$ is set by the **source**, $v$ by the **medium**, $\lambda$ follows.

**Small example.** $f=100$ Hz, $v=20$ m/s. $\lambda$?

$0.2$ m.

**30-second question.** Sound goes from air into water ($v$ is four times larger). $f$ and $\lambda$?

<details><summary>Answer</summary>

$f$ stays, $\lambda$ becomes four times as long.

</details>

</details>

📖 [Lesson 1: Something runs, but nobody runs](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) [B15](./02-solved-numericals.md#b15)

---

<a id="2-equation-of-a-running-wave"></a>
## 2. Equation of a running wave

![2. Equation of a running wave](./assets/cards/c2.webp)

🎬 **Moving picture.** A wave on a rope. The blue crests run to the right, the red particles only go up and down.

![Moving picture: travel](./assets/anim/travel.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{y=A\sin(kx-\omega t+\varphi)}$$

$$k=\frac{2\pi}\lambda,\qquad\omega=2\pi f,\qquad v=\frac\omega k$$

- $kx-\omega t$: to the **right**. $kx+\omega t$: to the **left**
- any function of $x-vt$ or $x+vt$ is a running wave

Two pictures: $y$ against $x$ is a **photo** (distance of peaks $\lambda$). $y$ against $t$ is a **film of one particle** (distance of peaks $T$).

> [!WARNING]
> $k$ is the angular wave number, $2\pi$ times the number of waves per metre.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- A wave is given as a formula, or you must write one.

**When does it fail?** $y$ must depend on $x\pm vt$. $\sin(x^2-t)$ is no wave of fixed shape.

**Do not mix it up with.** Minus sign: to the **right**. Plus sign: to the **left**.

**Small example.** $y=3\sin(4x+8t)$. Speed and direction?

$v=\dfrac84=2$ m/s, to the left.

**30-second question.** What is $k$ if $\lambda=0.5$ m?

<details><summary>Answer</summary>

$4\pi$ per metre.

</details>

</details>

📖 [Lesson 2: A photo and a film](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) [M1](./02-solved-numericals.md#m1) [A13](./02-solved-numericals.md#a13)

---

<a id="3-phase-and-particle-speed"></a>
## 3. Phase and particle speed

![3. Phase and particle speed](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Two points** at the distance $\Delta x$:
$$\boxed{\Delta\varphi=\frac{2\pi}\lambda\Delta x}$$

**Speed of a particle** is not the wave speed:
$$v_p=\frac{\partial y}{\partial t},\qquad v_{p,\max}=A\omega$$

For a wave to the **right**, with the slope $\dfrac{\partial y}{\partial x}$ of the photo:
$$\boxed{v_p=-v\thinspace\frac{\partial y}{\partial x}}$$

> [!TIP]
> Which way does a particle move next? Shift the photo a little in the direction of the wave and look.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Two points, two moments, or the motion of one particle.

**When does it fail?** The particle speed has nothing to do with $\sqrt{T/\mu}$.

**Do not mix it up with.** **Wave speed** is constant. **Particle speed** changes, up to $A\omega$.

**Small example.** Two points $\dfrac\lambda4$ apart. Phase difference?

$90°$.

**30-second question.** Where is a particle fastest?

<details><summary>Answer</summary>

When it passes its rest position.

</details>

</details>

📖 [Lesson 3: Two speeds, do not mix them up](./00-learn.md#l3) · ✏️ [B3](./02-solved-numericals.md#b3) [B5](./02-solved-numericals.md#b5) · 🎓 [JM2](./06-iit-jee.md#jm2)

---

<a id="4-speed-of-waves"></a>
## 4. Speed of waves

![4. Speed of waves](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**General:** root of (stiffness over inertia).

$$\boxed{\text{string: }v=\sqrt{\frac T\mu}\qquad\text{sound: }v=\sqrt{\frac B\rho}}$$

| Sound in | $v$ |
|---|---|
| gas | $\sqrt{\dfrac{\gamma p}\rho}=\sqrt{\dfrac{\gamma RT}M}$ |
| liquid | $\sqrt{\dfrac B\rho}$ |
| thin solid rod | $\sqrt{\dfrac Y\rho}$ |

- gas: $v\propto\sqrt T$ (kelvin), **not** changed by the pressure alone
- air: about $+0.6$ m/s per degree
- moist air: a little faster ($M$ is smaller)
- air $340$, water $1500$, steel $5000$ m/s

> [!NOTE]
> Newton took $v=\sqrt{p/\rho}$ (constant temperature): $280$ m/s, too small. Laplace: the changes are too fast for heat to flow, so $\gamma p$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- The speed follows from the medium: string, wire, gas.

**When does it fail?** Shaking faster does **not** make the wave faster.

**Do not mix it up with.** Waves **on** the wire: $\sqrt{\dfrac T\mu}$. Sound **in** the wire: $\sqrt{\dfrac Y\rho}$.

**Small example.** Tension four times. Speed?

Twice.

**30-second question.** Does the pressure of the air change the speed of sound?

<details><summary>Answer</summary>

No, if $T$ stays the same. $\dfrac p\rho$ stays.

</details>

</details>

📖 [Lesson 4: What makes a wave fast?](./00-learn.md#l4) · ✏️ [B4](./02-solved-numericals.md#b4) [B6](./02-solved-numericals.md#b6) [M4](./02-solved-numericals.md#m4) [M14](./02-solved-numericals.md#m14) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8)

---

<a id="5-intensity-and-loudness"></a>
## 5. Intensity and loudness

![5. Intensity and loudness](./assets/cards/c5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{I=\frac{\text{power}}{\text{area}}=\frac12\rho v\omega^2A^2}$$

- $I\propto A^2f^2$
- small source: $I=\dfrac P{4\pi r^2}$, so $A\propto\dfrac1r$

**Level** in decibel:
$$\boxed{\beta=10\lg\frac{I}{I_0}}$$

- $10$ times the intensity: $+10$ dB. Double: $+3$ dB

**Pitch:** frequency. **Sound colour:** which overtones are there.

> [!WARNING]
> Add intensities, never decibels.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Distance from a source, decibel, loudness.

**When does it fail?** $\dfrac1{r^2}$ is for a small source in the open, not in a tube.

**Do not mix it up with.** $+10$ dB means **ten** times the intensity, $+3$ dB about twice.

**Small example.** $40$ dB. Intensity?

$10^{-12}\cdot10^4=10^{-8}\ \mathrm{W/m^2}$.

**30-second question.** Ten times as far. Change of level?

<details><summary>Answer</summary>

$-20$ dB.

</details>

</details>

📖 [Lesson 5: Loud and far away](./00-learn.md#l5) · ✏️ [B13](./02-solved-numericals.md#b13) [B14](./02-solved-numericals.md#b14) [M15](./02-solved-numericals.md#m15) · 🎓 [JM1](./06-iit-jee.md#jm1)

---

<a id="6-superposition-and-interferen"></a>
## 6. Superposition and interference

![6. Superposition and interference](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Displacements simply **add**.

Two waves with equal $f$ and the phase difference $\varphi$:
$$\boxed{A=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\varphi}}$$

| | Path difference | Amplitude |
|---|---|---|
| loud | $n\lambda$ | $A_1+A_2$ |
| soft | $\left(n+\dfrac12\right)\lambda$ | $\lvert A_1-A_2\rvert$ |

$$\frac{I_{\max}}{I_{\min}}=\left(\frac{A_1+A_2}{A_1-A_2}\right)^2$$

> [!TIP]
> Given intensities? Take roots first.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- Two waves of the same frequency meet.

**When does it fail?** Intensities may be added only if the sources are **not** in step.

**Do not mix it up with.** Path difference $n\lambda$: loud. $\left(n+\tfrac12\right)\lambda$: soft.

**Small example.** Equal waves, path difference $\dfrac\lambda2$. Result?

They cancel.

**30-second question.** Two equal waves in step: intensity?

<details><summary>Answer</summary>

Four times that of one.

</details>

</details>

📖 [Lesson 6: Waves go through each other](./00-learn.md#l6), [Lesson 7: Loud here, soft there](./00-learn.md#l7) · ✏️ [M2](./02-solved-numericals.md#m2) [M12](./02-solved-numericals.md#m12) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA1](./06-iit-jee.md#ja1) [JM10](./06-iit-jee.md#jm10)

---

<a id="7-reflection"></a>
## 7. Reflection

![7. Reflection](./assets/cards/c7.webp)

🎬 **Moving picture.** The same pulse at a fixed and at a free end.

![Moving picture: reflect](./assets/anim/reflect.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| End | Pulse comes back | Phase jump |
|---|---|---|
| fixed, or at a **heavier** rope | upside down | $180^\circ$ |
| free, or at a **lighter** rope | upright | none |

The transmitted pulse is always upright.

**Sound at a closed end:** node of the displacement. **At an open end:** antinode of the displacement, node of the pressure.

> [!NOTE]
> A free end swings with twice the amplitude of the pulse.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- A pulse comes to an end or to another rope.

**When does it fail?** The frequency never changes at a joint.

**Do not mix it up with.** Fixed end or **heavier** rope: upside down. Free end or lighter rope: upright.

**Small example.** Pulse from a thick to a thin rope: reflected pulse?

Upright.

**30-second question.** And the pulse that goes on?

<details><summary>Answer</summary>

Always upright.

</details>

</details>

📖 [Lesson 8: At the end of the rope](./00-learn.md#l8) · ✏️ [A1](./02-solved-numericals.md#a1) · 🎓 [JA3](./06-iit-jee.md#ja3)

---

<a id="8-standing-waves"></a>
## 8. Standing waves

![8. Standing waves](./assets/cards/c8.webp)

🎬 **Moving picture.** Two running waves add up to a standing wave. The black nodes never move.

![Moving picture: standing](./assets/anim/standing.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two equal waves in opposite directions:
$$\boxed{y=2A\sin kx\cos\omega t}$$

- **nodes** never move, distance $\dfrac\lambda2$
- **antinodes** in the middle, amplitude $2A$
- between two nodes all points swing **in step**
- no energy is carried along

| | Running | Standing |
|---|---|---|
| amplitude | same everywhere | changes with $x$ |
| phase | changes with $x$ | same in one loop |

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- $x$ and $t$ stand in separate factors, or a wave meets its own echo.

**When does it fail?** It carries no energy along.

**Do not mix it up with.** Node to node $\dfrac\lambda2$. Node to antinode $\dfrac\lambda4$.

**Small example.** Nodes every $10$ cm, $f=50$ Hz. Wave speed?

$\lambda=20$ cm, $v=10$ m/s.

**30-second question.** $y=6\sin kx\cos\omega t$: amplitude of each single wave?

<details><summary>Answer</summary>

$3$.

</details>

</details>

📖 [Lesson 9: A wave that stands still](./00-learn.md#l9) · ✏️ [M5](./02-solved-numericals.md#m5) [A6](./02-solved-numericals.md#a6) · 🎓 [JA2](./06-iit-jee.md#ja2)

---

<a id="9-strings"></a>
## 9. Strings

![9. Strings](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Both ends fixed: $n$ loops fit into $L$.
$$\boxed{f_n=\frac{nv}{2L}=\frac n{2L}\sqrt{\frac T\mu}}$$

with $n=1,2,3,\dots$

- $n=1$: lowest tone, $n=2$: first overtone
- $f\propto\dfrac1L$, $f\propto\sqrt T$, $f\propto\dfrac1{\text{diameter}}$ (same material)

> [!TIP]
> $n$-th harmonic: $n$ loops, $n+1$ nodes with the ends.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- String fixed at both ends, guitar, two wires joined.

**When does it fail?** With a free end other formulas hold.

**Do not mix it up with.** Overtone number = harmonic number − 1.

**Small example.** $L=1$ m, $v=200$ m/s. Third harmonic?

$\dfrac{3(200)}2=300$ Hz.

**30-second question.** Half the length, same tension. Frequency?

<details><summary>Answer</summary>

Twice: one octave higher.

</details>

</details>

📖 [Lesson 10: The guitar string](./00-learn.md#l10) · ✏️ [B7](./02-solved-numericals.md#b7) [M6](./02-solved-numericals.md#m6) [M13](./02-solved-numericals.md#m13) [A3](./02-solved-numericals.md#a3) · 🎓 [JM4](./06-iit-jee.md#jm4) [JA2](./06-iit-jee.md#ja2) [JA9](./06-iit-jee.md#ja9)

---

<a id="10-pipes"></a>
## 10. Pipes

![10. Pipes](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\text{open: }f_n=\frac{nv}{2L}\qquad\text{closed: }f_n=\frac{nv}{4L}\ (n\text{ odd})}$$

- closed pipe: only $1,3,5,\dots$ Its first overtone is the **third** harmonic
- open pipe: one octave higher than a closed one of the same length

**End correction:** the antinode lies about $0.6r$ outside. Use $L+0.6r$ (closed), $L+1.2r$ (open).

**Resonance tube:** $\lambda=2(l_2-l_1)$, $\quad e=\dfrac{l_2-3l_1}2$

> [!TIP]
> Neighbouring resonances: difference $=2f_1$ (closed) or $f_1$ (open).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Pipes, flutes, resonance tubes.

**When does it fail?** A closed pipe has only **odd** harmonics.

**Do not mix it up with.** Closed: $\dfrac v{4L}$. Open: $\dfrac v{2L}$.

**Small example.** Closed pipe, lowest tone $150$ Hz. Next tone?

$450$ Hz.

**30-second question.** You open the closed end. Lowest tone?

<details><summary>Answer</summary>

$300$ Hz.

</details>

</details>

📖 [Lesson 11: Air in a pipe](./00-learn.md#l11) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [M8](./02-solved-numericals.md#m8) [M9](./02-solved-numericals.md#m9) [A7](./02-solved-numericals.md#a7) · 🎓 [JM5](./06-iit-jee.md#jm5) [JM8](./06-iit-jee.md#jm8) [JA5](./06-iit-jee.md#ja5)

---

<a id="11-beats"></a>
## 11. Beats

![11. Beats](./assets/cards/c11.webp)

🎬 **Moving picture.** Two tones, 10 and 9 swings in the same time, and their sum.

![Moving picture: beats](./assets/anim/beats.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two tones with slightly different frequencies:
$$y=2A\cos\left(2\pi\frac{f_1-f_2}2t\right)\sin\left(2\pi\frac{f_1+f_2}2t\right)$$

$$\boxed{f_b=\lvert f_1-f_2\rvert}$$

You hear the **mean** frequency, and it gets loud and soft.

**Unknown fork:** two values are possible. Change it a little and listen:

- wax: its frequency falls
- filing: its frequency rises
- more tension: a string rises

> [!WARNING]
> Beats get slower when the frequencies come **nearer** together.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- Two tones of nearly equal frequency.

**When does it fail?** The beats give only the **difference**, not which one is higher.

**Do not mix it up with.** Wax: lower. Filing: higher. More tension: higher.

**Small example.** $300$ Hz and $5$ beats. Possible frequencies?

$295$ or $305$ Hz.

**30-second question.** The unknown string is tightened, the beats get faster. Was it above or below?

<details><summary>Answer</summary>

Above.

</details>

</details>

📖 [Lesson 12: Two tones that nearly agree](./00-learn.md#l12) · ✏️ [B10](./02-solved-numericals.md#b10) [M6](./02-solved-numericals.md#m6) [M7](./02-solved-numericals.md#m7) [A12](./02-solved-numericals.md#a12) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM9](./06-iit-jee.md#jm9) [JA7](./06-iit-jee.md#ja7)

---

<a id="12-doppler-effect"></a>
## 12. Doppler effect

![12. Doppler effect](./assets/cards/c12.webp)

🎬 **Moving picture.** In front of the moving source the waves are pressed together, behind it they are pulled apart.

![Moving picture: doppler](./assets/anim/doppler.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{f'=f\thinspace\frac{v\pm v_o}{v\mp v_s}}$$

**Rule:** moving **towards** the other makes the tone higher.

| Who | Towards | Away |
|---|---|---|
| observer (top) | $+v_o$ | $-v_o$ |
| source (bottom) | $-v_s$ | $+v_s$ |

- velocities relative to the **air**
- a source in motion changes $\lambda$, a moving observer does not
- **echo** from a wall: two steps, together $f\dfrac{v+u}{v-u}$

> [!WARNING]
> The tone does not rise while the car comes nearer with constant speed. It is higher all the time, and falls when the car passes.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Source or listener moves along the joining line.
- Test at the end: coming nearer must give a **higher** tone.

**When does it fail?** The relative speed alone is not enough for sound.

**Do not mix it up with.** Listener on **top**, source **below**.

**Small example.** Source moves away with $\dfrac v4$. Frequency?

$\dfrac f{1+\frac14}=0.8f$.

**30-second question.** Both drive in the same direction with equal speed. Change?

<details><summary>Answer</summary>

None.

</details>

</details>

📖 [Lesson 13: The passing siren](./00-learn.md#l13) · ✏️ [B11](./02-solved-numericals.md#b11) [B12](./02-solved-numericals.md#b12) [M11](./02-solved-numericals.md#m11) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA4](./06-iit-jee.md#ja4) [JA5](./06-iit-jee.md#ja5)

---

<a id="13-ropes-that-change"></a>
## 13. Ropes that change

![13. Ropes that change](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Hanging rope:** at the height $x$ above the lower end $v=\sqrt{gx}$. Time from bottom to top $2\sqrt{\dfrac Lg}$.

**With a load $M$:** $v=\sqrt{\dfrac{(M+\mu x)g}\mu}$. $f$ stays, so $\lambda\propto\sqrt T$.

**Joint of two ropes** (same tension):
$$\boxed{A_r=\frac{v_2-v_1}{v_2+v_1}A,\qquad A_t=\frac{2v_2}{v_1+v_2}A}$$

- $v_2\lt v_1$ (heavier rope): $A_r$ negative, upside down
- reflected part of the energy: $\left(\dfrac{A_r}A\right)^2$, the rest goes on

**Two wires in a row, node at the joint:** same $f$, whole numbers of loops: $\dfrac{n_1v_1}{2L_1}=\dfrac{n_2v_2}{2L_2}$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- The tension or the mass per length is not the same everywhere.

**When does it fail?** $t=\dfrac Lv$ needs a constant $v$.

**Do not mix it up with.** $f$ stays, $\lambda$ changes with $v$.

**Small example.** Rope without load, $v$ at $0.4$ m above the lower end?

$\sqrt{10(0.4)}=2$ m/s.

**30-second question.** Does the pulse move evenly upward?

<details><summary>Answer</summary>

No, it gets faster.

</details>

</details>

📖 [Lesson 4: What makes a wave fast?](./00-learn.md#l4), [Lesson 14: Putting it together](./00-learn.md#l14) · ✏️ [M3](./02-solved-numericals.md#m3) [A2](./02-solved-numericals.md#a2) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM7](./06-iit-jee.md#jm7) [JM8](./06-iit-jee.md#jm8)

---

<a id="14-energy-of-waves"></a>
## 14. Energy of waves

![14. Energy of waves](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Running wave on a string:**
$$P=\frac12\mu v\omega^2A^2$$

Kinetic and elastic energy of a small piece are **equal** at every moment. Both are greatest at the rest position, both zero at the crest.

**Standing wave**, one loop or more, antinode amplitude $A$:
$$E=\frac14\mu L\omega^2A^2$$

- string straight: all energy kinetic
- all points at their ends: all energy elastic

> [!WARNING]
> This is different from a single oscillator, where $K$ is greatest when $U$ is zero.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- Energy or power of a wave.

**When does it fail?** In a standing wave not every point has the amplitude $A$.

**Do not mix it up with.** Energy grows with $A^2$ **and** with $f^2$.

**Small example.** Amplitude double, frequency half. Energy?

$4\cdot\tfrac14=1$: the same.

**30-second question.** Where is the energy when the string is straight?

<details><summary>Answer</summary>

All of it is kinetic.

</details>

</details>

📖 [Lesson 5: Loud and far away](./00-learn.md#l5) · ✏️ [A1](./02-solved-numericals.md#a1) [A14](./02-solved-numericals.md#a14) · 🎓 [JM1](./06-iit-jee.md#jm1)

---

<a id="15-doppler-effect-harder-cases"></a>
## 15. Doppler effect: harder cases

![15. Doppler effect: harder cases](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**At an angle:** use the component along the line at the moment when the sound was **sent out**.
$$f'=\frac f{1-\frac{v_s}v\cos\theta}$$

**Wind** $w$ towards the listener: replace $v$ by $v+w$. Wind alone changes nothing if both stand still.

**Moving reflector** (speed $u$ towards you): $\Delta f\approx\dfrac{2u}vf$. Radar, bats, blood flow.

**Light:** only the relative speed counts. For $u\ll c$:
$$\frac{\Delta\lambda}\lambda\approx\frac uc$$

Away: longer waves (red shift).

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- Echoes, wind, motion on a circle or past the listener.
- Do it in steps: source → wall, then wall → listener.

**When does it fail?** Wind alone, with source and listener at rest, changes nothing.

**Do not mix it up with.** Only the velocity part **along the joining line** counts.

**Small example.** $f$ reaches a wall that is at rest from a moving source, the listener is at rest. Echo?

The same as the tone the wall receives.

**30-second question.** Echo from a moving car: how often do you use Doppler?

<details><summary>Answer</summary>

Twice.

</details>

</details>

📖 [Lesson 13: The passing siren](./00-learn.md#l13) · ✏️ [M10](./02-solved-numericals.md#m10) [A4](./02-solved-numericals.md#a4) [A5](./02-solved-numericals.md#a5) [A9](./02-solved-numericals.md#a9) [A11](./02-solved-numericals.md#a11) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA4](./06-iit-jee.md#ja4) [JA5](./06-iit-jee.md#ja5)

---

<a id="16-sound-as-pressure-shock-wave"></a>
## 16. Sound as pressure, shock waves

![16. Sound as pressure, shock waves](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{p_0=BkA=\rho v\omega A,\qquad I=\frac{p_0^2}{2\rho v}}$$

The pressure is $90^\circ$ out of step with the displacement: where the air does not move, the pressure changes most.

**Faster than sound:** the waves form a cone.

$$\sin\theta=\frac v{v_s}=\frac1{\text{Mach number}}$$

> [!NOTE]
> The bang is not made only at the moment of "breaking the sound barrier". The cone follows the aircraft all the time.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- "Shock wave", "faster than sound", pressure in a sound wave.

**When does it fail?** The Doppler formula fails for $v_s\ge v$.

**Do not mix it up with.** Where the displacement has a node, the **pressure** has an antinode.

**Small example.** $\sin\theta=\tfrac12$. How fast is the jet?

Twice the speed of sound.

**30-second question.** Does the bang happen only once, when it breaks the barrier?

<details><summary>Answer</summary>

No, the cone travels with it all the time.

</details>

</details>

📖 [Lesson 14: Putting it together](./00-learn.md#l14) · ✏️ [A10](./02-solved-numericals.md#a10) · 🎓 [JM7](./06-iit-jee.md#jm7) [JA9](./06-iit-jee.md#ja9)

---

<a id="17-go-deeper-which-problem-trai"></a>
## 17. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Wave, v = f times lambda | [B1](./02-solved-numericals.md#b1--wavelength), [B15](./02-solved-numericals.md#b15--echo), [P1](./03-practice.md#p1--speed), [P2](./03-practice.md#p2--period), [P5](./03-practice.md#p5--in-space), [P7](./03-practice.md#p7--what-we-hear), [P14](./03-practice.md#p14--into-the-water) | [M1](./02-solved-numericals.md#m1--write-the-equation) | [A13](./02-solved-numericals.md#a13--a-running-pulse) |
| Equation, phase | [B2](./02-solved-numericals.md#b2--reading-a-wave), [B3](./02-solved-numericals.md#b3--speed-of-a-particle), [B5](./02-solved-numericals.md#b5--phase), [P8](./03-practice.md#p8--half-a-wavelength) | [M1](./02-solved-numericals.md#m1--write-the-equation), [P16](./03-practice.md#p16--another-wave) | [A13](./02-solved-numericals.md#a13--a-running-pulse) |
| Speed on strings | [B4](./02-solved-numericals.md#b4--wave-on-a-string), [P3](./03-practice.md#p3--twice-as-fast) | [M3](./02-solved-numericals.md#m3--hanging-rope), [M4](./02-solved-numericals.md#m4--stretched-wire), [P26](./03-practice.md#p26--pulse-on-a-rope) | [A1](./02-solved-numericals.md#a1--where-two-ropes-meet), [A2](./02-solved-numericals.md#a2--rope-with-a-load), [P31](./03-practice.md#p31--upper-and-lower-half), [P32](./03-practice.md#p32--thin-and-thick) |
| Speed of sound | [B6](./02-solved-numericals.md#b6--hot-air) | [M14](./02-solved-numericals.md#m14--voice-with-helium), [P17](./03-practice.md#p17--hydrogen-and-oxygen), [P18](./03-practice.md#p18--twice-the-speed-of-sound) | [P39](./03-practice.md#p39--warm-organ) |
| Intensity, decibel | [B13](./02-solved-numericals.md#b13--three-times-as-far), [B14](./02-solved-numericals.md#b14--decibel), [P9](./03-practice.md#p9--amplitude-and-intensity) | [M15](./02-solved-numericals.md#m15--levels), [P27](./03-practice.md#p27--loudspeaker) | [A14](./02-solved-numericals.md#a14--energy-in-a-string), [P42](./03-practice.md#p42--tiny-motion) |
| Interference | [P8](./03-practice.md#p8--half-a-wavelength) | [M2](./02-solved-numericals.md#m2--loud-and-soft), [M12](./02-solved-numericals.md#m12--two-loudspeakers), [P19](./03-practice.md#p19--two-waves-meet), [P28](./03-practice.md#p28--two-ways-for-the-sound) | [P37](./03-practice.md#p37--three-waves) |
| Standing waves | [P4](./03-practice.md#p4--node-and-antinode) | [M5](./02-solved-numericals.md#m5--standing-wave) | [A6](./02-solved-numericals.md#a6--statements-about-standing-waves), [P41](./03-practice.md#p41--half-the-amplitude) |
| Strings | [B7](./02-solved-numericals.md#b7--guitar-string), [P15](./03-practice.md#p15--counting-nodes) | [M13](./02-solved-numericals.md#m13--number-of-loops), [P20](./03-practice.md#p20--two-bridges), [P30](./03-practice.md#p30--pressing-the-string) | [A3](./02-solved-numericals.md#a3--two-wires-one-node), [A12](./02-solved-numericals.md#a12--string-and-pipe) |
| Pipes | [B8](./02-solved-numericals.md#b8--closed-pipe), [B9](./02-solved-numericals.md#b9--open-pipe), [P11](./03-practice.md#p11--flute), [P12](./03-practice.md#p12--bottle) | [M8](./02-solved-numericals.md#m8--resonance-tube), [M9](./02-solved-numericals.md#m9--closed-and-open), [P21](./03-practice.md#p21--which-pipe), [P22](./03-practice.md#p22--pipe-in-water) | [A7](./02-solved-numericals.md#a7--matching-wavelengths), [P38](./03-practice.md#p38--how-many-tones), [P40](./03-practice.md#p40--with-end-correction) |
| Beats | [B10](./02-solved-numericals.md#b10--beats), [P10](./03-practice.md#p10--piano-tuner) | [M6](./02-solved-numericals.md#m6--tightening-a-string), [M7](./02-solved-numericals.md#m7--unknown-fork), [P23](./03-practice.md#p23--row-of-forks), [P29](./03-practice.md#p29--time-between-beats) | [A8](./02-solved-numericals.md#a8--walking-between-two-sources), [A12](./02-solved-numericals.md#a12--string-and-pipe) |
| Doppler | [B11](./02-solved-numericals.md#b11--coming-nearer), [B12](./02-solved-numericals.md#b12--you-move), [P13](./03-practice.md#p13--same-car) | [M10](./02-solved-numericals.md#m10--horn-and-wall), [M11](./02-solved-numericals.md#m11--chasing-the-siren), [P24](./03-practice.md#p24--driving-away), [P25](./03-practice.md#p25--before-and-after) | [A4](./02-solved-numericals.md#a4--wind), [A5](./02-solved-numericals.md#a5--whistle-on-a-string), [A9](./02-solved-numericals.md#a9--blood-flow), [A11](./02-solved-numericals.md#a11--passing-by-at-a-distance), [P33](./03-practice.md#p33--bat-and-wall), [P34](./03-practice.md#p34--direct-and-reflected) |
| Shock, light | [P14](./03-practice.md#p14--into-the-water) | [P24](./03-practice.md#p24--driving-away) | [A10](./02-solved-numericals.md#a10--faster-than-sound), [A15](./02-solved-numericals.md#a15--running-galaxy), [P43](./03-practice.md#p43--shock-cone), [P44](./03-practice.md#p44--moving-earth), [P45](./03-practice.md#p45--finding-a-planet) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c18.webp)

> $y=A\sin(kx-\omega t)$ with $v=f\lambda=\frac\omega k$. String $v=\sqrt{T/\mu}$, gas $v=\sqrt{\gamma RT/M}$. Displacements add: loud for a path difference $n\lambda$. Two opposite waves make a standing wave with nodes every $\frac\lambda2$. String and open pipe: $\frac{nv}{2L}$, closed pipe: $\frac{nv}{4L}$ with odd $n$. Beats: difference of the frequencies. Doppler: towards each other means higher.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
