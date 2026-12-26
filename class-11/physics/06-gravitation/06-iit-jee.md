# Gravitation — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) A world with another law · [JM2](#jm2) Two that hold each other · [JM3](#jm3) Fast when near · [JM4](#jm4) Potential and field at one point · [JM5](#jm5) A third of the escape speed · [JM6](#jm6) The falling asteroid · [JM7](#jm7) Same story, larger stage · [JM8](#jm8) Lifting a satellite · [JM9](#jm9) Where is gravity strongest? · [JM10](#jm10) Over the hill between two planets

**🟥 JEE Advanced** — [JA1](#ja1) Two satellites · [JA2](#ja2) Up to a quarter of the gravity · [JA3](#ja3) A double star · [JA4](#ja4) Away from Earth and Sun · [JA5](#ja5) A small extra force · [JA6](#ja6) The rod without tension · [JA7](#ja7) A tremble on the circle · [JA8](#ja8) One star feeds the other · [JA9](#ja9) A wire down a deep well · [JA10](#ja10) A cloud of circling particles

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
| height | add $R$ first: $r=R+h$ |
| circle, orbit | pull $=$ force for the turn |
| closest and farthest point | $r_1v_1=r_2v_2$, and energy |
| thrown up, falls from far | energy with $-\frac{GMm}r$, never $mgh$ |
| from one orbit to another | $E=-\frac{GMm}{2r}$ |
| two stars | distance between them and **sum** of the masses |
| inside, density | only the mass inside counts |
| reaches the other planet | top of the hill: pulls are equal |

Two questions solve most tasks: **what holds the body on its circle? And how deep is the pit?**

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · A world with another law

`JEE Main 2024 · 1 February, Shift 2` · single correct · ★☆☆

![JM1 A world with another law](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

A light planet runs round a heavy star on a circle of radius $R$ with the period $T$. Suppose the force between them were proportional to $R^{-3/2}$. Then

- **(A)** $T^2\propto R^{7/2}$
- **(B)** $T^2\propto R^3$
- **(C)** $T^2\propto R^{5/2}$
- **(D)** $T^2\propto R^{3/2}$

**What it tests:** Kepler's law is not magic.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** Something pulls the planet to the star and keeps it on its circle. If the pull got weaker with distance in another way, the period would depend on $R$ in another way.

**2. What do the words tell me?**

- circular orbit → pull $=$ force needed for the turn
- $R^{-3/2}$ instead of $R^{-2}$ → do not use the known law $T^2\propto R^3$
- proportional → constants do not matter, only powers of $R$

**3. What do I want, and what is equal to what?**

- I want: How $T^2$ depends on $R$.
- **My strategy:** **Force needed for the circle = given pull.** Write the needed force with $T$, because $T$ is asked.

**4. Which concept, and why?**

- needed: $\dfrac{4\pi^2mR}{T^2}$: From $m\omega^2R$ with $\omega=\frac{2\pi}T$.

📖 **Not clear yet? Read:** [Lesson 8: A satellite is always falling](./00-learn.md#8-a-satellite-is-always-falling) · [Lesson 1: The apple and the Moon](./00-learn.md#1-the-apple-and-the-moon)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Force needed for the circle = given pull.** Write the needed force with $T$, because $T$ is asked.

**Step 1.** Set equal, only powers:

$$\underbrace{\dfrac R{T^2}}_{\text{needed for the turn}}\propto\underbrace{R^{-3/2}}_{\text{the pull}}\quad\Rightarrow\quad T^2\propto R\cdot R^{3/2}=R^{5/2}$$

**✅ Answer.** (C) $T^2\propto R^{5/2}$

**🔍 Does it make sense?** With the true law $R^{-2}$ the same step gives $R\cdot R^2=R^3$: Kepler. ✓

**🩺 Postmortem**

- **Where students slip:** Answering $R^3$ from memory. This belongs only to $\frac1{R^2}$.
- **Remember:** Force $\propto R^{-n}$ gives $T^2\propto R^{n+1}$.

</details>

---

<a id="jm2"></a>
### JM2 · Two that hold each other

`JEE Main 2023 · 15 April, Shift 1` · single correct · ★☆☆

![JM2 Two that hold each other](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

Two equal particles of mass $m$ run round a common circle of radius $a$, held only by their gravity. The angular speed of each is

- **(A)** $\sqrt{\dfrac{Gm}{2a^3}}$
- **(B)** $\sqrt{\dfrac{Gm}{a^3}}$
- **(C)** $\sqrt{\dfrac{Gm}{8a^3}}$
- **(D)** $\sqrt{\dfrac{Gm}{4a^3}}$

**What it tests:** Two distances that look alike.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** The particles are always opposite each other. Each one pulls the other towards the centre, and so both stay on the circle.

**2. What do the words tell me?**

- two on one circle → they are at opposite ends of a diameter: distance $2a$
- radius $a$ → this is the distance to the centre of the turn
- only gravity → their pull is the whole force to the centre

**3. What do I want, and what is equal to what?**

- I want: $\omega$.
- **My strategy:** **Pull (with the distance $2a$) = force needed for the circle (with the radius $a$).**

**4. Which concept, and why?**

- $F=\dfrac{Gmm}{d^2}$: $d$ is the distance between the **bodies**.
- $F=m\omega^2r$: $r$ is the distance to the **centre of the circle**.

📖 **Not clear yet? Read:** [Lesson 12: Two stars dance](./00-learn.md#12-two-stars-dance)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Pull (with the distance $2a$) = force needed for the circle (with the radius $a$).**

**Step 1.** Set equal:

$$\underbrace{\dfrac{Gm^2}{(2a)^2}}_{\text{pull of the other}}=\underbrace{m\omega^2a}_{\text{needed for the circle}}$$

**Step 2.** $\omega^2=\dfrac{Gm}{4a^3}$, so $\omega=\sqrt{\dfrac{Gm}{4a^3}}$.

**✅ Answer.** (D) $\sqrt{\dfrac{Gm}{4a^3}}$

**🔍 Does it make sense?** Larger circle: slower turning. Heavier bodies: faster. ✓

**🩺 Postmortem**

- **Where students slip:** Using $a$ in both places. Or $2a$ in both.
- **Remember:** Two different lengths: distance of the bodies in the pull, radius in the turn.

</details>

---

<a id="jm3"></a>
### JM3 · Fast when near

`JEE Main 2020 · 6 September, Shift 1` · single correct · ★☆☆

![JM3 Fast when near](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A satellite is on an elliptical orbit round a planet. At the farthest point its speed is $6$ times smaller than at the closest point. The ratio of the distances closest : farthest is

- **(A)** $1:2$
- **(B)** $1:3$
- **(C)** $1:6$
- **(D)** $3:4$

**What it tests:** What stays the same on the whole ellipse?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The satellite comes near and gets fast, goes away and gets slow. Gravity always points to the planet, so it cannot change the swing round the planet.

**2. What do the words tell me?**

- farthest and closest point → there the velocity is at right angles to the line to the planet
- $6$ times smaller → gives the ratio of the distances directly

**3. What do I want, and what is equal to what?**

- I want: $r_{near}:r_{far}$.
- **My strategy:** **Distance $\times$ speed is the same at both end points** (angular momentum).

**4. Which concept, and why?**

- $mvr=$ constant at the end points: Gravity has no torque about the planet.

📖 **Not clear yet? Read:** [Lesson 10: Kepler: equal areas](./00-learn.md#10-kepler-equal-areas) · [Lesson 11: On an ellipse: two laws are enough](./00-learn.md#11-on-an-ellipse-two-laws-are-enough)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Distance $\times$ speed is the same at both end points** (angular momentum).

**Step 1.** At both ends:

$$\underbrace{6v\cdot r_n}_{\text{near, fast}}=\underbrace{v\cdot r_f}_{\text{far, slow}}\quad\Rightarrow\quad\dfrac{r_n}{r_f}=\dfrac16$$

**✅ Answer.** (C) $1:6$

**🔍 Does it make sense?** Near means fast. So the smaller distance belongs to the larger speed. ✓

**🩺 Postmortem**

- **Where students slip:** Using $v\propto\frac1{\sqrt r}$. This is for different **circles**, not for one ellipse.
- **Remember:** One ellipse: $v_1r_1=v_2r_2$ at the two end points.

</details>

---

<a id="jm4"></a>
### JM4 · Potential and field at one point

`JEE Main 2024 · 30 January, Shift 1` · single correct · ★★☆

![JM4 Potential and field at one point](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

At a point above the Earth the gravitational potential is $-5.12\times10^7$ J/kg and the acceleration due to gravity is $6.4\ \mathrm{m/s^2}$. The radius of the Earth is $6400$ km. The height of the point above the ground is

- **(A)** $1600$ km
- **(B)** $1200$ km
- **(C)** $540$ km
- **(D)** $1000$ km

**What it tests:** Divide, and nearly everything cancels.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** We know two numbers at the same place: how deep the pit is and how steep it is. Together they tell the distance from the centre.

**2. What do the words tell me?**

- potential → $V=-\frac{GM}r$
- acceleration there → $g_r=\frac{GM}{r^2}$
- height above the ground → at the end subtract the radius of the Earth

**3. What do I want, and what is equal to what?**

- I want: First $r$, then the height.
- **My strategy:** Both contain the unknown $GM$. **Divide them: potential / field = distance from the centre.**

**4. Which concept, and why?**

- $\dfrac{|V|}{g_r}=r$: Because $\frac{GM}r:\frac{GM}{r^2}=r$.

📖 **Not clear yet? Read:** [Lesson 6: A map with heights: the potential](./00-learn.md#6-a-map-with-heights-the-potential)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** Both contain the unknown $GM$. **Divide them: potential / field = distance from the centre.**

**Step 1.** Divide:

$$r=\dfrac{\underbrace{5.12\times10^7}_{\text{depth of the pit}}}{\underbrace{6.4}_{\text{steepness}}}=8\times10^6\ \mathrm m=8000\ \mathrm{km}$$

**Step 2.** Height: $8000-6400=1600$ km.

**✅ Answer.** (A) $1600$ km

**🔍 Does it make sense?** Test: $9.8\cdot\left(\frac{6400}{8000}\right)^2=6.3$. This fits to $6.4$. ✓

**🩺 Postmortem**

- **Where students slip:** Giving $8000$ km. This is counted from the centre.
- **Remember:** $|V|=g_r\cdot r$ at every point outside.

</details>

---

<a id="jm5"></a>
### JM5 · A third of the escape speed

`JEE Main 2022 · 26 July, Shift 2` · single correct · ★★☆

![JM5 A third of the escape speed](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A body is thrown straight up from the Earth with **one third** of the escape speed. The greatest height is ($R=6400$ km)

- **(A)** $800$ km
- **(B)** $1600$ km
- **(C)** $2133$ km
- **(D)** $4800$ km

**What it tests:** One third of the speed, but how much of the energy?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** With the full escape speed the body would never come back. With a third of it, it climbs a part of the pit and falls back.

**2. What do the words tell me?**

- escape speed → its energy is exactly the depth of the pit, $\frac{GMm}R$
- one third → $\frac19$ of this energy
- greatest height → there the speed is zero

**3. What do I want, and what is equal to what?**

- I want: The height $h$.
- **My strategy:** **Energy at the ground = energy at the top.** Measure everything in units of $\frac{GMm}R$.

**4. Which concept, and why?**

- $U=-\dfrac{GMm}r$: The pit of gravity: zero very far away, deeper near the planet.
- $\frac12mv_e^2=\dfrac{GMm}R$: Meaning of the escape speed.

📖 **Not clear yet? Read:** [Lesson 5: The gravity well](./00-learn.md#5-the-gravity-well) · [Lesson 7: Never to come back: escape speed](./00-learn.md#7-never-to-come-back-escape-speed)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Energy at the ground = energy at the top.** Measure everything in units of $\frac{GMm}R$.

**Step 1.** In units of $\frac{GMm}R$:

$$\underbrace{\tfrac19}_{\text{moving energy}}-\underbrace{1}_{\text{pit at the ground}}=-\underbrace{\dfrac R{r}}_{\text{pit at the top}}\quad\Rightarrow\quad r=\tfrac98R$$

**Step 2.** $h=r-R=\dfrac R8=800$ km.

**✅ Answer.** (A) $800$ km

**🔍 Does it make sense?** With $mgh$ we would get $\frac R9=711$ km. Gravity gets weaker, so it goes a little higher. ✓

**🩺 Postmortem**

- **Where students slip:** Using $mgh$ for such heights.
- **Remember:** With $v=\lambda v_e$: $\ r_{max}=\dfrac R{1-\lambda^2}$.

</details>

---

<a id="jm6"></a>
### JM6 · The falling asteroid

`JEE Main 2020 · 8 January, Shift 2` · numerical value · ★★☆

![JM6 The falling asteroid](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

An asteroid flies straight towards the centre of the Earth. At the distance $10R$ from the centre it has $12$ km/s. Find its speed at the ground, to the nearest whole number of km/s. (escape speed $11.2$ km/s, no air)

**What it tests:** The escape speed as a ruler for the pit.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The asteroid falls into the pit and gets faster. It does not start from rest, it already has speed.

**2. What do the words tell me?**

- $10R$ from the **centre** → the pit there has only $\frac1{10}$ of the depth
- $11.2$ km/s → $v_e^2=\frac{2GM}R$: this replaces $G$, $M$ and $R$
- no air → energy is kept

**3. What do I want, and what is equal to what?**

- I want: The speed at the ground.
- **My strategy:** **Gain of $v^2$ = depth of the pit that it falls through**, measured with $v_e^2$.

**4. Which concept, and why?**

- $v^2=v_1^2+v_e^2\left(1-\dfrac R{r_1}\right)$: Energy, divided by $\frac m2$.

📖 **Not clear yet? Read:** [Lesson 7: Never to come back: escape speed](./00-learn.md#7-never-to-come-back-escape-speed) · [Lesson 5: The gravity well](./00-learn.md#5-the-gravity-well)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Gain of $v^2$ = depth of the pit that it falls through**, measured with $v_e^2$.

**Step 1.** Energy:

$$v^2=\underbrace{12^2}_{\text{already there}}+\underbrace{11.2^2\left(1-\tfrac1{10}\right)}_{\text{gained in the fall}}=144+112.9=256.9$$

**Step 2.** $v=16.03\approx16$ km/s.

**✅ Answer.** $16$

**🔍 Does it make sense?** From rest at a great distance it would be $11.2$. Here more, but less than $12+11.2$. ✓

**🩺 Postmortem**

- **Where students slip:** Adding the speeds. Only the **squares** (energies) add.
- **Remember:** Use $v_e^2$ instead of $\frac{2GM}R$.

</details>

---

<a id="jm7"></a>
### JM7 · Same story, larger stage

`JEE Main 2025 · 3 April, Shift 1` · numerical value · ★★☆

![JM7 Same story, larger stage](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

Three equal balls of mass $m$ rest at the corners of an equilateral triangle with side $a$. Released, they pull each other and collide after $4$ s. Now the side is $2a$ and each mass $2m$. After how many seconds do they collide?

**What it tests:** Scaling instead of solving.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The balls fall towards the centre of the triangle, slowly at first, then faster and faster. The exact motion is hard. But the second case is only a larger copy of the first.

**2. What do the words tell me?**

- same shape, from rest → the motion is the same film, only in another scale
- only gravity → the time can depend only on $G$, $m$ and $a$
- $2a$ and $2m$ → put these factors into the formula

**3. What do I want, and what is equal to what?**

- I want: The new time.
- **My strategy:** **Build a time from $G$, $m$ and $a$.** There is only one way. The unknown number in front is the same in both cases.

**4. Which concept, and why?**

- $T\propto\sqrt{\dfrac{a^3}{Gm}}$: Like the law of Kepler. The units allow only this.

📖 **Not clear yet? Read:** [Lesson 8: A satellite is always falling](./00-learn.md#8-a-satellite-is-always-falling) · [01, Lesson 10: Harder: a letter that appears twice](../01-units-measurements/00-learn.md#10-harder-a-letter-that-appears-twice)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Build a time from $G$, $m$ and $a$.** There is only one way. The unknown number in front is the same in both cases.

**Step 1.** Ratio:

$$\dfrac{T_2}{T_1}=\sqrt{\dfrac{\underbrace{2^3}_{\text{side doubled}}}{\underbrace{2}_{\text{mass doubled}}}}=\sqrt4=2$$

**Step 2.** $T_2=2\times4=8$ s.

**✅ Answer.** $8$

**🔍 Does it make sense?** The way is longer (more time), the pull stronger (less time). The way wins, because it has the third power. ✓

**🩺 Postmortem**

- **Where students slip:** Trying to integrate the motion. It is not needed.
- **Remember:** Gravity alone: $T^2\propto\dfrac{\text{length}^3}{\text{mass}}$, always.

</details>

---

<a id="jm8"></a>
### JM8 · Lifting a satellite

`JEE Main 2026 · 21 January, Shift 1` · single correct · ★★☆

![JM8 Lifting a satellite](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A satellite of $100$ kg runs on a circle of radius $1.5R$. To bring it to a circle of radius $3R$ one needs the energy $\alpha\times10^6$ J. $\alpha$ is ($R=6\times10^6$ m, $g=10\ \mathrm{m/s^2}$)

- **(A)** $500$
- **(B)** $1000$
- **(C)** $100$
- **(D)** $150$

**What it tests:** The total energy of an orbit.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Farther out the satellite is slower: it needs less moving energy. But it sits higher in the pit. Both together: it needs energy.

**2. What do the words tell me?**

- circle → total energy is $-\frac{GMm}{2r}$: half of the potential energy
- $1.5R$ and $3R$ → measured from the centre
- $g$ and $R$ given → $GM=gR^2$

**3. What do I want, and what is equal to what?**

- I want: The energy to add.
- **My strategy:** **Total energy outside $-$ total energy inside.** Not only the potential energy!

**4. Which concept, and why?**

- $E=-\dfrac{GMm}{2r}$: Moving energy is half the size of the pit: $K=-\frac U2$.

📖 **Not clear yet? Read:** [Lesson 9: Brake, and you get faster](./00-learn.md#9-brake-and-you-get-faster) · [Lesson 8: A satellite is always falling](./00-learn.md#8-a-satellite-is-always-falling)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Total energy outside $-$ total energy inside.** Not only the potential energy!

**Step 1.** With $GMm=mgR^2$:

$$\Delta E=\dfrac{mgR}2\Big(\underbrace{\dfrac1{1.5}}_{\text{start}}-\underbrace{\dfrac13}_{\text{end}}\Big)=\dfrac{mgR}6$$

**Step 2.** $=\dfrac{100\times10\times6\times10^6}6=10^9$ J $=1000\times10^6$ J.

**✅ Answer.** (B) $1000$

**🔍 Does it make sense?** The potential energy grows by $2000$, the moving energy falls by $1000$. ✓

**🩺 Postmortem**

- **Where students slip:** Taking only the change of the potential energy: $2000$. The satellite also gets slower.
- **Remember:** Orbit to orbit: $\Delta E=\dfrac{GMm}2\left(\dfrac1{r_1}-\dfrac1{r_2}\right)$.

</details>

---

<a id="jm9"></a>
### JM9 · Where is gravity strongest?

`JEE Main 2020 · 3 September, Shift 2` · single correct · ★★★

![JM9 Where is gravity strongest?](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

The density of a planet of radius $R$ is $\rho(r)=\rho_0\left(1-\dfrac{r^2}{R^2}\right)$. The gravitational field is strongest at $r=$

- **(A)** $\sqrt{\dfrac13}\thinspace R$
- **(B)** $R$
- **(C)** $\sqrt{\dfrac34}\thinspace R$
- **(D)** $\sqrt{\dfrac59}\thinspace R$

**What it tests:** Two things that work against each other.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** Going out from the centre, more and more mass lies under us: stronger field. But we also get farther from it: weaker field. Somewhere the field is at its strongest.

**2. What do the words tell me?**

- density depends on $r$ → the mass inside must be added up in thin shells
- field at $r$ → only the mass **inside** $r$ counts
- strongest → slope of $g(r)$ is zero

**3. What do I want, and what is equal to what?**

- I want: The place $r$.
- **My strategy:** Three steps: **mass inside $\to$ field $\to$ slope zero.**

**4. Which concept, and why?**

- $M(r)=\displaystyle\int_0^r4\pi r^2\rho\thinspace dr$: Thin shells, area times thickness.
- $g=\dfrac{GM(r)}{r^2}$: The shells outside do not pull.

📖 **Not clear yet? Read:** [Lesson 3: Up the mountain, down the mine](./00-learn.md#3-up-the-mountain-down-the-mine) · [Lesson 13: Through the Earth: everything together](./00-learn.md#13-through-the-earth-everything-together)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** Three steps: **mass inside $\to$ field $\to$ slope zero.**

**Step 1.** Mass inside: $\ M(r)=4\pi\rho_0\left(\dfrac{r^3}3-\dfrac{r^5}{5R^2}\right)$.

**Step 2.** Field:

$$g\propto\underbrace{\dfrac r3}_{\text{more mass}}-\underbrace{\dfrac{r^3}{5R^2}}_{\text{thinner outside}}$$

**Step 3.** Slope zero: $\ \dfrac13=\dfrac{3r^2}{5R^2}$, so $r^2=\dfrac59R^2$.

**✅ Answer.** (D) $r=\sqrt{\dfrac59}\thinspace R$

**🔍 Does it make sense?** $\sqrt{5/9}=0.75$: inside the planet, but near the surface. For even density it would be at the surface. ✓

**🩺 Postmortem**

- **Where students slip:** Putting the field equal to $\frac{G\rho V}{r^2}$ with the density at $r$. The density changes inside.
- **Remember:** Density not even: integrate the mass first.

</details>

---

<a id="jm10"></a>
### JM10 · Over the hill between two planets

`JEE Main 2020 · 6 September, Shift 2` · single correct · ★★★

![JM10 Over the hill between two planets](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

Two planets have the masses $M$ and $16M$ and the radii $a$ and $2a$. Their centres are $10a$ apart. A body is shot from the surface of the **larger** planet straight towards the smaller one. The smallest speed with which it still reaches the smaller planet is

- **(A)** $2\sqrt{\dfrac{GM}a}$
- **(B)** $\sqrt{\dfrac{GM^2}{ma}}$
- **(C)** $\dfrac32\sqrt{\dfrac{5GM}a}$
- **(D)** $4\sqrt{\dfrac{GM}a}$

**What it tests:** How far must it really climb?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The large planet pulls back, the small one pulls forward. Near the large planet the pull back wins. At one point both are equal. If the body gets over this point, it falls down to the small planet by itself.

**2. What do the words tell me?**

- smallest speed → it arrives at the point of equal pull with speed nearly zero
- $M$ and $16M$ → roots $1$ and $4$: the equal point divides the distance $1:4$
- from the surface → start at $2a$ from the large and $8a$ from the small centre

**3. What do I want, and what is equal to what?**

- I want: The speed at the start.
- **My strategy:** First find **the top of the hill** (pulls equal). Then **energy at the start = energy at the top.**

**4. Which concept, and why?**

- pulls equal: $\dfrac{16M}{d_1^2}=\dfrac M{d_2^2}$: $d_1=4d_2$, together $10a$: $\ d_1=8a$, $d_2=2a$.
- $V=-\dfrac{GM_1}{d_1}-\dfrac{GM_2}{d_2}$: Both pits add up.

📖 **Not clear yet? Read:** [Lesson 6: A map with heights: the potential](./00-learn.md#6-a-map-with-heights-the-potential) · [Lesson 12: Two stars dance](./00-learn.md#12-two-stars-dance)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** First find **the top of the hill** (pulls equal). Then **energy at the start = energy at the top.**

**Step 1.** Depths in units of $\frac{GM}a$:

$$\underbrace{\dfrac{16}2+\dfrac18=8.125}_{\text{at the start}}-\underbrace{\dfrac{16}8+\dfrac12=2.5}_{\text{on top of the hill}}=5.625$$

**Step 2.** $\dfrac{v^2}2=5.625\thinspace \dfrac{GM}a$, so $v^2=\dfrac{45}4\thinspace \dfrac{GM}a$.

**Step 3.** $v=\dfrac32\sqrt{\dfrac{5GM}a}$.

**✅ Answer.** (C) $\dfrac32\sqrt{\dfrac{5GM}a}$

**🔍 Does it make sense?** $v^2=11.25$. To escape from the large planet alone it needs $16$. The small planet helps. ✓

**🩺 Postmortem**

- **Where students slip:** Calculating the energy up to the surface of the small planet. The hill in between is higher.
- **Remember:** Between two bodies: first look for the highest point of the way.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Two satellites

`JEE Advanced 2023 · Paper 1` · single correct · ★☆☆

![JA1 Two satellites](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

Two satellites $P$ and $Q$ run round the Earth (radius $R$) at the heights $h_P=\dfrac R3$ and $h_Q$. For the accelerations of gravity at their places $\dfrac{g_P}{g_Q}=\dfrac{36}{25}$. Then $h_Q$ is

- **(A)** $\dfrac{3R}5$
- **(B)** $\dfrac R6$
- **(C)** $\dfrac{6R}5$
- **(D)** $\dfrac{5R}6$

**What it tests:** Heights are not distances.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** The farther out, the weaker the gravity. From the ratio of the two we find how much farther out $Q$ is.

**2. What do the words tell me?**

- height $\frac R3$ → distance from the centre $\frac43R$
- $\frac{36}{25}$ → $\left(\frac65\right)^2$: made for a root
- $h_Q$ → subtract $R$ at the end

**3. What do I want, and what is equal to what?**

- I want: $r_Q$, then $h_Q=r_Q-R$.
- **My strategy:** Work with **distances from the centre**: the ratio of $g$ is the inverse square of the ratio of the distances.

**4. Which concept, and why?**

- $g\propto\dfrac1{r^2}$: Outside the Earth.

📖 **Not clear yet? Read:** [Lesson 1: The apple and the Moon](./00-learn.md#1-the-apple-and-the-moon) · [Lesson 8: A satellite is always falling](./00-learn.md#8-a-satellite-is-always-falling)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** Work with **distances from the centre**: the ratio of $g$ is the inverse square of the ratio of the distances.

**Step 1.** Root of the ratio:

$$\dfrac{r_Q}{r_P}=\underbrace{\sqrt{\dfrac{36}{25}}=\dfrac65}_{\text{weaker, so farther}}\quad\Rightarrow\quad r_Q=\dfrac65\cdot\dfrac43R=\dfrac85R$$

**Step 2.** $h_Q=\dfrac85R-R=\dfrac35R$.

**✅ Answer.** (A) $\dfrac{3R}5$

**🔍 Does it make sense?** $\frac35\gt\frac13$: $Q$ is higher, there gravity is weaker. ✓

**🩺 Postmortem**

- **Where students slip:** Putting the heights into $\frac1{r^2}$: $\frac65\cdot\frac13=\frac25$.
- **Remember:** Gravity counts from the centre.

</details>

---

<a id="ja2"></a>
### JA2 · Up to a quarter of the gravity

`JEE Advanced 2015 · Paper 1` · integer answer · ★☆☆

![JA2 Up to a quarter of the gravity](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

A bullet is shot straight up from a planet with the speed $v$. At its highest point the acceleration of gravity is $\dfrac14$ of the value at the surface. The escape speed is $v_{esc}=v\sqrt N$. Find $N$ (no air).

**What it tests:** From gravity to distance to energy.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The bullet climbs, gets slower and stops. How high it is, we learn from the weaker gravity there.

**2. What do the words tell me?**

- $\frac14$ of the gravity → twice the distance from the centre: $r=2R$
- highest point → speed zero
- escape speed → the speed for the way to infinity

**3. What do I want, and what is equal to what?**

- I want: $\left(\dfrac{v_{esc}}v\right)^2$.
- **My strategy:** Compare two climbs: **from $R$ to $2R$** (needs $\frac12mv^2$) and **from $R$ to infinity** (needs $\frac12mv_{esc}^2$).

**4. Which concept, and why?**

- $U=-\dfrac{GMm}r$: The pit of gravity: zero very far away, deeper near the planet.

📖 **Not clear yet? Read:** [Lesson 5: The gravity well](./00-learn.md#5-the-gravity-well) · [Lesson 7: Never to come back: escape speed](./00-learn.md#7-never-to-come-back-escape-speed)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** Compare two climbs: **from $R$ to $2R$** (needs $\frac12mv^2$) and **from $R$ to infinity** (needs $\frac12mv_{esc}^2$).

**Step 1.** Climbs in units of $\frac{GMm}R$:

$$\underbrace{1-\tfrac12=\tfrac12}_{\text{from R to 2R}}\qquad\underbrace{1-0=1}_{\text{from R to infinity}}$$

**Step 2.** Twice the energy, so $v_{esc}^2=2v^2$ and $N=2$.

**✅ Answer.** $N=2$

**🔍 Does it make sense?** Half of the way out of the pit is already done at the height $R$. ✓

**🩺 Postmortem**

- **Where students slip:** Thinking $\frac14$ of the gravity means $4$ times the distance.
- **Remember:** At the height $R$ half of the pit is climbed.

</details>

---

<a id="ja3"></a>
### JA3 · A double star

`JEE Advanced 2021 · Paper 2` · numerical value · ★★☆

![JA3 A double star](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

Two stars with the masses $3M_S$ and $6M_S$ are $9R$ apart. $R$ is the distance of the Earth from the Sun, $M_S$ the mass of the Sun. The stars run on circles round their common centre of mass with the period $nT$, where $T$ is one year. Find $n$.

**What it tests:** Kepler for two stars.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** Both stars dance round one point between them, always opposite each other and with the same period.

**2. What do the words tell me?**

- round the common centre of mass → Kepler's law holds with the **sum** of the masses
- $9R$ apart → in the law stands the distance of the two stars
- Earth and Sun → our ruler: $R$, $M_S$, one year

**3. What do I want, and what is equal to what?**

- I want: $n$.
- **My strategy:** Compare with the Earth: **$T^2\propto\dfrac{d^3}{M_{total}}$.**

**4. Which concept, and why?**

- $T^2=\dfrac{4\pi^2d^3}{G(M_1+M_2)}$: $d$ is the distance between the stars.

📖 **Not clear yet? Read:** [Lesson 12: Two stars dance](./00-learn.md#12-two-stars-dance)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** Compare with the Earth: **$T^2\propto\dfrac{d^3}{M_{total}}$.**

**Step 1.** In years:

$$n^2=\dfrac{\underbrace{9^3}_{\text{distance}}}{\underbrace{3+6}_{\text{total mass}}}=81\quad\Rightarrow\quad n=9$$

**✅ Answer.** $n=9$

**🔍 Does it make sense?** Longer way: slower. More mass: faster. The third power wins. ✓

**🩺 Postmortem**

- **Where students slip:** Using the mass of only one star.
- **Remember:** Two bodies: distance between them, **sum** of the masses.

</details>

---

<a id="ja4"></a>
### JA4 · Away from Earth and Sun

`JEE Advanced 2017 · Paper 2` · single correct · ★★☆

![JA4 Away from Earth and Sun](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A rocket is shot from the Earth, straight away from the Sun. The Sun is $3\times10^5$ times as heavy as the Earth, and its distance is $2.5\times10^4$ times the radius of the Earth. The escape speed from the Earth alone is $11.2$ km/s. The smallest speed to leave Sun **and** Earth is closest to (forget the turning of the Earth and its orbit)

- **(A)** $22$ km/s
- **(B)** $42$ km/s
- **(C)** $62$ km/s
- **(D)** $72$ km/s

**What it tests:** Two pits, one inside the other.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** The rocket sits in the small pit of the Earth. This pit itself lies on the slope of the large pit of the Sun. It must climb out of both.

**2. What do the words tell me?**

- leave Sun and Earth → at the end the speed is zero, far away from both
- $11.2$ km/s → measures the pit of the Earth: $v_e^2=\frac{2GM}R$
- $3\times10^5$ and $2.5\times10^4$ → give the depth of the pit of the Sun compared with that of the Earth

**3. What do I want, and what is equal to what?**

- I want: The start speed $v$.
- **My strategy:** **Moving energy = depth of the Earth pit + depth of the Sun pit.** Compare the second with the first.

**4. Which concept, and why?**

- $U=-\dfrac{GMm}r$: The pit of gravity: zero very far away, deeper near the planet.

📖 **Not clear yet? Read:** [Lesson 7: Never to come back: escape speed](./00-learn.md#7-never-to-come-back-escape-speed) · [Lesson 6: A map with heights: the potential](./00-learn.md#6-a-map-with-heights-the-potential)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Moving energy = depth of the Earth pit + depth of the Sun pit.** Compare the second with the first.

**Step 1.** In units of $v_e^2$:

$$v^2=v_e^2\Big(\underbrace{1}_{\text{Earth}}+\underbrace{\dfrac{3\times10^5}{2.5\times10^4}=12}_{\text{Sun}}\Big)=13\thinspace v_e^2$$

**Step 2.** $v=\sqrt{13}\times11.2=40.4$ km/s. The closest option is $42$.

**✅ Answer.** (B) $42$ km/s

**🔍 Does it make sense?** The Sun is far away, but so heavy that its pit is $12$ times deeper here. ✓

**🩺 Postmortem**

- **Where students slip:** Adding speeds instead of energies.
- **Remember:** Several bodies: the depths of the pits add up.

</details>

---

<a id="ja5"></a>
### JA5 · A small extra force

`JEE Advanced 2024 · Paper 2` · single correct · ★★☆

![JA5 A small extra force](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A particle $m$ runs round a heavy body $M$ on a circle $r_0$ with the period $T_0$. Now an extra central force with the potential energy $V_c=\dfrac{m\alpha}{r^3}$ ($\alpha\gt0$) is added. The particle runs on the **same** circle, but with the period $T_1$. Then $\dfrac{T_1^2-T_0^2}{T_1^2}$ is

- **(A)** $\dfrac{3\alpha}{GMr_0^2}$
- **(B)** $\dfrac\alpha{2GMr_0^2}$
- **(C)** $\dfrac\alpha{GMr_0^2}$
- **(D)** $\dfrac{2\alpha}{GMr_0^2}$

**What it tests:** From energy to force, then a ratio.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The extra energy gets smaller outwards, so the extra force pushes outwards. The pull to the centre is weaker now, so the particle must run more slowly.

**2. What do the words tell me?**

- potential energy given → force $=-\frac{dV}{dr}$
- same circle → $r_0$ stays, only the period changes
- $\frac{T_1^2-T_0^2}{T_1^2}$ → this is $1-\frac{T_0^2}{T_1^2}$: only one ratio is needed

**3. What do I want, and what is equal to what?**

- I want: $\dfrac{T_0^2}{T_1^2}$.
- **My strategy:** On the same circle **the total pull is proportional to $\dfrac1{T^2}$.** So the ratio of the periods is the ratio of the pulls.

**4. Which concept, and why?**

- pull $=m\dfrac{4\pi^2}{T^2}r_0$: Needed for the circle.
- $F_c=-\dfrac{dV_c}{dr}=+\dfrac{3m\alpha}{r^4}$: Plus: outwards.

📖 **Not clear yet? Read:** [Lesson 8: A satellite is always falling](./00-learn.md#8-a-satellite-is-always-falling) · [Lesson 5: The gravity well](./00-learn.md#5-the-gravity-well)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** On the same circle **the total pull is proportional to $\dfrac1{T^2}$.** So the ratio of the periods is the ratio of the pulls.

**Step 1.** Ratio of the pulls:

$$\dfrac{T_0^2}{T_1^2}=\dfrac{\underbrace{\frac{GM}{r_0^2}-\frac{3\alpha}{r_0^4}}_{\text{with the extra force}}}{\underbrace{\frac{GM}{r_0^2}}_{\text{without}}}=1-\dfrac{3\alpha}{GMr_0^2}$$

**Step 2.** So $\dfrac{T_1^2-T_0^2}{T_1^2}=1-\dfrac{T_0^2}{T_1^2}=\dfrac{3\alpha}{GMr_0^2}$.

**✅ Answer.** (A) $\dfrac{3\alpha}{GMr_0^2}$

**🔍 Does it make sense?** It is positive: $T_1\gt T_0$, the particle is slower. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the factor $3$ from the derivative of $r^{-3}$.
- **Remember:** Same circle: $T^2\propto\frac1{\text{pull}}$.

</details>

---

<a id="ja6"></a>
### JA6 · The rod without tension

`JEE Advanced 2015 · Paper 2` · integer answer · ★★☆

![JA6 The rod without tension](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

A large ball $M$ is fixed. Two equal point masses $m$ lie on a line through its centre, joined by a light rigid rod of length $\ell$. They are free to move along the line. All three attract each other. When the nearer mass is at $r=3\ell$ from $M$, the rod has no tension if $m=k\left(\dfrac M{288}\right)$. Find $k$.

**What it tests:** When does a rod have nothing to do?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Both small masses fall towards $M$. The nearer one is pulled more strongly and would run ahead. But the two also attract each other and stay together. For one special $m$ the rod is not needed.

**2. What do the words tell me?**

- rigid rod → both masses have the **same** acceleration
- no tension → gravity alone gives the same acceleration to both
- $3\ell$ and $\ell$ → the farther mass is at $4\ell$

**3. What do I want, and what is equal to what?**

- I want: $m$ compared with $M$.
- **My strategy:** Write the acceleration of each mass from gravity alone and set: **acceleration of the near one = acceleration of the far one.**

**4. Which concept, and why?**

- near: pull of $M$ minus pull of the partner: The partner pulls it back.
- far: pull of $M$ plus pull of the partner: The partner pulls it forward.

📖 **Not clear yet? Read:** [Lesson 1: The apple and the Moon](./00-learn.md#1-the-apple-and-the-moon) · [Laws of Motion, Lesson 5: Draw the body alone](../03-laws-of-motion/00-learn.md#5-draw-the-body-alone)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** Write the acceleration of each mass from gravity alone and set: **acceleration of the near one = acceleration of the far one.**

**Step 1.** In units of $\frac G{\ell^2}$:

$$\underbrace{\dfrac M9-m}_{\text{near mass}}=\underbrace{\dfrac M{16}+m}_{\text{far mass}}$$

**Step 2.** $2m=\dfrac M9-\dfrac M{16}=\dfrac{7M}{144}$, so $m=\dfrac{7M}{288}$.

**✅ Answer.** $k=7$

**🔍 Does it make sense?** Smaller $m$: the partners hold each other too weakly, the rod must pull. ✓

**🩺 Postmortem**

- **Where students slip:** Setting the **force** of $M$ on the near one equal to the pull of the partner. The masses are not at rest.
- **Remember:** No tension: free bodies with equal acceleration.

</details>

---

<a id="ja7"></a>
### JA7 · A tremble on the circle

`JEE Advanced 2026 · Paper 2` · single correct · ★★★

![JA7 A tremble on the circle](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A particle of mass $m$ with the angular momentum $\ell$ runs on a circle $r_0$ under the attraction $F=-\dfrac k{r^2}$. It is pushed a little outwards, and $\ell$ stays the same. Then its distance swings to and fro round $r_0$. The period of this swing is

- **(A)** $\dfrac{2\pi\ell^3}{mk^2}$
- **(B)** $2\pi\sqrt{\dfrac mk}$
- **(C)** $\dfrac{2\pi\ell^3}{\sqrt3\thinspace mk^2}$
- **(D)** $\dfrac{2\pi\ell^3}{\sqrt5\thinspace mk^2}$

**What it tests:** A valley for the distance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** If the particle is a little too far out, it is too slow for a circle there and comes in. If it is too near, it is too fast and goes out. So the distance swings round $r_0$.

**2. What do the words tell me?**

- $\ell$ stays the same → the speed round the centre is fixed by the distance: $v=\frac\ell{mr}$
- small swing → near the bottom of a valley every motion is harmonic
- $\frac k{r^2}$ → like gravity, $k=GMm$

**3. What do I want, and what is equal to what?**

- I want: The period of the change of $r$.
- **My strategy:** Put the moving energy round the centre into the potential energy: **$U_{eff}(r)=\dfrac{\ell^2}{2mr^2}-\dfrac kr$.** The bottom gives $r_0$, the curvature gives the "spring constant".

**4. Which concept, and why?**

- bottom: $U_{eff}^{\thinspace \prime}=0$: This is the circle.
- $\omega^2=\dfrac{U_{eff}^{\thinspace \prime\prime}}m$: Near the bottom, the curvature is the spring constant.

📖 **Not clear yet? Read:** [Lesson 11: On an ellipse: two laws are enough](./00-learn.md#11-on-an-ellipse-two-laws-are-enough) · [Lesson 5: The gravity well](./00-learn.md#5-the-gravity-well) · [Oscillations, Lesson 10: Find the period of anything](../12-oscillations/00-learn.md#10-find-the-period-of-anything)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** Put the moving energy round the centre into the potential energy: **$U_{eff}(r)=\dfrac{\ell^2}{2mr^2}-\dfrac kr$.** The bottom gives $r_0$, the curvature gives the "spring constant".

**Step 1.** Bottom: $\ \dfrac{\ell^2}{mr_0^3}=\dfrac k{r_0^2}$, so $r_0=\dfrac{\ell^2}{mk}$.

**Step 2.** Curvature:

$$\underbrace{\dfrac{3\ell^2}{mr_0^4}=\dfrac{3k}{r_0^3}}_{\text{from the turning}}-\underbrace{\dfrac{2k}{r_0^3}}_{\text{from the pull}}=\dfrac k{r_0^3}$$

**Step 3.** $T=2\pi\sqrt{\dfrac{mr_0^3}k}$. With $r_0=\dfrac{\ell^2}{mk}$: $\ T=\dfrac{2\pi\ell^3}{mk^2}$.

**✅ Answer.** (A) $\dfrac{2\pi\ell^3}{mk^2}$

**🔍 Does it make sense?** This is exactly the time for one round. So the new path closes after one round: it is an ellipse, as Kepler says. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the part with $\ell$: then there would be no valley at all.
- **Remember:** Fixed $\ell$: use $U_{eff}$, then treat it like a valley.

</details>

---

<a id="ja8"></a>
### JA8 · One star feeds the other

`JEE Advanced 2022 · Paper 1` · numerical value · ★★★

![JA8 One star feeds the other](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

Two stars $A$ and $B$ have the same radius, but $M_B=2M_A$. Star $A$ loses mass until its radius is **half**; its density stays $\rho_A$. All the lost mass is laid as a thick shell round $B$, also with the density $\rho_A$. For the escape speeds afterwards $\dfrac{v_B}{v_A}=\sqrt{\dfrac{10n}{15^{1/3}}}$. Find $n$.

**What it tests:** Keep account of mass and volume.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** Star $A$ gets small and light. Star $B$ gets heavier and also a bit bigger. We count carefully how much goes over.

**2. What do the words tell me?**

- half the radius, same density → only $\frac18$ of volume and mass is left
- lost mass → $\frac78M_A$ goes to $B$
- shell with the density $\rho_A$ → its volume is $\frac78$ of the old volume of $A$

**3. What do I want, and what is equal to what?**

- I want: $\dfrac{v_B^2}{v_A^2}$.
- **My strategy:** The escape speed needs only mass and radius: **$v^2\propto\dfrac MR$.** So find new mass and new radius of both.

**4. Which concept, and why?**

- $v_e^2=\dfrac{2GM}R$: More mass or a smaller radius: harder to escape.
- volume $\propto R^3$: For the new radius of $B$.

📖 **Not clear yet? Read:** [Lesson 7: Never to come back: escape speed](./00-learn.md#7-never-to-come-back-escape-speed)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** The escape speed needs only mass and radius: **$v^2\propto\dfrac MR$.** So find new mass and new radius of both.

**Step 1.** $A$: mass $\frac18$, radius $\frac12$: $\ \dfrac MR=\dfrac14$ (in units of $\frac{M_A}R$).

**Step 2.** $B$: mass $2+\frac78=\frac{23}8$. Volume $1+\frac78=\frac{15}8$, so radius $\dfrac{15^{1/3}}2$.

**Step 3.** Ratio:

$$\dfrac{v_B^2}{v_A^2}=\dfrac{\underbrace{\frac{23}8\cdot\frac2{15^{1/3}}}_{\text{B}}}{\underbrace{\frac14}_{\text{A}}}=\dfrac{23}{15^{1/3}}$$

**Step 4.** $10n=23$, so $n=2.3$.

**✅ Answer.** $n=2.3$

**🔍 Does it make sense?** $v_B$ is about $3$ times $v_A$: $\sqrt{23/2.47}=3.05$. The heavy star holds much better. ✓

**🩺 Postmortem**

- **Where students slip:** Giving $B$ the new radius from its own density. The shell has the density of $A$.
- **Remember:** Same density: mass and volume go with $R^3$, $v_e\propto R$.

</details>

---

<a id="ja9"></a>
### JA9 · A wire down a deep well

`JEE Advanced 2014 · Paper 2` · single correct · ★★★

![JA9 A wire down a deep well](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

A planet has $\dfrac1{10}$ of the Earth's radius and the same density. A well goes down to the depth $\dfrac R5$ ($R$ is the radius of the planet). A wire of the same length and $10^{-3}$ kg/m is hung into it without touching. The force at the top to hold it is (Earth: radius $6\times10^6$ m, $g=10\ \mathrm{m/s^2}$)

- **(A)** $96$ N
- **(B)** $108$ N
- **(C)** $120$ N
- **(D)** $150$ N

**What it tests:** Gravity that changes along the wire.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The wire hangs in the well. Deep inside, gravity is weaker than at the surface. So not every piece of the wire has the same weight per kilogram.

**2. What do the words tell me?**

- same density, $\frac1{10}$ radius → $g\propto\rho R$: at the surface only $1\ \mathrm{m/s^2}$
- depth $\frac R5$ → the wire lies between $0.8R$ and $R$
- inside a planet → gravity grows evenly with the distance from the centre

**3. What do I want, and what is equal to what?**

- I want: The whole weight of the wire.
- **My strategy:** Gravity grows evenly along the wire. So we may use **mass of the wire $\times$ mean gravity** (mean of both ends).

**4. Which concept, and why?**

- $g(r)=g_s\thinspace \dfrac rR$: Inside a body with even density.

📖 **Not clear yet? Read:** [Lesson 3: Up the mountain, down the mine](./00-learn.md#3-up-the-mountain-down-the-mine) · [Lesson 13: Through the Earth: everything together](./00-learn.md#13-through-the-earth-everything-together)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** Gravity grows evenly along the wire. So we may use **mass of the wire $\times$ mean gravity** (mean of both ends).

**Step 1.** Weight:

$$F=\underbrace{10^{-3}\cdot1.2\times10^5=120\ \mathrm{kg}}_{\text{mass of the wire}}\times\underbrace{\dfrac{0.8+1}2=0.9}_{\text{mean gravity}}=108\ \mathrm N$$

**Step 2.** (Here $R=6\times10^5$ m, so the wire is $\frac R5=1.2\times10^5$ m long.)

**✅ Answer.** (B) $108$ N

**🔍 Does it make sense?** With the surface value everywhere: $120$ N. A little less is right. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $g=10$. The planet is small, so its gravity is small.
- **Remember:** Even density: $g_{surface}\propto\rho R$, inside $g\propto r$.

</details>

---

<a id="ja10"></a>
### JA10 · A cloud of circling particles

`JEE Advanced 2019 · Paper 1` · single correct · ★★★

![JA10 A cloud of circling particles](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

A round cloud of gas consists of particles of mass $m$. All run on circles round the common centre, and **all have the same kinetic energy $K$**. The density $\rho(r)$ does not change with time. The number of particles per volume $n(r)=\dfrac{\rho(r)}m$ is

- **(A)** $\dfrac K{2\pi r^2m^2G}$
- **(B)** $\dfrac K{\pi r^2m^2G}$
- **(C)** $\dfrac{3K}{\pi r^2m^2G}$
- **(D)** $\dfrac K{6\pi r^2m^2G}$

**What it tests:** From the speed to the mass inside, then to the density.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Each particle is held by the mass that lies inside its circle. Because all have the same speed, the mass inside must grow in a certain way with $r$.

**2. What do the words tell me?**

- circles → gravity of the mass inside $=$ force for the turn
- same $K$ → $mv^2=2K$ is the same for every $r$
- density → it follows from how much mass each thin shell adds

**3. What do I want, and what is equal to what?**

- I want: $n(r)$.
- **My strategy:** First **mass inside $M(r)$** from the circle. Then **density = added mass / added volume**.

**4. Which concept, and why?**

- $\dfrac{GM(r)m}{r^2}=\dfrac{mv^2}r$: Only the mass inside pulls.
- $\rho=\dfrac{dM}{4\pi r^2\thinspace dr}$: A thin shell has the volume $4\pi r^2\thinspace dr$.

📖 **Not clear yet? Read:** [Lesson 8: A satellite is always falling](./00-learn.md#8-a-satellite-is-always-falling) · [Lesson 3: Up the mountain, down the mine](./00-learn.md#3-up-the-mountain-down-the-mine)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** First **mass inside $M(r)$** from the circle. Then **density = added mass / added volume**.

**Step 1.** Mass inside:

$$\underbrace{\dfrac{GM(r)m}r}_{\text{pull times r}}=\underbrace{2K}_{\text{m v squared}}\quad\Rightarrow\quad M(r)=\dfrac{2K}{Gm}\thinspace r$$

**Step 2.** Per step $dr$ always the same mass is added: $\ \dfrac{dM}{dr}=\dfrac{2K}{Gm}$.

**Step 3.** $\rho=\dfrac{2K}{Gm}\cdot\dfrac1{4\pi r^2}=\dfrac K{2\pi Gm\thinspace r^2}$, so $n=\dfrac\rho m=\dfrac K{2\pi r^2m^2G}$.

**✅ Answer.** (A) $\dfrac K{2\pi r^2m^2G}$

**🔍 Does it make sense?** The cloud gets thinner outwards like $\frac1{r^2}$, but the mass still grows. Galaxies look like this. ✓

**🩺 Postmortem**

- **Where students slip:** Treating the cloud as a point mass in the centre. Then the speeds would fall with $r$.
- **Remember:** Same speed at every distance means $M(r)\propto r$.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Gravitation, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2014 Paper 2, 2015 Paper 1 and 2, 2017 Paper 2, 2019 Paper 1, 2021 Paper 2, 2022 Paper 1, 2023 Paper 1, 2024 Paper 2, 2026 Paper 2. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. JA7 also agrees with the official key of 2026. For the years before 2025 the official papers print no answers; there we rely on our own calculation. The questions of 2014 to 2019 are retold from public collections, not from the paper itself, so the order of the options can differ.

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
