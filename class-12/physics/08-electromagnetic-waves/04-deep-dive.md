# Electromagnetic Waves — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $c=3\times10^8$ m/s, $\varepsilon_0=8.85\times10^{-12}$, $\mu_0=4\pi\times10^{-7}$, all in SI units. $\varepsilon_0c=2.66\times10^{-3}$.

> 🎮 **Play the chapter:** [The lighthouse at the edge of space](https://namansinghpatel.github.io/JEE-Forge/play/em-waves.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [A current without a wire](#2-why-did-maxwell-need-a-new-c)
2. [Two fields that feed each other](#how-a-wave-runs)
3. [Three directions](#1-find-the-direction-of-b-in-f)
4. [Read the equation](#read-the-equation)
5. [Into glass](#in-matter)
6. [Energy on the way](#3-peak-rms-moment)
7. [Light pushes](#4-why-does-light-push)
8. [One family, many faces](#spectrum)
9. [The filter above us](#5-who-is-absorbed-where)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="2-why-did-maxwell-need-a-new-c"></a>
## 🤿 1. A current without a wire

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** currents make magnetic fields: $\oint\vec B\cdot d\vec l=\mu_0i$.<br>
**The next question:** what happens in the gap of a capacitor while it is charged?

🎬 The same red ring, but a flat surface is cut by the wire and the bag is not. Yet both must give the same field.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: A current without a wire">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Displacement current">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Loop around the wire of a charging capacitor. A flat surface in the loop cuts the wire: current $i$.

**Step 2.** A bag-shaped surface between the plates cuts **no** wire. The same loop, two answers: impossible.

**Step 3.** But in the gap the electric field **grows**. Maxwell: $i_d=\varepsilon_0\dfrac{d\Phi_E}{dt}$ counts as a current.

**Step 4.** Then both surfaces give the same: $i_d=i$.

**Step 5.** A changing electric field makes a magnetic field. That was the missing piece.

**⭐ Result.** $i_d=\varepsilon_0\dfrac{d\Phi_E}{dt}=C\dfrac{dV}{dt}$

**📎 Also useful.**

- Between round plates (radius $R$): inside $B=\dfrac{\mu_0i}{2\pi}\dfrac r{R^2}$, outside $\dfrac{\mu_0i}{2\pi r}$, like a thick wire.
- Part of the area: only this part of $i_d$.
- Charging over a resistor: $i_d=\dfrac VRe^{-t/RC}$.
- **Maxwell's four laws:** charges make $\vec E$; no single magnetic poles; changing $\vec B$ makes $\vec E$; currents and changing $\vec E$ make $\vec B$.

</details>

> 🟡 **Key idea:** Changing $\vec E$ acts like a current.

> 🟢 **Tip:** In the gap $i_d$ is always equal to the current in the wire at this moment.

> 🔴 **Careful:** Fully charged: $\vec E$ is large but constant. $i_d=0$.



### ✋ Your turn

The voltage at $2\ \mathrm{\mu F}$ grows by $10^6$ V each second. Displacement current?

<details><summary>💡 Hint</summary>

$C\dfrac{dV}{dt}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf2$ **A**.

</details>

### 🎓 Exam level

Round plates with $R=10$ cm are charged with $3$ A. (a) $B$ in the gap at $r=5$ cm? (b) How fast does $E$ grow?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Like a thick wire.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** At the edge $\dfrac{2\times10^{-7}\cdot3}{0.1}=6\times10^{-6}$ T, half way $\mathbf{3\times10^{-6}}$ **T**.

**(b)** $\dfrac i{\varepsilon_0A}=\dfrac3{8.85\times10^{-12}\cdot0.0314}=\mathbf{1.1\times10^{13}}$ **V/m each second**.

**🔍 Test.** $B=\dfrac{\mu_0\varepsilon_0r}2\dfrac{dE}{dt}=\dfrac{0.05\cdot1.08\times10^{13}}{2\cdot9\times10^{16}}=3\times10^{-6}$ T. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M13](./02-solved-numericals.md#m13) · [A7](./02-solved-numericals.md#a7) · [A14](./02-solved-numericals.md#a14) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P44](./03-practice.md#p44)

⬇️ **Why go deeper?** Changing $\vec E$ makes $\vec B$, changing $\vec B$ makes $\vec E$. What if both go on for ever?

---

<a id="how-a-wave-runs"></a>
## 🤿 2. Two fields that feed each other

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** both laws of change.<br>
**The next question:** can fields leave their wire and travel alone?

🎬 Red and blue run together to the right. Each makes the other new at the next place.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: The wave runs">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Electromagnetic wave">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A charge at rest: only $\vec E$. Constant velocity: $\vec E$ and $\vec B$, no wave.

**Step 2.** A charge that **accelerates** shakes its field. The shake runs away: a wave.

**Step 3.** Changing $\vec E$ makes $\vec B$, changing $\vec B$ makes $\vec E$: no air, no string needed.

**Step 4.** Maxwell calculated the speed: $c=\dfrac1{\sqrt{\mu_0\varepsilon_0}}=3\times10^8$ m/s.

**Step 5.** That was the speed of light. So **light is such a wave**.

**⭐ Result.** $c=\dfrac1{\sqrt{\mu_0\varepsilon_0}}=f\lambda$

**📎 Also useful.**

- A charge that swings with $f$ sends waves with the same $f$.
- A dipole antenna sends most at a right angle to itself, nothing along its axis.
- Hertz made the first such waves on purpose, J. C. Bose in Kolkata waves of a few millimetres.

</details>

> 🟡 **Key idea:** Only accelerated charges radiate.

> 🟢 **Tip:** $\dfrac1{4\pi\varepsilon_0}\div\dfrac{\mu_0}{4\pi}=\dfrac{9\times10^9}{10^{-7}}=c^2$.

> 🔴 **Careful:** Circular motion with constant speed is accelerated, too: it radiates.



### ✋ Your turn

A radio station sends on $100$ MHz. Wavelength?

<details><summary>💡 Hint</summary>

$\dfrac cf$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf3$ **m**.

</details>

### 🎓 Exam level

In a microwave oven without a turning plate the chocolate melts at spots $6.1$ cm apart. On the back stands $2.45$ GHz. Speed of light?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Standing wave: hot spots are half a wavelength apart.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\lambda=12.2$ cm, $c=f\lambda=2.45\times10^9\cdot0.122=\mathbf{3.0\times10^8}$ **m/s**.

**🔍 Test.** Your kitchen measures the speed of light to about a percent. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [A9](./02-solved-numericals.md#a9) · [A11](./02-solved-numericals.md#a11) · [P9](./03-practice.md#p9) · [P19](./03-practice.md#p19) · [P24](./03-practice.md#p24) · [P29](./03-practice.md#p29) · [P35](./03-practice.md#p35)

⬇️ **Why go deeper?** How do $\vec E$, $\vec B$ and the direction stand to each other?

---

<a id="1-find-the-direction-of-b-in-f"></a>
## 🤿 3. Three directions

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** a wave has $\vec E$ and $\vec B$.<br>
**The next question:** given two of the three directions, what is the third?

🎬 The wave comes towards you. $\vec E$ may turn any way: $\vec B$ is always a quarter turn ahead.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: E, B and c">

<img src="./assets/deep/depth3.webp" width="600" alt="3. E, B and direction">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\vec E$, $\vec B$ and the direction of the wave stand at right angles.

**Step 2.** $\hat E\times\hat B=\hat c$. Turn it round: $\hat B=\hat c\times\hat E$ and $\hat E=\hat B\times\hat c$.

**Step 3.** Sizes: $E_0=cB_0$, at every moment $E=cB$.

**Step 4.** Both are **in phase**: greatest together, zero together.

**Step 5.** Remember the circle $x\to y\to z\to x$: forwards plus, backwards minus.

**⭐ Result.** $\hat B=\hat c\times\hat E,\qquad E_0=cB_0$

**📎 Also useful.**

| Wave goes | $\vec E$ | $\vec B$ |
|---|---|---|
| $+x$ | $+y$ | $+z$ |
| $+x$ | $+z$ | $-y$ |
| $+z$ | $+x$ | $+y$ |
| $-y$ | $+x$ | $+z$ |

The third finger rule in five seconds: say "$E$ times $B$ is the way".

</details>

> 🟡 **Key idea:** Test your answer: is $\hat E\times\hat B$ the direction of the wave?

> 🟢 **Tip:** Slanted $\vec E$: do it for each part, then add.

> 🔴 **Careful:** $E$ and $B$ are in phase in space and time, not $90^\circ$ apart like in a circuit.



### ✋ Your turn

The wave goes along $+x$, $\vec E$ along $-y$ with $30$ V/m. $\vec B$?

<details><summary>💡 Hint</summary>

Turn a line of the table round.

</details>

<details><summary>✅ Answer</summary>

Along $\mathbf{-z}$, $\mathbf{10^{-7}}$ **T**.

</details>

### 🎓 Exam level

$\vec E=60\dfrac{\hat i+\hat j}{\sqrt2}\cos(kz-\omega t)$ V/m. Find $\vec B$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\hat c=\hat k$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\hat k\times\dfrac{\hat i+\hat j}{\sqrt2}=\dfrac{\hat j-\hat i}{\sqrt2}$, size $\dfrac{60}{3\times10^8}=2\times10^{-7}$ T.

$\vec B=\mathbf{2\times10^{-7}\dfrac{\hat j-\hat i}{\sqrt2}\cos(kz-\omega t)}$ **T**.

**🔍 Test.** $\vec E\cdot\vec B\propto(\hat i+\hat j)\cdot(\hat j-\hat i)=0$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [A8](./02-solved-numericals.md#a8) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P20](./03-practice.md#p20) · [P25](./03-practice.md#p25) · [JM1](./06-iit-jee.md#jm1) · [JM6](./06-iit-jee.md#jm6) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** Now read a whole wave from one line.

---

<a id="read-the-equation"></a>
## 🤿 4. Read the equation

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $\sin(kx-\omega t)$ from waves in Class 11.<br>
**The next question:** how much is hidden in $E_0\sin(kx-\omega t)$?

🎬 One sign decides the direction. Red to the right, blue to the left.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Plus or minus">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Direction and wavelength from the equation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In front: peak value, $E_0$ or $B_0$. Need the other? $E_0=cB_0$.

**Step 2.** At $x$: $k$, so $\lambda=\dfrac{2\pi}k$.

**Step 3.** At $t$: $\omega$, so $f=\dfrac\omega{2\pi}$.

**Step 4.** Different signs of $kx$ and $\omega t$: along $+x$. Same signs: along $-x$.

**Step 5.** Speed $=\dfrac\omega k$. If it is less than $c$: the wave is in matter, $n=\dfrac{ck}\omega$.

**⭐ Result.** $\lambda=\dfrac{2\pi}k,\quad f=\dfrac\omega{2\pi},\quad v=\dfrac\omega k$

**📎 Also useful.**

- Written as $\sin\left[\omega\left(t-\dfrac xc\right)\right]$: along $+x$.
- The letter in the bracket ($x$, $y$, $z$) is the **direction**, the index ($E_y$) is the way the field points.
- Slanted wave: $\cos(k_xx+k_zz-\omega t)$ runs along $(k_x,k_z)$.

</details>

> 🟡 **Key idea:** Five numbers in one line: peak, $\lambda$, $f$, direction, speed.

> 🟢 **Tip:** First check $\dfrac\omega k$: vacuum or matter?

> 🔴 **Careful:** The variable in the bracket is never the direction of $\vec E$.



### ✋ Your turn

$E_y=90\sin(10^7x-3\times10^{15}t)$ (SI). $B_0$ and $\lambda$?

<details><summary>💡 Hint</summary>

$\div c$, $\dfrac{2\pi}k$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{3\times10^{-7}}$ **T** along $z$, $\mathbf{628}$ **nm**.

</details>

### 🎓 Exam level

$B_y=2\times10^{-7}\sin(500x+1.5\times10^{11}t)$ (SI). Direction, $\lambda$, $f$ and $\vec E$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Same signs: $-x$.

</details>

<details><summary>✅ <b>Solution</b></summary>

Along $\mathbf{-x}$. $\lambda=\mathbf{1.26}$ **cm**, $f=\mathbf{2.4\times10^{10}}$ **Hz** (microwave).

$E_0=60$ V/m, $\hat E=\hat B\times\hat c=\hat j\times(-\hat i)=\hat k$: $\mathbf{E_z=60\sin(500x+1.5\times10^{11}t)}$ **V/m**.

**🔍 Test.** $\hat k\times\hat j=-\hat i$. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M5](./02-solved-numericals.md#m5) · [P23](./03-practice.md#p23) · [P26](./03-practice.md#p26) · [P43](./03-practice.md#p43) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** What changes when the wave runs into glass?

---

<a id="in-matter"></a>
## 🤿 5. Into glass

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $c=\dfrac1{\sqrt{\mu_0\varepsilon_0}}$.<br>
**The next question:** why is light slower in glass?

🎬 In the glass the same wave has its tops closer together. The rhythm stays.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Into glass">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Wave in matter">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In matter $\varepsilon$ and $\mu$ are larger: $v=\dfrac1{\sqrt{\mu\varepsilon}}$.

**Step 2.** So $n=\dfrac cv=\sqrt{\varepsilon_r\mu_r}$. Mostly $\mu_r\approx1$: $n=\sqrt{\varepsilon_r}$.

**Step 3.** The **frequency** stays: the electrons in the glass must follow the rhythm.

**Step 4.** The wavelength becomes $\dfrac\lambda n$.

**Step 5.** Also in matter: $E_0=vB_0$ and both energy parts are equal.

**⭐ Result.** $n=\sqrt{\varepsilon_r\mu_r},\qquad\lambda'=\dfrac\lambda n$

**📎 Also useful.**

- The colour belongs to the **frequency**: it stays under water.
- $\varepsilon_r$ depends on $f$: water has $80$ for slow fields, but $n=1.33$ for light ($\varepsilon_r=1.77$).

</details>

> 🟡 **Key idea:** Ask: what stays? Only $f$.

> 🟢 **Tip:** $\varepsilon_r=n^2$ for non-magnetic matter.

> 🔴 **Careful:** $k$ becomes **larger** in glass: $n$ times.



### ✋ Your turn

Light of $600$ nm enters glass with $n=1.5$. Speed, wavelength, colour?

<details><summary>💡 Hint</summary>

$\div n$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2\times10^8}$ **m/s**, $\mathbf{400}$ **nm**, still **orange**.

</details>

### 🎓 Exam level

In a non-magnetic medium $E=30\sin(1.5\times10^7x-3\times10^{15}t)$ (SI). Find $n$, $\varepsilon_r$ and $B_0$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$v=\dfrac\omega k$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$v=2\times10^8$ m/s: $n=\mathbf{1.5}$, $\varepsilon_r=\mathbf{2.25}$, $B_0=\dfrac{30}{2\times10^8}=\mathbf{1.5\times10^{-7}}$ **T**.

**🔍 Test.** In vacuum $B_0$ would be $10^{-7}$ T. In matter the magnetic part is larger by $n$. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [M6](./02-solved-numericals.md#m6) · [M10](./02-solved-numericals.md#m10) · [A10](./02-solved-numericals.md#a10) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P40](./03-practice.md#p40) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** The wave carries something: how much?

---

<a id="3-peak-rms-moment"></a>
## 🤿 6. Energy on the way

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** energy of fields: $\dfrac12\varepsilon_0E^2$ and $\dfrac{B^2}{2\mu_0}$.<br>
**The next question:** how strong is the field of sunlight?

🎬 The same light goes through a larger and larger sphere.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Light spreads out">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Intensity and distance">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** With $E=cB$ both energy parts are **equal** at every moment: $u=\varepsilon_0E^2$.

**Step 2.** Mean: $u=\dfrac12\varepsilon_0E_0^2$.

**Step 3.** Intensity = energy through $1\ \mathrm{m^2}$ each second: $I=uc=\dfrac12\varepsilon_0cE_0^2$.

**Step 4.** Lamp in all directions: $I=\dfrac P{4\pi r^2}$, so $E_0\propto\dfrac1r$.

**Step 5.** Sunlight: $1360\ \mathrm{W/m^2}$, $E_0\approx1000$ V/m, $B_0\approx3.4\ \mathrm{\mu T}$.

**⭐ Result.** $I=\dfrac12\varepsilon_0cE_0^2=\dfrac P{4\pi r^2}$

**📎 Also useful.**

| | with $E_0$ | with $E_{rms}$ |
|---|---|---|
| mean energy density | $\frac12\varepsilon_0E_0^2$ | $\varepsilon_0E_{rms}^2$ |
| intensity | $\frac12\varepsilon_0cE_0^2$ | $\varepsilon_0cE_{rms}^2$ |

At a moment: $u=\varepsilon_0E^2$ (electric and magnetic together).

- Flow of energy: $\vec S=\dfrac{\vec E\times\vec B}{\mu_0}$.
- Energy in a beam of length $l$: $u\cdot A\cdot l$.

</details>

> 🟡 **Key idea:** $I$ goes with $E_0^2$. Four times the light is only twice the field.

> 🟢 **Tip:** $E_0=\sqrt{\dfrac{2I}{\varepsilon_0c}}=27.4\sqrt I$ in SI units.

> 🔴 **Careful:** Peak or rms? The factor $\dfrac12$ belongs to the **peak**.



### ✋ Your turn

Three times as far from a small lamp. Intensity and $E_0$?

<details><summary>💡 Hint</summary>

$\dfrac1{r^2}$, $\dfrac1r$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac19}$ and $\mathbf{\dfrac13}$.

</details>

### 🎓 Exam level

A lamp sends $800$ W evenly in all directions. At $4$ m: (a) $I$? (b) $E_0$ and $B_0$? (c) Mean energy in $1\ \mathrm{m^3}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Sphere first.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{800}{4\pi\cdot16}=\mathbf{4.0\ W/m^2}$.

**(b)** $27.4\cdot2=\mathbf{55}$ **V/m**, $\mathbf{1.8\times10^{-7}}$ **T**.

**(c)** $\dfrac Ic=\mathbf{1.3\times10^{-8}}$ **J**.

**🔍 Test.** $\dfrac12\varepsilon_0E_0^2=0.5\cdot8.85\times10^{-12}\cdot3000=1.3\times10^{-8}$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [M3](./02-solved-numericals.md#m3) · [M7](./02-solved-numericals.md#m7) · [M9](./02-solved-numericals.md#m9) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [M15](./02-solved-numericals.md#m15) · [A12](./02-solved-numericals.md#a12) · [A13](./02-solved-numericals.md#a13) · [P10](./03-practice.md#p10) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [P45](./03-practice.md#p45) · [JM2](./06-iit-jee.md#jm2) · [JM7](./06-iit-jee.md#jm7)

⬇️ **Why go deeper?** Energy that hits you: does it also push?

---

<a id="4-why-does-light-push"></a>
## 🤿 7. Light pushes

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $\vec F=q\vec v\times\vec B$.<br>
**The next question:** light has no mass. How can it push?

🎬 The electron swings up and down. The green push points forward both times.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Why light pushes">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Radiation pressure">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\vec E$ moves an electron of the surface up. $\vec B$ then pushes the moving electron **forward**: $\vec v\times\vec B$.

**Step 2.** When $\vec E$ turns, $\vec v$ and $\vec B$ turn, too: again forward.

**Step 3.** Momentum of light with the energy $U$: $p=\dfrac Uc$.

**Step 4.** Swallowed: pressure $\dfrac Ic$. Thrown back: $\dfrac{2I}c$.

**Step 5.** Force = pressure $\times$ **shadow** area.

**⭐ Result.** $p=\dfrac Uc,\qquad P=\dfrac Ic\ (\text{black}),\ \dfrac{2I}c\ (\text{mirror})$

**📎 Also useful.**

- Part $\rho$ thrown back: $(1+\rho)\dfrac Ic$.
- Mirror slanted by $\theta$: pressure $\dfrac{2I}c\cos^2\theta$.
- Ball (radius $R$), black or a perfect mirror: force $\dfrac Ic\pi R^2$.
- **Solar sails** fly with it. A comet tail of dust is pushed away from the Sun.
- Electric and magnetic force of a wave on a charge: $\dfrac{F_m}{F_e}=\dfrac vc$.

</details>

> 🟡 **Key idea:** Energy $\div c$ = momentum. Mirror: twice, because the momentum turns round.

> 🟢 **Tip:** Sunlight: $4.5\ \mathrm{\mu N}$ on each square metre (black).

> 🔴 **Careful:** For a ball count the shadow $\pi R^2$, not the surface $4\pi R^2$.



### ✋ Your turn

Light with $18\ \mathrm{W/cm^2}$ falls for $30$ min on $20\ \mathrm{cm^2}$, all swallowed. Momentum?

<details><summary>💡 Hint</summary>

$\dfrac Uc$.

</details>

<details><summary>✅ Answer</summary>

$U=6.48\times10^5$ J: $\mathbf{2.2\times10^{-3}}$ **kg m/s**.

</details>

### 🎓 Exam level

A solar sail: $10^4\ \mathrm{m^2}$, perfect mirror, whole mass $100$ kg, $1360\ \mathrm{W/m^2}$. (a) Force? (b) Acceleration? (c) Gain of speed in one day?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac{2I}cA$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{0.091}$ **N**. **(b)** $\mathbf{9.1\times10^{-4}\ m/s^2}$. **(c)** $\cdot86400$ s $=\mathbf{78}$ **m/s**.

**🔍 Test.** Tiny, but without fuel and every day. In a year about $28$ km/s, if the light stayed as strong. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [M4](./02-solved-numericals.md#m4) · [M14](./02-solved-numericals.md#m14) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [P11](./03-practice.md#p11) · [P27](./03-practice.md#p27) · [P34](./03-practice.md#p34) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** Radio, light, X-rays: all the same wave?

---

<a id="spectrum"></a>
## 🤿 8. One family, many faces

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $c=f\lambda$.<br>
**The next question:** why does an X-ray go through your hand, but light does not?

🎬 The wave gets shorter and shorter. The red marker shows where we are.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The spectrum">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Electromagnetic spectrum">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** All are the same wave. Only $\lambda$ (and $f$) differ.

**Step 2.** Order, long to short: radio, micro, infrared, light, UV, X, gamma.

**Step 3.** Light: $700$ nm (red) to $400$ nm (violet).

**Step 4.** Photon: $E=hf$: in eV $\dfrac{1240}{\lambda\text{ in nm}}$.

**Step 5.** Who makes it: antenna, electron tubes, hot bodies, outer electrons, inner electrons, **nucleus**.

**⭐ Result.** $E_{\text{photon}}=hf=\dfrac{1240\ \text{eV nm}}\lambda$

**📎 Also useful.**

| Band | $\lambda$ | Source | Use |
|---|---|---|---|
| radio | over $0.1$ m | antennas | broadcast, MRI |
| micro | $0.1$ m to $1$ mm | klystron, magnetron | radar, oven |
| infrared | $1$ mm to $700$ nm | hot bodies | remote control, night view |
| light | $700$ to $400$ nm | outer electrons | seeing |
| UV | $400$ to $1$ nm | arcs, Sun | kills germs |
| X | $1$ to $10^{-3}$ nm | fast electrons stopped | bones |
| gamma | under $10^{-3}$ nm | nucleus | cancer therapy |

- X and gamma overlap: the **origin** decides the name.

</details>

> 🟡 **Key idea:** Short wave = large photon = acts on single atoms.

> 🟢 **Tip:** Each step in the list: about a thousand times shorter, roughly.

> 🔴 **Careful:** Infrared is called heat, but every band can heat.



### ✋ Your turn

Photon energy of green light ($500$ nm) and of an X-ray with $0.1$ nm?

<details><summary>💡 Hint</summary>

$1240\div$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{2.5}$ **eV** and $\mathbf{12.4}$ **keV**.

</details>

### 🎓 Exam level

A radio station sends $10$ kW on $880$ kHz. How many photons each second? And a $10$ mW laser pointer with $620$ nm?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Power $\div$ photon energy.

</details>

<details><summary>✅ <b>Solution</b></summary>

Radio: $hf=5.8\times10^{-28}$ J: $\mathbf{1.7\times10^{31}}$.

Laser: $2$ eV $=3.2\times10^{-19}$ J: $\mathbf{3.1\times10^{16}}$.

**🔍 Test.** So many radio photons: nobody sees single ones. That is why radio behaves like a smooth wave. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [M8](./02-solved-numericals.md#m8) · [A15](./02-solved-numericals.md#a15) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P28](./03-practice.md#p28) · [P36](./03-practice.md#p36)

⬇️ **Why go deeper?** From space all of them arrive. Who comes through to us?

---

<a id="5-who-is-absorbed-where"></a>
## 🤿 9. The filter above us

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** the seven bands.<br>
**The next question:** why must X-ray telescopes fly in space?

🎬 UV ends in the ozone. Light comes through. Heat is held back. Long radio waves are thrown back.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The filter above us">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Atmosphere as a filter">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Ozone layer:** swallows most of the UV.

**Step 2.** **CO$_2$, water vapour:** swallow infrared from the ground: the **greenhouse**. Without it the Earth would have about $-18\ ^\circ$C.

**Step 3.** **Ionosphere:** throws back radio waves under about $30$ MHz. So short wave goes round the Earth.

**Step 4.** TV and satellites use higher $f$: they go straight, through it.

**Step 5.** Two open windows: **light** and **radio**. So our telescopes on the ground are of these two kinds.

**⭐ Result.** windows: light and radio

**📎 Also useful.**

| | |
|---|---|
| Ozone layer | most of the UV |
| $\mathrm{CO_2}$, water vapour | infrared: greenhouse |
| Ionosphere | reflects radio waves under about $30$ MHz |
| Window glass | stops much of the UV and of the far infrared |

- Snow goggles and welding glass: against UV.
- Flat TV tower of height $h$: range $\sqrt{2Rh}$.

</details>

> 🟡 **Key idea:** Matter stops a wave when its electrons, atoms or molecules can swing in the same rhythm.

> 🔵 **Note:** The Milky Way glows at $21$ cm, from cold hydrogen. Radio dishes hear it even by day.



### ✋ Your turn

Station A sends on $10$ MHz, B on $100$ MHz. Which can reach the other side of the Earth without a satellite?

<details><summary>💡 Hint</summary>

Ionosphere.

</details>

<details><summary>✅ Answer</summary>

**A**: it is reflected. B goes out into space.

</details>

### 🎓 Exam level

A tower is $100$ m high. ($R=6400$ km) (a) How far does its TV signal reach? (b) Area? (c) Height for twice the distance?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Straight line that touches the Earth.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\sqrt{2\cdot6.4\times10^6\cdot100}=\mathbf{35.8}$ **km**.

**(b)** $\pi\cdot2Rh=\mathbf{4000\ km^2}$.

**(c)** four times: $\mathbf{400}$ **m**.

**🔍 Test.** $d\propto\sqrt h$: that is why towers stand on hills. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [P15](./03-practice.md#p15) · [P30](./03-practice.md#p30) · [P37](./03-practice.md#p37)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Change makes fields | 1, 2 | Changing E makes B, changing B makes E: a wave that carries itself. |
| One line says all | 3, 4, 5 | Direction, wavelength, speed, E and B from one equation. |
| Light carries | 6, 7, 8, 9 | Energy, momentum, photons: and the air lets only some through. |

### 🏁 The last dive

A laser sends $E_y=6000\sin(10^7x-3\times10^{15}t)$ (SI) in a beam with an area of $2\ \mathrm{mm^2}$. (a) Direction, $\lambda$, band? (b) $\vec B$? (c) Intensity and power? (d) Photons each second? (e) Force on a small mirror? (f) The beam enters a block with $\varepsilon_r=2.25$. New equation for the phase?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Read (depth 4), spectrum (depth 8).
2. Directions (depth 3).
3. $\dfrac12\varepsilon_0cE_0^2$ (depth 6).
4. Power $\div hf$ (depth 8).
5. $\dfrac{2P}c$ (depth 7).
6. $n=\sqrt{\varepsilon_r}$ (depth 5).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** Along $+x$, $\mathbf{628}$ **nm**, red light.

**(b)** $\mathbf{B_z=2\times10^{-5}\sin(\ldots)}$ **T**, same phase.

**(c)** $\dfrac12\cdot2.66\times10^{-3}\cdot3.6\times10^7=\mathbf{4.8\times10^4\ W/m^2}$, times $2\times10^{-6}$: $\mathbf{96}$ **mW**.

**(d)** $\dfrac{1240}{628}=1.97$ eV $=3.16\times10^{-19}$ J: $\mathbf{3.0\times10^{17}}$.

**(e)** $\dfrac{2\cdot0.096}{3\times10^8}=\mathbf{6.4\times10^{-10}}$ **N**.

**(f)** $n=1.5$, $k$ grows: $\mathbf{\sin(1.5\times10^7x-3\times10^{15}t)}$.

**🔍 Does it make sense?** In (f) $\omega$ stayed and $\dfrac\omega k=2\times10^8$ m/s $=\dfrac cn$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The lighthouse at the edge of space](https://namansinghpatel.github.io/JEE-Forge/play/em-waves.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Direction.** Is $\hat E\times\hat B$ the way of the wave?
- **Ratio.** $\dfrac{E_0}{B_0}=c$ (or $v$ in matter)?
- **Peak or rms** in the intensity?
- **Black or mirror** in the pressure: factor $1$ or $2$?
- **Size.** Light pressure: micropascal. $B_0$ of light: microtesla or less.

</details>

> 🟢 **Tip:** Write the axes $x\to y\to z\to x$ as a circle on your paper. Every cross product is then one look.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $E_0=cB_0$: a tiny $B_0$ is right.
> - [ ] $\sin(kx+\omega t)$ goes to **minus** x.
> - [ ] Mean value: factor $\frac12$ with peak values.
> - [ ] Into glass: $f$ stays, $\lambda$ changes, colour stays.
> - [ ] Power $P$ and pressure: same letter in many books.
> - [ ] A charge with constant velocity does not radiate.
> - [ ] Infrared: hot bodies. Gamma: nucleus. X: electrons.
> - [ ] $E$ and $B$ in phase, not $90^\circ$ apart.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
