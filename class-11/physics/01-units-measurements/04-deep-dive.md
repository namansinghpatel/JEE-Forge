# Units and Measurements — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [The measuring detective](https://namansinghpatel.github.io/JEE-Forge/play/units.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Three blocks for everything](#1-build)
2. [A law out of nothing](#finding-a-law)
3. [Hidden constants](#2-hidden)
4. [Other units, other numbers](#4-conversion)
5. [Units made by nature](#3-new-base)
6. [How errors grow](#5-why-errors)
7. [Spend your care wisely](#6-budget)
8. [The trick of the vernier](#7-vernier)
9. [Honest numbers](#8-reporting)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-build"></a>
## 🤿 1. Three blocks for everything

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** metre, kilogram, second.<br>
**The next question:** must you learn the dimensions of fifty quantities by heart?

<img src="./assets/deep/depth1.webp" width="600" alt="1. Dimensions as building blocks">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** All of mechanics is built from three blocks: mass $\mathrm M$, length $\mathrm L$, time $\mathrm T$.

**Step 2.** Speed $\mathrm{LT^{-1}}$, acceleration $\mathrm{LT^{-2}}$. Force $=ma$: $\mathrm{MLT^{-2}}$.

**Step 3.** Energy $=$ force $\times$ way: $\mathrm{ML^2T^{-2}}$.

**Step 4.** Learn only these two, **force** and **energy**. Build the rest from a law you know.

**Step 5.** Both sides of an equation, and all terms in a sum, must have the same dimensions. That finds most mistakes at once.

**⭐ Result.** force $[\mathrm{MLT^{-2}}]\qquad$ energy $[\mathrm{ML^2T^{-2}}]$

**📎 Also useful.**

| Quantity | Think of it as |
|---|---|
| pressure, stress, modulus | force ÷ area, or energy ÷ volume |
| surface tension | force ÷ length, or energy ÷ area |
| power | energy ÷ time |
| Planck's constant | energy × time |
| specific heat | energy ÷ (mass × temperature) |
| latent heat, gravitational potential | energy ÷ mass $=$ (speed)² |
| voltage | energy ÷ charge |

- Times: $\frac LR$, $RC$, $\sqrt{LC}$. Speeds: $\frac1{\sqrt{\mu_0\varepsilon_0}}$, $\frac EB$.

</details>

> 🟡 **Key idea:** Do not memorise, build.

> 🟢 **Tip:** First look for a known relation: $\frac12\varepsilon_0E^2$ is energy per volume, so $\mathrm{ML^{-1}T^{-2}}$ at once.

> 🔴 **Careful:** Right dimensions do **not** prove that a formula is right: $\frac12$ or $2\pi$ are invisible.



### ✋ Your turn

Which dimensions has $G$ in $F=\frac{GMm}{r^2}$?

<details><summary>💡 Hint</summary>

$G=\frac{Fr^2}{Mm}$.

</details>

<details><summary>✅ Answer</summary>

$\frac{\mathrm{MLT^{-2}}\cdot\mathrm{L^2}}{\mathrm{M^2}}=\mathbf{M^{-1}L^3T^{-2}}$.

</details>

### 🎓 Exam level

Which two of these have the same dimensions: torque, power, work, momentum, Planck's constant, angular momentum?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Name each with energy, force, time.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Torque $=$ force × length $=$ energy. So **torque and work**.

**Step 2.** $h=$ energy × time $=\mathrm{ML^2T^{-1}}$. $L=mvr=\mathrm{ML^2T^{-1}}$: **Planck's constant and angular momentum**.

**🔍 Test.** Bohr's rule $L=\dfrac{nh}{2\pi}$ needs exactly that. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [P2](./03-practice.md#p2) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [A13](./02-solved-numericals.md#a13)

⬇️ **Why go deeper?** If both sides must fit, can we find a law that we do **not** know yet?

---

<a id="finding-a-law"></a>
## 🤿 2. A law out of nothing

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** both sides must have the same dimensions.<br>
**The next question:** how fast does an explosion grow? We have no formula at all.

🎬 The fire ball of an explosion. Its radius grows like the time to the power $\frac25$.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Only one combination of E, rho and t is a length">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Finding a law with dimensions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Ask first: on what can it depend? Here: energy $E$, density $\rho$ of the air, time $t$.

**Step 2.** Write $R=C\cdot E^a\rho^bt^c$ with a pure number $C$.

**Step 3.** Put in dimensions: $\mathrm L=(\mathrm{ML^2T^{-2}})^a(\mathrm{ML^{-3}})^b\mathrm T^c$.

**Step 4.** Compare: $\mathrm M$: $a+b=0$. $\mathrm L$: $2a-3b=1$. $\mathrm T$: $-2a+c=0$.

**Step 5.** So $a=\dfrac15,b=-\dfrac15,c=\dfrac25$: $R=C\left(\dfrac{Et^2}\rho\right)^{1/5}$.

**⭐ Result.** $$X=C\cdot A^aB^bC^c:\ \text{compare the powers of M, L, T}$$

**📎 Also useful.**

- Pendulum: $T=C\sqrt{\frac Lg}$. The mass drops out by itself.
- String: $f=\frac CL\sqrt{\frac T\mu}$. Drop that trembles: $T\propto\sqrt{\frac{\rho r^3}S}$.
- It works for a **product** of powers only, with at most three unknown powers. It never gives the number $C$, and it cannot find $\sin$ or $e^x$.

</details>

> 🟡 **Key idea:** Choosing the right quantities is physics. The rest is three small equations.

> 🟢 **Tip:** Look for the letter that contains what nobody else has. Only $E$ and $\rho$ contain mass, so they must stand as $\frac E\rho$.

> 🔴 **Careful:** If you forget one quantity, the result is wrong, and no equation tells you.



### ✋ Your turn

On what does the period of a pendulum depend? Find it from $L,g,m$.

<details><summary>💡 Hint</summary>

Only $m$ contains mass.

</details>

<details><summary>✅ Answer</summary>

$m$ cannot be in it. $\sqrt{\frac Lg}$ is a time: $T=C\sqrt{\frac Lg}$.

</details>

### 🎓 Exam level

In the pictures of a test explosion the ball has a radius of $140$ m after $0.025$ s. Estimate the energy ($C\approx1$, $\rho=1.2\ \mathrm{kg/m^3}$). One kiloton of TNT is $4.2\cdot10^{12}$ J.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Solve for $E$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $E=\dfrac{\rho R^5}{t^2}$.

**Step 2.** $R^5=5.4\cdot10^{10}$, $t^2=6.25\cdot10^{-4}$: $E=\mathbf{1.0\cdot10^{14}}$ **J**.

**Step 3.** About $\mathbf{25}$ **kilotons**.

**🔍 Test.** In this way the physicist G. I. Taylor found the secret energy of the first atomic bomb from photos in a magazine. Right.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [A10](./02-solved-numericals.md#a10) · [P14](./03-practice.md#p14) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [JM7](./06-iit-jee.md#jm7) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Examiners turn it round: they give a wild formula with letters you have never seen.

---

<a id="2-hidden"></a>
## 🤿 3. Hidden constants

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** terms in a sum have the same dimensions.<br>
**The next question:** what is $\beta$ in $P=\frac\alpha\beta e^{-\alpha z/k_BT}$, with a pressure $P$ and a length $z$?

<img src="./assets/deep/depth3.webp" width="600" alt="3. A formula with unknown constants">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Exponents and angles** are pure numbers. Begin there.

**Step 2.** $\alpha z$ is of the same kind as $k_BT$: an energy. So $\alpha$ is energy ÷ length, a **force**.

**Step 3.** **Terms that are added** match each other. (Here there is no sum.)

**Step 4.** **The whole side:** $e^{\dots}$ is a number, so $\dfrac\alpha\beta$ is a pressure.

**Step 5.** $\beta=$ force ÷ pressure: an **area**, $[\mathrm{L^2}]$.

**⭐ Result.** first exponents and angles, then sums, then the whole side

**📎 Also useful.**

- Real gas $\left(p+\frac a{V^2}\right)(V-b)=RT$: $b$ is a volume, $\frac a{V^2}$ a pressure.
- $x=A\sin(Bt+Dx)$: $A$ length, $B$ one over time, $D$ one over length.

</details>

> 🟡 **Key idea:** Name the thing: force, area, energy. That is quicker than carrying M, L, T through every line.

> 🟢 **Tip:** $\frac BD$ in $\sin(Bt+Dx)$ must be a speed.

> 🔴 **Careful:** Temperature is a base quantity of its own: $\mathrm K$. But $k_BT$ is an energy.



### ✋ Your turn

$v=at+\frac b{t+c}$. Which dimensions have $a$, $b$, $c$?

<details><summary>💡 Hint</summary>

First $c$: it is added to $t$.

</details>

<details><summary>✅ Answer</summary>

$c$: time $\mathbf T$. $a$: $\mathbf{LT^{-2}}$. $b$: speed × time $=\mathbf L$.

</details>

### 🎓 Exam level

In a gas $\left(p+\dfrac a{V^2}\right)(V-b)=RT$ for one mole. Find the dimensions of $\dfrac a{RTb}$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Name $a$ and $b$, then $RT$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $b$ is a volume (per mole).

**Step 2.** $a$: pressure × volume².

**Step 3.** $RT$: pressure × volume. So $\dfrac a{RTb}=\dfrac{pV^2}{pV\cdot V}$: **no dimension**.

**🔍 Test.** Such pure numbers are what physicists like: they are the same in every system of units. Right.

</details>

🎯 **More of this kind:** [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [P16](./03-practice.md#p16) · [P45](./03-practice.md#p45) · [JM2](./06-iit-jee.md#jm2) · [JA1](./06-iit-jee.md#ja1) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** Dimensions are clear. Now the numbers: what happens when somebody uses other **units**?

---

<a id="4-conversion"></a>
## 🤿 4. Other units, other numbers

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** a quantity is number × unit.<br>
**The next question:** in $1999$ a probe was lost at Mars, because one team used pounds and the other newtons. How do you change units safely?

<img src="./assets/deep/depth4.webp" width="600" alt="4. Changing units">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The thing itself stays: $n_1u_1=n_2u_2$.

**Step 2.** Safest way: **replace each unit by its value** and simplify.

**Step 3.** $1\ \mathrm N=1\dfrac{\mathrm{kg\ m}}{\mathrm{s^2}}=\dfrac{(10^3\ \mathrm g)(10^2\ \mathrm{cm})}{\mathrm{s^2}}=10^5$ dyne.

**Step 4.** Powers count for the prefix, too: $1\ \mathrm{mm^2}=(10^{-3}\ \mathrm m)^2=10^{-6}\ \mathrm{m^2}$.

**Step 5.** For $[\mathrm{M^aL^bT^c}]$ in general: $n_2=n_1\left(\dfrac{M_1}{M_2}\right)^a\left(\dfrac{L_1}{L_2}\right)^b\left(\dfrac{T_1}{T_2}\right)^c$.

**⭐ Result.** $$n_2=n_1\left(\frac{M_1}{M_2}\right)^a\left(\frac{L_1}{L_2}\right)^b\left(\frac{T_1}{T_2}\right)^c$$

**📎 Also useful.**

Worth knowing: $1$ J $=10^7$ erg, $1$ poise $=0.1$ Pa s, $1\ \mathrm{g/cm^3}=1000\ \mathrm{kg/m^3}$, $1$ eV $=1.6\cdot10^{-19}$ J, $1$ light year $=9.5\cdot10^{15}$ m, $1$ m/s $=3.6$ km/h.

</details>

> 🟡 **Key idea:** Larger unit, smaller number. Check this every time.

> 🟢 **Tip:** Order of magnitude first: it finds wrong powers of ten.

> 🔴 **Careful:** Did the number grow although the unit is larger? Then the ratio is upside down.



### ✋ Your turn

$72$ km/h in m/s? $13.6\ \mathrm{g/cm^3}$ in $\mathrm{kg/m^3}$?

<details><summary>💡 Hint</summary>

Divide by $3.6$. Times $1000$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{20}$ **m/s**, $\mathbf{13\thinspace600}\ \mathrm{kg/m^3}$.

</details>

### 🎓 Exam level

In a new system the units are $100$ g, $10$ cm and $10$ s. How many new units of energy are $1$ J?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Energy $\mathrm{ML^2T^{-2}}$. How large is the new unit in joule?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** New unit: $\dfrac{0.1\cdot0.1^2}{10^2}=10^{-5}$ J.

**Step 2.** $1$ J $=\mathbf{10^5}$ new units.

**🔍 Test.** Tiny unit, large number. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B13](./02-solved-numericals.md#b13) · [P3](./03-practice.md#p3) · [P11](./03-practice.md#p11) · [P15](./03-practice.md#p15) · [P17](./03-practice.md#p17) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21)

⬇️ **Why go deeper?** Metre and second were chosen by people. Are there units that **nature** itself offers?

---

<a id="3-new-base"></a>
## 🤿 5. Units made by nature

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** everything is built from M, L, T.<br>
**The next question:** could you use force, speed and time as the three blocks?

<img src="./assets/deep/depth5.webp" width="600" alt="5. Planck units">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Yes: any three that are independent of each other can be the base.

**Step 2.** "Find mass from $F$, $v$, $T$": do **not** solve three equations. Write a law: $m=\dfrac Fa$.

**Step 3.** $a=\dfrac vT$, so $m=Fv^{-1}T$. Done in two lines.

**Step 4.** Now take the constants of nature: $c$ (speed of light), $G$ (gravity), $h$ (quantum).

**Step 5.** Only one combination is a length: $\sqrt{\dfrac{hG}{c^3}}=4\cdot10^{-35}$ m. Nobody had to invent it.

**⭐ Result.** $$L=\sqrt{\frac{hG}{c^3}}\qquad M=\sqrt{\frac{hc}G}\qquad T=\sqrt{\frac{hG}{c^5}}$$

**📎 Also useful.**

| Base | Length | Mass |
|---|---|---|
| $F,v,T$ | $vT$ | $Fv^{-1}T$ |
| $E,v,T$ | $vT$ | $Ev^{-2}$ |
| $c,G,h$ | $\sqrt{\frac{hG}{c^3}}$ | $\sqrt{\frac{hc}G}$ |

- Since $2019$ also our kilogram is defined by $h$, and no longer by a piece of metal in Paris.
- Often $\hbar=\frac h{2\pi}$ is used instead of $h$. Then the numbers are $2.5$ times smaller.

</details>

> 🟡 **Key idea:** Write the quantity with a law you know, then replace.

> 🟢 **Tip:** No law comes to mind? Then the power method of depth 2. It always works, it is only slower.

> 🔵 **Note:** Below this length nobody knows whether "length" still means anything. There we need a theory that joins gravity and quantum physics.



### ✋ Your turn

Take energy $E$, speed $v$ and time $T$ as base. What is the dimension of surface tension?

<details><summary>💡 Hint</summary>

Energy ÷ area.

</details>

<details><summary>✅ Answer</summary>

$\frac E{(vT)^2}=\mathbf{Ev^{-2}T^{-2}}$.

</details>

### 🎓 Exam level

Check that $\sqrt{\dfrac{hG}{c^3}}$ is a length, and calculate it. ($h=6.6\cdot10^{-34}$, $G=6.7\cdot10^{-11}$, $c=3\cdot10^8$ in SI)

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Dimensions: $h$ energy × time, $G=\mathrm{M^{-1}L^3T^{-2}}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $hG$: $\mathrm{ML^2T^{-1}\cdot M^{-1}L^3T^{-2}=L^5T^{-3}}$.

**Step 2.** Divided by $c^3=\mathrm{L^3T^{-3}}$: $\mathrm{L^2}$. The root is a length. ✓

**Step 3.** $\sqrt{\dfrac{4.4\cdot10^{-44}}{2.7\cdot10^{25}}}=\mathbf{4\cdot10^{-35}}$ **m**.

**🔍 Test.** $10^{20}$ times smaller than a proton. Right.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11) · [A3](./02-solved-numericals.md#a3) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37) · [JM8](./06-iit-jee.md#jm8) · [JA3](./06-iit-jee.md#ja3) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** So much for exact units. But every real measurement is a little wrong. How much does that spoil the result?

---

<a id="5-why-errors"></a>
## 🤿 6. How errors grow

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $A\pm\Delta A$: the true value lies somewhere in this range.<br>
**The next question:** you measure length and width. How wrong can the area be?

🎬 If both sides are a bit too long, two strips come in addition. The tiny corner does not matter.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Two strips: why the parts add">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Errors of a product">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Sum:** both may be too large together: $\Delta Z=\Delta A+\Delta B$.

**Step 2.** **Difference:** one too large, the other too small. Again they **add**.

**Step 3.** **Product:** two thin strips, $B\Delta A$ and $A\Delta B$. Divide by $AB$: the **parts** add, $\dfrac{\Delta Z}Z=\dfrac{\Delta A}A+\dfrac{\Delta B}B$.

**Step 4.** **Power:** $A^n$ is the product of $n$ equal factors: $n\dfrac{\Delta A}A$.

**Step 5.** **Anything else:** take the logarithm and differentiate, collect, and only then make every sign plus.

**⭐ Result.** $$Z=\frac{A^pB^q}{C^r}:\quad\frac{\Delta Z}Z=p\frac{\Delta A}A+q\frac{\Delta B}B+r\frac{\Delta C}C$$

**📎 Also useful.**

- Constants ($2\pi$, $\frac43$) bring no error.
- $\sqrt A$: half of the part.
- Parallel resistors: $\frac{\Delta R}{R^2}=\frac{\Delta R_1}{R_1^2}+\frac{\Delta R_2}{R_2^2}$. The same for lenses.
- $e^{-\lambda t}$: $\frac{\Delta Z}Z=\lambda\Delta t+t\Delta\lambda$.
- Several readings: mean value, and the mean of the distances from it.

</details>

> 🟡 **Key idea:** Plus and minus: **absolute** errors add. Times and divided by: **parts** (per cent) add.

> 🟢 **Tip:** Each quantity once! If $a$ appears twice, as in $\frac a{1+a}$, simplify or differentiate first.

> 🔴 **Careful:** A small difference of two large numbers has a huge error: $10.0\pm0.1$ minus $9.8\pm0.1$ is $0.2\pm0.2$.



### ✋ Your turn

The radius of a ball is known to $2\ \%$. How well is its volume known? And its surface?

<details><summary>💡 Hint</summary>

Powers $3$ and $2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{6\ \%}$ and $\mathbf{4\ \%}$.

</details>

### 🎓 Exam level

$R_1=(100\pm3)\ \Omega$ and $R_2=(200\pm4)\ \Omega$ are connected side by side. Find the result with its error.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Do not put the product formula in: $R_1$ appears twice. Differentiate $\frac1R=\frac1{R_1}+\frac1{R_2}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $R=\dfrac{200}3=66.7\ \Omega$.

**Step 2.** $\Delta R=R^2\left(\dfrac3{100^2}+\dfrac4{200^2}\right)=4444\cdot4\cdot10^{-4}=1.8\ \Omega$.

**Step 3.** $\mathbf{(66.7\pm1.8)\ \Omega}$.

**🔍 Test.** $2.7\ \%$, between $2\ \%$ and $3\ \%$ of both parts. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M4](./02-solved-numericals.md#m4) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33)

⬇️ **Why go deeper?** You have one hour for your experiment. Which of the five quantities is worth your care?

---

<a id="6-budget"></a>
## 🤿 7. Spend your care wisely

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** part × power for each quantity.<br>
**The next question:** Young's modulus $Y=\frac{4MgL}{\pi d^2\ell}$: what must be measured best?

<img src="./assets/deep/depth7.webp" width="600" alt="7. Error budget">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Make a list: part of each error, times its power.

**Step 2.** $L$: $0.05\ \%$. Stretch $\ell$: $1.6\ \%$. Diameter $d$: $2\ \%\times2=4\ \%$.

**Step 3.** The diameter gives two thirds of everything. Measuring $L$ better is wasted time.

**Step 4.** **Many at once:** time $20$ swings, not one. The same $0.2$ s is shared by $20$: the error per swing is $20$ times smaller.

**Step 5.** **Large lengths:** the same $1$ mm is $1\ \%$ of $10$ cm, but only $0.1\ \%$ of a metre.

**⭐ Result.** error budget: power × part, and work on the largest

**📎 Also useful.**

- "Who gets the best value of $g$?": largest length **and** largest total time win.
- The per cent error of one swing is that of the **total** time.
- Mean of many readings: helps against chance, not against a wrong zero.

</details>

> 🟡 **Key idea:** Look at the powers first. The quantity with the square or cube is the dangerous one.

> 🟢 **Tip:** Thin wires: measure $d$ with a screw gauge, several times, in two directions.

> 🔴 **Careful:** Avoid small differences of large readings.



### ✋ Your turn

You time $n$ swings with a watch that may be $0.2$ s wrong. How many do you need to know $T$ to $0.01$ s?

<details><summary>💡 Hint</summary>

$\frac{0.2}n$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{20}$.

</details>

### 🎓 Exam level

A pendulum: $L=(20.0\pm0.1)$ cm, $100$ swings last $(90\pm1)$ s. How well is $g$ known? What should be improved?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$g=\frac{4\pi^2L}{T^2}$. Budget.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $L$: $0.5\ \%$.

**Step 2.** $T$: $\dfrac1{90}=1.1\ \%$, squared: $2.2\ \%$.

**Step 3.** Together $\mathbf{2.7\ \%}$. The **time** is the weak point.

**🔍 Test.** The number $100$ has no error, you can count. Right.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5) · [M8](./02-solved-numericals.md#m8) · [M15](./02-solved-numericals.md#m15) · [A5](./02-solved-numericals.md#a5) · [A14](./02-solved-numericals.md#a14) · [A15](./02-solved-numericals.md#a15) · [P43](./03-practice.md#p43) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6) · [JM10](./06-iit-jee.md#jm10) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** How can you read a tenth of a millimetre from a ruler that has only millimetres?

---

<a id="7-vernier"></a>
## 🤿 8. The trick of the vernier

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** a ruler gives millimetres.<br>
**The next question:** the zero stands somewhere between $4$ and $5$ mm. How much more than $4$?

🎬 The lower scale slides to the right. Where it stops, the red line meets a line above.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Vernier: look where two lines meet">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Vernier calipers">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The lower scale has steps of only $0.9$ mm: each is $0.1$ mm **shorter**.

**Step 2.** Let the zero stand $x$ after a line above. Line $1$ is then $x-0.1$ after the next one, line $2$ $x-0.2$, and so on.

**Step 3.** The line that meets exactly tells $x$: the $6$th means $0.6$ mm.

**Step 4.** One sentence for **every** vernier: reading $+\ n\times$ (one lower step) $=$ a line above.

**Step 5.** **Screw gauge:** one turn moves it by the **pitch**. Least count $=\dfrac{\text{pitch}}{\text{number of lines}}$.

**⭐ Result.** $x+n\cdot(\text{lower step})=$ line above $\qquad$ true $=$ reading $-$ zero error

**📎 Also useful.**

- Usual vernier ($0.9$ mm), zero after $34$ mm, $6$th line: $x+5.4=40$, $x=34.6$ mm.
- Longer steps ($1.1$ mm), same marks: $x+6.6=41$, $x=34.4$ mm.
- **Negative zero error:** zero stands at $-x$, the $7$th line meets: $-x+6.3=6$, $x=0.3$: zero error $-0.3$ mm.
- Screw: always turn in the same direction (backlash).

</details>

> 🟡 **Key idea:** Which line meets? The rest is subtraction.

> 🟢 **Tip:** Zero error is subtracted **with its sign**: minus a minus makes plus.

> 🔴 **Careful:** Pitch is not always $1$ mm, and a step on the main scale is not always $1$ mm.



### ✋ Your turn

Main scale $23$ mm, the $7$th line of a usual vernier meets. With closed jaws it shows $+0.2$ mm. True length?

<details><summary>💡 Hint</summary>

Reading minus zero error.

</details>

<details><summary>✅ Answer</summary>

$23.7-0.2=\mathbf{23.5}$ **mm**.

</details>

### 🎓 Exam level

A screw gauge: pitch $0.5$ mm, $50$ lines. Closed, the zero of the circle stands $3$ lines **behind** the line (not yet reached zero: error $-0.03$ mm). With a wire: main scale $2.5$ mm, circle $20$. Find the diameter.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Least count first.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Least count $\dfrac{0.5}{50}=0.01$ mm.

**Step 2.** Reading $2.5+0.20=2.70$ mm.

**Step 3.** $2.70-(-0.03)=\mathbf{2.73}$ **mm**.

**🔍 Test.** It shows too little when closed, so it always shows too little. The true value is larger. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A4](./02-solved-numericals.md#a4) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [JM1](./06-iit-jee.md#jm1) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JA4](./06-iit-jee.md#ja4) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** The reading is done, the error is known. How do you write it down honestly?

---

<a id="8-reporting"></a>
## 🤿 9. Honest numbers

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** value and error.<br>
**The next question:** your calculator says $g=9.869604$. Which digits may you write?

<img src="./assets/deep/depth9.webp" width="600" alt="9. Precise and correct">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Significant figures** are those that you really know, plus the first uncertain one.

**Step 2.** Zeros in front do not count ($0.0023$: two). Zeros at the end after a point do ($2.300$: four).

**Step 3.** $+$ and $-$: the fewest **decimal places** decide. $\times$ and $\div$: the fewest **significant figures**.

**Step 4.** Round the **error** to one figure (two if it begins with $1$).

**Step 5.** Round the **value** to the same decimal place. Unit once, outside the bracket.

**⭐ Result.** value and error end at the **same** decimal place

**📎 Also useful.**

| Calculated | Written |
|---|---|
| $9.8696\pm0.0592$ | $(9.87\pm0.06)\ \mathrm{m/s^2}$ |
| $1.250\pm0.031$ | $(1.25\pm0.03)\ \mathrm{g/cm^3}$ |
| $66.67\pm1.78$ | $(66.7\pm1.8)\ \Omega$ |

- Rounding a lonely $5$: to the even digit ($2.45\to2.4$, $2.35\to2.4$).
- **Precise:** the readings lie close together. **Accurate:** they lie near the true value.
- $2.0$ cm and $2.00$ cm are different statements: read to a millimetre, and to a tenth of it.

</details>

> 🟡 **Key idea:** Every digit you write is a promise.

> 🟢 **Tip:** Calculate with one or two digits more, round only at the end.

> 🔴 **Careful:** Counted numbers and $\pi$ or $\frac12$ in a formula are exact. They do not limit anything.



### ✋ Your turn

$12.11+18.0+1.013$: how do you write the sum? And $4.0\cdot1.25$?

<details><summary>💡 Hint</summary>

Decimal places. Significant figures.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{31.1}$ and $\mathbf{5.0}$.

</details>

### 🎓 Exam level

A cube has the mass $(10.00\pm0.05)$ g and the edge $(2.00\pm0.01)$ cm. Write down its density with the error.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Value, per cent, absolute, round.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\rho=\dfrac{10}8=1.25\ \mathrm{g/cm^3}$.

**Step 2.** $0.5\ \%+3\cdot0.5\ \%=2\ \%$.

**Step 3.** $0.025$, one figure: $0.03$. So $\mathbf{(1.25\pm0.03)}\ \mathrm{g/cm^3}$.

**🔍 Test.** Both end at the second decimal place. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [P1](./03-practice.md#p1) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P29](./03-practice.md#p29) · [P30](./03-practice.md#p30) · [P44](./03-practice.md#p44) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Blocks | 1, 2, 3 | Every quantity is built from M, L, T, and both sides must fit. |
| Number and unit | 4, 5 | The thing stays: larger unit, smaller number. |
| Honest measuring | 6, 7, 8, 9 | Errors add, powers multiply them, and every digit is a promise. |

### 🏁 The last dive

A steel ball is measured with a usual vernier (zero after $20$ mm, the $3$rd line meets, zero error $+0.3$ mm). Its mass is $(33.0\pm0.3)$ g, and the vernier may be $0.1$ mm wrong. Find the diameter, the density with its error in SI units, and say what must be measured better. Could $t=\sqrt{\frac{\rho d^3}S}$ be the period of something, if $S$ is a surface tension?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Reading minus zero error (depth 8).
2. $\rho=\frac{6m}{\pi d^3}$, budget with the power 3 (depths 6, 7), units (depth 4), rounding (depth 9).
3. Dimensions of $S$: energy ÷ area (depth 1).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Diameter (depth 8).** $20.3-0.3=\mathbf{20.0}$ **mm**.

**Density.** $V=\dfrac\pi6\cdot2.00^3=4.19\ \mathrm{cm^3}$, $\rho=7.88\ \mathrm{g/cm^3}$.

**Error (depths 6, 7).** $m$: $0.9\ \%$. $d$: $3\cdot0.5=1.5\ \%$. Together $2.4\ \%$: $0.19$.

**Written (depths 4, 9).** $\mathbf{(7.9\pm0.2)\cdot10^3}\ \mathrm{kg/m^3}$. The diameter should be measured better.

**Dimensions (depth 1).** $\dfrac{\mathrm{ML^{-3}\cdot L^3}}{\mathrm{MT^{-2}}}=\mathrm{T^2}$: the root is a **time**. Yes, it is the trembling of a drop.

**🔍 Does it make sense?** Steel has about $7800$ to $7900\ \mathrm{kg/m^3}$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The measuring detective](https://namansinghpatel.github.io/JEE-Forge/play/units.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Dimensions.** Both sides, and every term.
- **Exponent and angle** must be pure numbers.
- **Larger unit, smaller number.**
- **Error smaller than each part?** Impossible. Parts only add.
- **Same decimal place** for value and error.

</details>

> 🟢 **Tip:** After every long calculation in physics take five seconds for the dimensions. No other check finds so many mistakes.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Right dimensions** do not prove a formula.
> - [ ] **Angle, strain, refractive index** have no dimensions. $\frac h{2\pi}$ **has**.
> - [ ] **T** for time and **K** for temperature. Do not mix them.
> - [ ] **Powers apply to prefixes:** $1\ \mathrm{mm^2}=10^{-6}\ \mathrm{m^2}$.
> - [ ] **$+$ and $-$:** decimal places. **$\times$ and $\div$:** significant figures.
> - [ ] **Errors never subtract,** unless the same quantity appears twice.
> - [ ] **$\sqrt c$** has the power $\frac12$, so half its error.
> - [ ] **Time of $n$ swings:** the per cent error is that of the total time.
> - [ ] **Zero error** is subtracted with its sign.
> - [ ] **Pitch** is not always $1$ mm, and a main division is not always $1$ mm.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
