# Electrostatic Potential and Capacitance — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Many drops make one · [JM2](#jm2) From the height to the slope · [JM3](#jm3) The third corner · [JM4](#jm4) Turning a dipole round · [JM5](#jm5) Small ball, large ball · [JM6](#jm6) An empty neighbour · [JM7](#jm7) A metal sheet in the gap · [JM8](#jm8) Two in series, one filled · [JM9](#jm9) A quarter more charge · [JM10](#jm10) In parallel, then one is filled

**🟥 JEE Advanced** — [JA1](#ja1) A tilted dipole · [JA2](#ja2) Ground the ball · [JA3](#ja3) A tank as a capacitor · [JA4](#ja4) Six sheets · [JA5](#ja5) Pull the plates apart · [JA6](#ja6) Four sheets, four circuits · [JA7](#ja7) Wire and shell together · [JA8](#ja8) The circle of zero · [JA9](#ja9) Does it reach the disc? · [JA10](#ja10) A dipole lifts a pendulum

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
| drops flow together | charge $n$ times, radius $\sqrt[3]n$ times |
| touch, joined by a wire | same potential |
| grounded | $V=0$, not $Q=0$ |
| battery stays | $V$ stays |
| battery taken away | $Q$ stays |
| metal sheet in the gap | take its thickness away |
| dielectric sheet | $t$ counts like $\frac tK$ |
| starts at rest, reaches …? | compare energies |

Ask first: **what stays the same?** The charge (battery off), the voltage (battery on), the potential (metals joined) or the energy (free motion). This gives the equation.

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Many drops make one

`JEE Main 2022 · 25 June, Shift 2` · numerical value · ★☆☆

![JM1 Many drops make one](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

$27$ identical drops are charged to $22$ V each. They flow together into one large drop. Find its potential in volt.

**What it tests:** What adds up, what only grows a little?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** All the charge comes together: $27$ times as much. The large drop is only $3$ times as wide. So its potential is higher.

**2. What do the words tell me?**

- $27$ drops → charge $27q$
- flow together → volume $27$ times, so the radius $\sqrt[3]{27}=3$ times
- $22$ V each → $\frac{kq}r=22$

**3. What do I want, and what is equal to what?**

- I want: The potential of the large drop.
- **My strategy:** **Factor of the charge over factor of the radius.**

**4. Which concept, and why?**

- $V=\dfrac{kq}r$: Potential of a point charge or outside a ball. A number with a sign, no direction.

📖 **Not clear yet? Read:** [Lesson 3: Heights just add](./00-learn.md#3-heights-just-add) · [Lesson 8: A metal has only one height](./00-learn.md#8-a-metal-has-only-one-height)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Factor of the charge over factor of the radius.**

**Step 1.** Factors:

$$V=22\cdot\dfrac{\underbrace{27}_{\text{charge}}}{\underbrace{3}_{\text{radius}}}=198\ \mathrm V$$

**✅ Answer.** $198$ V

**🔍 Does it make sense?** More crowded charge: higher potential. ✓

**🩺 Postmortem**

- **Where students slip:** Taking the radius $27$ times. Volumes add, not radii.
- **Remember:** $n$ drops: $V=n^{2/3}V_0$. Here $27^{2/3}=9$.

</details>

---

<a id="jm2"></a>
### JM2 · From the height to the slope

`JEE Main 2026 · 6 April, Shift 2` · single correct · ★☆☆

![JM2 From the height to the slope](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

The potential is $V=5(x^2-y^2)$ (volt, metres). The electric field at the point $(2,3)$ m in V/m is

- **(A)** $-20\thinspace \hat i+30\thinspace \hat j$
- **(B)** $20\thinspace \hat i-30\thinspace \hat j$
- **(C)** $20\thinspace \hat i+45\thinspace \hat j$
- **(D)** $-4\thinspace \hat i+6\thinspace \hat j$

**What it tests:** Field = minus slope.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** The potential is like the height of a hill. The field points downhill. We need the slope along $x$ and along $y$.

**2. What do the words tell me?**

- $V(x,y)$ → height at every place
- at $(2,3)$ → first the slope, then put in the numbers
- field → downhill: minus sign

**3. What do I want, and what is equal to what?**

- I want: $E_x$ and $E_y$.
- **My strategy:** **Slope along $x$ and along $y$, each with a minus.**

**4. Which concept, and why?**

- $E_x=-\dfrac{\partial V}{\partial x}$, $E_y=-\dfrac{\partial V}{\partial y}$: Hold the other letter fixed.

📖 **Not clear yet? Read:** [Lesson 4: The slope is the field](./00-learn.md#4-the-slope-is-the-field)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Slope along $x$ and along $y$, each with a minus.**

**Step 1.** Slopes:

$$\vec E=\underbrace{-10x}_{\text{along x}}\thinspace \hat i\ \underbrace{+10y}_{\text{along y}}\thinspace \hat j$$

**Step 2.** At $(2,3)$: $-20\thinspace \hat i+30\thinspace \hat j$.

**✅ Answer.** (A) $-20\thinspace \hat i+30\thinspace \hat j$

**🔍 Does it make sense?** $V$ grows with $x$, so the field points back. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the minus: this gives option (B).
- **Remember:** The field always points to lower potential.

</details>

---

<a id="jm3"></a>
### JM3 · The third corner

`JEE Main 2026 · 28 January, Shift 1` · single correct · ★☆☆

![JM3 The third corner](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

Charges of $1$ nC and $2$ nC sit at two corners of an equilateral triangle with the side $3$ cm. The work to bring $3$ nC from very far to the third corner is ($k=9\times10^9$), in $\mathrm{\mu J}$

- **(A)** $3.3$
- **(B)** $27$
- **(C)** $2.7$
- **(D)** $5.4$

**What it tests:** Work = charge times potential.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** Both charges push the newcomer away. We must push against this. It does not matter which way we take.

**2. What do the words tell me?**

- from very far → starts at potential $0$
- equilateral → both charges are $3$ cm away
- third corner → the two potentials add

**3. What do I want, and what is equal to what?**

- I want: The work.
- **My strategy:** **First the potential at the corner, then times the charge.**

**4. Which concept, and why?**

- $V=\dfrac{kq}r$: Potential of a point charge or outside a ball. A number with a sign, no direction.
- $W=qV$: From potential $0$ to $V$.

📖 **Not clear yet? Read:** [Lesson 1: Every place has a height](./00-learn.md#1-every-place-has-a-height) · [Lesson 3: Heights just add](./00-learn.md#3-heights-just-add) · [Lesson 7: The energy of a group](./00-learn.md#7-the-energy-of-a-group)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **First the potential at the corner, then times the charge.**

**Step 1.** Potential:

$$V=\underbrace{\dfrac{9\times10^9}{0.03}}_{\text{k over r}}\cdot\underbrace{(1+2)\times10^{-9}}_{\text{both charges}}=900\ \mathrm V$$

**Step 2.** $W=3\times10^{-9}\cdot900=2.7\times10^{-6}$ J.

**✅ Answer.** (C) $2.7$

**🔍 Does it make sense?** A tiny work, as usual for nanocoulombs. ✓

**🩺 Postmortem**

- **Where students slip:** Adding the potentials like arrows. They are numbers: simply add.
- **Remember:** The work between $1$ nC and $2$ nC was done before: do not count it.

</details>

---

<a id="jm4"></a>
### JM4 · Turning a dipole round

`JEE Main 2025 · 23 January, Shift 2` · single correct · ★☆☆

![JM4 Turning a dipole round](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

The charges $-4\ \mathrm{\mu C}$ at $(-9,0,0)$ cm and $4\ \mathrm{\mu C}$ at $(9,0,0)$ cm are in an even field of $10^4$ N/C. The work to turn this dipole from its equilibrium by $180^\circ$ is

- **(A)** $18.4$ mJ
- **(B)** $12.4$ mJ
- **(C)** $16.4$ mJ
- **(D)** $14.4$ mJ

**What it tests:** From the valley to the top.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** In equilibrium the dipole points along the field: lowest energy. Turned round it points against the field: highest energy.

**2. What do the words tell me?**

- $-9$ and $9$ cm → distance $18$ cm
- equilibrium → along the field, energy $-pE$
- by $180^\circ$ → against the field, energy $+pE$

**3. What do I want, and what is equal to what?**

- I want: The work.
- **My strategy:** **Work = energy at the end $-$ energy at the start.**

**4. Which concept, and why?**

- $U=-pE\cos\theta$ with $p=qd$: Dipole in a field.

📖 **Not clear yet? Read:** [Lesson 6: A dipole on the hill](./00-learn.md#6-a-dipole-on-the-hill)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Work = energy at the end $-$ energy at the start.**

**Step 1.** Difference:

$$W=\underbrace{pE}_{\text{end}}-\underbrace{(-pE)}_{\text{start}}=2pE$$

**Step 2.** $p=4\times10^{-6}\cdot0.18=7.2\times10^{-7}$, so $W=2\cdot7.2\times10^{-7}\cdot10^4=14.4$ mJ.

**✅ Answer.** (D) $14.4$ mJ

**🔍 Does it make sense?** Each charge goes $18$ cm against its force $0.04$ N: $2\cdot0.04\cdot0.18=0.0144$ J. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $9$ cm as the length of the dipole.
- **Remember:** Half a turn costs $2pE$.

</details>

---

<a id="jm5"></a>
### JM5 · Small ball, large ball

`JEE Main 2025 · 8 April, Shift 2` · single correct · ★★☆

![JM5 Small ball, large ball](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

Two metal balls with the radii $R$ and $3R$ have the same charge per area. They touch and are separated again. Now the charge per area is $\sigma_1$ on the small and $\sigma_2$ on the large ball. $\dfrac{\sigma_1}{\sigma_2}$ is

- **(A)** $\dfrac13$
- **(B)** $\dfrac19$
- **(C)** $9$
- **(D)** $3$

**What it tests:** Equal potential, not equal charge.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** When metals touch, charge flows until both have the same potential. The large ball takes more charge, but it also has much more skin.

**2. What do the words tell me?**

- touch → same potential at the end
- same charge per area before → not needed for the answer
- $\sigma$ → charge over $4\pi r^2$

**3. What do I want, and what is equal to what?**

- I want: $\sigma_1:\sigma_2$.
- **My strategy:** **Same potential.** Write the potential with $\sigma$ instead of $q$.

**4. Which concept, and why?**

- $V=\dfrac{kq}r=\dfrac{\sigma r}{\epsilon_0}$: Because $q=\sigma\cdot4\pi r^2$ and $k=\frac1{4\pi\epsilon_0}$.

📖 **Not clear yet? Read:** [Lesson 8: A metal has only one height](./00-learn.md#8-a-metal-has-only-one-height)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Same potential.** Write the potential with $\sigma$ instead of $q$.

**Step 1.** Same potential:

$$\underbrace{\dfrac{\sigma_1R}{\epsilon_0}}_{\text{small ball}}=\underbrace{\dfrac{\sigma_2\cdot3R}{\epsilon_0}}_{\text{large ball}}\quad\Rightarrow\quad\dfrac{\sigma_1}{\sigma_2}=3$$

**✅ Answer.** (D) $3$

**🔍 Does it make sense?** Charge crowds where the radius is small. That is why points spark. ✓

**🩺 Postmortem**

- **Where students slip:** Using the charges: $q_1:q_2=1:3$. The question asks for charge **per area**.
- **Remember:** Connected balls: $q\propto r$, $\sigma\propto\frac1r$.

</details>

---

<a id="jm6"></a>
### JM6 · An empty neighbour

`JEE Main 2025 · 3 April, Shift 2` · single correct · ★☆☆

![JM6 An empty neighbour](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

A capacitor of $100$ pF is charged to $60$ V and taken off the battery. An empty capacitor is connected in parallel to it. Now both have $20$ V. The capacitance of the second in pF is

- **(A)** $600$
- **(B)** $100$
- **(C)** $400$
- **(D)** $200$

**What it tests:** The charge stays.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** The first capacitor gives some of its charge to the second until both have the same voltage. Nothing is lost on the way.

**2. What do the words tell me?**

- taken off the battery → the total charge stays
- in parallel → side by side: same voltage at the end
- $20$ V → a third of before

**3. What do I want, and what is equal to what?**

- I want: $C_2$.
- **My strategy:** **Charge before = charge after.**

**4. Which concept, and why?**

- $Q=CV$: Charge = capacitance times voltage.
- in parallel (side by side): $C=C_1+C_2$: Same voltage, the charges add.

📖 **Not clear yet? Read:** [Lesson 13: Sharing: charge stays, energy does not](./00-learn.md#13-sharing-charge-stays-energy-does-not)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Charge before = charge after.**

**Step 1.** Charge:

$$\underbrace{100\cdot60}_{\text{before}}=\underbrace{(100+C_2)\cdot20}_{\text{after}}\quad\Rightarrow\quad C_2=200\ \mathrm{pF}$$

**✅ Answer.** (D) $200$

**🔍 Does it make sense?** Voltage a third: the whole capacitance is three times as large, $300$ pF. ✓

**🩺 Postmortem**

- **Where students slip:** Giving $300$: this is both together.
- **Remember:** Off the battery: $Q$ stays. On the battery: $V$ stays.

</details>

---

<a id="jm7"></a>
### JM7 · A metal sheet in the gap

`JEE Main 2023 · 10 April, Shift 2` · single correct · ★☆☆

![JM7 A metal sheet in the gap](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

A plate capacitor with air has the plate distance $d$ and the capacitance $C_1$. A metal sheet of the thickness $\dfrac{2d}3$ and of the same area is put between the plates: $C_2$. The ratio $C_2:C_1$ is

- **(A)** $1:1$
- **(B)** $3:1$
- **(C)** $2:1$
- **(D)** $4:1$

**What it tests:** Metal makes the gap shorter.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Inside metal there is no field. So the metal sheet simply takes away a part of the gap.

**2. What do the words tell me?**

- metal sheet → no field inside
- thickness $\frac{2d}3$ → only $\frac d3$ of air is left
- same area → only the gap changes

**3. What do I want, and what is equal to what?**

- I want: $C_2:C_1$.
- **My strategy:** **Only the air that is left counts.**

**4. Which concept, and why?**

- $C=\dfrac{\epsilon_0A}d$: Plate capacitor. Large plates, small gap: much charge.

📖 **Not clear yet? Read:** [Lesson 9: Storing charge: the capacitor](./00-learn.md#9-storing-charge-the-capacitor) · [Lesson 12: Filling the gap: dielectrics](./00-learn.md#12-filling-the-gap-dielectrics)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Only the air that is left counts.**

**Step 1.** Ratio:

$$\dfrac{C_2}{C_1}=\dfrac{\underbrace{d}_{\text{gap before}}}{\underbrace{d-\frac{2d}3}_{\text{gap left}}}=3$$

**✅ Answer.** (B) $3:1$

**🔍 Does it make sense?** A third of the gap: three times the capacitance. ✓ It does not matter where the sheet is.

**🩺 Postmortem**

- **Where students slip:** Dividing by $\frac{2d}3$, the metal, instead of the air.
- **Remember:** Metal is a slab with $K\to\infty$.

</details>

---

<a id="jm8"></a>
### JM8 · Two in series, one filled

`JEE Main 2022 · 28 July, Shift 1` · single correct · ★★☆

![JM8 Two in series, one filled](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

Two capacitors of $40\ \mathrm{\mu F}$ are connected in series. One of them is filled with a material of the dielectric constant $K$. Together they have now $24\ \mathrm{\mu F}$. $K$ is

- **(A)** $1.5$
- **(B)** $2.5$
- **(C)** $1.2$
- **(D)** $3$

**What it tests:** Series formula with one unknown.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Filling makes one capacitor larger, $K$ times. In series the total is always smaller than the smallest one.

**2. What do the words tell me?**

- in series → one after the other: $\frac1C$ add
- filled → $40K$
- $24\ \mathrm{\mu F}$ → total

**3. What do I want, and what is equal to what?**

- I want: $K$.
- **My strategy:** **Find the second capacitor from the series formula**, then compare with $40$.

**4. Which concept, and why?**

- in series (one after the other): $\dfrac1C=\dfrac1{C_1}+\dfrac1{C_2}$: Same charge, the voltages add.

📖 **Not clear yet? Read:** [Lesson 10: Joining capacitors](./00-learn.md#10-joining-capacitors) · [Lesson 12: Filling the gap: dielectrics](./00-learn.md#12-filling-the-gap-dielectrics)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Find the second capacitor from the series formula**, then compare with $40$.

**Step 1.** Series:

$$\underbrace{\dfrac1{24}}_{\text{together}}-\underbrace{\dfrac1{40}}_{\text{empty one}}=\dfrac1{60}$$

**Step 2.** The filled one has $60=40K$, so $K=1.5$.

**✅ Answer.** (A) $1.5$

**🔍 Does it make sense?** Without the material it would be $20\ \mathrm{\mu F}$. With it a little more: $24$. ✓

**🩺 Postmortem**

- **Where students slip:** Multiplying the total by $K$: $20K=24$ gives $1.2$, option (C). Only one is filled.
- **Remember:** Two in series: $\frac{C_1C_2}{C_1+C_2}$.

</details>

---

<a id="jm9"></a>
### JM9 · A quarter more charge

`JEE Main 2024 · 31 January, Shift 1` · numerical value · ★★☆

![JM9 A quarter more charge](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

A plate capacitor with a gap of $5$ mm stays connected to a battery. A dielectric sheet of $2$ mm is put in, and the capacitor draws $25\thinspace \%$ more charge. Find the dielectric constant of the sheet.

**What it tests:** A sheet counts like thinner air.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The battery holds the voltage. More charge at the same voltage means more capacitance. The sheet works as if the gap were shorter.

**2. What do the words tell me?**

- stays connected → $V$ stays, so $Q\propto C$
- $25\thinspace \%$ more → $C$ becomes $\frac54$ times
- $2$ mm of $5$ mm → $3$ mm of air stay

**3. What do I want, and what is equal to what?**

- I want: $K$.
- **My strategy:** **$\frac54$ times $C$ means $\frac45$ of the gap:** $4$ mm of air in effect.

**4. Which concept, and why?**

- $C=\dfrac{\epsilon_0A}{d-t+\frac tK}$: A slab of the thickness $t$ counts only like $\frac tK$ of air.

📖 **Not clear yet? Read:** [Lesson 12: Filling the gap: dielectrics](./00-learn.md#12-filling-the-gap-dielectrics)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **$\frac54$ times $C$ means $\frac45$ of the gap:** $4$ mm of air in effect.

**Step 1.** Effective gap:

$$\underbrace{3}_{\text{air}}+\underbrace{\dfrac2K}_{\text{sheet}}=\underbrace{\dfrac45\cdot5}_{\text{needed}}=4\quad\Rightarrow\quad K=2$$

**✅ Answer.** $K=2$

**🔍 Does it make sense?** The $2$ mm sheet counts like $1$ mm of air. ✓

**🩺 Postmortem**

- **Where students slip:** Putting $\frac54$ on the gap instead of $\frac45$.
- **Remember:** Effective gap: $d-t+\frac tK$.

</details>

---

<a id="jm10"></a>
### JM10 · In parallel, then one is filled

`JEE Main 2021 · 27 July, Shift 1` · single correct · ★★☆

![JM10 In parallel, then one is filled](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

Capacitors of $2C$ and $C$ are connected in parallel and charged to $V$. The battery is taken away. Then the capacitor $C$ is filled completely with a material of the dielectric constant $K$. The voltage is now

- **(A)** $\dfrac V{K+2}$
- **(B)** $\dfrac VK$
- **(C)** $\dfrac{3V}{K+2}$
- **(D)** $\dfrac{3V}K$

**What it tests:** Charge stays, capacitance grows.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The charge cannot go anywhere. But there is more room for it now. So the voltage goes down.

**2. What do the words tell me?**

- battery taken away → total charge stays
- filled → $C$ becomes $KC$
- in parallel → one common voltage

**3. What do I want, and what is equal to what?**

- I want: The new voltage.
- **My strategy:** **Charge before = charge after.**

**4. Which concept, and why?**

- $Q=CV$: Charge = capacitance times voltage.
- in parallel (side by side): $C=C_1+C_2$: Same voltage, the charges add.

📖 **Not clear yet? Read:** [Lesson 12: Filling the gap: dielectrics](./00-learn.md#12-filling-the-gap-dielectrics) · [Lesson 13: Sharing: charge stays, energy does not](./00-learn.md#13-sharing-charge-stays-energy-does-not)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Charge before = charge after.**

**Step 1.** Charge:

$$\underbrace{(2C+C)V}_{\text{before}}=\underbrace{(2C+KC)V'}_{\text{after}}\quad\Rightarrow\quad V'=\dfrac{3V}{K+2}$$

**✅ Answer.** (C) $\dfrac{3V}{K+2}$

**🔍 Does it make sense?** $K=1$ (nothing filled in): $V$. ✓

**🩺 Postmortem**

- **Where students slip:** Letting $V$ stay the same. This is true only with the battery.
- **Remember:** First question always: is the battery still connected?

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · A tilted dipole

`JEE Advanced 2023 · Paper 2` · single correct · ★☆☆

![JA1 A tilted dipole](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

Charges $+q$ at $(0,2)$ mm and $-q$ at $(0,-2)$ mm give the potential $V_0$ at the point $P(100,100)$ mm. They are moved to $(-1,2)$ mm and $(1,-2)$ mm. The potential at $P$ is now

- **(A)** $\dfrac{V_0}4$
- **(B)** $\dfrac{V_0}2$
- **(C)** $\dfrac{V_0}{\sqrt2}$
- **(D)** $\dfrac{3V_0}4$

**What it tests:** Only the part towards $P$ counts.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** $P$ is far away compared with the dipole. The potential depends on how much the dipole arrow points towards $P$.

**2. What do the words tell me?**

- $100$ mm against $2$ mm → short dipole formula
- $P(100,100)$ → direction $(1,1)$
- dipole arrow → from $-q$ to $+q$: first $(0,4)$, then $(-2,4)$

**3. What do I want, and what is equal to what?**

- I want: The new potential.
- **My strategy:** **Compare $\vec p\cdot\vec r$** before and after. $P$ is the same, so all else cancels.

**4. Which concept, and why?**

- $V=\dfrac{k\thinspace \vec p\cdot\vec r}{r^3}$: Short dipole. $\vec p\cdot\vec r=p_xx+p_yy$.

📖 **Not clear yet? Read:** [Lesson 6: A dipole on the hill](./00-learn.md#6-a-dipole-on-the-hill)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Compare $\vec p\cdot\vec r$** before and after. $P$ is the same, so all else cancels.

**Step 1.** Ratio:

$$\dfrac{V}{V_0}=\dfrac{\underbrace{(-2)\cdot1+4\cdot1}_{\text{new}}}{\underbrace{0\cdot1+4\cdot1}_{\text{old}}}=\dfrac12$$

**✅ Answer.** (B) $\dfrac{V_0}2$

**🔍 Does it make sense?** The arrow has turned away from $P$: less potential. The sideways part $-2$ works against it. ✓

**🩺 Postmortem**

- **Where students slip:** Using only the length of the dipole. It has even grown, but the direction decides.
- **Remember:** Dipole potential: only the part along the line to $P$.

</details>

---

<a id="ja2"></a>
### JA2 · Ground the ball

`JEE Advanced 2025 · Paper 2` · one or more correct · ★★☆

![JA2 Ground the ball](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

A point charge of $10^{-8}$ C is $20$ cm from the centre of a neutral metal ball of the radius $10$ cm. The ball is connected to the ground and disconnected again. Then the charge is moved $10$ cm farther away. ($k=9\times10^9$) Which are correct?

- **(A)** before grounding the potential of the ball is $450$ V
- **(B)** $5\times10^{-9}$ C flow from the ball to the ground
- **(C)** after disconnecting, the ball has $-5\times10^{-9}$ C
- **(D)** at the end the potential of the ball is $300$ V

**What it tests:** The potential at the centre tells all.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** A metal ball has one potential everywhere. The easiest place to calculate it is the centre: every charge on the skin is equally far away.

**2. What do the words tell me?**

- neutral → its own charges cancel at the centre
- connected to the ground → potential becomes $0$
- disconnected → from now on its charge stays

**3. What do I want, and what is equal to what?**

- I want: Potentials and the charge.
- **My strategy:** **Potential at the centre = part of the point charge + part of the ball’s own charge.**

**4. Which concept, and why?**

- $V=\dfrac{kq}{r}+\dfrac{kQ}{R}$: $r$: distance of the point charge from the centre, $Q$: charge of the ball.

📖 **Not clear yet? Read:** [Lesson 3: Heights just add](./00-learn.md#3-heights-just-add) · [Lesson 8: A metal has only one height](./00-learn.md#8-a-metal-has-only-one-height)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Potential at the centre = part of the point charge + part of the ball’s own charge.**

**Step 1.** Before: $V=\dfrac{9\times10^9\cdot10^{-8}}{0.2}=450$ V. **(A) true.**

**Step 2.** Grounded:

$$\underbrace{450}_{\text{point charge}}+\underbrace{\dfrac{kQ}{0.1}}_{\text{own charge}}=0\quad\Rightarrow\quad Q=-5\times10^{-9}\ \mathrm C$$

So $5\times10^{-9}$ C went to the ground. **(B), (C) true.**

**Step 3.** Moved to $30$ cm: $V=300-450=-150$ V. **(D) false.**

**✅ Answer.** (A), (B), (C)

**🔍 Does it make sense?** The ball was at $0$. The positive charge goes away, so the potential falls below $0$. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the ball’s own charge at the end: this gives the $300$ V of (D).
- **Remember:** Grounded means $V=0$, not $Q=0$.

</details>

---

<a id="ja3"></a>
### JA3 · A tank as a capacitor

`JEE Advanced 2023 · Paper 1` · single correct · ★★☆

![JA3 A tank as a capacitor](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A container has the base $50\times5$ cm and the height $50$ cm. The two large walls ($50\times50$ cm, $5$ cm apart) are metal. A liquid with the dielectric constant $3$ flows in, $250\ \mathrm{cm^3}$ every second. The capacitance after $10$ s is ($\epsilon_0=9\times10^{-12}$)

- **(A)** $27$ pF
- **(B)** $63$ pF
- **(C)** $81$ pF
- **(D)** $135$ pF

**What it tests:** Two capacitors, one above the other.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The liquid rises. Below there is a capacitor with liquid, above one with air. Both lie between the same two metal walls.

**2. What do the words tell me?**

- $250\ \mathrm{cm^3}$ per second, $10$ s → $2500\ \mathrm{cm^3}$ of liquid
- base $250\ \mathrm{cm^2}$ → height of the liquid $10$ cm
- same two walls → in parallel: capacitances add

**3. What do I want, and what is equal to what?**

- I want: $C$.
- **My strategy:** **Liquid part + air part.**

**4. Which concept, and why?**

- $C=\dfrac{K\epsilon_0A}d$: With the wall area that belongs to each part.
- in parallel (side by side): $C=C_1+C_2$: Same voltage, the charges add.

📖 **Not clear yet? Read:** [Lesson 10: Joining capacitors](./00-learn.md#10-joining-capacitors) · [Lesson 12: Filling the gap: dielectrics](./00-learn.md#12-filling-the-gap-dielectrics)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Liquid part + air part.**

**Step 1.** Add:

$$C=\dfrac{9\times10^{-12}}{0.05}\Big(\underbrace{3\cdot0.5\cdot0.1}_{\text{liquid}}+\underbrace{0.5\cdot0.4}_{\text{air}}\Big)=1.8\times10^{-10}\cdot0.35$$

**Step 2.** $C=63\times10^{-12}$ F.

**✅ Answer.** (B) $63$ pF

**🔍 Does it make sense?** Empty: $45$ pF. Full: $135$ pF, option (D). $10$ of $50$ cm are filled: $45+\frac15\cdot90=63$. ✓

**🩺 Postmortem**

- **Where students slip:** Treating the parts as a series. The border between them runs from one metal wall to the other: parallel.
- **Remember:** Border along the plates: series. Border from plate to plate: parallel.

</details>

---

<a id="ja4"></a>
### JA4 · Six sheets

`JEE Advanced 2025 · Paper 2` · one or more correct · ★★☆

![JA4 Six sheets](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

Six very large thin non-conducting sheets stand $1\ \mathrm{\mu m}$ apart. Charges per area from left to right: I: $+\sigma_0,-\sigma_0,+\sigma_0,-\sigma_0,+\sigma_0,-\sigma_0$. II: $+\frac{\sigma_0}2,-\sigma_0,+\sigma_0,-\sigma_0,+\sigma_0,-\frac{\sigma_0}2$. The gaps are $1$ to $5$. $\sigma_0=9\ \mathrm{\mu C/m^2}$, $\epsilon_0=9\times10^{-12}$. Which are correct?

- **(A)** in gap $4$ of I the field is zero
- **(B)** in gap $3$ of II the field is $\dfrac{\sigma_0}{\epsilon_0}$
- **(C)** in I the voltage between the first and the last sheet is $5$ V
- **(D)** in II the voltage between the first and the last sheet is zero

**What it tests:** Count the charge on one side.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** All charges together are zero, so outside there is no field. In a gap the field depends only on the charge to its left.

**2. What do the words tell me?**

- sum of all is $0$ → no field outside
- gap → field = charge on the left over $\epsilon_0$
- $1\ \mathrm{\mu m}$ → voltage of a gap = field × $10^{-6}$ m

**3. What do I want, and what is equal to what?**

- I want: Fields in the gaps, total voltages.
- **My strategy:** **Add the charges from the left.** Field = sum over $\epsilon_0$.

**4. Which concept, and why?**

- $E=\dfrac{\text{charge per area on the left}}{\epsilon_0}$: Gauss box from the field-free outside into the gap.
- $\Delta V=\sum E\cdot d$: With the sign of $E$.

📖 **Not clear yet? Read:** [Charges and Fields, Lesson 12: The clever surface: wire, sheet, ball](../01-electric-charges-fields/00-learn.md#12-the-clever-surface-wire-sheet-ball) · [Lesson 4: The slope is the field](./00-learn.md#4-the-slope-is-the-field)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** **Add the charges from the left.** Field = sum over $\epsilon_0$.

**Step 1.** I, sums from the left: $\sigma_0,0,\sigma_0,0,\sigma_0$. Gap $4$: zero. **(A) true.**

**Step 2.** I, total:

$$\Delta V=\underbrace{3}_{\text{gaps with field}}\cdot\underbrace{10^6\ \mathrm{\tfrac Vm}}_{\text{field}}\cdot10^{-6}\ \mathrm m=3\ \mathrm V$$

**(C) false.**

**Step 3.** II, sums: $\frac{\sigma_0}2,-\frac{\sigma_0}2,\frac{\sigma_0}2,-\frac{\sigma_0}2,\frac{\sigma_0}2$. Gap $3$: $\frac{\sigma_0}{2\epsilon_0}$. **(B) false.**

**Step 4.** II, total: $0.5-0.5+0.5-0.5+0.5=0.5$ V, not $0$. **(D) false.**

**✅ Answer.** (A)

**🔍 Does it make sense?** In II the field changes its direction from gap to gap. Four gaps cancel in pairs, one is left. ✓

**🩺 Postmortem**

- **Where students slip:** Adding six fields with $\frac\sigma{2\epsilon_0}$ in every gap. It works, but takes long.
- **Remember:** Neutral stack: only the charge on one side counts.

</details>

---

<a id="ja5"></a>
### JA5 · Pull the plates apart

`JEE Advanced 2022 · Paper 1` · one or more correct · ★★☆

![JA5 Pull the plates apart](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A plate capacitor (gap $d$) is filled with a material of the dielectric constant $K\gt1$ and connected to a battery $V$. Both plates are moved outwards by $\dfrac d2$. The material stays in the middle. Which are correct?

- **(A)** the field in the material becomes smaller by the factor $2K$
- **(B)** the capacitance becomes $\dfrac1{K+1}$ of before
- **(C)** the voltage becomes larger by the factor $K+1$
- **(D)** the work does not depend on the material

**What it tests:** New air gaps in series.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** After pulling, there is air, material, air. Together the air is as thick as the material. The battery keeps the total voltage.

**2. What do the words tell me?**

- connected → $V$ stays
- $\frac d2$ on each side → air of the total thickness $d$
- large plates → the field in air is $K$ times the field in the material

**3. What do I want, and what is equal to what?**

- I want: New field in the material, new capacitance.
- **My strategy:** **Voltage over air + voltage over material = $V$.**

**4. Which concept, and why?**

- $E_{\text{air}}=K\thinspace E_{\text{material}}$: The material weakens the field by $K$.
- $C=\dfrac{\epsilon_0A}{d-t+\frac tK}$: A slab of the thickness $t$ counts only like $\frac tK$ of air.

📖 **Not clear yet? Read:** [Lesson 12: Filling the gap: dielectrics](./00-learn.md#12-filling-the-gap-dielectrics) · [Lesson 14: Who pulls, who pays?](./00-learn.md#14-who-pulls-who-pays)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** **Voltage over air + voltage over material = $V$.**

**Step 1.** Voltage:

$$V=\underbrace{KE\cdot d}_{\text{air}}+\underbrace{E\cdot d}_{\text{material}}\quad\Rightarrow\quad E=\dfrac V{(K+1)d}$$

Before it was $\dfrac Vd$: smaller by the factor $K+1$, not $2K$. **(A) false.**

**Step 2.** Capacitance: before $\dfrac{K\epsilon_0A}d$, after $\dfrac{\epsilon_0A}{d+\frac dK}=\dfrac{K\epsilon_0A}{(K+1)d}$: times $\dfrac1{K+1}$. **(B) true.**

**Step 3.** The battery holds the voltage. **(C) false.** The change of $C$ contains $K$, so the work does too. **(D) false.**

**✅ Answer.** (B)

**🔍 Does it make sense?** $K=1$ (only air): gap $2d$, half the capacitance: $\frac1{1+1}$ ✓.

**🩺 Postmortem**

- **Where students slip:** Letting the field in the material stay the same.
- **Remember:** In series: the weakest part, the air, takes most of the voltage.

</details>

---

<a id="ja6"></a>
### JA6 · Four sheets, four circuits

`JEE Advanced 2024 · Paper 1` · matching list · ★★★

![JA6 Four sheets, four circuits](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

Four equal thin metal sheets $S_1,S_2,S_3,S_4$ stand in a row with equal gaps $d$. $C_0=\dfrac{\epsilon_0a^2}d$. Find the capacitance. P: between $S_1$ and $S_4$, the others free. Q: between $S_1$ and $S_4$, $S_2$ joined with $S_3$. R: between $S_1$ and $S_3$, $S_2$ joined with $S_4$. S: between $S_1$ and $S_2$, $S_3$ joined with $S_1$ and $S_4$ with $S_2$. Values: (1) $3C_0$, (2) $\frac{C_0}2$, (3) $\frac{C_0}3$, (4) $\frac{2C_0}3$, (5) $2C_0$

- **(A)** P→3, Q→2, R→4, S→5
- **(B)** P→2, Q→3, R→2, S→1
- **(C)** P→3, Q→2, R→4, S→1
- **(D)** P→3, Q→2, R→2, S→5

**What it tests:** Draw the hidden circuit.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** Each gap is one capacitor $C_0$: there are three of them. A joined pair of sheets is one point. Redraw the picture with points.

**2. What do the words tell me?**

- gap → one capacitor $C_0$
- joined → the same point in the circuit
- free → just a stop on the way: series

**3. What do I want, and what is equal to what?**

- I want: The total capacitance in each case.
- **My strategy:** **Name the points, put $C_0$ between neighbours, then series or parallel.**

**4. Which concept, and why?**

- in series (one after the other): $\dfrac1C=\dfrac1{C_1}+\dfrac1{C_2}$: Same charge, the voltages add.
- in parallel (side by side): $C=C_1+C_2$: Same voltage, the charges add.

📖 **Not clear yet? Read:** [Lesson 10: Joining capacitors](./00-learn.md#10-joining-capacitors)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** **Name the points, put $C_0$ between neighbours, then series or parallel.**

**Step 1.** P: three in series: $\dfrac{C_0}3$, (3).

**Step 2.** Q: the gap between $S_2$ and $S_3$ is bridged. Two in series: $\dfrac{C_0}2$, (2).

**Step 3.** R: with $X=S_2=S_4$:

$$\underbrace{C_0}_{\text{S1 to X}}\text{ in series with }\underbrace{2C_0}_{\text{X to S3, twice}}\quad\Rightarrow\quad\dfrac{C_0\cdot2C_0}{3C_0}=\dfrac{2C_0}3$$

This is (4).

**Step 4.** S: every gap lies between the same two points: $3C_0$, (1).

**✅ Answer.** (C) P→3, Q→2, R→4, S→1

**🔍 Does it make sense?** All in series is the smallest, all in parallel the largest. ✓

**🩺 Postmortem**

- **Where students slip:** In R forgetting the gap between $S_3$ and $S_4$. It also goes from $S_3$ to $X$.
- **Remember:** Sheets → points, gaps → capacitors.

</details>

---

<a id="ja7"></a>
### JA7 · Wire and shell together

`JEE Advanced 2024 · Paper 2` · numerical value · ★★☆

![JA7 Wire and shell together](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A very long wire with $5$ nC/m runs through the centre of a spherical shell of the radius $1$ m. The shell has $10$ nC, spread evenly and fixed. $P$ is $0.5$ m, $R$ is $2$ m from the wire, on a line through the centre at right angles to the wire. Find the voltage between $P$ and $R$ ($k=9\times10^9$, $\ln2=0.7$).

**What it tests:** Two sources, added.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** Potentials simply add. So we take the wire alone and the shell alone. Inside the shell its own potential does not change.

**2. What do the words tell me?**

- $P$ inside the shell → shell potential as on the skin: $\frac{kQ}{1}$
- $R$ outside → $\frac{kQ}2$
- long wire → voltage with a logarithm

**3. What do I want, and what is equal to what?**

- I want: $V_P-V_R$.
- **My strategy:** **Wire part + shell part.**

**4. Which concept, and why?**

- $\Delta V_{\text{wire}}=2k\lambda\ln\dfrac{r_2}{r_1}$: Adding the field $\frac{2k\lambda}r$ from $r_1$ to $r_2$.
- $V_{\text{shell}}=\dfrac{kQ}{R_0}$ inside, $\dfrac{kQ}r$ outside: $R_0$: radius of the shell. Inside no field, so no change.

📖 **Not clear yet? Read:** [Lesson 3: Heights just add](./00-learn.md#3-heights-just-add) · [Lesson 4: The slope is the field](./00-learn.md#4-the-slope-is-the-field) · [Charges and Fields, Lesson 12: The clever surface: wire, sheet, ball](../01-electric-charges-fields/00-learn.md#12-the-clever-surface-wire-sheet-ball)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** **Wire part + shell part.**

**Step 1.** Wire: $2\cdot9\times10^9\cdot5\times10^{-9}\cdot\ln4=90\cdot1.4=126$ V.

**Step 2.** Shell: $90-45=45$ V.

**Step 3.** Sum:

$$\underbrace{126}_{\text{wire}}+\underbrace{45}_{\text{shell}}=171\ \mathrm V$$

**✅ Answer.** $171$ V

**🔍 Does it make sense?** Both charges are positive, so both parts go down from $P$ to $R$: they add. ✓

**🩺 Postmortem**

- **Where students slip:** Using $\frac{kQ}{0.5}$ for the point inside the shell.
- **Remember:** Long wire: only the ratio of the distances counts.

</details>

---

<a id="ja8"></a>
### JA8 · The circle of zero

`JEE Advanced 2021 · Paper 1` · numerical value · ★★☆

![JA8 The circle of zero](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

A charge $-Q$ is at the origin, a charge $\dfrac{+Q}{\sqrt3}$ at $(2,0)$ (in metres). All points of the plane with the potential zero lie on a circle with the radius $R$ and the centre $(b,0)$. Find $R$ and $b$.

**What it tests:** Distances in a fixed ratio.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** Zero means: the minus of one charge and the plus of the other cancel. The weaker charge must be nearer, in a fixed ratio. All these points form a circle around the weaker charge.

**2. What do the words tell me?**

- potential zero → $\frac{Q}{r_1}=\frac{Q/\sqrt3}{r_2}$
- $\frac Q{\sqrt3}$ → ratio of the distances $\sqrt3$
- circle → equation $(x-b)^2+y^2=R^2$

**3. What do I want, and what is equal to what?**

- I want: $R$ and $b$.
- **My strategy:** **Write the condition with distances, square it,** and sort it into the equation of a circle.

**4. Which concept, and why?**

- $V=\dfrac{kq}r$: Potential of a point charge or outside a ball. A number with a sign, no direction.

📖 **Not clear yet? Read:** [Lesson 3: Heights just add](./00-learn.md#3-heights-just-add) · [Lesson 5: Contour lines](./00-learn.md#5-contour-lines)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** **Write the condition with distances, square it,** and sort it into the equation of a circle.

**Step 1.** Condition:

$$\underbrace{r_1}_{\text{from the origin}}=\sqrt3\thinspace \underbrace{r_2}_{\text{from (2,0)}}$$

**Step 2.** With $r_1^2=3r_2^2$: $\ x^2+y^2=3\left((x-2)^2+y^2\right)$.

**Step 3.** Sorted: $x^2-6x+6+y^2=0$, so $(x-3)^2+y^2=3$.

**✅ Answer.** $R=\sqrt3\approx1.73$ m, $b=3$ m

**🔍 Does it make sense?** Point $x=3-1.73=1.27$: distances $1.27$ and $0.73$, ratio $1.73$. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting to square the $\sqrt3$.
- **Remember:** Zero potential of two unlike charges: a circle around the weaker one.

</details>

---

<a id="ja9"></a>
### JA9 · Does it reach the disc?

`JEE Advanced 2022 · Paper 2` · one or more correct · ★★★

![JA9 Does it reach the disc?](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

A positively charged disc (radius $R$) lies in the $xy$ plane. On the axis $V(z)=\dfrac\sigma{2\epsilon_0}\left(\sqrt{R^2+z^2}-z\right)$. A positive charge $q$ starts at rest at $z_0\gt0$. In addition a constant force $c$ pushes it towards the disc. $\beta=\dfrac{2c\epsilon_0}{q\sigma}$. Which are correct?

- **(A)** $\beta=\frac14$, $z_0=\frac{25}7R$: it reaches the origin
- **(B)** $\beta=\frac14$, $z_0=\frac37R$: it reaches the origin
- **(C)** $\beta=\frac14$, $z_0=\frac R{\sqrt3}$: it comes back to $z_0$
- **(D)** $\beta\gt1$, $z_0\gt0$: it always reaches the origin

**What it tests:** Energy instead of forces.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The disc pushes the particle away, the extra force pushes it towards the disc. Whether it arrives is a question of height: it can only reach places where the total energy is not larger than at the start.

**2. What do the words tell me?**

- at rest → no kinetic energy at the start
- constant force $c$ → energy $cz$, like $mgz$
- $\beta$ → strength of $c$ against the disc

**3. What do I want, and what is equal to what?**

- I want: Can it reach $z=0$?
- **My strategy:** **Total energy as a function of $z$.** It arrives if the start is at least as high as $z=0$.

**4. Which concept, and why?**

- $f(z)=\sqrt{1+z^2}-z+\beta z$: Energy in units of $\frac{q\sigma R}{2\epsilon_0}$, $z$ in units of $R$. $f(0)=1$.

📖 **Not clear yet? Read:** [Lesson 2: From volts to speed](./00-learn.md#2-from-volts-to-speed) · [Lesson 3: Heights just add](./00-learn.md#3-heights-just-add) · [Class 11 Work and Energy, Lesson 4: Energy that waits: potential energy](../../../class-11/physics/04-work-energy-power/00-learn.md#4-energy-that-waits-potential-energy) · [Class 11 Work and Energy, Lesson 5: Energy only changes its clothes](../../../class-11/physics/04-work-energy-power/00-learn.md#5-energy-only-changes-its-clothes)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** **Total energy as a function of $z$.** It arrives if the start is at least as high as $z=0$.

**Step 1.** For $\beta=\frac14$:

$$f(z)=\underbrace{\sqrt{1+z^2}}_{\text{disc}}-\underbrace{\tfrac34z}_{\text{disc and force}}\quad\text{compare with }f(0)=1$$

**Step 2.** $z=\frac{25}7$: $\frac{25.96}7-\frac{18.75}7=1.03$, higher than $1$: arrives. **(A) true.**

**Step 3.** $z=\frac37$: $\frac{7.62}7-\frac{2.25}7=0.77$, lower than $1$: does not arrive. **(B) false.**

**Step 4.** $z=\frac1{\sqrt3}$: $1.155-0.433=0.72$: caught in a valley, it swings and comes back to $z_0$. **(C) true.**

**Step 5.** $\beta\gt1$: the energy only falls towards $z=0$, so it always arrives. **(D) true.**

**✅ Answer.** (A), (C), (D)

**🔍 Does it make sense?** The valley: near the disc the disc wins, far away the force $c$ wins. ✓

**🩺 Postmortem**

- **Where students slip:** Comparing only the forces at the start. The path in between decides.
- **Remember:** Start at rest: it reaches a place only if the energy there is not higher.

</details>

---

<a id="ja10"></a>
### JA10 · A dipole lifts a pendulum

`JEE Advanced 2020 · Paper 2` · numerical value · ★★★

![JA10 A dipole lifts a pendulum](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

A charge $q$ (mass $m$) hangs on a string of the length $l$. A dipole $\vec p$ is brought from very far to the place where the charge hung at first. The charge is pushed aside and rests at the height $h$, the string at the angle $\alpha$. The dipole points at the charge, the distance is $2l\sin\frac\alpha2$. The work done is $N\thinspace mgh$. Find $N$.

**What it tests:** Two energies, linked by the balance.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Our work goes into two stores: the charge is lifted, and charge and dipole are now close together. The balance of forces tells how large the second store is.

**2. What do the words tell me?**

- from very far → electric energy was $0$
- rests → balance of weight, string and push
- dipole points at the charge → push $F=\frac{2kpq}{r^3}$, energy $U=\frac{kpq}{r^2}$

**3. What do I want, and what is equal to what?**

- I want: $W=mgh+U$.
- **My strategy:** **Express $U$ by the push: $U=\frac{Fr}2$.** Get $F$ from the balance.

**4. Which concept, and why?**

- $U=\dfrac{kpq}{r^2}=\dfrac{F\thinspace r}2$: Compare the two formulas for the axis of a dipole.
- triangle of forces like triangle of lengths: $\dfrac F{mg}=\dfrac rl$: The string is $l$, the line from the first place to the hook is $l$, the third side is $r$.

📖 **Not clear yet? Read:** [Lesson 6: A dipole on the hill](./00-learn.md#6-a-dipole-on-the-hill) · [Lesson 7: The energy of a group](./00-learn.md#7-the-energy-of-a-group) · [Class 11 Laws of Motion, Lesson 4: Forces come in pairs](../../../class-11/physics/03-laws-of-motion/00-learn.md#4-forces-come-in-pairs)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Express $U$ by the push: $U=\frac{Fr}2$.** Get $F$ from the balance.

**Step 1.** Balance: $F=mg\dfrac rl$.

**Step 2.** Electric energy:

$$U=\dfrac{Fr}2=\underbrace{\dfrac{mg\thinspace r^2}{2l}}_{\text{push put in}}=\underbrace{mgh}_{\text{since h is r squared over 2l}}$$

**Step 3.** (Height: $h=l(1-\cos\alpha)=2l\sin^2\frac\alpha2=\dfrac{r^2}{2l}$.)

**Step 4.** $W=mgh+mgh=2mgh$.

**✅ Answer.** $N=2$

**🔍 Does it make sense?** Both stores get the same. The result does not depend on $q$, $p$ or $\alpha$. ✓

**🩺 Postmortem**

- **Where students slip:** Counting only the lifting: $N=1$.
- **Remember:** Dipole on the axis: $F=\frac{2U}r$.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Electrostatics II (Potential and Capacitance), papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2020 Paper 2, 2021 Paper 1, 2022 Papers 1 and 2, 2023 Papers 1 and 2, 2024 Papers 1 and 2, 2025 Paper 2. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. All ten are retold from the official papers. The answers of 2025 are printed there and agree. The papers of 2020 to 2024 print no answers; there we rely on our own calculation.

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
