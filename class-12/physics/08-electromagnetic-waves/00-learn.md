# Electromagnetic Waves — Learn It Step by Step

> **Start here if the chapter is new for you.** How a changing field makes another changing field, and both run away together: radio, light and gamma rays are the same thing.
> You need only: a capacitor, the field around a wire, and what frequency and wavelength are.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [The missing current](#l1) 🎬
2. [The field inside the gap](#l2)
3. [Four laws and a swinging charge](#l3) 🎬
4. [How the wave looks](#l4) 🎬
5. [Fast, and a little slower in glass](#l5) 🎬
6. [Read the equation](#l6)
7. [The energy in the wave](#l7) 🎬
8. [Light pushes](#l8) 🎬
9. [One family, seven names](#l9) 🎬
10. [A lamp far away](#l10) 🎬
11. [Slanted light, balls and sails](#l11)
12. [In matter, and on charges](#l12)
13. [Where the energy flows](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. The missing current

![1. The missing current](./assets/learn/l1.webp)

🎬 **Moving picture.** As long as E grows, there is a magnetic field, too, just as around the wire.

![Moving picture: disp](./assets/anim/disp.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Charge flows to the left plate and away from the right one. Between them: air, no charge moves. And yet a compass needle there would feel the **same** magnetic field as beside the wire.


**🤔 Think**

1. In the wire: current $i=\frac{dq}{dt}$.
2. Between the plates: $E=\frac q{\varepsilon_0A}$ grows.
3. So $\varepsilon_0A\frac{dE}{dt}=\frac{dq}{dt}=i$: this has the unit of a current. Maxwell called it **displacement current**.
4. It makes $\vec B$ like a real current.
5. Capacitor full: $E$ stays: $i_d=0$.

**⭐ Result**

$$\boxed{i_d=\varepsilon_0\frac{d\Phi_E}{dt}=C\frac{dV}{dt}}$$

**🔍 Test it**

$q=CV$: $\frac{dq}{dt}=C\frac{dV}{dt}$. Correct.

**⚠️ A common wrong idea**

"Displacement current is a flow of charges through the air gap." Nothing flows. The field changes.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why did Maxwell **need** it?

*Answer:* One loop, two surfaces: one cuts the wire, the other goes between the plates. Both must give the same $\vec B$.

**Step 1 (easy).** $10\ \mu\mathrm{F}$, voltage grows by $50$ V each second. $i_d$?

*Answer:* $\mathbf{0.5}$ **mA**.

**Step 2 (medium).** $V=V_0\sin\omega t$ on $C$: largest $i_d$?

*Answer:* $\mathbf{\omega CV_0}$.

**Step 3 (hard).** Plates of $0.05\text{ m}^2$, $i=0.885$ A: $\frac{dE}{dt}$?

*Answer:* $\frac i{\varepsilon_0A}=\mathbf{2.0\times10^{12}}$ **V/(m s)**.

</details>

🎯 **More of this kind:** [A7](./02-solved-numericals.md#a7--while-it-is-charged) · [B1](./02-solved-numericals.md#b1--between-the-plates) · [B2](./02-solved-numericals.md#b2--from-the-field) · [M13](./02-solved-numericals.md#m13--charging-over-a-resistor) · [P1](./03-practice.md#p1--fully-charged) · [P2](./03-practice.md#p2--unit) · [P16](./03-practice.md#p16--voltage-rate)

---

<a id="l2"></a>
## 2. The field inside the gap

![2. The field inside the gap](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Inside a thick wire only the current **within** your circle counts. Between the plates it is the same: only the part of the changing field within your circle.


**🤔 Think**

1. $\oint\vec B\cdot d\vec l=\mu_0(i+i_d)$.
2. Circle with $r\lt R$: part $\frac{r^2}{R^2}$ of $i_d$: $B\cdot2\pi r=\mu_0i\frac{r^2}{R^2}$.
3. So $B$ grows with $r$, is $0$ on the axis and largest at the rim.
4. Outside: like a long wire.
5. On AC: use peak values for the largest $B$.

**⭐ Result**

$$\boxed{B_{in}=\frac{\mu_0i\thinspace r}{2\pi R^2},\qquad B_{out}=\frac{\mu_0i}{2\pi r}}$$

**🔍 Test it**

$r=R$: both give $\frac{\mu_0i}{2\pi R}$. Correct.

**⚠️ A common wrong idea**

Using all of $i_d$ for a small circle.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which two distances have the same $B$?

*Answer:* $r$ inside and $\frac{R^2}r$ outside.

**Step 1 (easy).** Largest $B$ for $R=5$ cm, $i=1$ A?

*Answer:* At the rim: $\mathbf{4\times10^{-6}}$ **T**.

**Step 2 (medium).** $B$ at half the radius, compared with the rim?

*Answer:* **half**.

**Step 3 (hard).** Square plates, side $a$. $i_d$ through a square of side $\frac a2$ in the middle?

*Answer:* $\mathbf{\frac i4}$.

</details>

🎯 **More of this kind:** [A14](./02-solved-numericals.md#a14--a-part-of-it) · [M1](./02-solved-numericals.md#m1--field-between-the-plates) · [M2](./02-solved-numericals.md#m2--on-ac) · [P3](./03-practice.md#p3--on-the-axis) · [P17](./03-practice.md#p17--outside)

---

<a id="l3"></a>
## 3. Four laws and a swinging charge

![3. Four laws and a swinging charge](./assets/learn/l3.webp)

🎬 **Moving picture.** The charge swings. The news runs outwards with c.

![Moving picture: antenna](./assets/anim/antenna.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Shake one end of a long rope: a wave runs away. Shake a **charge**: its field lines shake, and the shaking runs away with the speed of light.


**🤔 Think**

1. Charges make $\vec E$. Currents make $\vec B$.
2. Changing $\vec B$ makes $\vec E$ (Faraday). Changing $\vec E$ makes $\vec B$ (Maxwell).
3. So one can feed the other, far away from every charge: a **wave**.
4. Source: an accelerated charge. Best: one that oscillates. Its frequency is the frequency of the wave.
5. No magnetic single poles: $\oint\vec B\cdot d\vec A=0$.

**⭐ Result**

$$\boxed{\text{at rest: }\vec E\quad\text{constant velocity: }\vec E,\vec B\quad\text{accelerated: wave}}$$

**🔍 Test it**

Hertz made such waves in 1887 with sparks, and found the speed of light. Correct.

**⚠️ A common wrong idea**

"Every moving charge sends out waves." Only an **accelerated** one.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** An electron runs on a circle with constant speed. Does it radiate?

*Answer:* Yes: on a circle it is accelerated.

**Step 1 (easy).** An LC circuit has $L=1.0\ \mu\mathrm{H}$, $C=1.0$ pF. Frequency of its wave?

*Answer:* $\frac1{2\pi\sqrt{LC}}=\mathbf{1.6\times10^8}$ **Hz**.

**Step 2 (medium).** Which law has the $\varepsilon_0\frac{d\Phi_E}{dt}$?

*Answer:* **Ampère–Maxwell.**

**Step 3 (hard).** What would change in the four laws if single magnetic poles were found?

*Answer:* $\oint\vec B\cdot d\vec A$ **would not be zero any more** (and Faraday's law would get a pole current).

</details>

🎯 **More of this kind:** [P4](./03-practice.md#p4--no-single-poles) · [P18](./03-practice.md#p18--symmetry) · [P19](./03-practice.md#p19--who-radiates)

---

<a id="l4"></a>
## 4. How the wave looks

![4. How the wave looks](./assets/learn/l4.webp)

🎬 **Moving picture.** Red up and down, blue to you and away: always together.

![Moving picture: wave](./assets/anim/wave.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two rope waves on one line: one swings up and down, one to you and away. They grow together, go through zero together, and run together.


**🤔 Think**

1. $\vec E\perp\vec B$, both across the direction: **transverse**. So light can be polarised.
2. **In phase.** No quarter period between them.
3. Fingers from $\vec E$ to $\vec B$: the thumb shows the direction.
4. Need $\vec B$? $\hat B=\hat c\times\hat E$.
5. Size: $B_0=\frac{E_0}c$: tiny number, but the same energy.

**⭐ Result**

$$\boxed{E_0=cB_0,\qquad\hat E\times\hat B=\hat c}$$

**🔍 Test it**

$\vec E$ along $y$, $\vec B$ along $z$: $\hat j\times\hat k=\hat i$: to $+x$. Correct.

**⚠️ A common wrong idea**

"When $E$ is largest, $B$ is zero." That is an LC circuit, not a wave.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** At a point and a moment $\vec E=0$. What is $\vec B$ there?

*Answer:* Also $0$.

**Step 1 (easy).** Wave to $+y$, $\vec B$ along $+z$. $\vec E$?

*Answer:* $\hat E=\hat B\times\hat c=\hat k\times\hat j$: $\mathbf{-x}$.

**Step 2 (medium).** $B_0=2\times10^{-8}$ T: $E_0$?

*Answer:* $\mathbf6$ **V/m**.

**Step 3 (hard).** $\vec E=E_0\hat k\cos(kx+\omega t)$: $\vec B$?

*Answer:* To $-x$: $-\hat i\times\hat k=\hat j$: $\mathbf{\frac{E_0}c\hat j\cos(kx+\omega t)}$.

</details>

🎯 **More of this kind:** [A8](./02-solved-numericals.md#a8--slanted-e) · [A9](./02-solved-numericals.md#a9--speed-of-light-in-the-kitchen) · [B5](./02-solved-numericals.md#b5--e-from-b) · [B6](./02-solved-numericals.md#b6--size-and-direction-of-b) · [M5](./02-solved-numericals.md#m5--everything-from-e) · [P5](./03-practice.md#p5--angle) · [P6](./03-practice.md#p6--direction) · [P20](./03-practice.md#p20--b-vector)

---

<a id="l5"></a>
## 5. Fast, and a little slower in glass

![5. Fast, and a little slower in glass](./assets/learn/l5.webp)

🎬 **Moving picture.** In the glass the waves are closer together.

![Moving picture: medium](./assets/anim/medium.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Cars leave a motorway for a village road. Each second as many cars go in as come out, but they are slower and **closer together**. So is light in glass.


**🤔 Think**

1. Vacuum: $c=\frac1{\sqrt{\mu_0\varepsilon_0}}$, for **all** waves.
2. Matter: $v=\frac1{\sqrt{\mu\varepsilon}}=\frac cn$, $n=\sqrt{\mu_r\varepsilon_r}$.
3. The frequency is made by the source: it stays.
4. $\lambda=\frac vf$: smaller by $n$.
5. In matter $\frac{E_0}{B_0}=v$, not $c$.

**⭐ Result**

$$\boxed{v=\frac cn,\quad\lambda=\frac{\lambda_0}n,\quad f=f_0}$$

**🔍 Test it**

$\frac1{\sqrt{4\pi\times10^{-7}\cdot8.85\times10^{-12}}}=3.0\times10^8$. Correct.

**⚠️ A common wrong idea**

"$n=\mu_r$" (coaching notes). $\mu_r$ is the permeability; for glass it is $1$, and $n=\sqrt{\varepsilon_r}$.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Water has $\varepsilon_r=80$ for slow fields. Why is $n$ for light only $1.33$?

*Answer:* Light is too fast for the water molecules to turn: at that frequency $\varepsilon_r$ is only $1.77$.

**Step 1 (easy).** $\lambda$ of a $100$ MHz radio station?

*Answer:* $\mathbf3$ **m**.

**Step 2 (medium).** How long needs light through $30$ cm of glass ($n=1.5$)?

*Answer:* $\mathbf{1.5}$ **ns**.

**Step 3 (hard).** How many wavelengths of $600$ nm light (vacuum) fit into $1.0$ mm of glass, $n=1.5$?

*Answer:* $\frac{10^{-3}}{400\times10^{-9}}=\mathbf{2500}$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--wavelength) · [B4](./02-solved-numericals.md#b4--a-radio-band) · [B7](./02-solved-numericals.md#b7--into-glass) · [B8](./02-solved-numericals.md#b8--from-epsilon) · [M10](./02-solved-numericals.md#m10--under-water) · [M12](./02-solved-numericals.md#m12--over-the-satellite) · [M6](./02-solved-numericals.md#m6--which-medium) · [P21](./03-practice.md#p21--n-from-the-wave) · [P22](./03-practice.md#p22--magnetic-too) · [P7](./03-practice.md#p7--vacuum) · [P8](./03-practice.md#p8--into-water)

---

<a id="l6"></a>
## 6. Read the equation

![6. Read the equation](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

One line of symbols tells you six things: size, place, direction, wavelength, frequency, speed.


**🤔 Think**

1. In front: peak value and the direction of the **field**.
2. In the bracket: the letter ($x$, $y$, $z$) is the line of the **wave**.
3. Signs of $kx$ and $\omega t$ different: to plus. Equal: to minus.
4. $\lambda=\frac{2\pi}k$, $f=\frac\omega{2\pi}$, $v=\frac\omega k$.
5. If $v\lt c$: matter, $n=\frac{ck}\omega$.

**⭐ Result**

$$\boxed{E_y=E_0\sin(kx-\omega t):\ \text{field along }y,\ \text{wave to }+x}$$

**🔍 Test it**

Crest: $kx-\omega t=\frac\pi2$: $x$ grows with $t$. Correct.

**⚠️ A common wrong idea**

"$E_y$, so the wave goes along $y$."

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $E_x=5\sin(kx-\omega t)$: what is wrong?

*Answer:* Field along the direction of the wave: not transverse. Impossible for light in vacuum.

**Step 1 (easy).** $k=1.0\times10^7\text{ m}^{-1}$: $\lambda$?

*Answer:* $\mathbf{628}$ **nm**.

**Step 2 (medium).** $E_z=30\cos(6\pi\times10^8t-2\pi y)$: $\lambda$, direction, $B_0$?

*Answer:* $\mathbf1$ **m,** $\mathbf{+y}$**,** $\mathbf{10^{-7}}$ **T**.

**Step 3 (hard).** $E_y=E_0\sin(1.2\times10^7x-2.4\times10^{15}t)$: $n$?

*Answer:* $v=2\times10^8$: $\mathbf{1.5}$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--read-it) · [P23](./03-practice.md#p23--from-the-bracket) · [P24](./03-practice.md#p24--frequency) · [P9](./03-practice.md#p9--speed-from-numbers)

---

<a id="l7"></a>
## 7. The energy in the wave

![7. The energy in the wave](./assets/learn/l7.webp)

🎬 **Moving picture.** Red and blue energy are always equal. Their mean is half of the largest value.

![Moving picture: energy](./assets/anim/energy.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The Sun warms your face from $150$ million km away. The warmth came through empty space, in $\vec E$ and $\vec B$.


**🤔 Think**

1. Electric energy density $\frac12\varepsilon_0E^2$, magnetic $\frac{B^2}{2\mu_0}$. With $E=cB$ they are equal.
2. Together at a moment: $\varepsilon_0E^2$.
3. Mean of $\sin^2$ is $\frac12$: $\bar u=\frac12\varepsilon_0E_0^2$.
4. In one second a box of length $c$ passes: $I=\bar uc$.
5. $I\propto E_0^2$.

**⭐ Result**

$$\boxed{I=\frac12\varepsilon_0cE_0^2=\frac{cB_0^2}{2\mu_0}}$$

**🔍 Test it**

Unit: $\frac{\text J}{\text m^3}\cdot\frac{\text m}{\text s}=\frac{\text W}{\text m^2}$. Correct.

**⚠️ A common wrong idea**

"Average energy density $=\varepsilon_0E_0^2$" (coaching notes). That is the largest value; the mean is half.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $B_0$ is $3\times10^8$ times smaller than $E_0$. Why is the magnetic energy not smaller?

*Answer:* $\frac1{2\mu_0}$ is a large number, $\frac{\varepsilon_0}2$ a tiny one. They fit exactly.

**Step 1 (easy).** $E_0=100$ V/m: $I$?

*Answer:* $\mathbf{13.3\text{ W/m}^2}$.

**Step 2 (medium).** $I=1\text{ W/m}^2$: $E_0$?

*Answer:* $\mathbf{27}$ **V/m**.

**Step 3 (hard).** Two waves of the same power per area, one of radio, one of light. Which has the larger $E_0$?

*Answer:* **Equal:** $I$ depends only on $E_0$, not on $f$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--energy-density) · [B9](./02-solved-numericals.md#b9--intensity) · [M11](./02-solved-numericals.md#m11--energy-in-a-beam) · [M7](./02-solved-numericals.md#m7--laser) · [P10](./03-practice.md#p10--shares) · [P25](./03-practice.md#p25--twice-e) · [P26](./03-practice.md#p26--peak-and-rms)

---

<a id="l8"></a>
## 8. Light pushes

![8. Light pushes](./assets/learn/l8.webp)

🎬 **Moving picture.** Caught once, thrown back twice.

![Moving picture: press](./assets/anim/press.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Catch a ball: you feel a push. Throw it back at once: twice the push. Light does the same, only very gently. The tail of a comet points away from the Sun.


**🤔 Think**

1. Energy $U$ carries momentum $\frac Uc$.
2. Black: all taken: $\frac Uc$. Mirror: turned round: $\frac{2U}c$.
3. Per second and per area: pressure $\frac Ic$ or $\frac{2I}c$.
4. Force $=\frac Pc$ or $\frac{2P}c$: the area falls out.

**⭐ Result**

$$\boxed{p_{black}=\frac Ic,\qquad p_{mirror}=\frac{2I}c}$$

**🔍 Test it**

Sunlight $1400\text{ W/m}^2$: $5\times10^{-6}$ Pa: twenty thousand million times less than air pressure. Correct.

**⚠️ A common wrong idea**

"A black plate feels more push because it takes the light in." It feels **half**.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A plate, black on one side, silver on the other, light from both sides equally. Which way is it pushed?

*Answer:* Away from the silver side's light: the mirror side feels the larger push.

**Step 1 (easy).** $3$ W laser on a black spot: force?

*Answer:* $\mathbf{10^{-8}}$ **N**.

**Step 2 (medium).** Momentum of a light flash of $30$ J?

*Answer:* $\mathbf{10^{-7}}$ **kg m/s**.

**Step 3 (hard).** Which laser power could hold a mirror of $1$ mg from below? ($g=10$)

*Answer:* $\frac{2P}c=10^{-5}$: $\mathbf{1.5}$ **kW**.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--light-pressure) · [M4](./02-solved-numericals.md#m4--half-an-hour-of-light) · [M9](./02-solved-numericals.md#m9--spotlight) · [P11](./03-practice.md#p11--black-or-bright) · [P27](./03-practice.md#p27--force-of-a-lamp)

---

<a id="l9"></a>
## 9. One family, seven names

![9. One family, seven names](./assets/learn/l9.webp)

🎬 **Moving picture.** The slider runs from the radio to the nucleus.

![Moving picture: spectrum](./assets/anim/spectrum.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Your eye sees one octave of a piano that is $60$ octaves long. All the other keys are the same music: only longer or shorter waves.


**🤔 Think**

1. Long to short: **R**adio, **M**icro, **I**nfrared, **V**isible, **U**V, **X**, **G**amma.
2. Short wave: high $f$, strong photon: $E=\frac{1240}{\lambda(\text{nm})}$ eV.
3. The **source** has about the size of the wavelength: antenna (m), molecule, atom, nucleus.
4. Danger starts with the UV: photons of some eV break molecules.
5. Uses: radar and oven (micro), remote control (infrared), germs (UV), bones (X), tumours (gamma).

**⭐ Result**

$$\boxed{E_{photon}=hf=\frac{hc}\lambda,\qquad hc=1240\text{ eV nm}}$$

**🔍 Test it**

Red $700$ nm: $1.8$ eV. Violet $400$ nm: $3.1$ eV. Correct.

**⚠️ A common wrong idea**

"X-rays come from the nucleus." They come from **electrons**; gamma rays from the nucleus.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A strong radio transmitter and a weak UV lamp: which can give you sunburn?

*Answer:* The UV lamp. One radio photon is far too weak, however many come.

**Step 1 (easy).** Photon energy at $\lambda=1240$ nm, and the band?

*Answer:* $\mathbf1$ **eV, infrared.**

**Step 2 (medium).** Order by photon energy: green light, X, FM radio, microwaves.

*Answer:* **FM radio, microwaves, green, X.**

**Step 3 (hard).** Why can one not see an atom with visible light?

*Answer:* The atom ($0.1$ nm) is **much smaller than the wavelength** ($500$ nm).

</details>

🎯 **More of this kind:** [A11](./02-solved-numericals.md#a11--match) · [A15](./02-solved-numericals.md#a15--radio-photons) · [B12](./02-solved-numericals.md#b12--in-order) · [B13](./02-solved-numericals.md#b13--photon) · [B15](./02-solved-numericals.md#b15--who-does-what) · [M14](./02-solved-numericals.md#m14--you-shine) · [M8](./02-solved-numericals.md#m8--count-photons) · [P12](./03-practice.md#p12--longest) · [P13](./03-practice.md#p13--photon-energy) · [P14](./03-practice.md#p14--warm) · [P15](./03-practice.md#p15--layer) · [P28](./03-practice.md#p28--which-band) · [P29](./03-practice.md#p29--smallest-wavelength) · [P30](./03-practice.md#p30--greenhouse)

---

<a id="l10"></a>
## 10. A lamp far away

![10. A lamp far away](./assets/learn/l10.webp)

🎬 **Moving picture.** The same power on a bigger and bigger ball.

![Moving picture: ball](./assets/anim/ball.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Butter for one slice of bread, for four slices, for nine. The same butter, thinner and thinner. So does light on its way.


**🤔 Think**

1. Power $P$ in all directions: area $4\pi r^2$: $I=\frac P{4\pi r^2}$.
2. Put $\frac12\varepsilon_0cE_0^2=\frac P{4\pi r^2}$.
3. With $\frac1{4\pi\varepsilon_0}=9\times10^9$: $E_0^2=\frac{60P}{r^2}$.
4. So $E_0\propto\frac1r$, $I\propto\frac1{r^2}$.
5. Only $5\%$ of a bulb is light? Then take $5\%$ of $P$.
6. A laser does not spread like this: $I=\frac PA$.

**⭐ Result**

$$\boxed{E_0=\frac{\sqrt{60P}}r}$$

**🔍 Test it**

$2\cdot9\times10^9\cdot\frac1{3\times10^8}=60$. Correct.

**⚠️ A common wrong idea**

Taking $\pi r^2$ in place of $4\pi r^2$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why can we hear a space probe with only $20$ W from the edge of the solar system?

*Answer:* Its dish sends in **one** direction, and huge dishes on Earth collect.

**Step 1 (easy).** $I$ at $2$ m from a lamp with $50$ W of light?

*Answer:* $\mathbf{1.0\text{ W/m}^2}$.

**Step 2 (medium).** $E_0$ at $10$ m from a phone mast of $240$ W (all directions)?

*Answer:* $\mathbf{12}$ **V/m**.

**Step 3 (hard).** At which distance does a $100$ W source give the field $E_0=1$ V/m?

*Answer:* $\mathbf{77}$ **m**.

</details>

🎯 **More of this kind:** [A13](./02-solved-numericals.md#a13--two-antennas) · [M15](./02-solved-numericals.md#m15--power-of-the-sun) · [M3](./02-solved-numericals.md#m3--a-lamp) · [P31](./03-practice.md#p31--farther) · [P32](./03-practice.md#p32--field-of-a-bulb) · [P33](./03-practice.md#p33--power-of-a-star)

---

<a id="l11"></a>
## 11. Slanted light, balls and sails

![11. Slanted light, balls and sails](./assets/learn/l11.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A sail of thin foil, as large as a football field, without fuel: sunlight pushes it day and night. After months it is faster than a rocket.


**🤔 Think**

1. Reflects the part $\rho$: $(1-\rho)$ gives $1$, $\rho$ gives $2$: $(1+\rho)\frac Ic$.
2. Slanted mirror: less light on each piece ($\cos\theta$), and only the normal part of the momentum turns ($\cos\theta$): $\cos^2\theta$.
3. A ball, black: shadow area $\pi R^2$ times $\frac Ic$.
4. A ball, mirror: front pushes more, sides less: together the **same**.
5. Dust near the Sun: light and gravity both fall with $\frac1{r^2}$: only the size of the grain decides.

**⭐ Result**

$$\boxed{F_{ball}=\frac Ic\thinspace \pi R^2\quad\text{black or mirror}}$$

**🔍 Test it**

$\rho=1$: $\frac{2I}c$; $\rho=0$: $\frac Ic$. Correct.

**⚠️ A common wrong idea**

Taking the surface $4\pi R^2$ of the ball.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why are tiny grains pushed away and large stones not?

*Answer:* Push $\propto R^2$, weight $\propto R^3$.

**Step 1 (easy).** $75\%$ reflected: pressure?

*Answer:* $\mathbf{1.75\frac Ic}$.

**Step 2 (medium).** Mirror at $30^\circ$ to the normal of the light: factor?

*Answer:* $\mathbf{0.75}$.

**Step 3 (hard).** A mirror sail holds $1\text{ g/m}^2$. Acceleration at $I=1400\text{ W/m}^2$?

*Answer:* $\frac{9.3\times10^{-6}}{10^{-3}}=\mathbf{9.3\times10^{-3}\text{ m/s}^2}$.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--floating-dust) · [A3](./02-solved-numericals.md#a3--half-a-mirror) · [A4](./02-solved-numericals.md#a4--slanted-mirror) · [A5](./02-solved-numericals.md#a5--ball-in-the-light) · [A6](./02-solved-numericals.md#a6--solar-sail) · [P36](./03-practice.md#p36--third) · [P37](./03-practice.md#p37--flat) · [P38](./03-practice.md#p38--two-balls) · [P39](./03-practice.md#p39--push-on-the-earth)

---

<a id="l12"></a>
## 12. In matter, and on charges

![12. In matter, and on charges](./assets/learn/l12.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A light wave meets an electron. $\vec E$ shakes it strongly up and down. $\vec B$ only gives a tiny push forward, because the electron is slow.


**🤔 Think**

1. $F_E=qE$; $F_B=qvB=qE\frac vc$.
2. So for slow charges only $\vec E$ counts. That is why "light vector" means $\vec E$.
3. In glass: $B_0=\frac{nE_0}c$: the magnetic field is larger.
4. $I=\frac12n\varepsilon_0cE_0^2$: the same $E_0$ carries more power.
5. Light goes into glass: power passes on, $E_0$ gets **smaller**.

**⭐ Result**

$$\boxed{\frac{F_B}{F_E}=\frac vc,\qquad I=\frac12n\varepsilon_0cE_0^2}$$

**🔍 Test it**

$n=1$: the old formula. Correct.

**⚠️ A common wrong idea**

"Equal energies, so equal forces."

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does the electron in the light wave drift forward?

*Answer:* $\vec v\times\vec B$ points forward in both halves of the swing.

**Step 1 (easy).** Electron with $0.02c$ across $\vec B$: $\frac{F_E}{F_B}$?

*Answer:* $\mathbf{50}$.

**Step 2 (medium).** $E_0=200$ V/m in water ($n=\frac43$): $B_0$?

*Answer:* $\mathbf{8.9\times10^{-7}}$ **T**.

**Step 3 (hard).** All light passes from vacuum into $n=4$ (with a coating). $\frac{E_0'}{E_0}$?

*Answer:* $\frac1{\sqrt4}=\mathbf{\frac12}$.

</details>

🎯 **More of this kind:** [A10](./02-solved-numericals.md#a10--weaker-or-stronger) · [A2](./02-solved-numericals.md#a2--electric-and-magnetic-push) · [P34](./03-practice.md#p34--small-force) · [P35](./03-practice.md#p35--at-rest) · [P40](./03-practice.md#p40--in-glass) · [P41](./03-practice.md#p41--same-e)

---

<a id="l13"></a>
## 13. Where the energy flows

![13. Where the energy flows](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Which way does the energy take from the battery to the lamp? Not inside the wire: through the **space around it**, and then from the side into the lamp wire.


**🤔 Think**

1. $\vec S=\frac{\vec E\times\vec B}{\mu_0}$: power per area, with direction.
2. In a wave: along the wave; its mean is $I=\frac{E_0B_0}{2\mu_0}$.
3. At a wire with resistance: $\vec E$ along it, $\vec B$ round it: $\vec S$ points **into** it.
4. Count: $S\cdot2\pi rl=\frac{EB}{\mu_0}2\pi rl=El\cdot i=Vi$: exactly the heat.
5. A capacitor being charged: energy comes in from the rim.

**⭐ Result**

$$\boxed{\vec S=\frac1{\mu_0}\vec E\times\vec B}$$

**🔍 Test it**

Wave: $\frac{E\cdot\frac Ec}{\mu_0}=\varepsilon_0cE^2$: at a moment twice the mean. Correct.

**⚠️ A common wrong idea**

"The electrons carry the energy like water in a pipe." They crawl with less than $1$ mm/s.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A perfect wire has $\vec E=0$ inside. Where is $\vec S$ there?

*Answer:* Zero. All energy runs outside.

**Step 1 (easy).** $E_0=300$ V/m, $B_0=10^{-6}$ T: mean $S$?

*Answer:* $\frac{E_0B_0}{2\mu_0}=\mathbf{119\text{ W/m}^2}$.

**Step 2 (medium).** $\vec E$ to the north, $\vec B$ to the east (flat ground). Energy flow?

*Answer:* north $\times$ east = **down**.

**Step 3 (hard).** Capacitor plates (radius $R$, distance $d$) with field $E$ growing: power that comes through the rim?

*Answer:* $\frac E{\mu_0}\cdot\frac{\mu_0i}{2\pi R}\cdot2\pi Rd=\mathbf{Ed\cdot i=Vi}$.

</details>

🎯 **More of this kind:** [A12](./02-solved-numericals.md#a12--heat-of-a-wire) · [P42](./03-practice.md#p42--flow) · [P43](./03-practice.md#p43--numbers) · [P44](./03-practice.md#p44--resistance-of-space) · [P45](./03-practice.md#p45--around-a-battery-wire)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
