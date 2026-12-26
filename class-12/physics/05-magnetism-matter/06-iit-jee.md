# Magnetism and Matter — IIT-JEE Zone

> **13 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (3), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) A little more field · [JM2](#jm2) Why soft iron? · [JM3](#jm3) The field of the Earth · [JM4](#jm4) From susceptibility to permeability · [JM5](#jm5) Deleting a magnet · [JM6](#jm6) From torque to energy · [JM7](#jm7) Turning it the wrong way round · [JM8](#jm8) Bending a magnet · [JM9](#jm9) Warmer means weaker · [JM10](#jm10) Which core is inside?

**🟥 JEE Advanced** — [JA1](#ja1) Superconductor in a field · [JA2](#ja2) A charged sphere turns · [JA3](#ja3) An orbit in a growing field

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
| stable / unstable | $U=-mB$ / $U=+mB$ |
| susceptibility $\chi$ | $\mu_r=1+\chi$ |
| coercivity | needed $H=nI$ in the other direction |
| retentivity | what stays without current |
| dip | angle to the horizontal, $\tan\delta=\frac{B_V}{B_H}$ |
| paramagnetic, temperature | $M\propto\frac BT$ |
| bent or cut magnet | pole strength × straight distance |
| charge and mass spread alike | $\frac mL=\frac Q{2M}$ |

Two kinds of questions: **magnet in a field** (sine for the torque, cosine for the energy) and **material** ($H$ from the current, $B$ with the material).

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · A little more field

`JEE Main 2023 · 11 April, Shift 1` · single correct · ★☆☆

![JM1 A little more field](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

The space inside a toroid with a current is filled with a material of the susceptibility $2\times10^{-2}$. The magnetic field inside grows by

- **(A)** $0.1\thinspace \%$
- **(B)** $1\thinspace \%$
- **(C)** $2\thinspace \%$
- **(D)** $0.2\thinspace \%$

**What it tests:** The added part is $\chi$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** The current makes a field. The material adds its own small part to it. The susceptibility tells how large this part is, compared with the field before.

**2. What do the words tell me?**

- susceptibility → $\chi=0.02$
- grows by → in percent of the old field

**3. What do I want, and what is equal to what?**

- I want: $\frac{\Delta B}B$.
- **My strategy:** **New field = $(1+\chi)$ × old field. So the growth is $\chi$.**

**4. Which concept, and why?**

- $\mu_r=1+\chi$, $\ B=\mu_0\mu_rH$: $\chi$: susceptibility, how willingly a material joins in. $H=nI$ comes only from the current.

📖 **Not clear yet? Read:** [Lesson 7: One number for a material](./00-learn.md#7-one-number-for-a-material)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **New field = $(1+\chi)$ × old field. So the growth is $\chi$.**

**Step 1.** Growth:

$$\dfrac{\Delta B}B=\underbrace{(1+\chi)}_{\text{with material}}-\underbrace{1}_{\text{empty}}=\chi=0.02=2\thinspace \%$$

**✅ Answer.** (C) $2\thinspace \%$

**🔍 Does it make sense?** Small: a paramagnetic material ✓.

**🩺 Postmortem**

- **Where students slip:** Reading $0.02$ as $0.02\thinspace \%$ or $0.2\thinspace \%$, option (D).
- **Remember:** $\chi$ × $100$ is the growth in percent.

</details>

---

<a id="jm2"></a>
### JM2 · Why soft iron?

`JEE Main 2022 · 24 June, Shift 2` · single correct · ★☆☆

![JM2 Why soft iron?](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

Soft iron is suitable for an electromagnet, because it has

- **(A)** low coercivity and high retentivity
- **(B)** low coercivity and low permeability
- **(C)** high permeability and low retentivity
- **(D)** high permeability and high retentivity

**What it tests:** On fast, off fast.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** An electromagnet must be strong when the current flows. When the current stops, it must lose its magnetism at once.

**2. What do the words tell me?**

- strong with current → high permeability
- gone without current → low retentivity (little stays behind)
- easy to switch → low coercivity

**3. What do I want, and what is equal to what?**

- I want: Two properties.
- **My strategy:** **Ask what the electromagnet must do. Then translate into the words.**

**4. Which concept, and why?**

- retentivity: what stays at $H=0$: Coercivity: the field in the other direction that is needed to delete it.

📖 **Not clear yet? Read:** [Lesson 10: Iron remembers](./00-learn.md#10-iron-remembers)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Ask what the electromagnet must do. Then translate into the words.**

**Step 1.** Strong:

$$\underbrace{\text{high permeability}}_{\text{much field for little current}}\quad\text{and}\quad\underbrace{\text{low retentivity}}_{\text{nothing stays}}$$

**✅ Answer.** (C) high permeability and low retentivity

**🔍 Does it make sense?** For a permanent magnet we want the opposite: much stays, hard to delete (steel) ✓.

**🩺 Postmortem**

- **Where students slip:** Ticking "high retentivity", because it sounds strong.
- **Remember:** Electromagnet: thin hysteresis loop.

</details>

---

<a id="jm3"></a>
### JM3 · The field of the Earth

`JEE Main 2022 · 29 July, Shift 2` · single correct · ★☆☆

![JM3 The field of the Earth](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

At a place the vertical part of the field of the Earth is $6\times10^{-5}$ T. The angle of dip is $37^\circ$ ($\tan37^\circ=\frac34$). The whole field is

- **(A)** $8\times10^{-5}$ T
- **(B)** $6\times10^{-5}$ T
- **(C)** $5\times10^{-4}$ T
- **(D)** $1\times10^{-4}$ T

**What it tests:** A right triangle.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The field of the Earth points slanted into the ground. The dip is the angle to the horizontal. The vertical part is the side opposite to it.

**2. What do the words tell me?**

- dip $37^\circ$ → angle to the **horizontal**
- vertical part → $B\sin37^\circ$
- $\tan37^\circ=\frac34$ → triangle $3,4,5$: $\sin=\frac35$

**3. What do I want, and what is equal to what?**

- I want: $B$.
- **My strategy:** **Draw the triangle 3, 4, 5.** Vertical part over sine.

**4. Which concept, and why?**

- $B_V=B\sin\delta$, $\ B_H=B\cos\delta$: $\delta$: dip.

📖 **Not clear yet? Read:** [Lesson 11: The Earth is a magnet](./00-learn.md#11-the-earth-is-a-magnet)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** **Draw the triangle 3, 4, 5.** Vertical part over sine.

**Step 1.** Field:

$$B=\dfrac{\underbrace{6\times10^{-5}}_{\text{vertical}}}{\underbrace{3/5}_{\text{sine of the dip}}}=1\times10^{-4}\ \mathrm T$$

**✅ Answer.** (D) $1\times10^{-4}$ T

**🔍 Does it make sense?** Horizontal part: $8\times10^{-5}$; $6,8,10$ fits ✓.

**🩺 Postmortem**

- **Where students slip:** Stopping at the horizontal part $8\times10^{-5}$, option (A).
- **Remember:** Dip is measured from the horizontal.

</details>

---

<a id="jm4"></a>
### JM4 · From susceptibility to permeability

`JEE Main 2022 · 27 June, Shift 1` · single correct · ★☆☆

![JM4 From susceptibility to permeability](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

A paramagnetic material has the susceptibility $99$. Its permeability in Wb/(A m) is ($\mu_0=4\pi\times10^{-7}$)

- **(A)** $4\pi\times10^{-7}$
- **(B)** $4\pi\times10^{-4}$
- **(C)** $4\pi\times10^{-5}$
- **(D)** $4\pi\times10^{-6}$

**What it tests:** Do not forget the one.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The whole field is made of the part of the current (one) and the part of the material ($99$). Together $100$.

**2. What do the words tell me?**

- susceptibility $99$ → $\mu_r=100$
- permeability → $\mu=\mu_0\mu_r$

**3. What do I want, and what is equal to what?**

- I want: $\mu$.
- **My strategy:** **Add one, then multiply by $\mu_0$.**

**4. Which concept, and why?**

- $\mu_r=1+\chi$, $\ B=\mu_0\mu_rH$: $\chi$: susceptibility, how willingly a material joins in. $H=nI$ comes only from the current.

📖 **Not clear yet? Read:** [Lesson 7: One number for a material](./00-learn.md#7-one-number-for-a-material)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Add one, then multiply by $\mu_0$.**

**Step 1.** Permeability:

$$\mu=\underbrace{4\pi\times10^{-7}}_{\text{vacuum}}\cdot\underbrace{(1+99)}_{\text{relative}}=4\pi\times10^{-5}$$

**✅ Answer.** (C) $4\pi\times10^{-5}$

**🔍 Does it make sense?** $99$ was chosen so that $100$ comes out ✓.

**🩺 Postmortem**

- **Where students slip:** Multiplying by $99$.
- **Remember:** $\mu_r=1+\chi$.

</details>

---

<a id="jm5"></a>
### JM5 · Deleting a magnet

`JEE Main 2024 · 8 April, Shift 2` · numerical value · ★☆☆

![JM5 Deleting a magnet](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

The coercivity of a magnet is $5\times10^3$ A/m. It lies in a solenoid of the length $30$ cm with $150$ turns. Which current (in A) removes its magnetism?

**What it tests:** Coercivity is an $H$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** The coercivity is the field $H$ in the opposite direction that deletes the magnetism. The solenoid must make this $H$.

**2. What do the words tell me?**

- coercivity → needed $H$
- $30$ cm, $150$ turns → $500$ turns per metre

**3. What do I want, and what is equal to what?**

- I want: $I$.
- **My strategy:** **Needed $H$ = turns per metre × current.**

**4. Which concept, and why?**

- $H=nI$: Long solenoid. $n$: turns per metre.

📖 **Not clear yet? Read:** [Lesson 10: Iron remembers](./00-learn.md#10-iron-remembers)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** **Needed $H$ = turns per metre × current.**

**Step 1.** Current:

$$I=\dfrac{\underbrace{5000}_{\text{needed H}}}{\underbrace{150/0.30}_{\text{turns per metre}}}=10\ \mathrm A$$

**✅ Answer.** $10$ A

**🔍 Does it make sense?** The unit A/m also says: current times turns per metre ✓.

**🩺 Postmortem**

- **Where students slip:** Using $150$ turns without dividing by the length.
- **Remember:** $n$ is always per metre.

</details>

---

<a id="jm6"></a>
### JM6 · From torque to energy

`JEE Main 2025 · 3 April, Shift 2` · single correct · ★☆☆

![JM6 From torque to energy](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

A magnetic dipole feels the torque $80\sqrt3$ N m in a uniform field when the angle between its moment and the field is $60^\circ$. Its potential energy is

- **(A)** $-40\sqrt3$ J
- **(B)** $-80$ J
- **(C)** $80$ J
- **(D)** $-60$ J

**What it tests:** Same $mB$, sine and cosine.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** Torque and energy come from the same product $mB$. The torque uses the sine, the energy the cosine.

**2. What do the words tell me?**

- torque at $60^\circ$ → $mB\sin60^\circ$
- potential energy → $-mB\cos60^\circ$

**3. What do I want, and what is equal to what?**

- I want: $U$.
- **My strategy:** **First $mB$ from the torque, then the energy.**

**4. Which concept, and why?**

- $U=-mB\cos\theta$, $\ \tau=mB\sin\theta$: Magnet with the moment $m$ in the field $B$. $\theta$ is the angle between them.

📖 **Not clear yet? Read:** [Lesson 4: Turning a magnet](./00-learn.md#4-turning-a-magnet)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **First $mB$ from the torque, then the energy.**

**Step 1.** $mB=\dfrac{80\sqrt3}{\sqrt3/2}=160$ J.

**Step 2.** Energy:

$$U=-\underbrace{160}_{\text{mB}}\cdot\underbrace{\dfrac12}_{\text{cosine}}=-80\ \mathrm J$$

**✅ Answer.** (B) $-80$ J

**🔍 Does it make sense?** Below $90^\circ$ the energy is negative ✓.

**🩺 Postmortem**

- **Where students slip:** Losing the minus: $+80$, option (C).
- **Remember:** $U=-\tau\cot\theta$.

</details>

---

<a id="jm7"></a>
### JM7 · Turning it the wrong way round

`JEE Main 2020 · 4 September, Shift 1` · single correct · ★★☆

![JM7 Turning it the wrong way round](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

A small bar magnet stands at $30^\circ$ to a field of $0.06$ T and feels the torque $0.018$ N m. The least work to turn it from the stable to the unstable equilibrium is

- **(A)** $6.4\times10^{-2}$ J
- **(B)** $9.2\times10^{-3}$ J
- **(C)** $7.2\times10^{-2}$ J
- **(D)** $11.7\times10^{-3}$ J

**What it tests:** From the lowest to the highest point.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** Stable: the magnet points along the field, lowest energy. Unstable: it points against the field, highest energy.

**2. What do the words tell me?**

- torque at $30^\circ$ → $mB\sin30^\circ$
- stable, unstable → $U=-mB$ and $U=+mB$
- least work → difference of the energies

**3. What do I want, and what is equal to what?**

- I want: $W=2mB$.
- **My strategy:** **$mB$ from the torque. Then twice this value.** $B$ itself is not needed.

**4. Which concept, and why?**

- $U=-mB\cos\theta$, $\ \tau=mB\sin\theta$: Magnet with the moment $m$ in the field $B$. $\theta$ is the angle between them.

📖 **Not clear yet? Read:** [Lesson 4: Turning a magnet](./00-learn.md#4-turning-a-magnet)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **$mB$ from the torque. Then twice this value.** $B$ itself is not needed.

**Step 1.** Work:

$$W=\underbrace{mB}_{\text{unstable}}-\underbrace{(-mB)}_{\text{stable}}=2\cdot\dfrac{0.018}{0.5}=0.072\ \mathrm J$$

**✅ Answer.** (C) $7.2\times10^{-2}$ J

**🔍 Does it make sense?** $mB=0.036$ J ✓.

**🩺 Postmortem**

- **Where students slip:** Taking only $mB$: $3.6\times10^{-2}$.
- **Remember:** Half a turn: $2mB$.

</details>

---

<a id="jm8"></a>
### JM8 · Bending a magnet

`JEE Main 2024 · 9 April, Shift 2` · numerical value · ★★☆

![JM8 Bending a magnet](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

A straight thin magnet has the moment $44\ \mathrm{A\thinspace m^2}$. It is bent into a semicircle. Find the new moment in $\mathrm{A\thinspace m^2}$. ($\pi=\frac{22}7$)

**What it tests:** The poles come nearer.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** The strength of the poles stays. But the straight distance between them becomes shorter: from the arc to the diameter.

**2. What do the words tell me?**

- moment → pole strength × straight distance of the poles
- semicircle → length $L=\pi r$, distance $2r$

**3. What do I want, and what is equal to what?**

- I want: $m$.
- **My strategy:** **Compare the distances: $\frac{2r}{\pi r}$.**

**4. Which concept, and why?**

- $m=q_m\cdot d$: $d$: straight distance from pole to pole.

📖 **Not clear yet? Read:** [Lesson 12: Cut, bend, combine](./00-learn.md#12-cut-bend-combine)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Compare the distances: $\frac{2r}{\pi r}$.**

**Step 1.** New moment:

$$m=\underbrace{44}_{\text{straight}}\cdot\underbrace{\dfrac{2r}{\pi r}}_{\text{shorter distance}}=44\cdot\dfrac{2\cdot7}{22}=28$$

**✅ Answer.** $28$

**🔍 Does it make sense?** Smaller than before ✓.

**🩺 Postmortem**

- **Where students slip:** Leaving the moment unchanged because the material is the same.
- **Remember:** Bent magnet: straight line between the poles.

</details>

---

<a id="jm9"></a>
### JM9 · Warmer means weaker

`JEE Main 2020 · 4 September, Shift 2` · single correct · ★☆☆

![JM9 Warmer means weaker](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

A paramagnetic sample has the magnetisation $6$ A/m in a field of $0.4$ T at $4$ K. In a field of $0.3$ T at $24$ K its magnetisation is

- **(A)** $4$ A/m
- **(B)** $1$ A/m
- **(C)** $0.75$ A/m
- **(D)** $2.25$ A/m

**What it tests:** Field helps, heat disturbs.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The field sets the little magnets in order. The heat shakes them out of order.

**2. What do the words tell me?**

- paramagnetic → law of Curie
- $0.4\to0.3$ T → factor $\frac34$
- $4\to24$ K → factor $\frac16$

**3. What do I want, and what is equal to what?**

- I want: $M$.
- **My strategy:** **Proportional to the field, inverse to the temperature.**

**4. Which concept, and why?**

- $M=C\dfrac BT$: Curie, for weak fields.

📖 **Not clear yet? Read:** [Lesson 9: Heat against order](./00-learn.md#9-heat-against-order)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** **Proportional to the field, inverse to the temperature.**

**Step 1.** New value:

$$M=\underbrace{6}_{\text{before}}\cdot\underbrace{\dfrac{0.3}{0.4}}_{\text{field}}\cdot\underbrace{\dfrac4{24}}_{\text{heat}}=0.75\ \mathrm{A/m}$$

**✅ Answer.** (C) $0.75$ A/m

**🔍 Does it make sense?** Weaker field and warmer: must be smaller ✓.

**🩺 Postmortem**

- **Where students slip:** Turning the temperature factor round.
- **Remember:** Kelvin, never degrees Celsius.

</details>

---

<a id="jm10"></a>
### JM10 · Which core is inside?

`JEE Main 2023 · 31 January, Shift 1` · single correct · ★★☆

![JM10 Which core is inside?](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A rod (cross-section $2\ \mathrm{cm^2}$, length $40$ cm) carries $400$ turns with a current of $0.4$ A. The flux inside is $4\pi\times10^{-6}$ Wb. The relative permeability of the rod is

- **(A)** $\dfrac5{16}$
- **(B)** $125$
- **(C)** $\dfrac{32}5$
- **(D)** $12.5$

**What it tests:** Measured over empty.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The flux tells the field that is really there. The current tells the field that would be there without the rod. The ratio is the permeability.

**2. What do the words tell me?**

- flux and cross-section → $B=\frac\Phi S$
- $400$ turns, $40$ cm → $1000$ per metre
- relative → compared with empty space

**3. What do I want, and what is equal to what?**

- I want: $\mu_r$.
- **My strategy:** **Real field over empty field.**

**4. Which concept, and why?**

- $B=\mu_0\mu_rnI$: Solenoid with a core.

📖 **Not clear yet? Read:** [Lesson 7: One number for a material](./00-learn.md#7-one-number-for-a-material) · [Lesson 10: Iron remembers](./00-learn.md#10-iron-remembers)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** **Real field over empty field.**

**Step 1.** Real field: $B=\dfrac{4\pi\times10^{-6}}{2\times10^{-4}}=2\pi\times10^{-2}$ T.

**Step 2.** Ratio:

$$\mu_r=\dfrac{\underbrace{2\pi\times10^{-2}}_{\text{real}}}{\underbrace{4\pi\times10^{-7}\cdot1000\cdot0.4}_{\text{empty}}}=125$$

**✅ Answer.** (B) $125$

**🔍 Does it make sense?** $\pi$ cancels ✓.

**🩺 Postmortem**

- **Where students slip:** Forgetting $1\ \mathrm{cm^2}=10^{-4}\ \mathrm{m^2}$.
- **Remember:** Flux of one cross-section, not times $400$.

</details>

---

## 🟥 JEE Advanced

**Why only three?** In the papers 2020 to 2026 JEE Advanced asked almost nothing from this chapter. We do not fill up the number with questions that do not belong here. A magnet in front of a loop without resistance (2021) stands in the IIT-JEE Zone of the chapter Electromagnetic Induction.

---

<a id="ja1"></a>
### JA1 · Superconductor in a field

`IIT-JEE 2010 · Paper 1` · single correct · ★☆☆

![JA1 Superconductor in a field](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

A superconductor loses its resistance below the critical temperature $T_C$. In a magnetic field $T_C$ becomes smaller, the smaller the stronger the field is. Without field $T_C=100$ K, with $7.5$ T it is $75$ K. What can be said with certainty about this material?

- **(A)** at $5$ T: $T_C=80$ K
- **(B)** at $5$ T: $75\ \mathrm K\lt T_C\lt100\ \mathrm K$
- **(C)** at $10$ T: $75\ \mathrm K\lt T_C\lt100\ \mathrm K$
- **(D)** at $10$ T: $T_C=70$ K

**What it tests:** Only between, not exactly.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** We know two points of a falling curve. We do not know its form between them. So we can only say between which values it must lie.

**2. What do the words tell me?**

- falls with the field → more field, smaller $T_C$
- with certainty → no exact value without the form of the curve
- $5$ T → between $0$ and $7.5$ T

**3. What do I want, and what is equal to what?**

- I want: The statement that must be true.
- **My strategy:** **Put each field between or beyond the known points.**

**4. Which concept, and why?**

- falling curve: Between two points it stays between the two values.

📖 **Not clear yet? Read:** [Lesson 9: Heat against order](./00-learn.md#9-heat-against-order)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Put each field between or beyond the known points.**

**Step 1.** For $5$ T:

$$\underbrace{75\ \mathrm K}_{\text{at 7.5 T}}\lt T_C(5\ \mathrm T)\lt\underbrace{100\ \mathrm K}_{\text{at 0 T}}$$

**Step 2.** For $10$ T: less than $75$ K, how much less we do not know. So (C) is wrong, and (A), (D) are only guesses.

**✅ Answer.** (B) at $5$ T: $75\ \mathrm K\lt T_C\lt100\ \mathrm K$

**🔍 Does it make sense?** A straight line would give $83$ K, but nobody said that it is straight ✓.

**🩺 Postmortem**

- **Where students slip:** Drawing a straight line and looking for the exact value.
- **Remember:** "With certainty": use only what is given.

</details>

---

<a id="ja2"></a>
### JA2 · A charged sphere turns

`JEE Advanced 2025 · Paper 2` · numerical value · ★★☆

![JA2 A charged sphere turns](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

A conducting solid sphere (radius $R$, mass $M$, charge $Q$) turns about an axis through its centre with $\omega$. The ratio of its magnetic moment to its angular momentum is $\alpha\frac Q{2M}$. Find $\alpha$.

**What it tests:** Where is the charge, where is the mass?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** In a conductor all charge sits on the surface, far from the axis. The mass is spread through the whole sphere. So the charge has a larger "arm" than the mass.

**2. What do the words tell me?**

- conducting → charge only on the surface: like a hollow sphere
- solid → mass everywhere: $I=\frac25MR^2$
- ratio $\frac Q{2M}$ → holds only if charge and mass are spread alike

**3. What do I want, and what is equal to what?**

- I want: $\frac m L$.
- **My strategy:** **Magnetic moment: use the form of the hollow sphere. Angular momentum: of the solid one.**

**4. Which concept, and why?**

- $m=\dfrac Q2\thinspace \omega\thinspace \overline{s^2}$: $\overline{s^2}$: average of the squared distance from the axis, taken over the charge.
- hollow: $\overline{s^2}=\dfrac23R^2$, solid: $\dfrac25R^2$: The numbers known from the moments of inertia.

📖 **Not clear yet? Read:** [Lesson 1: Break a magnet](./00-learn.md#1-break-a-magnet) · [Moving Charges, Lesson 13: Adding up: spinning charges, holes, sheets](../04-moving-charges-magnetism/00-learn.md#13-adding-up-spinning-charges-holes-sheets) · [Class 11 Rotation, Lesson 7: Rings, discs, rods: one idea instead of a table](../../../class-11/physics/05-rotational-motion/00-learn.md#7-rings-discs-rods-one-idea-instead-of-a-table)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Magnetic moment: use the form of the hollow sphere. Angular momentum: of the solid one.**

**Step 1.** Ratio:

$$\dfrac mL=\dfrac{\underbrace{\frac Q2\omega\cdot\frac23R^2}_{\text{charge outside}}}{\underbrace{M\omega\cdot\frac25R^2}_{\text{mass everywhere}}}=\dfrac Q{2M}\cdot\dfrac53$$

**✅ Answer.** $\alpha=\dfrac53=1.67$

**🔍 Does it make sense?** More than $1$, as the charge is farther outside ✓. The official range is $1.65$ to $1.67$.

**🩺 Postmortem**

- **Where students slip:** Using $\frac Q{2M}$ without thinking: $\alpha=1$.
- **Remember:** $\frac Q{2M}$ only for equal distribution.

</details>

---

<a id="ja3"></a>
### JA3 · An orbit in a growing field

`JEE Advanced 2013 · Paper 2` · single correct · ★★★

![JA3 An orbit in a growing field](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A charge $Q$ moves on a circle of the radius $R$ in the $xy$ plane. Its magnetic moment is $\gamma$ times its angular momentum. Now a uniform field along $+z$ grows evenly from $0$ to $B$ in one second. The radius stays the same. By how much has the magnetic moment changed at the end?

- **(A)** $-\gamma BQR^2$
- **(B)** $-\gamma\dfrac{BQR^2}2$
- **(C)** $\gamma\dfrac{BQR^2}2$
- **(D)** $\gamma BQR^2$

**What it tests:** This is how diamagnetism is born.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** A growing magnetic field makes an electric field in circles. It pushes the charge along its orbit and changes its angular momentum. By the rule of Lenz the change works against the field.

**2. What do the words tell me?**

- grows from $0$ to $B$ in $1$ s → $\frac{dB}{dt}=B$ (per second)
- $\gamma$ times → $\Delta m=\gamma\thinspace \Delta L$
- against the field → minus sign

**3. What do I want, and what is equal to what?**

- I want: $\Delta m$.
- **My strategy:** **Electric field on the circle → torque → change of $L$ → times $\gamma$.**

**4. Which concept, and why?**

- $E\cdot2\pi R=\pi R^2\dfrac{dB}{dt}$: Faraday for the circle.
- $\Delta L=\tau\thinspace t$: Torque times time.

📖 **Not clear yet? Read:** [Lesson 8: Three families](./00-learn.md#8-three-families) · [Lesson 6: What happens inside: H, M, B](./00-learn.md#6-what-happens-inside-h-m-b) · [Induction, Lesson 12: Electric field without charges](../06-electromagnetic-induction/00-learn.md#12-electric-field-without-charges)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **Electric field on the circle → torque → change of $L$ → times $\gamma$.**

**Step 1.** Field on the circle: $E=\dfrac R2\cdot\dfrac{dB}{dt}=\dfrac{BR}2$ (this was the first question of the same paragraph).

**Step 2.** Change:

$$\Delta L=-\underbrace{Q\dfrac{BR}2}_{\text{force}}\cdot\underbrace{R}_{\text{arm}}\cdot\underbrace{1\ \mathrm s}_{\text{time}}=-\dfrac{QBR^2}2$$

**Step 3.** $\Delta m=\gamma\Delta L=-\gamma\dfrac{BQR^2}2$.

**✅ Answer.** (B) $-\gamma\dfrac{BQR^2}2$

**🔍 Does it make sense?** Always against the field, whichever way the charge goes round: this is diamagnetism ✓.

**🩺 Postmortem**

- **Where students slip:** Losing the minus: option (C).
- **Remember:** Lenz: new moment against the growing field.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapter Magnetism and Matter, papers 2020 to 2025. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2025 Paper 2, retold from the official paper; IIT-JEE 2010 Paper 1 and JEE Advanced 2013 Paper 2 from published copies. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. The answer of 2025 is printed in the official paper and agrees, the published answers of 2010 and 2013 too.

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
