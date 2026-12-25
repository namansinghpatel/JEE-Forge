# Kinetic Theory of Gases — Learn It Step by Step

> **Start here if the chapter is new for you.** From "what is air doing all day?" to speeds, degrees of freedom and joined vessels.
> You need only: momentum, $\frac12mv^2$, moles, and kelvin. $R=8.31$ J/(mol K), $k=1.38\cdot10^{-23}$ J/K, $N_A=6.02\cdot10^{23}$. For the later lessons: $\Delta U=Q-W$ (chapter 10).
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Counting molecules](#l1)
2. [One law for all gases](#l2)
3. [Pressure is drumming](#l3) 🎬
4. [What temperature really is](#l4) 🎬
5. [How fast?](#l5)
6. [Not all are equal: the speed hill](#l6) 🎬
7. [Degrees of freedom: where energy can hide](#l7) 🎬
8. [From freedom to specific heat](#l8)
9. [Mixtures: weigh by moles](#l9)
10. [The mean free path](#l10) 🎬
11. [Pistons and joined vessels](#l11) 🎬
12. [Leaks, heights, and hidden processes](#l12) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Counting molecules

![1. Counting molecules](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In one breath there are more molecules than there are breaths in the whole air of the Earth. Nobody can count them one by one. So we weigh, and count in dozens: a very large dozen, the **mole**.


**🤔 Think**

1. One mole is $6.02\cdot10^{23}$ pieces. This number is chosen so that the mole weighs in grams what the molecule weighs in units $u$: oxygen $\mathrm{O_2}$: $32$ g.
2. Moles: $n=\frac mM$. Molecules: $N=nN_A$.
3. Gas law with moles: $pV=nRT$. With molecules: $pV=NkT$. So $k=\frac R{N_A}$: the gas constant for **one** molecule.
4. Density: $\rho=\frac mV=\frac{pM}{RT}$.
5. Same $p$, $V$, $T$: same number of molecules, whatever gas it is (Avogadro).

**⭐ Result**

$$\boxed{pV=nRT=NkT\qquad n=\frac mM=\frac N{N_A}\qquad\rho=\frac{pM}{RT}}$$

**🔍 Test it**

$1$ mol, $273$ K, $1.013\cdot10^5$ Pa: $V=22.4$ litres. The known value. Correct.

**⚠️ A common wrong idea**

"Humid air is heavier." Water ($18$) takes the place of nitrogen ($28$) and oxygen ($32$): it is **lighter** at the same $p$ and $T$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two equal balloons at the same $T$ and $p$ hold helium and oxygen. Which has more molecules, which has more mass?

*Answer:* The same number. The oxygen has $\frac{32}4=8$ times the mass.

**Step 1 (easy).** How many molecules are in $8$ g of oxygen?

*Answer:* $\frac14$ mol: $\mathbf{1.5\cdot10^{23}}$.

**Step 2 (medium).** A very good vacuum has $10^{-10}$ Pa at $300$ K. How many molecules are left in $1\ \mathrm{cm^3}$?

*Answer:* $N=\frac{pV}{kT}=\frac{10^{-10}\cdot10^{-6}}{4.14\cdot10^{-21}}=\mathbf{24\thinspace000}$. "Empty" is far from empty.

**Step 3 (hard).** A gas has the density $1.25$ kg/$\mathrm{m^3}$ at $0$ °C and $1.013\cdot10^5$ Pa. Which gas may it be?

*Answer:* $M=\frac{\rho RT}p=\frac{1.25\cdot8.31\cdot273}{1.013\cdot10^5}=0.028$ kg: $\mathbf{N_2}$ (or CO).

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--moles-and-molecules) · [B2](./02-solved-numericals.md#b2--molecules-in-one-cubic-centimetre) · [P1](./03-practice.md#p1--molecules-in-a-sample) · [P12](./03-practice.md#p12--equal-masses) · [P23](./03-practice.md#p23--best-vacuum) · [A9](./02-solved-numericals.md#a9--how-good-must-a-vacuum-be)

---

<a id="l2"></a>
## 2. One law for all gases

![2. One law for all gases](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Press the gas: smaller. Heat it: larger. More of it: larger. Boyle, Charles and Gay-Lussac each saw one side. Together it is **one** law, and you need only this one.


**🤔 Think**

1. Closed vessel ($n$ fixed): $\frac{pV}T$ stays the same: $\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}$.
2. $T$ fixed: $pV$ constant (Boyle). $p$ fixed: $V\propto T$ (Charles). $V$ fixed: $p\propto T$.
3. All lines $V$ over °C meet at −$273$ °C: there the volume would be zero. So this is the natural zero: **kelvin**.
4. Gas comes in or goes out: calculate **moles** before and after: $n=\frac{pV}{RT}$.
5. Look carefully at a gauge: it shows the pressure **above** the air pressure.

**⭐ Result**

$$\boxed{\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}\ (n\text{ fixed})\qquad n=\frac{pV}{RT}\ (\text{gas moves})}$$

**🔍 Test it**

A tyre from $300$ to $330$ K at fixed volume: pressure $+10\thinspace\%$. Known from long drives. Correct.

**⚠️ A common wrong idea**

Putting °C into the law. From $27$ to $54$ °C the volume does not double. It grows by $\frac{27}{300}=9\thinspace\%$.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** An open bottle is heated from $300$ to $400$ K. Which part of the air leaves?

*Answer:* $p$ and $V$ stay: $n\propto\frac1T$: $\frac34$ remains, $\frac14$ leaves.

**Step 1 (easy).** A gas: $2$ litres, $300$ K, $10^5$ Pa. It is pressed to $1$ litre and heated to $450$ K. Find $p$.

*Answer:* $10^5\cdot2\cdot1.5=\mathbf{3\cdot10^5}$ **Pa**.

**Step 2 (medium).** A bubble rises from $20$ m depth ($7$ °C) to the surface ($27$ °C). How does its volume grow? ($p_0=10^5$ Pa)

*Answer:* $p$: from $3\cdot10^5$ to $10^5$. $V$: $3\cdot\frac{300}{280}=\mathbf{3.2}$ times.

**Step 3 (hard).** A bottle of $10$ litres holds gas at $12\cdot10^5$ Pa and $300$ K. Gas is let out. In the end: $5\cdot10^5$ Pa and $250$ K. How many moles left it?

*Answer:* Before $\frac{12\cdot10^3}{8.31\cdot300}=4.81$. After $\frac{5\cdot10^3}{8.31\cdot250}=2.41$.

Out: $\mathbf{2.4}$ **mol**.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--pressure-after-a-change) · [B4](./02-solved-numericals.md#b4--density-of-a-gas) · [M2](./02-solved-numericals.md#m2--air-escapes-from-an-open-bottle) · [M3](./02-solved-numericals.md#m3--two-vessels-are-joined) · [M8](./02-solved-numericals.md#m8--bubble-rising-in-a-lake) · [P2](./03-practice.md#p2--find-the-pressure) · [P3](./03-practice.md#p3--warm-tyre) · [P4](./03-practice.md#p4--double-the-volume) · [P19](./03-practice.md#p19--air-left-in-a-flask) · [P21](./03-practice.md#p21--bubble-that-doubles) · [P24](./03-practice.md#p24--joined-at-a-new-temperature) · [P38](./03-practice.md#p38--hot-air-balloon) · [M11](./02-solved-numericals.md#m11--oxygen-taken-from-a-cylinder)

---

<a id="l3"></a>
## 3. Pressure is drumming

![3. Pressure is drumming](./assets/learn/l3.webp)

🎬 **Moving picture.** A molecule flies to and fro. Each hit gives the wall a small push. Very many pushes feel like one steady force.

![Moving picture: hits](./assets/anim/hits.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Hail on a roof: single knocks. Very dense hail: a steady roar and a steady force. Air does the same to your skin, all the time. You do not notice, because it knocks from all sides.


**🤔 Think**

1. One molecule in a cube of side $L$, speed $v_x$ towards the wall. It bounces back: momentum given: $2mv_x$.
2. Until the next hit on this wall: $\frac{2L}{v_x}$.
3. So its mean force: $\frac{2mv_x}{2L/v_x}=\frac{mv_x^2}L$. Speed counts **twice**: harder **and** more often.
4. All $N$ molecules, divided by the area $L^2$: $p=\frac{Nm\overline{v_x^2}}{L^3}=\frac NVm\overline{v_x^2}$.
5. No direction is special: $\overline{v_x^2}=\frac13\overline{v^2}$. From here comes the $\frac13$.

**⭐ Result**

$$\boxed{p=\frac13\frac NVm\overline{v^2}=\frac13\rho\overline{v^2}=\frac23\cdot\frac{\text{energy of movement}}{\text{volume}}}$$

**🔍 Test it**

Air: $\rho=1.2$, $v=500$ m/s: $\frac13\cdot1.2\cdot250\thinspace000=10^5$ Pa. Correct!

**⚠️ A common wrong idea**

"Pressure comes from the molecules hitting each other." No: from hits on the **wall**. The law also holds if they never meet.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Double the speed of all molecules. What happens to the pressure?

*Answer:* Four times: each hit twice as strong, and twice as often.

**Step 1 (easy).** A gas has $p=3\cdot10^5$ Pa and $\rho=2$ kg/$\mathrm{m^3}$. Find the root mean square speed.

*Answer:* $\sqrt{\frac{3p}\rho}=\sqrt{450\thinspace000}=\mathbf{671}$ **m/s**.

**Step 2 (medium).** How much energy of straight movement is in $1\ \mathrm{m^3}$ of any gas at $10^5$ Pa?

*Answer:* $\frac32pV=\mathbf{1.5\cdot10^5}$ **J**.

**Step 3 (hard).** $10^{23}$ molecules of mass $5\cdot10^{-26}$ kg strike $2\ \mathrm{cm^2}$ of a wall every second with $400$ m/s at $60°$ to the normal and bounce back. Find the pressure.

*Answer:* Only the part along the normal: $2mv\cos60°=2\cdot10^{-23}$ kg m/s each. Per second: $F=2$ N. $p=\frac2{2\cdot10^{-4}}=\mathbf{10^4}$ **Pa**.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--speed-from-pressure-and-density) · [M15](./02-solved-numericals.md#m15--molecules-hitting-a-wall) · [P11](./03-practice.md#p11--energy-in-one-litre) · [P44](./03-practice.md#p44--pressure-inside-the-sun) · [A15](./02-solved-numericals.md#a15--hits-on-a-wall)

---

<a id="l4"></a>
## 4. What temperature really is

![4. What temperature really is](./assets/learn/l4.webp)

🎬 **Moving picture.** Heavy and light molecules in one box. The light ones are faster. But their mean energy is the same.

![Moving picture: equal](./assets/anim/equal.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Mix helium and oxygen. After a while both have the same temperature. The light ones race, the heavy ones stroll. What is equal? Not the speed. The **energy**.


**🤔 Think**

1. From the hits: $pV=\frac13Nm\overline{v^2}=\frac23N\cdot\overline{\frac12mv^2}$.
2. From measuring: $pV=NkT$.
3. Compare: $\overline{\frac12mv^2}=\frac32kT$. The mass has gone!
4. So temperature **is** the mean energy of the straight movement (times a constant), for every gas.
5. At $0$ K this movement would stop. Colder is not possible.

**⭐ Result**

$$\boxed{\overline{\tfrac12mv^2}=\tfrac32kT\qquad\text{per mole: }\tfrac32RT\qquad\text{(every gas)}}$$

**🔍 Test it**

$300$ K: $\frac32\cdot1.38\cdot10^{-23}\cdot300=6.2\cdot10^{-21}$ J. Per mole $3741$ J. $\frac{3741}{6.02\cdot10^{23}}=6.2\cdot10^{-21}$. Correct.

**⚠️ A common wrong idea**

"Hot gas in a fast plane is hotter, because it moves." Temperature counts only the **disordered** movement, seen from the gas itself.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You throw a bottle of gas faster and faster. Does the gas get warmer? And if the bottle suddenly stops?

*Answer:* While flying evenly: no. When it stops, the ordered movement turns into disorder: now it gets warmer.

**Step 1 (easy).** At which temperature is the mean energy of the molecules twice that at $27$ °C?

*Answer:* $600$ K $=\mathbf{327}$ **°C** (not $54$ °C).

**Step 2 (medium).** An electron gets $1$ eV $=1.6\cdot10^{-19}$ J. Which temperature gives a molecule this mean energy?

*Answer:* $T=\frac{2E}{3k}=\mathbf{7730}$ **K**.

**Step 3 (hard).** A bottle with helium flies at $100$ m/s and stops suddenly. No heat gets out. How much warmer does the helium get?

*Answer:* Per mole: $\frac12Mv^2=\frac12\cdot0.004\cdot10^4=20$ J. $=\frac32R\Delta T$: $\Delta T=\mathbf{1.6}$ **K**.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--energy-of-one-molecule) · [P5](./03-practice.md#p5--energy-at-two-temperatures) · [P14](./03-practice.md#p14--which-stores-more) · [P42](./03-practice.md#p42--into-a-vacuum)

---

<a id="l5"></a>
## 5. How fast?

![5. How fast?](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Air molecules are faster than sound: about $500$ m/s. Hydrogen is four times as fast as oxygen. So fast that it left the Earth long ago.


**🤔 Think**

1. From $\frac12m\overline{v^2}=\frac32kT$: $v_{rms}=\sqrt{\frac{3kT}m}=\sqrt{\frac{3RT}M}$.
2. $\sqrt T$: twice as fast needs **four** times the temperature. $\frac1{\sqrt M}$: light ones are fast.
3. The molecules have different speeds. Three mean values are used: the most frequent $v_{mp}$ ($2$), the mean $\bar v$ ($\frac8\pi=2.55$) and $v_{rms}$ ($3$ under the root).
4. For energy take $v_{rms}$. For ways and collisions take $\bar v$.
5. Always $M$ in **kg**: oxygen $0.032$.

**⭐ Result**

$$\boxed{v_{mp}=\sqrt{\frac{2RT}M}\ \lt\ \bar v=\sqrt{\frac{8RT}{\pi M}}\ \lt\ v_{rms}=\sqrt{\frac{3RT}M}}$$

**🔍 Test it**

Oxygen, $300$ K: $\sqrt{\frac{3\cdot8.31\cdot300}{0.032}}=483$ m/s. The right order. Correct.

**⚠️ A common wrong idea**

"More pressure, faster molecules." At fixed $T$ the speed does not change. There are only **more** molecules per volume.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Speeds $1,2,3$. Why is $v_{rms}$ larger than the mean $2$?

*Answer:* $\sqrt{\frac{1+4+9}3}=2.16$. Squaring gives the fast ones more weight.

**Step 1 (easy).** Oxygen has $v_{rms}=480$ m/s. What does hydrogen have at the same temperature?

*Answer:* $\sqrt{16}=4$ times: $\mathbf{1920}$ **m/s**.

**Step 2 (medium).** At which temperature is oxygen as fast as hydrogen at $300$ K?

*Answer:* $\frac T{32}=\frac{300}2$: $\mathbf{4800}$ **K**.

**Step 3 (hard).** At which temperature would $v_{rms}$ of hydrogen reach the escape speed $11.2$ km/s? Why has the Earth lost it although it is much colder?

*Answer:* $T=\frac{Mv^2}{3R}=\frac{0.002\cdot1.254\cdot10^8}{24.9}=\mathbf{10^4}$ **K**.

In the thin upper air (about $1000$ K) a **few** molecules are always much faster than the mean. Over billions of years this is enough.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--rms-speed-of-oxygen) · [B7](./02-solved-numericals.md#b7--doubling-the-speed) · [B9](./02-solved-numericals.md#b9--mean-and-rms-of-a-few-speeds) · [B10](./02-solved-numericals.md#b10--light-and-heavy-gas) · [M1](./02-solved-numericals.md#m1--hydrogen-as-slow-as-oxygen) · [P6](./03-practice.md#p6--hydrogen-at-room-temperature) · [P7](./03-practice.md#p7--the-other-two-speeds) · [P16](./03-practice.md#p16--heavy-and-light) · [P20](./03-practice.md#p20--three-groups-of-molecules) · [P29](./03-practice.md#p29--adiabatic-expansion-and-speed) · [A6](./02-solved-numericals.md#a6--same-temperature-different-gases)

---

<a id="l6"></a>
## 6. Not all are equal: the speed hill

![6. Not all are equal: the speed hill](./assets/learn/l6.webp)

🎬 **Moving picture.** Heat the gas. The hill moves to the right and gets lower and wider. Its area stays the same: all molecules.

![Moving picture: hill](./assets/anim/hill.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Ask all molecules for their speed and draw it. Few are very slow, few are very fast, most are in the middle: a hill. When the gas gets hotter, the hill moves and flattens.


**🤔 Think**

1. $N(v)\thinspace dv$ is the number with speeds between $v$ and $v+dv$. So the **area** under the curve is the number of all: fixed.
2. The left side rises like $v^2$ (there are more directions for a fast one). The right side falls very steeply.
3. The top is at $v_{mp}=\sqrt{\frac{2kT}m}$. Hotter: to the right. The same area: so lower.
4. The long tail pulls the mean values to the right: $v_{mp}\lt\bar v\lt v_{rms}$.
5. For any curve: $\bar v=\frac{\int v\thinspace N(v)dv}N$, $\overline{v^2}=\frac{\int v^2N(v)dv}N$.

**⭐ Result**

$$\boxed{\text{area}=N\qquad v_{mp}\propto\sqrt{\frac Tm}\qquad\text{height of the top}\propto\sqrt{\frac mT}}$$

**🔍 Test it**

Top to the right times $s$, height divided by $s$: area unchanged. Correct.

**⚠️ A common wrong idea**

"At $v_{mp}$ are half of the molecules on each side." No. The hill is lopsided: more than half (about $57\thinspace\%$) are faster.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a small rise in temperature speed up evaporation and many reactions so much?

*Answer:* They need the few very fast molecules of the tail. The tail grows much more than the mean does.

**Step 1 (easy).** The temperature rises from $300$ to $1200$ K. How do the place and the height of the top change?

*Answer:* Place $\sqrt4=\mathbf2$ times. Height $\mathbf{\frac12}$.

**Step 2 (medium).** Two gases have the same curve. One is helium at $300$ K. Which temperature does the other, neon ($M=20$), have?

*Answer:* $\frac TM$ equal: $300\cdot\frac{20}4=\mathbf{1500}$ **K**.

**Step 3 (hard).** Suppose $N(v)=Cv$ from $0$ to $v_0$, then zero. Find $C$, $\bar v$, $v_{rms}$, and the part of molecules faster than $\frac{v_0}2$.

*Answer:* Area: $\frac{Cv_0^2}2=N$: $C=\mathbf{\frac{2N}{v_0^2}}$. $\bar v=\frac2{v_0^2}\cdot\frac{v_0^3}3=\mathbf{\frac23v_0}$.

$\overline{v^2}=\frac2{v_0^2}\cdot\frac{v_0^4}4$: $v_{rms}=\mathbf{\frac{v_0}{\sqrt2}}$. Slower than half: $\frac14$. Faster: $\mathbf{\frac34}$.

</details>

🎯 **More of this kind:** [P34](./03-practice.md#p34--evenly-spread-speeds) · [P40](./03-practice.md#p40--speed-distribution) · [A3](./02-solved-numericals.md#a3--a-made-up-speed-distribution) · [A14](./02-solved-numericals.md#a14--why-is-there-no-hydrogen-in-our-air)

---

<a id="l7"></a>
## 7. Degrees of freedom: where energy can hide

![7. Degrees of freedom: where energy can hide](./assets/learn/l7.webp)

🎬 **Moving picture.** A molecule of two atoms can fly in three directions and also turn about two axes. Five places for energy.

![Moving picture: dumbbell](./assets/anim/dumbbell.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A thrown ball only flies. A thrown stick flies **and** turns. A molecule of two atoms is such a stick. It has more places in which to keep energy. So it needs more heat for the same temperature.


**🤔 Think**

1. Each independent way to have energy is one **degree of freedom** $f$.
2. Flying: always $3$. That is all for single atoms: $f=3$.
3. Two atoms, or several in a line: turning about **two** axes. (About its own axis it does not count.) $f=5$.
4. Bent or larger molecules (water): three axes: $f=6$.
5. Nature shares fairly: each degree gets on average $\frac12kT$. If the atoms also **vibrate** (very hot), each vibration counts double: kinetic and potential: $+2$.

**⭐ Result**

$$\boxed{\text{per degree: }\tfrac12kT\qquad f=3\text{ (atom)},\ 5\text{ (stick)},\ 6\text{ (bent)}\qquad\text{vibration: }+2}$$

**🔍 Test it**

Flying: $3\cdot\frac12kT=\frac32kT$. As we found it from the pressure. Correct.

**⚠️ A common wrong idea**

"Oxygen is hotter inside, as it has more energy ($\frac52kT$)." The temperature shows only the flying part, $\frac32kT$, equal for all.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $\mathrm{CO_2}$ has three atoms. Why does it have $f=5$ and not $6$ when it does not vibrate?

*Answer:* Its atoms lie in a line: O–C–O. It is a stick.

**Step 1 (easy).** Find the mean turning energy of an $\mathrm{N_2}$ molecule at $300$ K.

*Answer:* $2\cdot\frac12kT=kT=\mathbf{4.1\cdot10^{-21}}$ **J**.

**Step 2 (medium).** Which part of the internal energy of a rigid $\mathrm{N_2}$ gas is turning? And if it also vibrates?

*Answer:* $\mathbf{\frac25}$. With vibration $f=7$: $\mathbf{\frac27}$.

**Step 3 (hard).** One mole of a gas of two atoms breaks up completely into single atoms at the same temperature. How does the internal energy (of movement) change?

*Answer:* Before: $1$ mol, $\frac52RT$. After: $2$ mol, $2\cdot\frac32RT=3RT$. Factor $\mathbf{1.2}$.

(The energy for breaking the bonds comes on top.)

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--counting-degrees-of-freedom) · [M12](./02-solved-numericals.md#m12--an-unusual-expansion) · [P8](./03-practice.md#p8--from-gamma-to-f) · [P43](./03-practice.md#p43--spinning-molecules) · [A7](./02-solved-numericals.md#a7--matching-gases-and-their-numbers)

---

<a id="l8"></a>
## 8. From freedom to specific heat

![8. From freedom to specific heat](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Now you can **predict** a measured number. Look at the shape of the molecule, count, and you know how much heat the gas needs.


**🤔 Think**

1. Energy of one mole: $f\cdot\frac12RT$. So $U=\frac f2nRT$.
2. One degree more at fixed volume: $C_V=\frac f2R$.
3. At fixed pressure also the work $R$: $C_p=\left(\frac f2+1\right)R$.
4. $\gamma=\frac{C_p}{C_V}=1+\frac2f$. More freedom: $\gamma$ nearer to $1$.
5. With $nRT=pV$: $U=\frac f2pV$: often you need no temperature at all.

**⭐ Result**

$$\boxed{U=\tfrac f2nRT=\tfrac f2pV\qquad C_V=\tfrac f2R\qquad C_p=C_V+R\qquad\gamma=1+\tfrac2f}$$

Atom $\frac53$, stick $\frac75$, bent $\frac43$.

**🔍 Test it**

Measured for air: $\gamma=1.40$. For helium: $1.67$. Both fit. Correct.

**⚠️ A common wrong idea**

"$C_V$ per mole and per kilogram are the same thing." Divide by $M$: $c=\frac{C_V}M$. Hydrogen has the same $C_V$ as oxygen, but per kilogram $16$ times more.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does hydrogen at $50$ K have $C_V=\frac32R$ and not $\frac52R$?

*Answer:* At such a cold the hits are too weak to start the turning. (Quantum physics: turning energy comes in steps.)

**Step 1 (easy).** Find $C_V$ and $C_p$ of helium per kilogram.

*Answer:* $\frac{12.5}{0.004}=\mathbf{3120}$, $\frac{20.8}{0.004}=\mathbf{5200}$ **J/(kg K)**.

**Step 2 (medium).** A gas has $\gamma=1.25$. Find $f$ and $C_V$.

*Answer:* $f=\frac2{0.25}=\mathbf8$. $C_V=\mathbf{4R}$.

**Step 3 (hard).** Air in a room ($50\ \mathrm{m^3}$, $10^5$ Pa) is heated from $280$ to $300$ K. Air can escape through gaps. How does the internal energy of the air in the room change?

*Answer:* $U=\frac52pV$: $p$ and $V$ are the same: it does **not change at all** ($1.25\cdot10^7$ J).

The heating goes with the escaping air. We heat for temperature, not for energy!

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--internal-energy) · [B13](./02-solved-numericals.md#b13--specific-heats-of-a-diatomic-gas) · [B14](./02-solved-numericals.md#b14--heating-at-constant-pressure) · [M7](./02-solved-numericals.md#m7--stopping-a-moving-vessel) · [M14](./02-solved-numericals.md#m14--where-does-the-heat-go) · [P9](./03-practice.md#p9--the-missing-specific-heat) · [P10](./03-practice.md#p10--heating-in-a-closed-vessel) · [P25](./03-practice.md#p25--helium-at-constant-pressure) · [P27](./03-practice.md#p27--stopping-nitrogen) · [P28](./03-practice.md#p28--splitting-the-heat)

---

<a id="l9"></a>
## 9. Mixtures: weigh by moles

![9. Mixtures: weigh by moles](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Air is a mixture. Each gas behaves as if the others were not there. So add pressures, add energies. Only do not take the mean of $\gamma$.


**🤔 Think**

1. Each gas gives its own pressure: $p=p_1+p_2$ (Dalton). The shares are the shares of the **moles**.
2. Energies add: $C_V=\frac{n_1C_{V1}+n_2C_{V2}}{n_1+n_2}$.
3. Then $C_p=C_V+R$ and only now $\gamma=\frac{C_p}{C_V}$.
4. Mixing two gases of different $T$ in an insulated box: energy stays: $n_1C_{V1}T_1+n_2C_{V2}T_2=(n_1C_{V1}+n_2C_{V2})T$.
5. Shortcut: $\frac{n_1+n_2}{\gamma-1}=\frac{n_1}{\gamma_1-1}+\frac{n_2}{\gamma_2-1}$.

**⭐ Result**

$$\boxed{p=\sum p_i\qquad C_V=\frac{n_1C_{V1}+n_2C_{V2}}{n_1+n_2}\qquad\gamma=1+\frac R{C_V}}$$

**🔍 Test it**

Equal moles of helium and oxygen: $C_V=\frac{1.5+2.5}2R=2R$: $\gamma=1.5$: between $1.4$ and $1.67$. Correct.

**⚠️ A common wrong idea**

Mean of the two $\gamma$: $\frac{1.4+1.667}2=1.533$. Wrong: it is $1.5$. Energies add, $\gamma$ does not.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Equal **masses** of helium and oxygen are mixed. Which one gives nearly all of the pressure?

*Answer:* Helium: it has $8$ times as many moles: $\frac89$.

**Step 1 (easy).** $16$ g of oxygen and $4$ g of helium are in $10$ litres at $300$ K. Find the pressure.

*Answer:* $0.5+1=1.5$ mol: $\frac{1.5\cdot8.31\cdot300}{0.01}=\mathbf{3.7\cdot10^5}$ **Pa**.

**Step 2 (medium).** $1$ mol of helium at $300$ K and $3$ mol of oxygen at $400$ K are mixed (insulated). Find $T$.

*Answer:* $T=\frac{1.5\cdot300+7.5\cdot400}9=\mathbf{383}$ **K**.

**Step 3 (hard).** How many moles of helium must be added to $2$ mol of oxygen so that $\gamma=1.5$? And can it ever reach $1.7$?

*Answer:* $C_V=2R$: $\frac{1.5x+5}{x+2}=2$: $x=\mathbf2$.

$1.7$: never. Even pure helium has only $1.67$.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--partial-pressures) · [M5](./02-solved-numericals.md#m5--mixture-of-two-gases) · [M6](./02-solved-numericals.md#m6--mixing-at-different-temperatures) · [M13](./02-solved-numericals.md#m13--molecules-break-into-atoms) · [P17](./03-practice.md#p17--oxygen-and-helium) · [P18](./03-practice.md#p18--molar-mass-of-a-mixture) · [P30](./03-practice.md#p30--sharing-the-pressure) · [P33](./03-practice.md#p33--half-of-it-splits) · [A10](./02-solved-numericals.md#a10--partly-broken-molecules)

---

<a id="l10"></a>
## 10. The mean free path

![10. The mean free path](./assets/learn/l10.webp)

🎬 **Moving picture.** One molecule goes its zigzag way between the others. Count the hits. The mean piece is the free path.

![Moving picture: path](./assets/anim/path.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The molecules fly at $500$ m/s. Why then does it take minutes until you smell the perfume across the room? They do not get far. After a tiny piece they hit another one.


**🤔 Think**

1. A hit happens when two centres come nearer than $d$. So our molecule sweeps a tube with radius $d$: area $\pi d^2$.
2. On the way $l$ the tube holds $\pi d^2l\cdot\frac NV$ molecules: so many hits.
3. Way per hit: $\frac1{\pi d^2N/V}$. The others move as well: this makes it shorter by $\sqrt2$.
4. With $\frac NV=\frac p{kT}$: $\lambda=\frac{kT}{\sqrt2\pi d^2p}$.
5. Time between hits: $\frac\lambda{\bar v}$. Fixed vessel, heated: $\frac NV$ is fixed: $\lambda$ **stays**!

**⭐ Result**

$$\boxed{\lambda=\frac1{\sqrt2\pi d^2(N/V)}=\frac{kT}{\sqrt2\pi d^2p}\qquad\text{hits per second: }\frac{\bar v}\lambda}$$

**🔍 Test it**

Air: $d=3.5\cdot10^{-10}$ m, $300$ K, $10^5$ Pa: $\lambda=7.6\cdot10^{-8}$ m: about $200$ diameters. Hits: $6\cdot10^9$ per second. The known order. Correct.

**⚠️ A common wrong idea**

"Heat makes the free path longer." Only at fixed **pressure** (the gas gets thinner). In a closed vessel it does not change.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** In a vacuum tube the calculated $\lambda$ is $50$ m, the tube is $10$ cm wide. How far does a molecule really fly?

*Answer:* About $10$ cm: from wall to wall. It hardly ever meets another one.

**Step 1 (easy).** The pressure is halved at constant temperature. What happens to $\lambda$ and to the hits per second?

*Answer:* $\lambda$ **twice**. Hits per second **half** ($\bar v$ stays).

**Step 2 (medium).** At which pressure is $\lambda$ in air ($300$ K) $10$ cm, if it is $7.6\cdot10^{-8}$ m at $10^5$ Pa?

*Answer:* $10^5\cdot\frac{7.6\cdot10^{-8}}{0.1}=\mathbf{0.076}$ **Pa**.

**Step 3 (hard).** A gas in an insulated vessel is expanded slowly to $V\to2V$. $\gamma=1.5$. How does the time between two hits change?

*Answer:* $\lambda$: $2$ times. $T$: $2^{-0.5}$, so $\bar v$: $2^{-0.25}$.

Time: $2^{1.25}=\mathbf{2.4}$ **times**. (In general $V^{(\gamma+1)/2}$.)

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9--mean-free-path-in-air) · [M10](./02-solved-numericals.md#m10--what-changes-the-mean-free-path) · [P15](./03-practice.md#p15--bigger-molecules) · [P26](./03-practice.md#p26--time-between-collisions) · [P41](./03-practice.md#p41--matching-how-things-grow-with-t) · [A12](./02-solved-numericals.md#a12--mean-free-path-statements)

---

<a id="l11"></a>
## 11. Pistons and joined vessels

![11. Pistons and joined vessels](./assets/learn/l11.webp)

🎬 **Moving picture.** The left side is heated. The piston moves until both pressures are equal again. Not until the volumes are.

![Moving picture: piston](./assets/anim/piston.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two rooms, one movable wall between them. Or two flasks with a tube. These questions look difficult. But always the same two sentences help.


**🤔 Think**

1. **Free piston, or open tube:** in the end both **pressures** are equal.
2. **Closed system:** the total number of **moles** stays: $n_1+n_2$.
3. Tube, flasks at different $T$: $\frac{p_0(V_1+V_2)}{RT_0}=\frac{pV_1}{RT_1}+\frac{pV_2}{RT_2}$: only $p$ is unknown.
4. Piston: each side keeps its own $n$: $\frac{pV_1}{T_1}$ fixed left, $\frac{pV_2}{T_2}$ fixed right, $V_1+V_2$ fixed.
5. Piston with weight: $p=p_0+\frac{mg}A$. Spring: $+\frac{kx}A$.

**⭐ Result**

$$\boxed{\text{joint: }p\text{ equal}\qquad\text{closed: }\sum\frac{pV}{RT}=\text{const.}\qquad p=p_0+\frac{mg}A+\frac{kx}A}$$

**🔍 Test it**

Tube, both flasks heated equally to $T_1$: $p=p_0\frac{T_1}{T_0}$: as with one flask. Correct.

**⚠️ A common wrong idea**

"The tube is open, so the temperatures are equal too." Through a thin tube only the pressure becomes equal at once. If the flasks are kept in ice and in steam, $T$ stays different.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two equal flasks joined by a tube: one hot, one cold. Where are more molecules?

*Answer:* In the cold one: $n=\frac{pV}{RT}$ with the same $p$ and $V$.

**Step 1 (easy).** A vertical cylinder with $A=10\ \mathrm{cm^2}$ has a piston of $5$ kg ($p_0=10^5$ Pa, $g=10$). Find the gas pressure.

*Answer:* $10^5+\frac{50}{10^{-3}}=\mathbf{1.5\cdot10^5}$ **Pa**.

**Step 2 (medium).** Two equal flasks joined by a tube, $300$ K, $10^5$ Pa. One is put into a bath of $600$ K. Find the pressure.

*Answer:* $\frac2{300}=p\left(\frac1{300}+\frac1{600}\right)$: $p=\frac43$: $\mathbf{1.33\cdot10^5}$ **Pa**.

**Step 3 (hard).** An insulating free piston divides a cylinder into two equal halves at $300$ K and $p_0$. The left is heated to $500$ K, the right is kept at $300$ K. Find the volume shares and the pressure.

*Answer:* Same $n$, same $p$: $V\propto T$: $500:300$: $\mathbf{\frac58}$ and $\mathbf{\frac38}$.

Right: from $\frac12$ to $\frac38$ at the same $T$: $p=\frac{1/2}{3/8}p_0=\mathbf{\frac43p_0}$.

</details>

🎯 **More of this kind:** [M4](./02-solved-numericals.md#m4--one-bulb-is-heated) · [P31](./03-practice.md#p31--piston-and-moles) · [P32](./03-practice.md#p32--piston-and-temperatures) · [P45](./03-practice.md#p45--vacuum-pump) · [A1](./02-solved-numericals.md#a1--piston-between-hot-and-cold) · [A2](./02-solved-numericals.md#a2--heating-against-a-spring) · [A4](./02-solved-numericals.md#a4--air-rushes-into-a-vacuum)

---

<a id="l12"></a>
## 12. Leaks, heights, and hidden processes

![12. Leaks, heights, and hidden processes](./assets/learn/l12.webp)

🎬 **Moving picture.** The molecules fall and fly up again. Low down they are dense, high up rare. That is our air.

![Moving picture: tower](./assets/anim/tower.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The air gets thin on high mountains. A balloon shrinks slowly through its wall. A gas moves along a strange curve. Three questions, and each begins with one small step and adding up.


**🤔 Think**

1. **Height:** a layer $dh$ carries itself: $dp=-\rho g\thinspace dh$, with $\rho=\frac{pM}{RT}$: $\frac{dp}p=-\frac{Mg}{RT}dh$.
2. Add up: $p=p_0e^{-Mgh/RT}$ (if $T$ is the same everywhere).
3. **Small hole:** per second pass $\frac14\frac NV\bar vA$. So the rate $\propto\frac p{\sqrt{MT}}$. Light gases escape faster: $\frac{r_1}{r_2}=\sqrt{\frac{M_2}{M_1}}$ (Graham).
4. The loss is in proportion to what is there: so a leak into vacuum is an $e$-curve, too.
5. **Strange process:** replace one letter with $pV=nRT$ until you have $pV^n=$ constant. Greatest $T$: write $T(V)$ and set the slope zero.

**⭐ Result**

$$\boxed{p=p_0e^{-Mgh/RT}\qquad\text{leak: }r\propto\frac p{\sqrt{MT}}\qquad\frac{r_1}{r_2}=\sqrt{\frac{M_2}{M_1}}}$$

(Ratio at the same $p$ and $T$.)

**🔍 Test it**

Air, $300$ K: $\frac{RT}{Mg}=8.8$ km: at the height of Mount Everest about $\frac1e=37\thinspace\%$. Measured: one third (it is colder there). Correct.

**⚠️ A common wrong idea**

"A vessel loses half in one hour, so all in two hours." After two hours a **quarter** is left.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A mixture of hydrogen and oxygen leaks through a fine hole. How does the mixture inside change?

*Answer:* Hydrogen goes $4$ times faster. Inside the share of oxygen grows.

**Step 1 (easy).** A gas leaks $3$ times slower than hydrogen through the same hole. Find its molar mass.

*Answer:* $2\cdot9=\mathbf{18}$ g/mol.

**Step 2 (medium).** At which height is the pressure half ($T=270$ K, $M=0.029$)?

*Answer:* $h=\frac{RT}{Mg}\ln2=\frac{8.31\cdot270}{0.029\cdot9.8}\cdot0.693=\mathbf{5.5}$ **km**.

**Step 3 (hard).** One mole goes along $p=\frac{p_0}{1+(V/V_0)^2}$. Find the greatest temperature.

*Answer:* $RT=\frac{p_0V}{1+(V/V_0)^2}$. Slope zero: $1+x^2-2x^2=0$: $x=\frac V{V_0}=1$.

$T_{max}=\mathbf{\frac{p_0V_0}{2R}}$.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12--an-unusual-expansion) · [P13](./03-practice.md#p13--two-gases-through-a-pinhole) · [P22](./03-practice.md#p22--adiabatic-clue) · [P35](./03-practice.md#p35--heat-capacity-of-a-path) · [P36](./03-practice.md#p36--hottest-point-of-a-line) · [P37](./03-practice.md#p37--scale-height) · [P39](./03-practice.md#p39--separating-uranium) · [A5](./02-solved-numericals.md#a5--leaking-through-a-pinhole) · [A8](./02-solved-numericals.md#a8--how-high-for-half-the-pressure) · [A11](./02-solved-numericals.md#a11--small-hole-or-wide-tube) · [A13](./02-solved-numericals.md#a13--heat-along-a-straight-line)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
