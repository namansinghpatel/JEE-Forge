# Mechanical Properties of Fluids — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Eight drops become one · [JM2](#jm2) Two bubbles hold hands · [JM3](#jm3) A door between two liquids · [JM4](#jm4) A load on the tank · [JM5](#jm5) The rising bubble · [JM6](#jm6) Two tubes show the flow · [JM7](#jm7) A hollow ball just floats · [JM8](#jm8) The turning vessel · [JM9](#jm9) Two liquids behind a wall · [JM10](#jm10) A drop sits in a liquid

**🟥 JEE Advanced** — [JA1](#ja1) Two balls in two liquids · [JA2](#ja2) One drop becomes a cloud · [JA3](#ja3) Oil in one arm · [JA4](#ja4) Sandbags from the balloon · [JA5](#ja5) Water higher than the glass · [JA6](#ja6) The table tennis ball · [JA7](#ja7) A train in the tunnel · [JA8](#ja8) A tube that slides down · [JA9](#ja9) Which tank is empty first? · [JA10](#ja10) Through a small hole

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
| narrow, wide | $Av$ is the same, then Bernoulli |
| small hole, tank | $v=\sqrt{2gh}$, extra pressure helps |
| floats | weight $=$ weight of the displaced liquid |
| drops join or break | the volume stays, compare the radii |
| final speed | $v\propto\frac{r^2(\rho-\sigma)}\eta$ |
| bubble, drop, edge | $\frac{4S}r$, $\frac{2S}r$, $\frac Sr$ |
| vessel speeds up or turns | felt gravity, pseudo force |
| tank gets empty | integrate: difference of the roots |

Ask first: is the liquid **at rest** (depth and upthrust), **flowing** (area and Bernoulli) or is its **skin** at work (surface tension)?

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Eight drops become one

`JEE Main 2024 · 8 April, Shift 2` · numerical value · ★☆☆

![JM1 Eight drops become one](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

Small water droplets of radius $0.01$ mm fall with the final speed $10$ cm/s. $8$ of them join to one drop. Find its final speed in cm/s.

**What it tests:** How does the final speed depend on the size?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** A falling drop gets faster until the resistance of the air balances its weight. A larger drop is heavier, and its weight grows more than the resistance.

**2. What do the words tell me?**

- $8$ join → the volume is $8$ times as large, so the radius is only $2$ times
- final speed → weight $=$ resistance, no more acceleration
- $0.01$ mm → only the ratio is needed, a decoy

**3. What do I want, and what is equal to what?**

- I want: The new final speed.
- **My strategy:** First find the new radius from the volume. Then use **final speed $\propto r^2$.**

**4. Which concept, and why?**

- $v\propto r^2$: Weight goes with $r^3$, the resistance of Stokes with $r\thinspace v$. So $v\propto r^2$.

📖 **Not clear yet? Read:** [Lesson 11: Falling through a liquid](./00-learn.md#11-falling-through-a-liquid)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** First find the new radius from the volume. Then use **final speed $\propto r^2$.**

**Step 1.** Factor:

$$\dfrac{v_2}{v_1}=\Big(\underbrace{2}_{\text{radius}}\Big)^2=4$$

**Step 2.** $v_2=4\times10=40$ cm/s.

**✅ Answer.** $40$ cm/s

**🔍 Does it make sense?** Big raindrops really fall faster than drizzle. ✓

**🩺 Postmortem**

- **Where students slip:** Using $8$ for the radius, or $v\propto r$.
- **Remember:** $n$ equal drops join: $v\to n^{2/3}v$.

</details>

---

<a id="jm2"></a>
### JM2 · Two bubbles hold hands

`JEE Main 2025 · 22 January, Shift 1` · numerical value · ★☆☆

![JM2 Two bubbles hold hands](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

Two soap bubbles of the radii $2$ cm and $4$ cm touch each other. What is the radius of curvature (in cm) of the wall that they share?

**What it tests:** The small bubble has the higher pressure.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** In a small bubble the skin is more curved, so it presses harder. Where the two bubbles touch, the small one bulges into the large one.

**2. What do the words tell me?**

- soap bubble → two surfaces: extra pressure $\frac{4S}r$
- share a wall → this wall must hold the **difference** of the two pressures

**3. What do I want, and what is equal to what?**

- I want: The radius $R$ of the common wall.
- **My strategy:** **Extra pressure of the small one $-$ extra pressure of the large one = pressure held by the wall.**

**4. Which concept, and why?**

- $\Delta p=\dfrac{4S}r$: For a soap film. The $4S$ will cancel.

📖 **Not clear yet? Read:** [Lesson 13: The pressure in a bubble](./00-learn.md#13-the-pressure-in-a-bubble)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Extra pressure of the small one $-$ extra pressure of the large one = pressure held by the wall.**

**Step 1.** Without $4S$:

$$\underbrace{\dfrac12}_{\text{small bubble}}-\underbrace{\dfrac14}_{\text{large bubble}}=\underbrace{\dfrac1R}_{\text{common wall}}\quad\Rightarrow\quad R=4\ \mathrm{cm}$$

**✅ Answer.** $4$ cm

**🔍 Does it make sense?** If both were equal, the wall would be flat ($R\to\infty$). ✓

**🩺 Postmortem**

- **Where students slip:** Adding $\frac12+\frac14$.
- **Remember:** $\dfrac1R=\dfrac1{r_1}-\dfrac1{r_2}$ with $r_1$ the smaller one.

</details>

---

<a id="jm3"></a>
### JM3 · A door between two liquids

`JEE Main 2025 · 2 April, Shift 1` · numerical value · ★☆☆

![JM3 A door between two liquids](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A vessel $6$ m high is divided by a vertical wall. At the depth of $3$ m there is a small door of $100\ \mathrm{cm^2}$ in the wall. One side is full of water, the other side is full of a liquid with $1.5\times10^3\ \mathrm{kg/m^3}$. Which force (in N) keeps the door closed? ($g=10\ \mathrm{m/s^2}$)

**What it tests:** Only the difference pushes.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Both liquids press on the door, from both sides. The heavier liquid presses more. The door wants to open to the water side.

**2. What do the words tell me?**

- depth $3$ m → the pressure there counts, not the height $6$ m
- small door → the pressure is the same all over the door
- both sides full → the same depth on both sides

**3. What do I want, and what is equal to what?**

- I want: The force to hold the door.
- **My strategy:** **Pressure difference $\times$ area.**

**4. Which concept, and why?**

- $p=\rho gh$: Pressure at the depth $h$. The air presses on both sides alike and cancels.

📖 **Not clear yet? Read:** [Lesson 1: Pressure grows with depth](./00-learn.md#1-pressure-grows-with-depth)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Pressure difference $\times$ area.**

**Step 1.** Force:

$$F=\underbrace{(1500-1000)\cdot10\cdot3}_{\text{pressure difference}}\times\underbrace{0.01}_{\text{area in square metres}}=150\ \mathrm N$$

**✅ Answer.** $150$ N

**🔍 Does it make sense?** Like the weight of $15$ kg. For a small door this is a lot, but deep water presses strongly. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting to change $\mathrm{cm^2}$ to $\mathrm{m^2}$: $100\ \mathrm{cm^2}=0.01\ \mathrm{m^2}$.
- **Remember:** Two sides: use the **difference** of the densities.

</details>

---

<a id="jm4"></a>
### JM4 · A load on the tank

`JEE Main 2022 · 27 June, Shift 1` · numerical value · ★★☆

![JM4 A load on the tank](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

A large tank has the cross-section $0.5\ \mathrm{m^2}$ and a small opening near the bottom. A load of $25$ kg presses on the water from above. The water stands $40$ cm high. How fast (in cm/s) does the water come out? ($g=10\ \mathrm{m/s^2}$)

**What it tests:** Height and load both push.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The water is pushed out by its own height. The load presses on the surface and helps.

**2. What do the words tell me?**

- load on the water → an extra pressure: weight divided by the area of the tank
- small opening → the surface sinks so slowly that we take its speed as zero
- $25$ kg, $0.5\ \mathrm{m^2}$ → $250$ N on $0.5\ \mathrm{m^2}$: only $500$ Pa

**3. What do I want, and what is equal to what?**

- I want: The speed at the opening.
- **My strategy:** Bernoulli from the surface to the opening: **pressure of the load + pressure of the height = $\frac12\rho v^2$.**

**4. Which concept, and why?**

- $p+\frac12\rho v^2+\rho gh=$ constant: Along a stream without friction: what is missing in pressure is speed or height.

📖 **Not clear yet? Read:** [Lesson 8: Water from a hole](./00-learn.md#8-water-from-a-hole)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** Bernoulli from the surface to the opening: **pressure of the load + pressure of the height = $\frac12\rho v^2$.**

**Step 1.** Bernoulli:

$$\underbrace{\dfrac{250}{0.5}=500}_{\text{load}}+\underbrace{10^3\cdot10\cdot0.4=4000}_{\text{height}}=\tfrac12\cdot10^3v^2$$

**Step 2.** $v^2=9$, so $v=3$ m/s $=300$ cm/s.

**✅ Answer.** $300$ cm/s

**🔍 Does it make sense?** Without the load: $\sqrt8=2.83$ m/s. The load adds a little. ✓

**🩺 Postmortem**

- **Where students slip:** Dividing the load by the area of the small opening.
- **Remember:** Extra pressure on the surface: $v^2=2gh+\dfrac{2p}\rho$.

</details>

---

<a id="jm5"></a>
### JM5 · The rising bubble

`JEE Main 2020 · 4 September, Shift 1` · single correct · ★★☆

![JM5 The rising bubble](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

An air bubble of radius $1$ cm in water has the upward acceleration $9.8\ \mathrm{cm/s^2}$. The water has $1\ \mathrm{g/cm^3}$ and offers no resistance. The mass of the bubble is ($g=980\ \mathrm{cm/s^2}$)

- **(A)** $1.52$ g
- **(B)** $4.51$ g
- **(C)** $3.15$ g
- **(D)** $4.15$ g

**What it tests:** A light body that is nearly held still.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The water pushes the bubble up. The acceleration is very small, so the weight must be nearly as large as the upthrust.

**2. What do the words tell me?**

- $9.8\ \mathrm{cm/s^2}$ → only $\frac1{100}$ of $g$
- radius $1$ cm → volume $\frac43\pi=4.19\ \mathrm{cm^3}$
- no resistance → only weight and upthrust

**3. What do I want, and what is equal to what?**

- I want: The mass $m$.
- **My strategy:** **Upthrust $-$ weight = mass $\times$ acceleration.**

**4. Which concept, and why?**

- upthrust $=$ weight of the displaced liquid: Archimedes. It depends on the volume under the surface.
- $F_{net}=ma$: Up is positive.

📖 **Not clear yet? Read:** [Lesson 3: Upthrust: why things get lighter](./00-learn.md#3-upthrust-why-things-get-lighter)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Upthrust $-$ weight = mass $\times$ acceleration.**

**Step 1.** Newton:

$$\underbrace{4.19\cdot980}_{\text{upthrust}}-\underbrace{980\thinspace m}_{\text{weight}}=9.8\thinspace m$$

**Step 2.** Divide by $980$: $\ 4.19=m(1+0.01)$, so $m=4.15$ g.

**✅ Answer.** (D) $4.15$ g

**🔍 Does it make sense?** A little less than the displaced water ($4.19$ g): it rises slowly. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the mass of the air inside from a table. The number here comes from the motion.
- **Remember:** $m=\dfrac{\text{displaced mass}}{1+a/g}$.

</details>

---

<a id="jm6"></a>
### JM6 · Two tubes show the flow

`JEE Main 2026 · 21 January, Shift 1` · single correct · ★★☆

![JM6 Two tubes show the flow](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

Water flows through a horizontal tube with $6\ \mathrm{cm^2}$ at $A$ and $3\ \mathrm{cm^2}$ at $B$. In two upright tubes the water stands $5$ cm higher at $A$ than at $B$. The flow in $\mathrm{cm^3/s}$ is ($g=10\ \mathrm{m/s^2}$)

- **(A)** $100\sqrt3$
- **(B)** $\dfrac{200}{\sqrt3}$
- **(C)** $200\sqrt6$
- **(D)** $200\sqrt3$

**What it tests:** From a height to a speed to a flow.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** In the narrow part the water is faster. There its pressure is lower. The two upright tubes show this difference of pressure as a difference of height.

**2. What do the words tell me?**

- horizontal → no height in the equation of Bernoulli
- $6$ and $3$ → in the narrow part twice the speed
- $5$ cm higher → pressure difference $\rho g\cdot5$ cm

**3. What do I want, and what is equal to what?**

- I want: The flow $Q=A_1v_1$.
- **My strategy:** **Pressure difference shown by the tubes = gain of $\frac12\rho v^2$.** Then flow = area $\times$ speed.

**4. Which concept, and why?**

- $p+\frac12\rho v^2+\rho gh=$ constant: Along a stream without friction: what is missing in pressure is speed or height.
- $A_1v_1=A_2v_2$: The same water passes everywhere: narrow means fast.

📖 **Not clear yet? Read:** [Lesson 7: Bernoulli: energy of flowing water](./00-learn.md#7-bernoulli-energy-of-flowing-water) · [Lesson 6: Narrow means fast](./00-learn.md#6-narrow-means-fast)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Pressure difference shown by the tubes = gain of $\frac12\rho v^2$.** Then flow = area $\times$ speed.

**Step 1.** With $v_2=2v_1$ in cm and s:

$$\underbrace{1000\cdot5}_{\text{height difference}}=\underbrace{\tfrac12(4v_1^2-v_1^2)}_{\text{gain of speed}}\quad\Rightarrow\quad v_1=\dfrac{100}{\sqrt3}$$

**Step 2.** $Q=6\cdot\dfrac{100}{\sqrt3}=200\sqrt3\approx346\ \mathrm{cm^3/s}$.

**✅ Answer.** (D) $200\sqrt3$

**🔍 Does it make sense?** Speeds: $58$ and $115$ cm/s, quite normal for water in a pipe. ✓

**🩺 Postmortem**

- **Where students slip:** Mixing cm and m: $g=1000\ \mathrm{cm/s^2}$ here.
- **Remember:** Narrow: fast and **low** pressure.

</details>

---

<a id="jm7"></a>
### JM7 · A hollow ball just floats

`JEE Main 2020 · 5 September, Shift 1` · single correct · ★★☆

![JM7 A hollow ball just floats](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

A hollow ball with the outer radius $R$ floats just under the water surface. Its material is $\dfrac{27}8$ times as dense as water. The inner radius $r$ is about

- **(A)** $\dfrac23R$
- **(B)** $\dfrac49R$
- **(C)** $\dfrac13R$
- **(D)** $\dfrac89R$

**What it tests:** Weight of the shell, water of the whole ball.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** The material is heavier than water, but the ball is hollow. It displaces as much water as a full ball of radius $R$.

**2. What do the words tell me?**

- just floats under water → the **whole** ball is under water: weight $=$ upthrust
- hollow → only the shell has mass: volume $R^3-r^3$
- $\frac{27}8$ → $\left(\frac32\right)^3$, but the third root of the result will not be nice

**3. What do I want, and what is equal to what?**

- I want: $r$ compared with $R$.
- **My strategy:** **Weight of the shell = weight of the water in a ball of radius $R$.**

**4. Which concept, and why?**

- upthrust $=$ weight of the displaced liquid: Archimedes. It depends on the volume under the surface.

📖 **Not clear yet? Read:** [Lesson 4: Floating: finding the balance](./00-learn.md#4-floating-finding-the-balance)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Weight of the shell = weight of the water in a ball of radius $R$.**

**Step 1.** Without $\frac43\pi g$:

$$\underbrace{\dfrac{27}8(R^3-r^3)}_{\text{shell}}=\underbrace{R^3}_{\text{displaced water}}\quad\Rightarrow\quad\dfrac{r^3}{R^3}=1-\dfrac8{27}=\dfrac{19}{27}$$

**Step 2.** $\dfrac rR=\dfrac{2.67}3=0.89\approx\dfrac89$.

**✅ Answer.** (D) $\dfrac89R$

**🔍 Does it make sense?** The wall is thin: about $\frac19R$. Heavy material needs much empty space. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting that the displaced water belongs to the **outer** radius.
- **Remember:** Hollow ball: $1-\left(\dfrac rR\right)^3=\dfrac{\rho_{water}}{\rho_{shell}}$.

</details>

---

<a id="jm8"></a>
### JM8 · The turning vessel

`JEE Main 2020 · 2 September, Shift 1` · single correct · ★★☆

![JM8 The turning vessel](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A cylindrical vessel with a liquid turns about its axis with $\omega$. The radius is $5$ cm. The liquid stands higher at the wall than in the middle. The height difference $h$ (in cm, with $g$ in $\mathrm{cm/s^2}$) is

- **(A)** $\dfrac{2\omega^2}{25g}$
- **(B)** $\dfrac{5\omega^2}{2g}$
- **(C)** $\dfrac{25\omega^2}{2g}$
- **(D)** $\dfrac{2\omega^2}{5g}$

**What it tests:** The surface becomes a bowl.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The liquid is driven outwards and piles up at the wall. The surface gets the form of a bowl. The faster it turns, the deeper the bowl.

**2. What do the words tell me?**

- turns about its axis → on the turning liquid a pseudo force $m\omega^2r$ acts outwards
- surface at rest in the vessel → along the surface no force is left: it is a place of equal energy
- $5$ cm → put in $r=5$ at the end

**3. What do I want, and what is equal to what?**

- I want: $h$.
- **My strategy:** Seen from the turning vessel: **energy gained outwards = energy needed to climb.**

**4. Which concept, and why?**

- work of the pseudo force: $\frac12m\omega^2r^2$: Area under $m\omega^2r$ from $0$ to $r$.

📖 **Not clear yet? Read:** [Lesson 5: Water in a moving vessel](./00-learn.md#5-water-in-a-moving-vessel) · [Laws of Motion, Lesson 12: Seen from a moving seat: pseudo force](../03-laws-of-motion/00-learn.md#12-seen-from-a-moving-seat-pseudo-force)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** Seen from the turning vessel: **energy gained outwards = energy needed to climb.**

**Step 1.** For a bit of liquid:

$$\underbrace{mgh}_{\text{climb}}=\underbrace{\tfrac12m\omega^2r^2}_{\text{driven outwards}}\quad\Rightarrow\quad h=\dfrac{\omega^2r^2}{2g}$$

**Step 2.** $r=5$: $\ h=\dfrac{25\omega^2}{2g}$.

**✅ Answer.** (C) $\dfrac{25\omega^2}{2g}$

**🔍 Does it make sense?** No density in the result: water and mercury make the same bowl. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the $\frac12$, because the force grows with $r$.
- **Remember:** Turning liquid: a parabola, $h=\dfrac{\omega^2r^2}{2g}$.

</details>

---

<a id="jm9"></a>
### JM9 · Two liquids behind a wall

`JEE Main 2020 · 8 January, Shift 2` · single correct · ★★★

![JM9 Two liquids behind a wall](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

Two liquids that do not mix stand behind a square wall of side $10$ m, each $5$ m high. The upper one has the density $\rho_1$, the lower one $\rho_2=2\rho_1$. The ratio of the force on the upper half of the wall to the force on the lower half is

- **(A)** $\dfrac13$
- **(B)** $\dfrac12$
- **(C)** $\dfrac14$
- **(D)** $\dfrac23$

**What it tests:** The upper liquid presses below too.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The pressure grows from top to bottom. In the lower half the lower liquid presses, and also the whole weight of the upper liquid.

**2. What do the words tell me?**

- each $5$ m high → both halves of the wall have the same area
- pressure grows evenly in each liquid → use the mean pressure of each half
- $\rho_2=2\rho_1$ → below, the pressure grows twice as fast

**3. What do I want, and what is equal to what?**

- I want: $F_{up}:F_{down}$.
- **My strategy:** Equal areas, so **the ratio of the forces is the ratio of the mean pressures.**

**4. Which concept, and why?**

- mean pressure $=$ half of (top $+$ bottom): Because the pressure grows evenly.

📖 **Not clear yet? Read:** [Lesson 1: Pressure grows with depth](./00-learn.md#1-pressure-grows-with-depth)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** Equal areas, so **the ratio of the forces is the ratio of the mean pressures.**

**Step 1.** In units of $\rho_1g\cdot5$ m: top $0$, border $1$, bottom $1+2=3$.

**Step 2.** Mean values:

$$\dfrac{F_{up}}{F_{down}}=\dfrac{\underbrace{\frac{0+1}2}_{\text{upper half}}}{\underbrace{\frac{1+3}2}_{\text{lower half}}}=\dfrac14$$

**✅ Answer.** (C) $\dfrac14$

**🔍 Does it make sense?** With only one liquid it would be $1:3$. The heavier liquid below makes it more unequal. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the pressure of the upper liquid in the lower half: this gives $\frac12$.
- **Remember:** Layers: carry the pressure of the layer above with you.

</details>

---

<a id="jm10"></a>
### JM10 · A drop sits in a liquid

`JEE Main 2022 · 25 July, Shift 2` · single correct · ★★★

![JM10 A drop sits in a liquid](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A drop of a liquid with the density $\rho$ floats **half** under the surface of another liquid with the density $\sigma$ and the surface tension $7.5\times10^{-4}$ N/cm. The radius of the drop in cm is ($g=10\ \mathrm{m/s^2}$, densities in $\mathrm{kg/m^3}$)

- **(A)** $\dfrac{15}{\sqrt{2\rho-\sigma}}$
- **(B)** $\dfrac{15}{\sqrt{\rho-\sigma}}$
- **(C)** $\dfrac3{2\sqrt{\rho-\sigma}}$
- **(D)** $\dfrac3{20\sqrt{2\rho-\sigma}}$

**What it tests:** Three forces, and the skin is one of them.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The drop is so small that the skin of the liquid helps to carry it. Along the circle where it touches the surface, the skin pulls it up.

**2. What do the words tell me?**

- half under the surface → upthrust from half of the volume; the skin touches along the largest circle
- surface tension → force per length: $S\cdot2\pi r$
- floats → weight $=$ upthrust $+$ pull of the skin

**3. What do I want, and what is equal to what?**

- I want: The radius $r$.
- **My strategy:** **Weight = upthrust of the half ball + pull of the skin.**

**4. Which concept, and why?**

- pull of the skin $=S\cdot2\pi r$: Length of the circle times the force per length.
- upthrust $=$ weight of the displaced liquid: Archimedes. It depends on the volume under the surface.

📖 **Not clear yet? Read:** [Lesson 12: The skin of water](./00-learn.md#12-the-skin-of-water) · [Lesson 4: Floating: finding the balance](./00-learn.md#4-floating-finding-the-balance)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Weight = upthrust of the half ball + pull of the skin.**

**Step 1.** Balance:

$$\underbrace{\tfrac43\pi r^3\rho g}_{\text{weight}}=\underbrace{\tfrac23\pi r^3\sigma g}_{\text{upthrust}}+\underbrace{2\pi rS}_{\text{skin}}$$

**Step 2.** $\dfrac23r^2g(2\rho-\sigma)=2S$, so $r^2=\dfrac{3S}{(2\rho-\sigma)g}$.

**Step 3.** $S=7.5\times10^{-4}$ N/cm $=0.075$ N/m: $\ r^2=\dfrac{3\cdot0.075}{10\thinspace (2\rho-\sigma)}=\dfrac{0.0225}{2\rho-\sigma}\ \mathrm{m^2}$.

**Step 4.** $r=\dfrac{0.15}{\sqrt{2\rho-\sigma}}$ m $=\dfrac{15}{\sqrt{2\rho-\sigma}}$ cm.

**✅ Answer.** (A) $\dfrac{15}{\sqrt{2\rho-\sigma}}$

**🔍 Does it make sense?** $2\rho\gt\sigma$ is needed: a lighter drop would come out more than half. ✓

**🩺 Postmortem**

- **Where students slip:** Mixing the units: change N/cm to N/m, and at the end m to cm.
- **Remember:** Small body on a surface: do not forget the skin, $S\times$ length of the line.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Two balls in two liquids

`JEE Advanced 2016 · Paper 1` · integer answer · ★☆☆

![JA1 Two balls in two liquids](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

Two balls $P$ and $Q$ have the density $8\ \mathrm{g/cm^3}$ and the diameters $1$ cm and $0.5$ cm. $P$ falls in a liquid with $0.8\ \mathrm{g/cm^3}$ and the viscosity $3$, $Q$ in one with $1.6\ \mathrm{g/cm^3}$ and the viscosity $2$ (SI units). Find the ratio of the final speeds of $P$ and $Q$.

**What it tests:** Three factors in one ratio.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** Each ball gets faster until weight, upthrust and resistance are in balance. Then it falls with steady speed.

**2. What do the words tell me?**

- final speed → weight $-$ upthrust $=$ resistance
- diameters $1$ and $0.5$ → radius ratio $2$
- two liquids → they differ in density **and** viscosity

**3. What do I want, and what is equal to what?**

- I want: $v_P:v_Q$.
- **My strategy:** Write the final speed as a product and **compare factor by factor**.

**4. Which concept, and why?**

- $v=\dfrac{2r^2(\rho-\sigma)g}{9\eta}$: From $6\pi\eta rv=\frac43\pi r^3(\rho-\sigma)g$.

📖 **Not clear yet? Read:** [Lesson 11: Falling through a liquid](./00-learn.md#11-falling-through-a-liquid)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** Write the final speed as a product and **compare factor by factor**.

**Step 1.** Ratio:

$$\dfrac{v_P}{v_Q}=\underbrace{2^2}_{\text{radius squared}}\cdot\underbrace{\dfrac{8-0.8}{8-1.6}=\dfrac98}_{\text{density difference}}\cdot\underbrace{\dfrac23}_{\text{viscosity, upside down}}=3$$

**✅ Answer.** $3$

**🔍 Does it make sense?** $P$ is larger and faster, although its liquid is thicker. ✓

**🩺 Postmortem**

- **Where students slip:** Using $\frac32$ for the viscosity. A thicker liquid makes it **slower**.
- **Remember:** $v\propto\dfrac{r^2(\rho-\sigma)}\eta$.

</details>

---

<a id="ja2"></a>
### JA2 · One drop becomes a cloud

`JEE Advanced 2017 · Paper 1` · integer answer · ★☆☆

![JA2 One drop becomes a cloud](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

A drop of radius $R=10^{-2}$ m has the surface tension $S=\dfrac{0.1}{4\pi}$ N/m. It breaks into $K$ equal drops. The total surface energy grows by $10^{-3}$ J. $K=10^\alpha$. Find $\alpha$.

**What it tests:** Same volume, more skin.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** When a drop breaks, the amount of liquid stays the same, but there is much more surface. New surface costs energy.

**2. What do the words tell me?**

- $K$ equal drops → same total volume: $r=\frac R{K^{1/3}}$
- surface energy → $S\times$ area
- $\frac{0.1}{4\pi}$ → made so that $4\pi$ cancels

**3. What do I want, and what is equal to what?**

- I want: $K$.
- **My strategy:** **Added energy = $S\times$ added area.** Express the new area with $K$.

**4. Which concept, and why?**

- new area $=K\cdot4\pi r^2=4\pi R^2\cdot K^{1/3}$: $K$ drops, each area smaller by $K^{2/3}$.

📖 **Not clear yet? Read:** [Lesson 12: The skin of water](./00-learn.md#12-the-skin-of-water)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Added energy = $S\times$ added area.** Express the new area with $K$.

**Step 1.** Energy:

$$10^{-3}=\underbrace{\dfrac{0.1}{4\pi}\cdot4\pi\cdot10^{-4}=10^{-5}}_{\text{energy of the first drop}}\cdot\underbrace{(K^{1/3}-1)}_{\text{added part}}$$

**Step 2.** $K^{1/3}-1=100$, so $K^{1/3}\approx100$ and $K\approx10^6$.

**✅ Answer.** $\alpha=6$

**🔍 Does it make sense?** The surface got about $100$ times as large, each drop is $100$ times smaller in radius. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $K$ times the energy. The area grows only with $K^{1/3}$.
- **Remember:** Break into $K$ drops: area $\times K^{1/3}$.

</details>

---

<a id="ja3"></a>
### JA3 · Oil in one arm

`JEE Advanced 2020 · Paper 1` · single correct · ★★☆

![JA3 Oil in one arm](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

An open U-tube of even width contains water, $0.29$ m high in each arm. Kerosene ($800\ \mathrm{kg/m^3}$, water $1000$) is poured into the left arm until its column is $0.1$ m long. The ratio $\dfrac{h_1}{h_2}$ of the total heights left : right is

- **(A)** $\dfrac{15}{14}$
- **(B)** $\dfrac{35}{33}$
- **(C)** $\dfrac76$
- **(D)** $\dfrac54$

**What it tests:** Same height, same pressure.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The oil presses the water down on the left, so the water rises on the right. The oil is lighter, so the left side stands higher in all.

**2. What do the words tell me?**

- open, even width → what sinks on the left rises on the right
- column of $0.1$ m oil → presses like $0.08$ m of water
- total height → left: water $+$ oil

**3. What do I want, and what is equal to what?**

- I want: $h_1$ and $h_2$, measured from the bottom.
- **My strategy:** **At the border between oil and water the pressure is the same as in the right arm at this height.** Also: the water is not lost.

**4. Which concept, and why?**

- $\rho_oh_o=\rho_w\Delta$: $\Delta$ is how much higher the water stands on the right.

📖 **Not clear yet? Read:** [Lesson 1: Pressure grows with depth](./00-learn.md#1-pressure-grows-with-depth)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **At the border between oil and water the pressure is the same as in the right arm at this height.** Also: the water is not lost.

**Step 1.** Water levels:

$$\underbrace{x+y=0.58}_{\text{all the water}}\qquad\underbrace{y-x=0.08}_{\text{balances the oil}}\quad\Rightarrow\quad x=0.25,\ y=0.33$$

**Step 2.** $h_1=0.25+0.10=0.35$, $\ h_2=0.33$: ratio $\dfrac{35}{33}$.

**✅ Answer.** (B) $\dfrac{35}{33}$

**🔍 Does it make sense?** The left side is $2$ cm higher: this is $0.1\cdot0.2$, the part that oil is lighter. ✓

**🩺 Postmortem**

- **Where students slip:** Letting the water stay at $0.29$ m on one side.
- **Remember:** U-tube: down on the one side, up by the same on the other.

</details>

---

<a id="ja4"></a>
### JA4 · Sandbags from the balloon

`JEE Advanced 2020 · Paper 2` · numerical value · ★★☆

![JA4 Sandbags from the balloon](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A hot air balloon has the total mass $480$ kg and floats at the height $100$ m. $N$ sandbags of $1$ kg each are thrown out. Then it floats near $150$ m, with the same volume. The density of the air is $\rho=\rho_0e^{-h/h_0}$ with $h_0=6000$ m. Find $N$.

**What it tests:** Thinner air carries less.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** Higher up the air is thinner and pushes up less. So the balloon must be lighter to float there.

**2. What do the words tell me?**

- floats → mass of the balloon $=$ mass of the displaced air
- same volume → the carried mass is proportional to the density of the air
- $50$ m higher → small against $6000$ m

**3. What do I want, and what is equal to what?**

- I want: $N$.
- **My strategy:** **Mass that floats $\propto$ density of the air.** Compare the two heights.

**4. Which concept, and why?**

- $e^{-x}\approx1-x$ for small $x$: Here $x=\frac{50}{6000}$.

📖 **Not clear yet? Read:** [Lesson 4: Floating: finding the balance](./00-learn.md#4-floating-finding-the-balance)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Mass that floats $\propto$ density of the air.** Compare the two heights.

**Step 1.** Ratio of the masses:

$$\underbrace{\dfrac{480-N}{480}}_{\text{new : old mass}}=\underbrace{e^{-50/6000}}_{\text{new : old density}}\approx1-\dfrac1{120}$$

**Step 2.** $N=\dfrac{480}{120}=4$.

**✅ Answer.** $N=4$

**🔍 Does it make sense?** Exactly $3.98$. Bags come whole, so $4$. ✓

**🩺 Postmortem**

- **Where students slip:** Calculating both densities with $\rho_0$. It cancels.
- **Remember:** Floating at two heights: ratio of masses $=$ ratio of densities.

</details>

---

<a id="ja5"></a>
### JA5 · Water higher than the glass

`JEE Advanced 2020 · Paper 1` · numerical value · ★★☆

![JA5 Water higher than the glass](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A glass can be filled a little above its rim. Think of the water above the rim as a flat disc of the height $h$ with half-round edges. The water flows over when the pressure at the bottom of this disc becomes larger than the skin can hold. Water: $10^3\ \mathrm{kg/m^3}$, $S=0.07$ N/m, $g=10\ \mathrm{m/s^2}$. Find $h$ in mm.

**What it tests:** What can a curved skin hold?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** The water above the rim wants to flow away sideways. At the edge the skin is curved and holds it back like the wall of a small balloon.

**2. What do the words tell me?**

- half-round edge → radius of the curve $\frac h2$
- pressure at the bottom → $\rho gh$
- disc is wide → only one direction is strongly curved: $\Delta p=\frac S{r}$, not $\frac{2S}r$

**3. What do I want, and what is equal to what?**

- I want: $h$.
- **My strategy:** **Pressure of the water at the bottom = pressure that the curved skin holds.**

**4. Which concept, and why?**

- $\Delta p=S\left(\dfrac1{r_1}+\dfrac1{r_2}\right)$: Here $r_1=\frac h2$ and $r_2$ is very large (the rim).

📖 **Not clear yet? Read:** [Lesson 12: The skin of water](./00-learn.md#12-the-skin-of-water) · [Lesson 13: The pressure in a bubble](./00-learn.md#13-the-pressure-in-a-bubble)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Pressure of the water at the bottom = pressure that the curved skin holds.**

**Step 1.** Set equal:

$$\underbrace{\rho gh}_{\text{water at the bottom}}=\underbrace{\dfrac S{h/2}}_{\text{curved skin}}\quad\Rightarrow\quad h=\sqrt{\dfrac{2S}{\rho g}}$$

**Step 2.** $h=\sqrt{\dfrac{0.14}{10^4}}=3.74\times10^{-3}$ m $=3.74$ mm.

**✅ Answer.** $3.74$ mm

**🔍 Does it make sense?** Try it at home: about $3$ to $4$ mm are possible with a clean glass. ✓

**🩺 Postmortem**

- **Where students slip:** Using $\frac{2S}r$ as for a round drop.
- **Remember:** Edge like a cylinder: $\dfrac Sr$. Ball: $\dfrac{2S}r$. Soap bubble: $\dfrac{4S}r$.

</details>

---

<a id="ja6"></a>
### JA6 · The table tennis ball

`JEE Advanced 2024 · Paper 2` · one or more correct · ★★☆

![JA6 The table tennis ball](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

A table tennis ball (radius $\frac32\times10^{-2}$ m, mass $\frac{22}7\times10^{-3}$ kg) is slowly pushed down to the depth $d=0.7$ m in water and released from rest. It leaves the water with the speed $v$ and rises to the height $H$. Which are correct? ($\pi=\frac{22}7$, $g=10$, water $10^3\ \mathrm{kg/m^3}$, viscosity $10^{-3}$ Pa s)

- **(A)** The work done in pushing the ball down is $0.077$ J.
- **(B)** Without viscous force $v=7$ m/s.
- **(C)** Without viscous force $H=1.4$ m.
- **(D)** Net force without viscosity : largest viscous force $=\frac{500}9$.

**What it tests:** Work in, speed out.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** The light ball is pushed up strongly by the water. We must work against this push when we bring it down. When released, this work becomes speed.

**2. What do the words tell me?**

- slowly pushed → work $=$ (upthrust $-$ weight) $\times$ depth
- without viscous force → the same net force works on the way up
- largest viscous force → at the largest speed: $6\pi\eta rv$

**3. What do I want, and what is equal to what?**

- I want: Work, $v$, $H$ and the ratio of the forces.
- **My strategy:** First the **net force = upthrust $-$ weight**. Everything else follows from it with energy.

**4. Which concept, and why?**

- upthrust $=$ weight of the displaced liquid: Archimedes. It depends on the volume under the surface.
- $F_v=6\pi\eta rv$: Stokes.

📖 **Not clear yet? Read:** [Lesson 3: Upthrust: why things get lighter](./00-learn.md#3-upthrust-why-things-get-lighter) · [Lesson 10: Sticky liquids](./00-learn.md#10-sticky-liquids) · [Work and Energy, Lesson 2: Work makes speed](../04-work-energy-power/00-learn.md#2-work-makes-speed)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** First the **net force = upthrust $-$ weight**. Everything else follows from it with energy.

**Step 1.** Net force:

$$\underbrace{\tfrac43\cdot\tfrac{22}7\cdot\tfrac{27}8\cdot10^{-6}\cdot10^4=0.1414}_{\text{upthrust}}-\underbrace{0.0314}_{\text{weight}}=0.11\ \mathrm N$$

**Step 2.** Work: $0.11\cdot0.7=0.077$ J. **(A) true.**

**Step 3.** Speed: $\ v^2=\dfrac{2\cdot0.077}{0.00314}=49$, $v=7$ m/s. **(B) true.**

**Step 4.** Height: $\ H=\dfrac{v^2}{2g}=2.45$ m, not $1.4$. **(C) false.**

**Step 5.** Viscous: $6\pi\eta rv=1.98\times10^{-3}$ N. Ratio $\dfrac{0.11}{0.00198}=55.6=\dfrac{500}9$. **(D) true.**

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** The viscous force is tiny against the net force, so leaving it out was fine. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the weight in the net force.
- **Remember:** Light ball in water: the net force upwards is upthrust minus weight.

</details>

---

<a id="ja7"></a>
### JA7 · A train in the tunnel

`JEE Advanced 2020 · Paper 2` · integer answer · ★★★

![JA7 A train in the tunnel](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A train with the cross-section $S_t$ drives with $v_t$ in a long tunnel of the cross-section $S_0=4S_t$. The air in front of it flows back between the train and the walls. The air pressure in front is $p_0$, beside the train it is $p$. $p_0-p=\dfrac7{2N}\rho v_t^2$. Find $N$.

**What it tests:** Sit in the train.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Seen from the train, the air comes with the speed of the train and must squeeze through the narrow gap. There it gets faster, and its pressure falls.

**2. What do the words tell me?**

- air at rest in the tunnel → seen from the train it comes with $v_t$
- $S_0=4S_t$ → the gap beside the train is $3S_t$
- steady with respect to the train → Bernoulli may be used only in this frame

**3. What do I want, and what is equal to what?**

- I want: $p_0-p$.
- **My strategy:** In the frame of the train: first **area $\times$ speed** gives the speed in the gap, then **Bernoulli** gives the pressure.

**4. Which concept, and why?**

- $A_1v_1=A_2v_2$: The same water passes everywhere: narrow means fast.
- $p+\frac12\rho v^2+\rho gh=$ constant: Along a stream without friction: what is missing in pressure is speed or height.

📖 **Not clear yet? Read:** [Lesson 6: Narrow means fast](./00-learn.md#6-narrow-means-fast) · [Lesson 7: Bernoulli: energy of flowing water](./00-learn.md#7-bernoulli-energy-of-flowing-water)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** In the frame of the train: first **area $\times$ speed** gives the speed in the gap, then **Bernoulli** gives the pressure.

**Step 1.** Speed in the gap:

$$\underbrace{4S_t\cdot v_t}_{\text{before the train}}=\underbrace{3S_t\cdot v}_{\text{beside the train}}\quad\Rightarrow\quad v=\tfrac43v_t$$

**Step 2.** $p_0-p=\dfrac12\rho\left(\dfrac{16}9-1\right)v_t^2=\dfrac7{18}\rho v_t^2$.

**Step 3.** $2N=18$, so $N=9$.

**✅ Answer.** $N=9$

**🔍 Does it make sense?** Lower pressure beside the train: this is why windows rattle in a tunnel. ✓

**🩺 Postmortem**

- **Where students slip:** Using Bernoulli in the frame of the tunnel. There the flow is not steady.
- **Remember:** Moving body in a fluid: change to the frame of the body first.

</details>

---

<a id="ja8"></a>
### JA8 · A tube that slides down

`JEE Advanced 2021 · Paper 1` · one or more correct · ★★★

![JA8 A tube that slides down](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

An upright tube of the inner diameter $d$, filled with water, stands with its slanted base on a slope of $45^\circ$ and moves down the slope with the constant acceleration $a$. Point 1 is the **lower**, point 2 the upper end of the base. $\beta=\dfrac{P_1-P_2}{\rho gd}$. Which are correct?

- **(A)** $\beta=0$ when $a=\frac g{\sqrt2}$
- **(B)** $\beta\gt0$ when $a=\frac g{\sqrt2}$
- **(C)** $\beta=\frac{\sqrt2-1}{\sqrt2}$ when $a=\frac g2$
- **(D)** $\beta=\frac1{\sqrt2}$ when $a=\frac g2$

**What it tests:** Pressure along the slope.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** If the tube rests, the lower end of the base has the higher pressure. When the tube slides freely, the water is "weightless" along the slope, and the difference vanishes.

**2. What do the words tell me?**

- base along the slope → the two points are $d\sqrt2$ apart, because the diameter $d$ is horizontal
- moves down with $a$ → along the slope the water feels only $g\sin45^\circ-a$
- $\frac g{\sqrt2}$ → this is exactly $g\sin45^\circ$: free sliding

**3. What do I want, and what is equal to what?**

- I want: $\beta$ for two values of $a$.
- **My strategy:** **Pressure difference = density $\times$ felt gravity along the line $\times$ length of the line.**

**4. Which concept, and why?**

- $P_1-P_2=\rho\thinspace (g\sin\theta-a)\thinspace s$: $s$ is the distance of the points along the slope.

📖 **Not clear yet? Read:** [Lesson 5: Water in a moving vessel](./00-learn.md#5-water-in-a-moving-vessel)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Pressure difference = density $\times$ felt gravity along the line $\times$ length of the line.**

**Step 1.** With $s=d\sqrt2$:

$$\beta=\dfrac{\underbrace{\left(\frac g{\sqrt2}-a\right)}_{\text{felt along the slope}}\sqrt2}g=1-\sqrt2\thinspace \dfrac ag$$

**Step 2.** $a=\dfrac g{\sqrt2}$: $\ \beta=0$. **(A) true, (B) false.**

**Step 3.** $a=\dfrac g2$: $\ \beta=1-\dfrac1{\sqrt2}=\dfrac{\sqrt2-1}{\sqrt2}$. **(C) true, (D) false.**

**✅ Answer.** (A), (C)

**🔍 Does it make sense?** $a=0$: $\beta=1$, because the lower end lies $d$ deeper. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $d$ as the distance along the slope.
- **Remember:** Accelerated liquid: use the felt gravity $\vec g-\vec a$.

</details>

---

<a id="ja9"></a>
### JA9 · Which tank is empty first?

`JEE Advanced 2024 · Paper 1` · numerical value · ★★★

![JA9 Which tank is empty first?](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

Two equal large tanks stand on a building of the height $H$. Both are filled to the height $h$ and have an equal small hole near the bottom. At tank 2 a pipe of the same width leads from the hole down to the ground. The tanks need the times $t_1$ and $t_2$ to get empty. $H=\dfrac{16}9h$. Find $\dfrac{t_1}{t_2}$.

**What it tests:** The pipe makes the water faster.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** From tank 1 the water falls out freely. At tank 2 the water in the long pipe pulls the rest behind it. So the water comes out as if the tank stood much higher.

**2. What do the words tell me?**

- hole → speed $\sqrt{2gy}$ with the height $y$ of the water
- pipe to the ground → the open end is $H$ lower: speed $\sqrt{2g(y+H)}$
- same width → the same area times this speed

**3. What do I want, and what is equal to what?**

- I want: $t_1:t_2$.
- **My strategy:** The speed changes while the tank gets empty, so integrate. **The time is proportional to the difference of the roots of the heights.**

**4. Which concept, and why?**

- $A\thinspace \dfrac{dy}{dt}=-a\sqrt{2g\thinspace (\text{height})}$: What leaves the tank, the surface sinks.

📖 **Not clear yet? Read:** [Lesson 8: Water from a hole](./00-learn.md#8-water-from-a-hole)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** The speed changes while the tank gets empty, so integrate. **The time is proportional to the difference of the roots of the heights.**

**Step 1.** Times, up to a common factor:

$$t_1\propto\underbrace{\sqrt h-0}_{\text{from h to 0}}\qquad t_2\propto\underbrace{\sqrt{h+H}-\sqrt H}_{\text{from h+H to H}}$$

**Step 2.** $h+H=\dfrac{25}9h$: $\ t_2\propto\left(\dfrac53-\dfrac43\right)\sqrt h=\dfrac13\sqrt h$.

**Step 3.** $\dfrac{t_1}{t_2}=3$.

**✅ Answer.** $3$

**🔍 Does it make sense?** At the start the second jet is $\frac53$ times as fast, at the end infinitely many times. So a factor $3$ in all is reasonable. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the ratio of the speeds at the start.
- **Remember:** Emptying: $t\propto\sqrt{\text{start height}}-\sqrt{\text{end height}}$, counted from the open end.

</details>

---

<a id="ja10"></a>
### JA10 · Through a small hole

`JEE Advanced 2026 · Paper 2 (question stem)` · numerical value · ★★★

![JA10 Through a small hole](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

A container ($2$ m high, $2$ m long, $1$ m wide) is divided into two equal chambers by a wall. The left one is full of liquid, the right one is empty. At $t=0$ a small hole of $\sqrt{10}\ \mathrm{cm^2}$ near the bottom of the wall is opened. How high (in m) does the liquid stand on the left at $t=500$ s? ($g=10\ \mathrm{m/s^2}$)

**What it tests:** Only the difference of the levels drives.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** The liquid runs from left to right. The left level sinks, the right level rises by the same amount. The smaller the difference, the slower the flow. At the end both stand at $1$ m.

**2. What do the words tell me?**

- two equal chambers → each has the area $1\ \mathrm{m^2}$; the sum of the levels stays $2$ m
- hole near the bottom → the speed depends on the **difference** $y$: $\sqrt{2gy}$
- $\sqrt{10}$ → fits to $\sqrt{2g}=\sqrt{20}$

**3. What do I want, and what is equal to what?**

- I want: The left level at $500$ s.
- **My strategy:** Follow the **difference $y$**. It falls twice as fast as the left level. Then $\sqrt y$ falls evenly with time.

**4. Which concept, and why?**

- $\dfrac{dy}{dt}=-2\thinspace \dfrac aA\sqrt{2gy}$: Factor $2$: one level sinks, the other rises.

📖 **Not clear yet? Read:** [Lesson 8: Water from a hole](./00-learn.md#8-water-from-a-hole)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** Follow the **difference $y$**. It falls twice as fast as the left level. Then $\sqrt y$ falls evenly with time.

**Step 1.** This gives:

$$\sqrt y=\underbrace{\sqrt2}_{\text{start}}-\underbrace{\dfrac aA\sqrt{2g}\thinspace t}_{\text{falls evenly}}$$

**Step 2.** $\dfrac aA\sqrt{2g}=\sqrt{10}\times10^{-4}\cdot\sqrt{20}=1.414\times10^{-3}$, times $500$: $0.707$.

**Step 3.** $\sqrt y=1.414-0.707=0.707$, so $y=0.5$ m.

**Step 4.** Left level: $\dfrac{2+0.5}2=1.25$ m.

**✅ Answer.** $1.25$ m

**🔍 Does it make sense?** After $1000$ s both levels are equal. At half of the time the difference is only a quarter ($2\to0.5$). ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting that the right level rises. Then the flow would be too fast.
- **Remember:** Two vessels: write the equation for the difference of the levels.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapters Fluid Mechanics and Surface Tension, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2016 Paper 1, 2017 Paper 1, 2020 Paper 1 and 2, 2021 Paper 1, 2024 Paper 1 and 2, 2026 Paper 2. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. JA10 also agrees with the official key of 2026. For the years before 2025 the official papers print no answers; there we rely on our own calculation. The questions of 2016 and 2017 are retold from public collections, not from the paper itself.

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
