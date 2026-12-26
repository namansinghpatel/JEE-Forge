# Electromagnetic Waves — IIT-JEE Zone

> **13 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (3), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) From the magnetic to the electric field · [JM2](#jm2) Who carries more energy? · [JM3](#jm3) Index from the equation · [JM4](#jm4) Two constants of a medium · [JM5](#jm5) Which way does it go? · [JM6](#jm6) Size and direction of the electric field · [JM7](#jm7) Intensity of a wave · [JM8](#jm8) Lamp in front of a mirror · [JM9](#jm9) From force to area · [JM10](#jm10) Light inside a mirrored bowl

**🟥 JEE Advanced** — [JA1](#ja1) A light pulse gives a push · [JA2](#ja2) A slanted wave · [JA3](#ja3) A wave in a dielectric

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

## 🔎 Main or Advanced?

![How the two exams ask](./assets/iit-jee/jguide.webp)

![Read the words, write the equations](./assets/iit-jee/jwalls.webp)

<details><summary>📝 Text version (copy / search)</summary>

| | JEE Main | JEE Advanced |
|---|---|---|
| Ideas in one question | one, at most two | two to four, one after the other |
| Typical start | "The ratio is ...", "The value is ..." | a situation: read it like a short story |
| Answer | one of four, or a number | one **or more** correct, a number, a paragraph, matching lists |
| Wrong options | made from one typical slip | every statement is a small question of its own |
| What decides | speed and formulas by heart | reading: what is constant, what is conserved, what is equal to what |
| Your time | 1 to 2 minutes | 3 to 6 minutes |

| The question says | You write |
|---|---|
| number before $t$ | $\omega$ |
| number before $x$ | $k$, speed $\frac\omega k$ |
| $kx-\omega t$, $kx+\omega t$ | forwards, backwards |
| direction | $\vec E\times\vec B$ |
| in vacuum / in a medium | $E=cB$ / $E=vB$ |
| intensity | $\frac12\varepsilon_0cE_0^2$ |
| absorbed / reflected | pressure $\frac Ic$ / $\frac{2I}c$ |
| source in all directions | $I=\frac P{4\pi r^2}$ |

Read the equation like a sentence: **amplitude, direction of the field, $k$, $\omega$, sign.** Then size and direction in two separate steps.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · From the magnetic to the electric field

`JEE Main 2023 · 10 April, Shift 2` · single correct · ★☆☆

![JM1 From the magnetic to the electric field](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

In an electromagnetic wave in vacuum the magnetic field has the amplitude $6.0\times10^{-7}$ T. The largest value of the electric field is

- **(A)** $6.0\times10^{-7}$ V/m
- **(B)** $5\times10^{14}$ V/m
- **(C)** $180$ V/m
- **(D)** $2\times10^{15}$ V/m

**What it tests:** One factor: $c$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Both fields of a wave rise and fall together. Their sizes always have the same ratio: the speed of light.

**2. What do the words tell me?**

- amplitude → largest value $B_0$
- vacuum → speed $c$

**3. What do I want, and what is equal to what?**

- I want: $E_0$.
- **My strategy:** **Multiply by $c$.**

**4. Which concept, and why?**

- $E_0=cB_0$: In every electromagnetic wave in vacuum. In a medium: $E_0=vB_0$.

📖 **Not clear yet? Read:** [Lesson 4: How the wave looks](./00-learn.md#4-how-the-wave-looks)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Multiply by $c$.**

**Step 1.** Field:

$$E_0=\underbrace{3\times10^8}_{\text{c}}\cdot\underbrace{6.0\times10^{-7}}_{\text{magnetic field}}=180\ \mathrm{V/m}$$

**✅ Answer.** (C) $180$ V/m

**🔍 Does it make sense?** The electric number is much larger than the magnetic one ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing by $c$: $2\times10^{-15}$.
- **Remember:** $E$ large, $B$ small: factor $3\times10^8$.

</details>

---

<a id="jm2"></a>
### JM2 · Who carries more energy?

`JEE Main 2023 · 6 April, Shift 1` · single correct · ★☆☆

![JM2 Who carries more energy?](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

For a plane wave with $E=E_0\sin(\omega t-kx)$ and $B=B_0\sin(\omega t-kx)$ the ratio of the average electric to the average magnetic energy density is

- **(A)** $1$
- **(B)** $4$
- **(C)** $2$
- **(D)** $\dfrac12$

**What it tests:** Fair sharing.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** The magnetic field looks tiny. But its energy is divided by the very small $\mu_0$. In the end both carry the same.

**2. What do the words tell me?**

- energy density → electric $\frac12\varepsilon_0E^2$, magnetic $\frac{B^2}{2\mu_0}$
- average → the same factor $\frac12$ for both

**3. What do I want, and what is equal to what?**

- I want: The ratio.
- **My strategy:** **Replace $E_0$ by $cB_0$ and use $c^2=\frac1{\varepsilon_0\mu_0}$.**

**4. Which concept, and why?**

- $E_0=cB_0$: In every electromagnetic wave in vacuum. In a medium: $E_0=vB_0$.
- $c=\dfrac1{\sqrt{\varepsilon_0\mu_0}}$: Speed of light from the two constants.

📖 **Not clear yet? Read:** [Lesson 7: The energy in the wave](./00-learn.md#7-the-energy-in-the-wave)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Replace $E_0$ by $cB_0$ and use $c^2=\frac1{\varepsilon_0\mu_0}$.**

**Step 1.** Ratio:

$$\dfrac{\underbrace{\frac12\varepsilon_0c^2B_0^2}_{\text{electric}}}{\underbrace{\frac1{2\mu_0}B_0^2}_{\text{magnetic}}}=\varepsilon_0\mu_0c^2=1$$

**✅ Answer.** (A) $1$

**🔍 Does it make sense?** Holds at every moment and at every place of the wave ✓.

**🩺 Postmortem**

- **Where students slip:** Thinking that the large number of $E$ means more energy.
- **Remember:** Half electric, half magnetic.

</details>

---

<a id="jm3"></a>
### JM3 · Index from the equation

`JEE Main 2026 · 28 January, Shift 1` · single correct · ★☆☆

![JM3 Index from the equation](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

In a medium a wave has $E=25\sin(2.0\times10^{15}t-10^7x)$ in SI units. The refractive index of the medium is

- **(A)** $2$
- **(B)** $1.2$
- **(C)** $1.5$
- **(D)** $1.7$

**What it tests:** Read two numbers.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The number before $t$ tells how fast it swings. The number before $x$ tells how dense the wave lies in space. Together they give the speed.

**2. What do the words tell me?**

- before $t$ → $\omega=2.0\times10^{15}$
- before $x$ → $k=10^7$
- index → $\frac cv$

**3. What do I want, and what is equal to what?**

- I want: $n$.
- **My strategy:** **Speed from $\frac\omega k$, then compare with $c$.**

**4. Which concept, and why?**

- $v=\dfrac\omega k$, $\ n=\dfrac cv$: Read $\omega$ (before $t$) and $k$ (before $x$) from the equation.

📖 **Not clear yet? Read:** [Lesson 5: Fast, and a little slower in glass](./00-learn.md#5-fast-and-a-little-slower-in-glass) · [Lesson 6: Read the equation](./00-learn.md#6-read-the-equation)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Speed from $\frac\omega k$, then compare with $c$.**

**Step 1.** Index:

$$n=\dfrac{\underbrace{3\times10^8}_{\text{vacuum}}}{\underbrace{2\times10^{15}/10^7}_{\text{medium}}}=\dfrac{3\times10^8}{2\times10^8}=1.5$$

**✅ Answer.** (C) $1.5$

**🔍 Does it make sense?** Typical for glass ✓.

**🩺 Postmortem**

- **Where students slip:** Turning it round: $0.67$. An index below $1$ is not possible here.
- **Remember:** $v=\frac\omega k$.

</details>

---

<a id="jm4"></a>
### JM4 · Two constants of a medium

`JEE Main 2024 · 6 April, Shift 1` · single correct · ★☆☆

![JM4 Two constants of a medium](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

In a medium electromagnetic waves have the speed $1.5\times10^8$ m/s. The relative permeability is $2.0$. The relative permittivity is

- **(A)** $4$
- **(B)** $1$
- **(C)** $2$
- **(D)** $5$

**What it tests:** Half the speed, four times the product.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The speed depends on both constants of the medium, the magnetic and the electric one.

**2. What do the words tell me?**

- $1.5\times10^8$ → $n=2$
- relative permeability → $\mu_r=2$
- relative permittivity → $\varepsilon_r$

**3. What do I want, and what is equal to what?**

- I want: $\varepsilon_r$.
- **My strategy:** **$n^2$ = product of both constants.**

**4. Which concept, and why?**

- $n=\sqrt{\varepsilon_r\mu_r}$: From $v=\frac1{\sqrt{\varepsilon\mu}}$.

📖 **Not clear yet? Read:** [Lesson 5: Fast, and a little slower in glass](./00-learn.md#5-fast-and-a-little-slower-in-glass)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **$n^2$ = product of both constants.**

**Step 1.** Product:

$$\underbrace{2^2}_{\text{index squared}}=\underbrace{\varepsilon_r}_{\text{wanted}}\cdot\underbrace{2.0}_{\text{magnetic}}\quad\Rightarrow\quad\varepsilon_r=2$$

**✅ Answer.** (C) $2$

**🔍 Does it make sense?** $\sqrt{2\cdot2}=2$ ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $\mu_r$: $4$, option (A).
- **Remember:** $n=\sqrt{\varepsilon_r}$ holds only without magnetism.

</details>

---

<a id="jm5"></a>
### JM5 · Which way does it go?

`JEE Main 2023 · 13 April, Shift 2` · single correct · ★☆☆

![JM5 Which way does it go?](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

At one place and moment the electric field of a wave points along $-z$ and the magnetic field along $+x$. The wave moves

- **(A)** at $45^\circ$ to the positive $y$ axis
- **(B)** along the positive $y$ axis
- **(C)** along the negative $y$ axis
- **(D)** along the positive $z$ axis

**What it tests:** Three directions, one hand.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** Electric field, magnetic field and direction of travel are always at right angles to each other. The right hand gives the order.

**2. What do the words tell me?**

- electric field → $-\hat k$
- magnetic field → $+\hat i$
- moves → $\vec E\times\vec B$

**3. What do I want, and what is equal to what?**

- I want: The direction.
- **My strategy:** **Cross product, first $E$, then $B$.**

**4. Which concept, and why?**

- $\vec E\times\vec B$ points forward: Right hand: fingers from $\vec E$ to $\vec B$, the thumb shows the way of the wave.

📖 **Not clear yet? Read:** [Lesson 4: How the wave looks](./00-learn.md#4-how-the-wave-looks)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Cross product, first $E$, then $B$.**

**Step 1.** Direction:

$$\underbrace{(-\hat k)}_{\text{electric}}\times\underbrace{\hat i}_{\text{magnetic}}=-(\hat k\times\hat i)=-\hat j$$

**✅ Answer.** (C) negative $y$ axis

**🔍 Does it make sense?** $\hat k\times\hat i=\hat j$ (in the order $x,y,z,x,\dots$) ✓.

**🩺 Postmortem**

- **Where students slip:** Swapping $E$ and $B$: this gives $+y$, option (B).
- **Remember:** Always first $E$.

</details>

---

<a id="jm6"></a>
### JM6 · Size and direction of the electric field

`JEE Main 2026 · 2 April, Shift 2` · single correct · ★★☆

![JM6 Size and direction of the electric field](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

A wave moves in vacuum along $+x$. At one point $\vec B=2\times10^{-7}\thinspace \hat j$ T. The electric field there (in V/m) is

- **(A)** $60\thinspace \hat k$
- **(B)** $-60\thinspace \hat k$
- **(C)** $30\thinspace \hat k$
- **(D)** $-600\thinspace \hat k$

**What it tests:** First how much, then where to.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The size comes from $c$. For the direction we look for a vector that gives $+x$ together with $\hat j$.

**2. What do the words tell me?**

- along $+x$ → $\vec E\times\vec B$ along $\hat i$
- $\hat j$ → so $\vec E$ along $\pm\hat k$

**3. What do I want, and what is equal to what?**

- I want: $\vec E$.
- **My strategy:** **Size with $E=cB$. Then test $+\hat k$ and $-\hat k$.**

**4. Which concept, and why?**

- $E_0=cB_0$: In every electromagnetic wave in vacuum. In a medium: $E_0=vB_0$.
- $\vec E\times\vec B$ points forward: Right hand: fingers from $\vec E$ to $\vec B$, the thumb shows the way of the wave.

📖 **Not clear yet? Read:** [Lesson 4: How the wave looks](./00-learn.md#4-how-the-wave-looks)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Size with $E=cB$. Then test $+\hat k$ and $-\hat k$.**

**Step 1.** Size: $3\times10^8\cdot2\times10^{-7}=60$ V/m.

**Step 2.** Test:

$$\underbrace{\hat k\times\hat j=-\hat i}_{\text{wrong way}},\qquad\underbrace{(-\hat k)\times\hat j=+\hat i}_{\text{right way}}$$

**✅ Answer.** (B) $-60\thinspace \hat k$

**🔍 Does it make sense?** All three at right angles ✓.

**🩺 Postmortem**

- **Where students slip:** Writing $+\hat k$ without a test, option (A).
- **Remember:** Size and direction are two separate steps.

</details>

---

<a id="jm7"></a>
### JM7 · Intensity of a wave

`JEE Main 2024 · 27 January, Shift 1` · single correct · ★☆☆

![JM7 Intensity of a wave](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

A wave in vacuum has $E_y=200\sin(1.5\times10^7t-0.05x)$ V/m. Its intensity is ($\varepsilon_0=8.85\times10^{-12}$)

- **(A)** $35.4\ \mathrm{W/m^2}$
- **(B)** $53.1\ \mathrm{W/m^2}$
- **(C)** $26.6\ \mathrm{W/m^2}$
- **(D)** $106.2\ \mathrm{W/m^2}$

**What it tests:** Amplitude squared.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The intensity tells how much energy arrives per second on one square metre. It grows with the square of the field.

**2. What do the words tell me?**

- $200$ → amplitude $E_0$
- $1.5\times10^7$, $0.05$ → only for the speed: $\frac\omega k=3\times10^8$, vacuum
- intensity → average value

**3. What do I want, and what is equal to what?**

- I want: $I$.
- **My strategy:** **Put the amplitude into the formula, with the $\frac12$ of the average.**

**4. Which concept, and why?**

- $I=\dfrac12\varepsilon_0cE_0^2$: Average intensity: energy per second and square metre.

📖 **Not clear yet? Read:** [Lesson 7: The energy in the wave](./00-learn.md#7-the-energy-in-the-wave)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Put the amplitude into the formula, with the $\frac12$ of the average.**

**Step 1.** Intensity:

$$I=\underbrace{\dfrac12}_{\text{average}}\cdot\underbrace{8.85\times10^{-12}\cdot3\times10^8}_{\text{constants}}\cdot\underbrace{200^2}_{\text{amplitude squared}}=53.1\ \mathrm{W/m^2}$$

**✅ Answer.** (B) $53.1\ \mathrm{W/m^2}$

**🔍 Does it make sense?** A room lamp near a table gives a similar value ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the $\frac12$: $106.2$, option (D).
- **Remember:** Average of $\sin^2$: $\frac12$.

</details>

---

<a id="jm8"></a>
### JM8 · Lamp in front of a mirror

`JEE Main 2025 · 3 April, Shift 1` · single correct · ★★☆

![JM8 Lamp in front of a mirror](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A light source of $450$ W shines on a perfect mirror $2$ m away. The radiation pressure on the mirror is

- **(A)** $3\times10^{-8}$ Pa
- **(B)** $0$
- **(C)** $1.5\times10^{-8}$ Pa
- **(D)** $6\times10^{-8}$ Pa

**What it tests:** Spread out, then thrown back.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The light spreads over a sphere. What arrives at the mirror is thrown back, so it pushes twice.

**2. What do the words tell me?**

- $450$ W, $2$ m → spread over $4\pi r^2$
- perfect mirror → factor $2$
- pressure → $\frac{2I}c$

**3. What do I want, and what is equal to what?**

- I want: $p$.
- **My strategy:** **Intensity at the mirror, then $\frac{2I}c$.**

**4. Which concept, and why?**

- $I=\dfrac P{4\pi r^2}$: Source that shines in all directions.
- $p=\dfrac Ic$ or $\dfrac{2I}c$: Pressure of light: absorbed or reflected.

📖 **Not clear yet? Read:** [Lesson 8: Light pushes](./00-learn.md#8-light-pushes) · [Lesson 10: A lamp far away](./00-learn.md#10-a-lamp-far-away)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Intensity at the mirror, then $\frac{2I}c$.**

**Step 1.** $I=\dfrac{450}{4\pi\cdot4}=8.95\ \mathrm{W/m^2}$.

**Step 2.** Pressure:

$$p=\dfrac{\underbrace{2\cdot8.95}_{\text{thrown back}}}{\underbrace{3\times10^8}_{\text{c}}}=6\times10^{-8}\ \mathrm{Pa}$$

**✅ Answer.** (D) $6\times10^{-8}$ Pa

**🔍 Does it make sense?** The air presses with $10^5$ Pa: light is hardly felt ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting the factor $2$: $3\times10^{-8}$, option (A).
- **Remember:** Mirror: twice.

</details>

---

<a id="jm9"></a>
### JM9 · From force to area

`JEE Main 2024 · 8 April, Shift 1` · single correct · ★★☆

![JM9 From force to area](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

Light with $360\ \mathrm{W/cm^2}$ falls at right angles on a surface that does not reflect. The average force during $1$ h $30$ min is $2.4\times10^{-4}$ N. The area of the surface is

- **(A)** $20\ \mathrm{m^2}$
- **(B)** $0.2\ \mathrm{m^2}$
- **(C)** $0.1\ \mathrm{m^2}$
- **(D)** $0.02\ \mathrm{m^2}$

**What it tests:** One number too many.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** A black surface takes over the momentum of the light once. The force does not depend on how long the light shines.

**2. What do the words tell me?**

- does not reflect → factor $1$
- $360\ \mathrm{W/cm^2}$ → $3.6\times10^6\ \mathrm{W/m^2}$
- $1$ h $30$ min → not needed

**3. What do I want, and what is equal to what?**

- I want: The area.
- **My strategy:** **Force = pressure × area.** Watch the unit.

**4. Which concept, and why?**

- $p=\dfrac Ic$ or $\dfrac{2I}c$: Pressure of light: absorbed or reflected.

📖 **Not clear yet? Read:** [Lesson 8: Light pushes](./00-learn.md#8-light-pushes)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Force = pressure × area.** Watch the unit.

**Step 1.** Area:

$$S=\dfrac{F\thinspace c}I=\dfrac{\underbrace{2.4\times10^{-4}\cdot3\times10^8}_{\text{force times c}}}{\underbrace{3.6\times10^6}_{\text{per square metre}}}=0.02\ \mathrm{m^2}$$

**✅ Answer.** (D) $0.02\ \mathrm{m^2}$

**🔍 Does it make sense?** About a sheet of paper of $14\times14$ cm ✓.

**🩺 Postmortem**

- **Where students slip:** Leaving the intensity in $\mathrm{W/cm^2}$.
- **Remember:** $1\ \mathrm{W/cm^2}=10^4\ \mathrm{W/m^2}$.

</details>

---

<a id="jm10"></a>
### JM10 · Light inside a mirrored bowl

`JEE Main 2023 · 30 January, Shift 1` · numerical value · ★★★

![JM10 Light inside a mirrored bowl](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A point source of $24$ W stands in the centre of curvature of a hemisphere (radius $10$ cm). Its inner side reflects perfectly. The force of the light on the hemisphere is $x\times10^{-8}$ N. Find $x$.

**What it tests:** Pressure on a bowl.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** All light hits the bowl at right angles and is thrown back. The pressure is the same everywhere. The forces to the sides cancel. What is left acts as on the flat circle of the opening.

**2. What do the words tell me?**

- centre of curvature → light hits at right angles
- reflects → pressure $\frac{2I}c$
- hemisphere → effective area $\pi R^2$

**3. What do I want, and what is equal to what?**

- I want: The force.
- **My strategy:** **Pressure × area of the opening.**

**4. Which concept, and why?**

- $I=\dfrac P{4\pi R^2}$: Source in all directions.
- $F=p\cdot\pi R^2$: Even pressure on a hemisphere, as with a liquid drop.

📖 **Not clear yet? Read:** [Lesson 8: Light pushes](./00-learn.md#8-light-pushes) · [Lesson 11: Slanted light, balls and sails](./00-learn.md#11-slanted-light-balls-and-sails)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Pressure × area of the opening.**

**Step 1.** Force:

$$F=\underbrace{\dfrac{2P}{4\pi R^2c}}_{\text{pressure}}\cdot\underbrace{\pi R^2}_{\text{opening}}=\dfrac P{2c}=\dfrac{24}{6\times10^8}=4\times10^{-8}\ \mathrm N$$

**✅ Answer.** $x=4$

**🔍 Does it make sense?** The radius cancels ✓.

**🩺 Postmortem**

- **Where students slip:** Using the whole surface $2\pi R^2$: the forces have different directions.
- **Remember:** Even pressure on a bowl: area of the opening.

</details>

---

## 🟥 JEE Advanced

**Why only three?** JEE Advanced rarely asks this chapter alone. We list only questions that really belong here and do not fill up the number. A fourth one (photons as a field, 2025) stands in the IIT-JEE Zone of the chapter Dual Nature.

---

<a id="ja1"></a>
### JA1 · A light pulse gives a push

`JEE Advanced 2013 · Paper 1` · single correct · ★☆☆

![JA1 A light pulse gives a push](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

A pulse of light with the duration $100$ ns and the power $30$ mW is absorbed completely by a small object at rest. Its final momentum is

- **(A)** $0.3\times10^{-17}$ kg m/s
- **(B)** $1.0\times10^{-17}$ kg m/s
- **(C)** $3.0\times10^{-17}$ kg m/s
- **(D)** $9.0\times10^{-17}$ kg m/s

**What it tests:** Energy over $c$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** The object swallows the pulse and takes over its momentum.

**2. What do the words tell me?**

- duration and power → energy $=Pt$
- absorbed completely → momentum once
- at rest → the whole momentum comes from the light

**3. What do I want, and what is equal to what?**

- I want: $p$.
- **My strategy:** **Energy of the pulse, divided by $c$.**

**4. Which concept, and why?**

- $p=\dfrac Uc$: Momentum of light with the energy $U$.

📖 **Not clear yet? Read:** [Lesson 8: Light pushes](./00-learn.md#8-light-pushes)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Energy of the pulse, divided by $c$.**

**Step 1.** Momentum:

$$p=\dfrac{\underbrace{30\times10^{-3}\cdot100\times10^{-9}}_{\text{energy}}}{\underbrace{3\times10^8}_{\text{c}}}=1.0\times10^{-17}\ \mathrm{kg\thinspace m/s}$$

**✅ Answer.** (B) $1.0\times10^{-17}$ kg m/s

**🔍 Does it make sense?** JEE Main asked the same with other numbers ten years later (30 January 2023) ✓.

**🩺 Postmortem**

- **Where students slip:** Slips with milli and nano: $10^{-3}\cdot10^{-9}=10^{-12}$.
- **Remember:** Light: $p=\frac Uc$.

</details>

---

<a id="ja2"></a>
### JA2 · A slanted wave

`JEE Advanced 2026 · Paper 1` · one or more correct · ★★☆

![JA2 A slanted wave](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

In vacuum the electric field of a wave is $\vec E=E_0\sin(3y+4z+\omega t)\thinspace \hat i$ (SI units). Which statements are true?

- **(A)** The wave travels in the direction $-\frac15(3\hat j+4\hat k)$.
- **(B)** The size of the wave vector is $0.5\ \mathrm{m^{-1}}$.
- **(C)** $\omega=1.5\times10^9$ rad/s.
- **(D)** The magnetic field is $\dfrac{E_0}c\sin(3y+4z+\omega t)\thinspace (4\hat j-3\hat k)$.

**What it tests:** Plus means backwards.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The numbers before $y$ and $z$ form a vector. It shows the direction of the wave. The sign compared with $\omega t$ decides: forwards or backwards.

**2. What do the words tell me?**

- $3y+4z$ → vector $(0,3,4)$, length $5$
- $+\omega t$ → same sign: the wave runs **against** this vector
- along $\hat i$ → direction of $\vec E$

**3. What do I want, and what is equal to what?**

- I want: Direction, $k$, $\omega$, $\vec B$.
- **My strategy:** **Vector and its length first. Then the sign. Then $\vec B$ with the cross product.**

**4. Which concept, and why?**

- $v=\dfrac\omega k$, $\ n=\dfrac cv$: Read $\omega$ (before $t$) and $k$ (before $x$) from the equation.
- $\vec B=\dfrac1c\thinspace \hat n\times\vec E$: $\hat n$: direction of travel. The same rule as $\vec E\times\vec B$ forward.

📖 **Not clear yet? Read:** [Lesson 6: Read the equation](./00-learn.md#6-read-the-equation) · [Lesson 4: How the wave looks](./00-learn.md#4-how-the-wave-looks)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Vector and its length first. Then the sign. Then $\vec B$ with the cross product.**

**Step 1.** Direction:

$$\hat n=\underbrace{-}_{\text{same sign as time}}\thinspace \underbrace{\dfrac{3\hat j+4\hat k}5}_{\text{unit vector}}$$

**(A) true.**

**Step 2.** $k=\sqrt{3^2+4^2}=5\ \mathrm{m^{-1}}$, not $0.5$. **(B) false.** $\ \omega=ck=3\times10^8\cdot5=1.5\times10^9$. **(C) true.**

**Step 3.** $\hat n\times\hat i=-\dfrac{3(\hat j\times\hat i)+4(\hat k\times\hat i)}5=\dfrac{-4\hat j+3\hat k}5$. The option has the opposite sign, and the $\frac15$ is missing. **(D) false.**

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** $\vec B$ is at right angles to $\hat n$: $-4\cdot3+3\cdot4=0$ ✓.

**🩺 Postmortem**

- **Where students slip:** Taking $+$ as "in the positive direction".
- **Remember:** $kx-\omega t$: forwards. $kx+\omega t$: backwards.

</details>

---

<a id="ja3"></a>
### JA3 · A wave in a dielectric

`JEE Advanced 2023 · Paper 2` · one or more correct · ★★☆

![JA3 A wave in a dielectric](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

In a dielectric medium the electric field of a wave is $\vec E=30(2\hat x+\hat y)\sin\left[2\pi\left(5\times10^{14}t-\frac{10^7}3z\right)\right]$ V/m. Which statements are true? ($c=3\times10^8$ m/s)

- **(A)** $B_x=-2\times10^{-7}\sin\left[2\pi\left(5\times10^{14}t-\frac{10^7}3z\right)\right]$ T
- **(B)** $B_y=2\times10^{-7}\sin\left[2\pi\left(5\times10^{14}t-\frac{10^7}3z\right)\right]$ T
- **(C)** The wave is polarised in the $xy$ plane at $30^\circ$ to the $x$ axis.
- **(D)** The refractive index of the medium is $2$.

**What it tests:** Not in vacuum!

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The field has two parts, along $x$ and along $y$. Each part has its own magnetic partner. The speed is that of the medium, not $c$.

**2. What do the words tell me?**

- $5\times10^{14}$ → frequency $f$ (the $2\pi$ stands in front)
- $\frac{10^7}3$ → $\frac1\lambda$
- $30(2\hat x+\hat y)$ → $E_x=60$, $E_y=30$

**3. What do I want, and what is equal to what?**

- I want: Speed, $n$, $B_x$, $B_y$.
- **My strategy:** **Speed first. Then $\vec B$ part by part with $\frac Ev$.**

**4. Which concept, and why?**

- $v=f\lambda$: Speed of the wave.
- $\vec B=\dfrac1v\thinspace \hat z\times\vec E$: Wave along $+z$: $\hat z\times\hat x=\hat y$, $\ \hat z\times\hat y=-\hat x$.

📖 **Not clear yet? Read:** [Lesson 4: How the wave looks](./00-learn.md#4-how-the-wave-looks) · [Lesson 5: Fast, and a little slower in glass](./00-learn.md#5-fast-and-a-little-slower-in-glass) · [Lesson 12: In matter, and on charges](./00-learn.md#12-in-matter-and-on-charges)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Speed first. Then $\vec B$ part by part with $\frac Ev$.**

**Step 1.** Speed:

$$v=\dfrac{\underbrace{5\times10^{14}}_{\text{frequency}}}{\underbrace{10^7/3}_{\text{one over wavelength}}}=1.5\times10^8\quad\Rightarrow\quad n=2$$

**(D) true.**

**Step 2.** $B_y=\dfrac{E_x}v=\dfrac{60}{1.5\times10^8}=4\times10^{-7}$, not $2\times10^{-7}$. **(B) false.**

**Step 3.** $B_x=-\dfrac{E_y}v=-\dfrac{30}{1.5\times10^8}=-2\times10^{-7}$. **(A) true.**

**Step 4.** Angle of $\vec E$ to the $x$ axis: $\tan\theta=\dfrac{30}{60}$, $27^\circ$, not $30^\circ$. **(C) false.**

**✅ Answer.** (A), (D)

**🔍 Does it make sense?** $\vec E\cdot\vec B\propto2\cdot(-1)+1\cdot2=0$: at right angles ✓.

**🩺 Postmortem**

- **Where students slip:** Dividing by $c$: then (B) seems to be true.
- **Remember:** In a medium: $B=\frac Ev$.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Electromagnetic Waves, papers 2023 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2023 Paper 2 and 2026 Paper 1, retold from the official papers; 2013 Paper 1 from published copies. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The answer of 2026 is printed in the official paper and agrees, the published answer of 2013 too. For 2023 we rely on our own calculation.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic.

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
