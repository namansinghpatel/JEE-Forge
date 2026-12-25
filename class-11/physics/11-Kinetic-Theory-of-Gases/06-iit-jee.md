# Kinetic Theory of Gases — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** read only the picture, solve on paper, then open the solution. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) Mean free path in a hotter gas · [JM2](#jm2) Two pistons, two masses · [JM3](#jm3) How much hydrogen, how much oxygen? · [JM4](#jm4) rms speed and average speed · [JM5](#jm5) A molecule that vibrates · [JM6](#jm6) An unusual path · [JM7](#jm7) Bubble in a pool · [JM8](#jm8) A gas that is not ideal · [JM9](#jm9) True statements · [JM10](#jm10) Two gases are mixed

**🟥 JEE Advanced** — [JA1](#ja1) Two gases, one vessel · [JA2](#ja2) What more freedom does · [JA3](#ja3) Hydrogen with helium · [JA4](#ja4) Listening to one atom · [JA5](#ja5) Piston held by a spring · [JA6](#ja6) Squeeze a mixture · [JA7](#ja7) The falling partition · [JA8](#ja8) Gas pushes a spring · [JA9](#ja9) One container, two stories · [JA10](#ja10) Heat leaks through the wall

---

## 🔎 Main or Advanced?

![How the two exams ask](./assets/iit-jee/jguide.webp)

![Read the words, write the equations](./assets/iit-jee/jwalls.webp)

<details><summary>📝 Text version (copy / search)</summary>

| | JEE Main | JEE Advanced |
|---|---|---|
| Ideas in one question | one, at most two | two to four, one after the other |
| Typical start | "The ratio is ...", "The value is ..." | a machine: piston, partition, spring, mixture |
| Answer | one of four, or a number | one **or more** correct, a number, a paragraph, matching lists |
| Wrong options | made from one typical slip | every statement is a small question of its own |
| What decides | speed and formulas by heart | reading: which walls, what is constant, what is conserved |
| Your time | 1 to 2 minutes | 3 to 6 minutes |

| The question says | You write |
|---|---|
| conducting wall | same $T$ on both sides at the end |
| insulated from outside | total $Q=0$, so $\Delta U=-W$ |
| fixed wall | no work at this wall, volume constant |
| free, smooth piston | the forces on it balance |
| free piston against air | pressure constant: heat $nC_P\thinspace\Delta T$ |
| spring | length and natural length: does it pull or push? |
| no leak | $n$ of each part stays the same |
| mixture | average $C_V$ and $M$ (by moles), never $\gamma$ |

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · Mean free path in a hotter gas

`JEE Main 2023 · 13 April, Shift 2` · single correct · ★☆☆

![JM1 Mean free path in a hotter gas](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

At STP the mean free path in a gas is $1500\thinspace d$ ($d$ = diameter of a molecule). The gas is heated to $373$ K, and the **pressure stays at its standard value**. The new mean free path is about

- **(A)** $1098\thinspace d$
- **(B)** $2049\thinspace d$
- **(C)** $750\thinspace d$
- **(D)** $1500\thinspace d$

**What it tests:** Which quantity is held fixed in $\lambda=\frac{1}{\sqrt2\pi d^2n}$?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> 🧭 **Think first.** Write the number density with $P$ and $T$: $n=\dfrac{P}{k_BT}$. Then see what changes.

**Step 1.** $\lambda=\dfrac{1}{\sqrt2\thinspace \pi d^2n}=\dfrac{k_BT}{\sqrt2\thinspace \pi d^2P}$.

**Step 2.** $P$ and $d$ are fixed, so $\lambda\propto T$. STP means $T_1=273$ K.

**Step 3.** $\lambda_2=1500\thinspace d\times\dfrac{373}{273}=1500\thinspace d\times1.366$.

**✅ Answer.** (B) about $2049\thinspace d$

> **Trap.** $1098\thinspace d$ comes from the ratio upside down. And if the **volume** were fixed, $\lambda$ would not change at all.

**One step further.** Same heating in a closed steel bottle. New $\lambda$? → still $1500\thinspace d$: $n$ is the same

</details>

---

<a id="jm2"></a>
### JM2 · Two pistons, two masses

`IIT-JEE 1998 (today: Main level)` · single correct · ★☆☆

![JM2 Two pistons, two masses](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

Containers $A$ and $B$ hold the **same** ideal gas at the same $T$ and the same volume $V$; the masses are $m_A$ and $m_B$. Both expand **isothermally** to $2V$. The pressure falls by $\Delta p$ in $A$ and by $1.5\thinspace \Delta p$ in $B$. Then

- **(A)** $4m_A=9m_B$
- **(B)** $2m_A=3m_B$
- **(C)** $3m_A=2m_B$
- **(D)** $9m_A=4m_B$

**What it tests:** Is the **change** of $P$ also proportional to the mass?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> 🧭 **Think first.** At constant $T$, twice the volume means half the pressure. So the fall is half of the first pressure.

**Step 1.** Fall of pressure: $P-\dfrac P2=\dfrac P2=\dfrac{nRT}{2V}$.

**Step 2.** $R$, $T$, $V$ are equal for both, so the fall is $\propto n\propto m$.

**Step 3.** $\dfrac{m_B}{m_A}=\dfrac{1.5\thinspace \Delta p}{\Delta p}=\dfrac32$.

**✅ Answer.** (C) $3m_A=2m_B$

> **Trap.** Reading the ratio the wrong way round: $B$ has the larger fall, so $B$ has **more** gas.

</details>

---

<a id="jm3"></a>
### JM3 · How much hydrogen, how much oxygen?

`JEE Main 2022 · 27 June, Shift 1` · single correct · ★★☆

![JM3 How much hydrogen, how much oxygen?](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

A mixture of $\mathrm{H_2}$ and $\mathrm{O_2}$ has volume $2000\ \mathrm{cm^3}$, temperature $300$ K, pressure $100$ kPa and mass $0.76$ g. Find $n(\mathrm{H_2}):n(\mathrm{O_2})$. Take $R=8.3\ \mathrm{J/(mol\thinspace K)}$.

- **(A)** $1:3$
- **(B)** $3:1$
- **(C)** $1:16$
- **(D)** $16:1$

**What it tests:** Two unknowns: which two equations?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> 🧭 **Think first.** The gas law counts **all** molecules together. The mass counts them with their molar masses.

**Step 1.** All moles: $n_1+n_2=\dfrac{PV}{RT}=\dfrac{10^5\times2\times10^{-3}}{8.3\times300}=0.080$.

**Step 2.** Mass: $2n_1+32n_2=0.76$.

**Step 3.** Put in $n_1=0.080-n_2$: $\ 30n_2=0.76-0.16=0.60$, so $n_2=0.02$ and $n_1=0.06$.

**✅ Answer.** (B) $3:1$

> **Trap.** $2000\ \mathrm{cm^3}$ is $2\times10^{-3}\ \mathrm{m^3}$, not $2\ \mathrm{m^3}$.

**One step further.** Partial pressure of the oxygen? → $25$ kPa (one mole in four)

</details>

---

<a id="jm4"></a>
### JM4 · rms speed and average speed

`JEE Main 2023 · 13 April, Shift 1` · single correct · ★☆☆

![JM4 rms speed and average speed](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

For oxygen at some temperature $v_{rms}=\left(1+\dfrac5x\right)^{1/2}v$, where $v$ is the **average** speed. With $\pi=\dfrac{22}7$ the value of $x$ is

- **(A)** $4$
- **(B)** $8$
- **(C)** $27$
- **(D)** $28$

**What it tests:** Do you know both speed formulas by heart?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> 🧭 **Think first.** Gas and temperature cancel in the ratio. Square it at once.

**Step 1.** $\dfrac{v_{rms}^2}{v_{avg}^2}=\dfrac{3RT/M}{8RT/\pi M}=\dfrac{3\pi}8$.

**Step 2.** With $\pi=\frac{22}7$: $\ \dfrac{66}{56}=\dfrac{33}{28}=1+\dfrac5{28}$.

**✅ Answer.** (D) $x=28$

> **Trap.** Using $v_{mp}$ for the average speed. Then the ratio is $\frac32$ and no option fits.

</details>

---

<a id="jm5"></a>
### JM5 · A molecule that vibrates

`JEE Main 2021 · 17 March, Shift 2` · single correct · ★☆☆

![JM5 A molecule that vibrates](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A gas of polyatomic molecules has **two vibrational modes**. The ratio $\beta=\dfrac{C_P}{C_V}$ is

- **(A)** $1.02$
- **(B)** $1.2$
- **(C)** $1.25$
- **(D)** $1.35$

**What it tests:** How many degrees of freedom does **one** vibration give?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> 🧭 **Think first.** Count: moving, turning, vibrating. A vibration has kinetic **and** potential energy.

**Step 1.** Bent molecule: $3$ (move) $+\thinspace 3$ (turn).

**Step 2.** Each vibration gives $2$: $\ 2\times2=4$. So $f=10$.

**Step 3.** $\beta=1+\dfrac2f=1+\dfrac2{10}$.

**✅ Answer.** (B) $1.2$

> **Trap.** $f=8$ (one per vibration) gives $1.25$. It is there as option (C), waiting for you.

**One step further.** $24$ vibrational modes (asked the same day, Shift 1)? → $f=54$, $\gamma=1.037$

</details>

---

<a id="jm6"></a>
### JM6 · An unusual path

`JEE Main 2019 · 10 April, Shift 2` · single correct · ★★☆

![JM6 An unusual path](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

One mole of an ideal gas follows $P=P_0\left[1-\dfrac12\left(\dfrac{V_0}V\right)^2\right]$. The volume goes from $V_0$ to $2V_0$. The temperature changes by

- **(A)** $\frac14\thinspace \frac{P_0V_0}R$
- **(B)** $\frac54\thinspace \frac{P_0V_0}R$
- **(C)** $\frac12\thinspace \frac{P_0V_0}R$
- **(D)** $\frac34\thinspace \frac{P_0V_0}R$

**What it tests:** Do you panic at a strange formula, or simply use $T=\frac{PV}{R}$?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> 🧭 **Think first.** You need only the two end points. $T=\dfrac{PV}R$ at each.

**Step 1.** Start: $P_1=\dfrac{P_0}2$, so $T_1=\dfrac{P_0V_0}{2R}$.

**Step 2.** End: $P_2=P_0\left(1-\dfrac18\right)=\dfrac{7P_0}8$, so $T_2=\dfrac{7P_0}8\cdot\dfrac{2V_0}R=\dfrac{7P_0V_0}{4R}$.

**Step 3.** $T_2-T_1=\left(\dfrac74-\dfrac12\right)\dfrac{P_0V_0}R$.

**✅ Answer.** (B) $\dfrac54\thinspace \dfrac{P_0V_0}R$

> **Trap.** Forgetting that the volume is $2V_0$ in $T_2$: that gives $\frac38$, not an option.

**One step further.** Is $T$ always rising on this path from $V_0$ on? → yes: $T\propto V-\frac{V_0^2}{2V}$ grows with $V$

</details>

---

<a id="jm7"></a>
### JM7 · Bubble in a pool

`JEE Main 2026 · 23 January, Shift 2` · single correct · ★★☆

![JM7 Bubble in a pool](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

An air bubble of $2.9\ \mathrm{cm^3}$ starts at the bottom of a pool $5$ m deep, where the water has $17\thinspace \mathrm{^\circ C}$. At the surface the water has $27\thinspace \mathrm{^\circ C}$. Volume of the bubble at the surface (in $\mathrm{cm^3}$)? ($g=10\ \mathrm{m/s^2}$, $\rho=10^3\ \mathrm{kg/m^3}$, $1$ atm $=10^5$ Pa.)

- **(A)** $2.0$
- **(B)** $4.2$
- **(C)** $3.0$
- **(D)** $4.5$

**What it tests:** Gas law **and** fluid pressure in one line.

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> 🧭 **Think first.** Moles stay the same: $\dfrac{P_1V_1}{T_1}=\dfrac{P_2V_2}{T_2}$. The water adds pressure at the bottom.

**Step 1.** Bottom: $P_1=10^5+10^3\times10\times5=1.5\times10^5$ Pa, $T_1=290$ K.

**Step 2.** Surface: $P_2=10^5$ Pa, $T_2=300$ K.

**Step 3.** $V_2=2.9\times1.5\times\dfrac{300}{290}=1.5\times3.0$.

**✅ Answer.** (D) $4.5$

> **Trap.** Celsius in the ratio: $\frac{27}{17}$ gives nonsense. Kelvin always.

</details>

---

<a id="jm8"></a>
### JM8 · A gas that is not ideal

`JEE Main 2024 · 6 April, Shift 1` · single correct · ★★★

![JM8 A gas that is not ideal](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

One mole of a real gas obeys $PV^2=RT$. Its molar specific heat at constant pressure is

- **(A)** $C_V+R$
- **(B)** $\frac R3+C_V$
- **(C)** $R$
- **(D)** $C_V+\frac R{2V}$

**What it tests:** Do you know **why** $C_P-C_V=R$, or only that it is so?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> 🧭 **Think first.** Go back to the first law: $C_P\thinspace dT=C_V\thinspace dT+P\thinspace dV$. Find $P\thinspace dV$ from the given equation.

**Step 1.** $P$ constant, differentiate $PV^2=RT$: $\ 2PV\thinspace dV=R\thinspace dT$.

**Step 2.** So $P\thinspace dV=\dfrac{R}{2V}\thinspace dT$.

**Step 3.** $C_P=C_V+\dfrac{P\thinspace dV}{dT}=C_V+\dfrac R{2V}$. (Allowed, because for this gas $U$ depends on $T$ only.)

**✅ Answer.** (D) $C_V+\dfrac R{2V}$

> **Trap.** $C_V+R$ is right **only** for $PV=RT$.

**One step further.** Test the method with $PV=RT$. → $P\thinspace dV=R\thinspace dT$, so $C_P=C_V+R$

</details>

---

<a id="jm9"></a>
### JM9 · True statements

`JEE Main 2022 · 27 July, Shift 1` · statements, single correct · ★☆☆

![JM9 True statements](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

Two vessels have the same volume, the same gas and the same temperature. The numbers of molecules are in the ratio $1:4$. Which statements are true? **P:** the rms speeds are equal. **Q:** the pressures are as $1:4$. **R:** the pressures are as $1:1$. **S:** the rms speeds are as $1:4$.

- **(A)** P and R only
- **(B)** Q and S only
- **(C)** P and Q only
- **(D)** R and S only

**What it tests:** Does the number of molecules change the speed?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> 🧭 **Think first.** Speed asks only for $T$ and $M$. Pressure asks for $\frac NV$ and $T$.

**Step 1.** $v_{rms}=\sqrt{\dfrac{3RT}M}$: no $N$ in it. P true, S false.

**Step 2.** $P=\dfrac{Nk_BT}V$: $\propto N$. Q true, R false.

**✅ Answer.** (C) P and Q only

> **Trap.** More molecules do not move faster. They only hit more often.

</details>

---

<a id="jm10"></a>
### JM10 · Two gases are mixed

`JEE Main 2021 · 17 March, Shift 1` · single correct · ★★☆

![JM10 Two gases are mixed](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

Two ideal gases with temperatures $T_1$, $T_2$, numbers of molecules $n_1$, $n_2$, molecular masses $m_1$, $m_2$ and degrees of freedom $F_1$, $F_2$ are mixed without loss of energy. The temperature of the mixture is

- **(A)** $\frac{n_1T_1+n_2T_2}{n_1+n_2}$
- **(B)** $\frac{n_1F_1T_1+n_2F_2T_2}{n_1F_1+n_2F_2}$
- **(C)** $\frac{n_1F_1T_1+n_2F_2T_2}{F_1+F_2}$
- **(D)** $\frac{n_1F_1T_1+n_2F_2T_2}{n_1+n_2}$

**What it tests:** What is conserved: temperature or energy?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> 🧭 **Think first.** Add the internal energies before. After mixing both gases have the same $T$.

**Step 1.** Before: $U=\dfrac{F_1}2n_1k_BT_1+\dfrac{F_2}2n_2k_BT_2$.

**Step 2.** After: $U=\left(\dfrac{F_1}2n_1+\dfrac{F_2}2n_2\right)k_BT$.

**Step 3.** Set equal. The masses $m_1$, $m_2$ are not needed: they are a decoy.

**✅ Answer.** (B) $\dfrac{n_1F_1T_1+n_2F_2T_2}{n_1F_1+n_2F_2}$

> **Trap.** Leaving out $F$. Option (A) is right only when both gases have the same $F$.

**One step further.** $1$ mol He at $300$ K and $1$ mol $\mathrm{N_2}$ at $700$ K? → $\frac{3(300)+5(700)}8=550$ K

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · Two gases, one vessel

`JEE Advanced 2013 · Paper 1` · single correct · ★☆☆

![JA1 Two gases, one vessel](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

Two monatomic ideal gases that do not react share one vessel at constant temperature. Atomic masses as $2:3$, partial pressures as $4:3$. The ratio of their densities is

- **(A)** $1:4$
- **(B)** $1:2$
- **(C)** $6:9$
- **(D)** $8:9$

**What it tests:** Is the gas law with density in your head?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> 🧭 **Think first.** Each gas fills the whole vessel by itself: use $\rho=\dfrac{PM}{RT}$ for each.

**Step 1.** $\rho=\dfrac{PM}{RT}$, so at one temperature $\rho\propto PM$.

**Step 2.** $\dfrac{\rho_1}{\rho_2}=\dfrac43\times\dfrac23$.

**✅ Answer.** (D) $8:9$

> **Trap.** Dividing by the masses gives $2:1$. Heavier atoms make the gas **denser**.

</details>

---

<a id="ja2"></a>
### JA2 · What more freedom does

`JEE Advanced 2023 · Paper 2, Q 4` · single correct · ★★☆

![JA2 What more freedom does](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

A molecule of an ideal gas has $n$ degrees of freedom. $U_n$ is the internal energy of one mole, $v_n$ the speed of sound. At fixed temperature and pressure, which is correct?

- **(A)** $v_3\lt v_6$ and $U_3\gt U_6$
- **(B)** $v_5\gt v_3$ and $U_3\gt U_5$
- **(C)** $v_5\gt v_7$ and $U_5\lt U_7$
- **(D)** $v_6\lt v_7$ and $U_6\lt U_7$

**What it tests:** Two formulas, opposite directions, no numbers.

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> 🧭 **Think first.** Write $U$ and $\gamma$ with $n$. One grows, the other falls.

**Step 1.** $U_n=\dfrac n2RT$: **grows** with $n$. Options (A) and (B) are out.

**Step 2.** $v_n=\sqrt{\dfrac{\gamma RT}M}$ with $\gamma=1+\dfrac2n$: **falls** when $n$ grows. Option (D) is out.

**Step 3.** For $5$ and $7$: $\ v_5\gt v_7$ and $U_5\lt U_7$.

**✅ Answer.** (C)

> **Trap.** "More energy, so faster sound." The extra energy sits in turning and vibrating, not in moving.

**One step further.** $\dfrac{v_5}{v_7}$ for the same $M$ and $T$? → $\sqrt{\frac{7/5}{9/7}}=1.04$

</details>

---

<a id="ja3"></a>
### JA3 · Hydrogen with helium

`JEE Advanced 2015 · Paper 1` · one or more correct · ★★☆

![JA3 Hydrogen with helium](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A closed vessel holds $1$ mol $\mathrm{H_2}$ and $1$ mol He at temperature $T$ (ideal gases). Which statements are correct?

- **(A)** The mean energy per mole of the mixture is $2RT$.
- **(B)** Speed of sound in the mixture : in He is $\sqrt{6/5}$.
- **(C)** $v_{rms}$ of He : of $\mathrm{H_2}$ is $\frac12$.
- **(D)** $v_{rms}$ of He : of $\mathrm{H_2}$ is $\frac1{\sqrt2}$.

**What it tests:** One small mixture, four different formulas.

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> 🧭 **Think first.** Find $C_V$, $\gamma$ and $M$ of the **mixture** first. Then test every statement.

**Step 1.** $U=\frac52RT+\frac32RT=4RT$ for $2$ mol: $\ 2RT$ per mole. (A) true.

**Step 2.** Mixture: $C_V=2R$, $C_P=3R$, $\gamma=\frac32$, $M=\dfrac{2+4}2=3$.

**Step 3.** $\dfrac{v_{mix}}{v_{He}}=\sqrt{\dfrac{3/2}3\cdot\dfrac4{5/3}}=\sqrt{\dfrac65}$. (B) true.

**Step 4.** $\dfrac{v_{rms}(\mathrm{He})}{v_{rms}(\mathrm{H_2})}=\sqrt{\dfrac24}=\dfrac1{\sqrt2}$. (C) false, (D) true.

**✅ Answer.** (A), (B), (D)

> **Trap.** Never average $\gamma$: $\frac12\left(\frac75+\frac53\right)=1.53$ is wrong. Average $C_V$.

</details>

---

<a id="ja4"></a>
### JA4 · Listening to one atom

`IIT-JEE 2002 · second round, 5 marks` · written solution, three parts · ★★☆

![JA4 Listening to one atom](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A cube of side $1$ m holds helium at $100\ \mathrm{N/m^2}$. One atom flies with the rms speed parallel to an edge and hits one certain wall $500$ times per second, without meeting other atoms. Find (a) the temperature, (b) the mean kinetic energy of an atom, (c) the mass of the gas. ($R=\frac{25}3\ \mathrm{J/(mol\thinspace K)}$, $k_B=1.38\times10^{-23}$ J/K.)

**What it tests:** From one atom to the whole gas.

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> 🧭 **Think first.** Between two hits on the **same** wall the atom flies there and back: $2L$.

**Step 1.** $v_{rms}=2L\times500=1000$ m/s.

**Step 2.** (a) $T=\dfrac{Mv_{rms}^2}{3R}=\dfrac{4\times10^{-3}\times10^6}{25}=160$ K.

**Step 3.** (b) $\frac32k_BT=1.5\times1.38\times10^{-23}\times160=3.31\times10^{-21}$ J.

**Step 4.** (c) $m=\dfrac{PVM}{RT}=\dfrac{100\times1\times4\times10^{-3}}{\frac{25}3\times160}=3\times10^{-4}$ kg.

**✅ Answer.** $160$ K; $\ 3.31\times10^{-21}$ J; $\ 0.3$ g

> **Trap.** Taking $L$ instead of $2L$: then $T$ comes out four times too small.

**One step further.** How many hits per second at $640$ K? → $1000$: speed $\propto\sqrt T$

</details>

---

<a id="ja5"></a>
### JA5 · Piston held by a spring

`JEE Advanced 2025 · Paper 2` · numerical value · ★★☆

![JA5 Piston held by a spring](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A container of length $L$, insulated from outside, is divided by a **movable** piston (area $A$) that **conducts heat**. Left: $\frac32$ mol of an ideal gas; right: $1$ mol. In the left part a spring (constant $k$, natural length $\frac{2L}5$) joins the wall to the piston. In equilibrium the piston stands in the middle. The pressure on the right is $\dfrac{kL}A\thinspace \alpha$. Find $\alpha$.

**What it tests:** What do the words **conducting** and **movable** give you?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

🎬 **The piston finds its place**

![The piston finds its place](./assets/anim/iit-spring.svg)

> 🧭 **Think first.** Conducting: same $T$. Movable: forces balance. Two words, two equations.

**Step 1.** Equal volumes, equal $T$: $\ \dfrac{P_L}{P_R}=\dfrac{n_L}{n_R}=\dfrac32$.

**Step 2.** Spring: length $\dfrac L2$, natural $\dfrac{2L}5$. **Stretched** by $\dfrac L{10}$, so it pulls the piston to the left with $\dfrac{kL}{10}$.

**Step 3.** Forces: $P_LA=P_RA+\dfrac{kL}{10}$.

**Step 4.** $\dfrac32P_RA-P_RA=\dfrac{kL}{10}$, so $P_R=\dfrac{kL}{5A}$.

**✅ Answer.** $\alpha=0.20$

> **Trap.** Letting the spring push. Compare the length with the natural length **before** you draw the arrow.

**One step further.** Natural length $\frac{3L}5$ instead: can the piston rest in the middle? → no: the spring then pushes right, and the left gas also pushes harder

</details>

---

<a id="ja6"></a>
### JA6 · Squeeze a mixture

`JEE Advanced 2019 · Paper 2` · one or more correct · ★★★

![JA6 Squeeze a mixture](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

$5$ mol of a monatomic and $1$ mol of a rigid diatomic gas are mixed: pressure $P_0$, volume $V_0$, temperature $T_0$. The mixture is compressed **adiabatically** to $\dfrac{V_0}4$. Which are correct? ($2^{1.2}=2.3$, $\ 2^{3.2}=9.2$.)

- **(A)** The mixture has $\gamma=1.6$.
- **(B)** The final pressure lies between $9P_0$ and $10P_0$.
- **(C)** The work has the size $13RT_0$.
- **(D)** The mean kinetic energy at the end lies between $18RT_0$ and $19RT_0$.

**What it tests:** Mixture, adiabatic law and energy, one after the other.

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> 🧭 **Think first.** First $C_V$ of the mixture, then $\gamma$. The two given numbers tell you which powers will come.

**Step 1.** $C_V=\dfrac{5\cdot\frac32R+1\cdot\frac52R}6=\dfrac53R$, $\ C_P=\dfrac83R$, $\ \gamma=1.6$. (A) true.

**Step 2.** $P=P_0\cdot4^{1.6}=P_0\cdot2^{3.2}=9.2P_0$. (B) true.

**Step 3.** $T=T_0\cdot4^{0.6}=2^{1.2}T_0=2.3T_0$.

**Step 4.** $|W|=\Delta U=6\cdot\frac53R\cdot1.3T_0=13RT_0$. (C) true.

**Step 5.** Energy at the end: $6\cdot\frac53R\cdot2.3T_0=23RT_0$. (D) false.

**✅ Answer.** (A), (B), (C)

> **Trap.** In (D) the examiner hopes for $\frac32nRT$: that is $20.7RT_0$. The diatomic gas also **turns**.

</details>

---

<a id="ja7"></a>
### JA7 · The falling partition

`JEE Advanced 2020 · Paper 2, Q 6` · numerical value · ★★★

![JA7 The falling partition](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A closed vertical cylinder, $8$ m high, insulated from outside, is divided in the middle by a heat-conducting, frictionless partition of mass $8.3$ kg. Each half holds $0.1$ mol of an ideal gas at $300$ K. The partition is released. No gas leaks. How far from the **top** is it at rest (in m)? ($g=10\ \mathrm{m/s^2}$, $R=8.3\ \mathrm{J/(mol\thinspace K)}$.)

**What it tests:** Weight against a **difference** of pressures.

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

🎬 **The partition falls and comes to rest**

![The partition falls and comes to rest](./assets/anim/iit-fall.svg)

> 🧭 **Think first.** The lower gas must carry the upper gas **and** the partition. Let the distance from the top be $x$.

**Step 1.** Upper: $P_1=\dfrac{nRT}{Ax}$. Lower: $P_2=\dfrac{nRT}{A(8-x)}$.

**Step 2.** Balance: $(P_2-P_1)A=mg$, so $\ nRT\left(\dfrac1{8-x}-\dfrac1x\right)=mg$.

**Step 3.** $nRT=0.1\times8.3\times300=249$ and $mg=83$: $\ \dfrac1{8-x}-\dfrac1x=\dfrac13$.

**Step 4.** $3(2x-8)=x(8-x)$, so $x^2-2x-24=0$ and $x=6$ (the other root is negative).

**✅ Answer.** $6$

> **Trap.** **Look closer.** The answer key keeps $T=300$ K. But the falling partition gives energy to the gas, so $T$ rises a little. For a monatomic gas one then finds $x\approx5.8$ m. In the exam: $6$.

</details>

---

<a id="ja8"></a>
### JA8 · Gas pushes a spring

`JEE Advanced 2015 · Paper 2` · one or more correct · ★★★

![JA8 Gas pushes a spring](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

A monatomic ideal gas ($P_1$, $V_1$, $T_1$) sits in a horizontal cylinder behind a frictionless piston. Outside, a spring touches the piston and is **relaxed**. The gas is heated slowly to $P_2$, $V_2$, $T_2$. Which are correct?

- **(A)** $V_2=2V_1$, $T_2=3T_1$: the spring stores $\frac14P_1V_1$.
- **(B)** $V_2=2V_1$, $T_2=3T_1$: $\Delta U=3P_1V_1$.
- **(C)** $V_2=3V_1$, $T_2=4T_1$: the gas does the work $\frac73P_1V_1$.
- **(D)** $V_2=3V_1$, $T_2=4T_1$: the heat given is $\frac{17}6P_1V_1$.

**What it tests:** What stands outside the piston at the start?

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> 🧭 **Think first.** At the start the spring gives no force, so the outside air has the pressure $P_1$. During the motion $P$ grows in a straight line with $V$.

**Step 1.** $V_2=2V_1$, $T_2=3T_1$: $\ P_2=\frac32P_1$. Spring energy $=\frac12(P_2-P_1)(V_2-V_1)=\frac14P_1V_1$. (A) true.

**Step 2.** $\Delta U=\frac32(P_2V_2-P_1V_1)=\frac32(3-1)P_1V_1=3P_1V_1$. (B) true.

**Step 3.** $V_2=3V_1$, $T_2=4T_1$: $\ P_2=\frac43P_1$. Work $=$ area under the straight line $=\frac12\left(1+\frac43\right)P_1\cdot2V_1=\frac73P_1V_1$. (C) true.

**Step 4.** $Q=\frac32(4-1)P_1V_1+\frac73P_1V_1=\frac{41}6P_1V_1$. (D) false.

**✅ Answer.** (A), (B), (C)

> **Trap.** Forgetting the outside air. The gas works on the spring **and** on the air.

**One step further.** Molar heat capacity for the whole second path? → $\frac{41}{18}R$, because $nT_1R=P_1V_1$ and $\Delta T=3T_1$

</details>

---

<a id="ja9"></a>
### JA9 · One container, two stories

`JEE Advanced 2014 · Paper 2 (paragraph)` · paragraph, two questions · ★★★

![JA9 One container, two stories](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

An insulated container has a free, insulated piston on top. A **heat-conducting** partition divides it. Below: $2$ mol monatomic gas at $700$ K. Above: $2$ mol diatomic gas at $400$ K. **(i)** The partition is **fixed**. Final temperature? **(ii)** The partition can **move** without friction. Total work done by the two gases until equilibrium?

**What it tests:** The same picture. Only one word changes: fixed or free.

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> 🧭 **Think first.** Ask for each gas: is its volume or its pressure constant? The free piston on top keeps the pressure of the upper gas constant.

**Step 1.** (i) Lower gas: $V$ constant, $C_V=\frac32R$. Upper gas: $P$ constant, $C_P=\frac72R$.

**Step 2.** $2\cdot\frac32R(700-T)=2\cdot\frac72R(T-400)$, so $T=490$ K.

**Step 3.** (ii) Now **both** are at constant pressure: $\ 2\cdot\frac52R(700-T)=2\cdot\frac72R(T-400)$, so $T=525$ K.

**Step 4.** $W=nR\thinspace \Delta T$ for each: $\ 2R(525-700)+2R(525-400)=-350R+250R$.

**✅ Answer.** (i) $490$ K; $\ $(ii) $-100R$

> **Trap.** Using $C_V$ for both gases in (i). Then $T=512.5$ K, and "$513$ K" is an option!

**One step further.** In (ii): by how much does the total $U$ change? → $+100R$: the air outside did the work

</details>

---

<a id="ja10"></a>
### JA10 · Heat leaks through the wall

`JEE Advanced 2026 · Paper 1` · numerical value · ★★★

![JA10 Heat leaks through the wall](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

An insulated container has a **fixed**, conducting wall (conductivity $K$, area $A$, thickness $x$) and, on the right, a **free**, insulated piston that keeps the gas at the pressure of the air. Each part holds $1$ mol of a monatomic ideal gas. The temperature difference is $\Delta T_0$ at the start. It falls to $\dfrac{\Delta T_0}2$ after the time $n\thinspace \dfrac{xR}{KA}$. Find $n$. ($\ln2=0.7$.)

**What it tests:** Gas theory, first law and heat conduction in one problem: the newest style.

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

🎬 **Two temperatures come together**

![Two temperatures come together](./assets/anim/iit-heat.svg)

> 🧭 **Think first.** The same heat $dQ$ leaves one gas and enters the other. One is at constant $V$, the other at constant $P$.

**Step 1.** Fixed volume: $dT_1=-\dfrac{dQ}{\frac32R}$. Constant pressure: $dT_2=+\dfrac{dQ}{\frac52R}$.

**Step 2.** The difference shrinks by both: $\ d(\Delta T)=-\left(\dfrac23+\dfrac25\right)\dfrac{dQ}R=-\dfrac{16}{15}\thinspace \dfrac{dQ}R$.

**Step 3.** Conduction: $\dfrac{dQ}{dt}=\dfrac{KA}x\thinspace \Delta T$, so $\dfrac{d(\Delta T)}{\Delta T}=-\dfrac{16}{15}\thinspace \dfrac{KA}{xR}\thinspace dt$.

**Step 4.** Half value: $\ t=\dfrac{15}{16}\ln2\cdot\dfrac{xR}{KA}$.

**✅ Answer.** $n=\dfrac{15}{16}\times0.7\approx0.66$

> **Trap.** Changing only one temperature. The hot gas cools **and** the cold gas warms.

**One step further.** Both volumes fixed: $n$? → $\frac34\ln2=0.52$

</details>

---

## 📚 Where the questions come from

- **Official papers:** JEE Advanced: [jeeadv.ac.in](https://jeeadv.ac.in) (Archive). For example [2020 Paper 2](https://jeeadv.ac.in/past_qps/2020_2_English.pdf) has JA7 as Q 6. JEE Main: [jeemain.nta.nic.in](https://jeemain.nta.nic.in).
- **How they were checked:** year and paper of every question were compared with published question collections. Each question was solved here and then compared with the answer published there; they agree (for JA9 part (i) we have only our own calculation). JA5 and JA10 were also compared with the official JEE Advanced keys of 2025 and 2026: correct. JA7 has a remark, see its solution.
- **JM2 and JA4** are from the old IIT-JEE. Until 2012 the IITs had their own exam, the IIT-JEE. JEE Main and JEE Advanced came in 2013. JM2 has the level of today's Main, so it stands there.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
