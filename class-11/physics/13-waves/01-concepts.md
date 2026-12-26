# Waves — Concepts

> **Class 11 · Physics · Chapter 13** — running waves, speed of waves, superposition, standing waves, strings and pipes, beats, Doppler effect
> **Prerequisites:** oscillations and phase (Chapter 12), tension, gases ($\gamma$, Chapters 10 and 11)
> **JEE weightage:** High: one question in nearly every JEE Main paper (strings, pipes, beats, Doppler) and a regular in Advanced.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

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
