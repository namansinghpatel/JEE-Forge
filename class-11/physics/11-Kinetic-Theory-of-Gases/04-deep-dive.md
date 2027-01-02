# Kinetic Theory of Gases — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [Air for a new planet](https://namansinghpatel.github.io/JEE-Forge/play/kinetic-theory.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Drumming on the wall](#1-pressure-derivation)
2. [What temperature really is](#2-only-temperature)
3. [One number gives everything](#3-one-number)
4. [Slow ones, fast ones](#4-averages)
5. [Ask the walls](#5-what-is-constant)
6. [How far without a crash](#6-mean-free-path)
7. [One formula for every way](#7-any-path)
8. [Frozen ways](#8-steps)
9. [Who keeps his air?](#9-astronomy)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-pressure-derivation"></a>
## 🤿 1. Drumming on the wall

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** force is momentum per second.<br>
**The next question:** air is almost empty. How can it press on a wall with $10$ tonnes per square metre?

🎬 One molecule flies to and fro. Each hit gives the wall a small push.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: One molecule drums on the wall">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Where pressure comes from">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A molecule hits the right wall with $v_x$ and leaves with $-v_x$. The wall gets $2mv_x$.

**Step 2.** It comes back after the time $\dfrac{2L}{v_x}$.

**Step 3.** Its mean force: $\dfrac{2mv_x}{2L/v_x}=\dfrac{mv_x^2}L$. So $v$ counts **twice**: harder **and** more often.

**Step 4.** All $N$ molecules, divided by the area $L^2$: $p=\dfrac{Nm\overline{v_x^2}}V$.

**Step 5.** No direction is special: $\overline{v_x^2}=\dfrac13\overline{v^2}$.

**⭐ Result.** $$pV=\frac13Nm\overline{v^2}\qquad p=\frac13\rho\overline{v^2}$$

**📎 Also useful.**

- Molecules hit each other on the way. That does not matter: equal molecules only pass the momentum on.
- Several gases: each drums alone, the pressures **add** (Dalton).
- $pV=nRT=Nk_BT$, with $k_B=\frac R{N_A}$.

</details>

> 🟡 **Key idea:** Pressure is the drumming of very many tiny balls.

> 🟢 **Tip:** Density and pressure give the speed at once: $v_{rms}=\sqrt{\frac{3p}\rho}$. No temperature needed.

> 🔴 **Careful:** $R$ goes with moles and $M$. $k_B$ goes with molecules and $m$.



### ✋ Your turn

Air has $1.2\ \mathrm{kg/m^3}$ at $10^5$ Pa. How fast are its molecules (rms)?

<details><summary>💡 Hint</summary>

$p=\frac13\rho v^2$.

</details>

<details><summary>✅ Answer</summary>

$\sqrt{\frac{3\cdot10^5}{1.2}}=\mathbf{500}$ **m/s**. Faster than sound!

</details>

### 🎓 Exam level

$10^{23}$ hydrogen molecules ($3.3\cdot10^{-27}$ kg) per second hit $2\ \mathrm{cm^2}$ of a wall at $45°$ with $1000$ m/s and bounce off. Find the pressure.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Only the part of the momentum at a right angle to the wall is turned round.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** One hit: $2mv\cos45°=4.7\cdot10^{-24}$ N s.

**Step 2.** Per second: $0.47$ N.

**Step 3.** $p=\dfrac{0.47}{2\cdot10^{-4}}=\mathbf{2.3\cdot10^3}$ **Pa**.

**🔍 Test.** About a fortieth of the air pressure. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B8](./02-solved-numericals.md#b8) · [B15](./02-solved-numericals.md#b15) · [M7](./02-solved-numericals.md#m7) · [M15](./02-solved-numericals.md#m15) · [A15](./02-solved-numericals.md#a15) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P11](./03-practice.md#p11) · [P30](./03-practice.md#p30)

⬇️ **Why go deeper?** Compare $pV=\frac13Nm\overline{v^2}$ with $pV=Nk_BT$. What does temperature really mean?

---

<a id="2-only-temperature"></a>
## 🤿 2. What temperature really is

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $\frac13Nm\overline{v^2}=Nk_BT$.<br>
**The next question:** helium and argon in the same room: which atoms are faster, and which have more energy?

🎬 Same temperature. The light atoms race, the heavy ones are slow. The mean energy is equal.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Same temperature: light ones fast, heavy ones slow">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Temperature is mean energy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Multiply by $\dfrac32$: $\dfrac12m\overline{v^2}=\dfrac32k_BT$.

**Step 2.** So **temperature is the mean energy of flying**, nothing else. Mass and gas do not appear.

**Step 3.** Absolute zero: no more flying. That is why gas laws need kelvin.

**Step 4.** Same energy, other mass: light ones must be faster. $v_{rms}=\sqrt{\dfrac{3RT}M}$.

**Step 5.** Warmer by a factor $4$: only twice as fast.

**⭐ Result.** $$\overline K_{trans}=\frac32k_BT\qquad v_{rms}=\sqrt{\frac{3k_BT}m}=\sqrt{\frac{3RT}M}$$

**📎 Also useful.**

| $T$ only | $T$ and the gas | also the crowding |
|---|---|---|
| $\overline K_{trans}=\frac32k_BT$ | $v_{rms}$, $v_{avg}$, $v_{mp}$ (through $M$) | pressure $\frac NVk_BT$ |
| $\frac32RT$ per mole | total energy $\frac f2k_BT$ | number of hits |
| | $U$ per mole | density |

</details>

> 🟡 **Key idea:** Equal temperature means equal mean energy of flying, not equal speed.

> 🟢 **Tip:** Statement questions: does the quantity know the mass? $f$? The crowding?

> 🔴 **Careful:** $\frac32k_BT$ is the energy of **flying**. The **total** energy of an oxygen molecule is $\frac52k_BT$. And $M$ in kg per mole!



### ✋ Your turn

How many times as fast as oxygen is hydrogen at the same temperature?

<details><summary>💡 Hint</summary>

$M=32$ and $2$.

</details>

<details><summary>✅ Answer</summary>

$\sqrt{16}=\mathbf4$ **times**.

</details>

### 🎓 Exam level

At which temperature have oxygen molecules $v_{rms}=500$ m/s? Which $v_{rms}$ has helium then?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Solve for $T$, then ratio of the masses.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $T=\dfrac{Mv^2}{3R}=\dfrac{0.032\cdot250000}{24.9}=\mathbf{321}$ **K**.

**Step 2.** Helium: $M=4$, an eighth. $500\cdot\sqrt8=\mathbf{1410}$ **m/s**.

**🔍 Test.** Room temperature and about $500$ m/s, as in depth 1. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B10](./02-solved-numericals.md#b10) · [M1](./02-solved-numericals.md#m1) · [A6](./02-solved-numericals.md#a6) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P12](./03-practice.md#p12) · [P16](./03-practice.md#p16) · [JM3](./06-iit-jee.md#jm3) · [JM8](./06-iit-jee.md#jm8)

⬇️ **Why go deeper?** Molecules with two atoms can also turn and swing. Do they get extra energy?

---

<a id="3-one-number"></a>
## 🤿 3. One number gives everything

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** three directions to fly: $3\cdot\frac12k_BT$.<br>
**The next question:** why does air need more heat than helium for one degree?

🎬 Flying, turning, swinging: ways to carry energy.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Ways to carry energy">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Degrees of freedom">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Nature shares fairly: **each** way of moving gets $\dfrac12k_BT$ per molecule.

**Step 2.** Count the ways, $f$: one atom $3$. Two atoms $3+2=5$. Bent molecule (water) $6$. Each vibration adds **two**.

**Step 3.** Inner energy: $U=\dfrac f2nRT$, so $C_V=\dfrac f2R$.

**Step 4.** $C_p=C_V+R$ (Thermodynamics, depth 3).

**Step 5.** $\gamma=1+\dfrac2f$. Backwards: $f=\dfrac2{\gamma-1}$.

**⭐ Result.** $$f\ \to\ C_V=\frac f2R\ \to\ C_p=C_V+R\ \to\ \gamma=1+\frac2f$$

**📎 Also useful.**

Sharing at constant pressure:

| | $Q:\Delta U:W$ |
|---|---|
| $\gamma=\frac53$ | $5:3:2$ |
| $\gamma=1.4$ | $7:5:2$ |
| any | $(f+2):f:2$ |

- Large $\gamma$: few ways to store energy. So helium cools **more** than air for the same quick expansion.
- **Mixture:** mean of $C_V$ over the moles: $C_V=\frac{n_1C_{V1}+n_2C_{V2}}{n_1+n_2}$.

</details>

> 🟡 **Key idea:** Learn to count $f$. The rest is one line.

> 🟢 **Tip:** $\gamma=1.4$: $5$. $\gamma=1.67$: $3$. $\gamma=1.33$: $6$.

> 🔴 **Careful:** $\mathrm{CO_2}$ is straight: $f=5$. And never take the mean of $\gamma$.



### ✋ Your turn

A gas has $\gamma=\frac43$. Find $f$ and $C_V$.

<details><summary>💡 Hint</summary>

$f=\frac2{\gamma-1}$.

</details>

<details><summary>✅ Answer</summary>

$f=\mathbf6$, $C_V=\mathbf{3R}$.

</details>

### 🎓 Exam level

Two moles of helium and one mole of nitrogen are mixed. Find $C_V$ and $\gamma$ of the mixture. Which part of heat given at constant pressure becomes work?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Mean over the moles.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $C_V=\dfrac{2\cdot1.5R+2.5R}3=\mathbf{1.83\ R}$.

**Step 2.** $\gamma=\dfrac{2.83}{1.83}=\mathbf{1.55}$.

**Step 3.** $\dfrac WQ=\dfrac R{C_p}=\dfrac1{2.83}=\mathbf{35\ \%}$.

**🔍 Test.** Between $40\ \%$ (helium) and $29\ \%$ (nitrogen), nearer to helium. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M5](./02-solved-numericals.md#m5) · [M14](./02-solved-numericals.md#m14) · [A7](./02-solved-numericals.md#a7) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P14](./03-practice.md#p14) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P25](./03-practice.md#p25) · [P28](./03-practice.md#p28) · [JM5](./06-iit-jee.md#jm5) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** Until now we spoke only of a mean. But no gas has all molecules at the same speed.

---

<a id="4-averages"></a>
## 🤿 4. Slow ones, fast ones

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** the mean of $v^2$ gives the temperature.<br>
**The next question:** how are the speeds spread? And why three different "means"?

🎬 The red curve is heated and cooled. It gets flatter and wider, but its area stays.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Maxwell: how the speeds are spread">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Maxwell's distribution">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Hits mix the speeds again and again. What comes out is always the same kind of curve (**Maxwell**).

**Step 2.** Its peak is the most common speed $v_{mp}=\sqrt{\dfrac{2RT}M}$.

**Step 3.** The tail to the right is long. So the mean lies farther right: $v_{avg}=\sqrt{\dfrac{8RT}{\pi M}}$.

**Step 4.** Squares give the fast ones still more weight: $v_{rms}=\sqrt{\dfrac{3RT}M}$.

**Step 5.** Ratio: $1.41:1.60:1.73$.

**⭐ Result.** $$v_{mp}:v_{avg}:v_{rms}=\sqrt2:\sqrt{\frac8\pi}:\sqrt3$$

**📎 Also useful.**

- **A few particles:** add the speeds, or their squares, and divide by the number.
- **A graph of** $\frac{dN}{dv}$: its area is $N$, the mean is $\frac{\int v\ dN}N$.
- **A Maxwell gas:** use the formulas, do not integrate.
- Evenly spread from $0$ to $v_0$: $v_{avg}=\frac{v_0}2$, $v_{rms}=\frac{v_0}{\sqrt3}$.
- The mean of the velocity **vectors** is zero in a gas at rest. If the gas moves with $u$: $\overline{v^2}=u^2+\frac{3RT}M$.

</details>

> 🟡 **Key idea:** $v_{rms}$ for energy and pressure, $v_{avg}$ for hits and leaks.

> 🟢 **Tip:** $v_{rms}\ge v_{avg}$ always. Equal only if all are equally fast.

> 🔴 **Careful:** $2$, $\frac8\pi$, $3$ belong **only** to Maxwell. With an own graph or list start from the definition.



### ✋ Your turn

Five molecules have the speeds $1,2,3,4,5$ km/s. Mean and rms?

<details><summary>💡 Hint</summary>

Squares: $55$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf3$ and $\sqrt{11}=\mathbf{3.3}$ **km/s**.

</details>

### 🎓 Exam level

In a made-up gas $\dfrac{dN}{dv}=av$ from $0$ to $v_0$, and nothing above. Find $v_{avg}$, $v_{rms}$ and the part of the molecules above $\dfrac{v_0}2$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Area of the triangle is $N$. Then integrate $v$ and $v^2$ with this weight.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $N=\dfrac{av_0^2}2$.

**Step 2.** $v_{avg}=\dfrac1N\cdot\dfrac{av_0^3}3=\mathbf{\dfrac23v_0}$.

**Step 3.** $\overline{v^2}=\dfrac1N\cdot\dfrac{av_0^4}4=\dfrac{v_0^2}2$, $v_{rms}=\mathbf{0.71\ v_0}$.

**Step 4.** Small triangle below $\frac{v_0}2$: a quarter. Above: $\mathbf{75\ \%}$.

**🔍 Test.** $0.71\gt0.67$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [A3](./02-solved-numericals.md#a3) · [P20](./03-practice.md#p20) · [P34](./03-practice.md#p34) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [JM4](./06-iit-jee.md#jm4)

⬇️ **Why go deeper?** Now real vessels: with pistons, taps and bulbs. How do you find the way in quickly?

---

<a id="5-what-is-constant"></a>
## 🤿 5. Ask the walls

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $pV=nRT$ for each gas.<br>
**The next question:** a question with two vessels has eight quantities. Where do you begin?

🎬 The hot gas pushes more strongly and moves the piston, until both push equally.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: The piston goes where both push equally">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Piston between two gases">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Rigid** wall: $V$ stays, no work. **Movable:** in the end the pressures are equal.

**Step 2.** **Conducting** wall: temperatures become equal. **Insulating:** $Q=0$.

**Step 3.** **Open or joined:** gas can go, so count the **moles**. Their sum stays.

**Step 4.** Free piston, both at rest: $\dfrac{V_1}{V_2}=\dfrac{n_1T_1}{n_2T_2}$.

**Step 5.** Joined vessels: one pressure for all, $n_1+n_2=\dfrac pR\left(\dfrac{V_1}{T_1}+\dfrac{V_2}{T_2}\right)$.

**⭐ Result.** movable: $p_1=p_2\qquad$ joined: $\sum\dfrac{pV}{RT}$ stays

**📎 Also useful.**

Three that look alike:

| Process | Work on the gas | Temperature |
|---|---|---|
| into empty space (insulated) | $0$ | stays $T$ |
| air rushes into an empty insulated bottle | $+nRT_0$ from outside | becomes $\gamma T_0$ |
| pushes a piston out (insulated) | negative | falls |

</details>

> 🟡 **Key idea:** First the walls, then the formula. Ask: **who pushes whom?**

> 🟢 **Tip:** Two gases mix (insulated, rigid): the sum of $U$ stays: $T=\frac{n_1C_1T_1+n_2C_2T_2}{n_1C_1+n_2C_2}$.

> 🔴 **Careful:** Free piston: equal **pressures**, not equal volumes. Under water: add the air pressure.



### ✋ Your turn

A piston separates $1$ mol at $600$ K from $2$ mol at $300$ K. Which side is larger?

<details><summary>💡 Hint</summary>

$V\propto nT$.

</details>

<details><summary>✅ Answer</summary>

$600:600$: **both equal**.

</details>

### 🎓 Exam level

Two bulbs, $V$ and $2V$, are joined by a thin tube. Both contain gas at $300$ K and $p_0$. The larger one is heated to $600$ K, the small one stays at $300$ K. Find the new pressure.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

What stays? The sum of the moles.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Before: $\dfrac{p_0\cdot3V}{300R}$.

**Step 2.** After: $\dfrac pR\left(\dfrac V{300}+\dfrac{2V}{600}\right)=\dfrac{2pV}{300R}$.

**Step 3.** $p=\mathbf{1.5\ p_0}$.

**🔍 Test.** Between $p_0$ and $2p_0$ (if all were heated). Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M6](./02-solved-numericals.md#m6) · [M8](./02-solved-numericals.md#m8) · [M11](./02-solved-numericals.md#m11) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A4](./02-solved-numericals.md#a4) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P19](./03-practice.md#p19) · [P21](./03-practice.md#p21) · [P24](./03-practice.md#p24) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P42](./03-practice.md#p42) · [JM2](./06-iit-jee.md#jm2) · [JM7](./06-iit-jee.md#jm7) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Molecules fly with $500$ m/s. Why then does it take minutes until you smell the food from the kitchen?

---

<a id="6-mean-free-path"></a>
## 🤿 6. How far without a crash

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $500$ m/s, but many neighbours.<br>
**The next question:** how far does a molecule get until it hits another one?

🎬 The red one sweeps a tube. Every molecule with its centre in the yellow tube is hit.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: A molecule sweeps a tube">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Mean free path">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Two molecules touch when their centres are $d$ apart. So it sweeps a tube with the **radius** $d$: area $\pi d^2$.

**Step 2.** In the time $t$: volume $\pi d^2\bar vt$, and in it $\pi d^2\bar vt\dfrac NV$ others.

**Step 3.** Way divided by hits: $\lambda=\dfrac1{\pi d^2(N/V)}$, if the others stood still.

**Step 4.** They move, too. On average they meet as if at a right angle, relative speed $\sqrt2\bar v$: more hits.

**Step 5.** $\lambda=\dfrac1{\sqrt2\pi d^2(N/V)}$. In air about $0.1$ µm, and billions of hits per second.

**⭐ Result.** $$\lambda=\frac1{\sqrt2\ \pi d^2(N/V)}=\frac{k_BT}{\sqrt2\ \pi d^2p}$$

**📎 Also useful.**

- Time between two hits: $\tau=\frac\lambda{\bar v}$.
- The "right angle" is a picture for the memory. The exact calculation with Maxwell gives the same $\sqrt2$.
- **Closed vessel** heated: $\lambda$ stays (same crowding), but hits come more often.
- **Free piston** heated: $\lambda\propto T$.

</details>

> 🟡 **Key idea:** $\lambda$ asks for size and crowding, not for speed.

> 🟢 **Tip:** Constant pressure: $\lambda\propto T$. Constant volume: no change. Examiners love this.

> 🔴 **Careful:** The tube has the radius $d$ (the **diameter** of a molecule), not $\frac d2$.



### ✋ Your turn

You pump half of the air out of a vessel at the same temperature. What happens to $\lambda$?

<details><summary>💡 Hint</summary>

Crowding.

</details>

<details><summary>✅ Answer</summary>

It **doubles**.

</details>

### 🎓 Exam level

Estimate $\lambda$ and the hits per second for air at $10^5$ Pa and $300$ K ($d=0.3$ nm, $\bar v=470$ m/s).

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Crowding first: $\frac NV=\frac p{k_BT}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac NV=\dfrac{10^5}{1.38\cdot10^{-23}\cdot300}=2.4\cdot10^{25}$ per $\mathrm{m^3}$.

**Step 2.** $\lambda=\dfrac1{1.41\cdot2.8\cdot10^{-19}\cdot2.4\cdot10^{25}}=\mathbf{1.0\cdot10^{-7}}$ **m**.

**Step 3.** $\dfrac{470}{10^{-7}}=\mathbf{4.5\cdot10^9}$ per second.

**🔍 Test.** About $300$ times the size of a molecule. So they fly most of the time, a gas is almost empty. Right.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [A9](./02-solved-numericals.md#a9) · [A12](./02-solved-numericals.md#a12) · [P15](./03-practice.md#p15) · [P23](./03-practice.md#p23) · [P26](./03-practice.md#p26) · [P45](./03-practice.md#p45) · [JM1](./06-iit-jee.md#jm1)

⬇️ **Why go deeper?** Back to heat: $C_V$, $C_p$ are two cases. Is there a formula for **every** way?

---

<a id="7-any-path"></a>
## 🤿 7. One formula for every way

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $C=C_V$ at constant $V$, $C_V+R$ at constant $p$.<br>
**The next question:** and along $pV^2=$ const? Or $p\propto V$?

<img src="./assets/deep/depth7.webp" width="600" alt="7. Heat capacity of any way">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Every simple way can be written as $pV^x=$ const.

**Step 2.** With $pV=nRT$ this means $TV^{x-1}=$ const.

**Step 3.** The work: $W=\dfrac{nR\Delta T}{1-x}$ (integrate $p\ dV$).

**Step 4.** First law: $Q=nC_V\Delta T+\dfrac{nR\Delta T}{1-x}$.

**Step 5.** Divide by $n\Delta T$: $C=C_V+\dfrac R{1-x}$.

**⭐ Result.** $$C=C_V+\frac R{1-x}\qquad W=\frac{nR\Delta T}{1-x}$$

**📎 Also useful.**

| $x$ | Way | $C$ |
|---|---|---|
| $0$ | constant pressure | $C_V+R$ |
| $1$ | constant temperature | infinite |
| $\gamma$ | no heat | $0$ |
| very large | constant volume | $C_V$ |
| $-1$ | $p\propto V$ | $C_V+\frac R2$ |

- Other laws: use $pV=nRT$. $T\propto V^2$ means $pV\propto V^2$, so $x=-1$.
- **Falling straight line** $p=p_0-aV$: $C$ changes from point to point. Hottest at $V=\frac{p_0}{2a}$, the middle.

</details>

> 🟡 **Key idea:** Find $x$, and the question is solved.

> 🔵 **Note:** For $1\lt x\lt\gamma$ $C$ is **negative**: the gas takes in heat and still gets colder, because it does even more work.

> 🔴 **Careful:** The formula is for the work **by** the gas. Check its sign with the picture.



### ✋ Your turn

A monatomic gas follows $p\propto V$. Its molar heat capacity?

<details><summary>💡 Hint</summary>

$x=-1$.

</details>

<details><summary>✅ Answer</summary>

$1.5R+0.5R=\mathbf{2R}$.

</details>

### 🎓 Exam level

One mole of helium of the temperature $T$ expands with $pV^{1.5}=$ const to four times its volume. Find its temperature, $\Delta U$, $W$ and $Q$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$TV^{x-1}$ stays. Then the formulas.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $TV^{0.5}$: $T$ falls to $\mathbf{\dfrac T2}$.

**Step 2.** $\Delta U=\dfrac32R\left(-\dfrac T2\right)=\mathbf{-0.75\ RT}$.

**Step 3.** $W=\dfrac{R(-T/2)}{1-1.5}=\mathbf{+RT}$.

**Step 4.** $Q=\mathbf{+0.25\ RT}$.

**🔍 Test.** Heat goes in and it gets colder: $x$ lies between $1$ and $1.67$. Right.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12) · [A13](./02-solved-numericals.md#a13) · [P22](./03-practice.md#p22) · [P29](./03-practice.md#p29) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [JM6](./06-iit-jee.md#jm6) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** One thing was too easy: "count the ways". Experiments say that some ways are missing when it is cold!

---

<a id="8-steps"></a>
## 🤿 8. Frozen ways

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** hydrogen has two atoms, so $f=5$.<br>
**The next question:** at $50$ K it has only $f=3$. Where did the turning go?

🎬 The heat capacity of hydrogen while it is heated from very cold to very hot.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The heat capacity of hydrogen climbs in steps">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Heat capacity in steps">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In the old physics every way always gets its $\dfrac12k_BT$. The measurement says: no.

**Step 2.** Quantum physics: turning and swinging take energy only in whole **packets**.

**Step 3.** If $k_BT$ is much smaller than the packet, no hit can start it. The way is **frozen**.

**Step 4.** Turning has small packets: it wakes up early (hydrogen about $100$ K, most gases far earlier).

**Step 5.** Swinging has large packets: it wakes up at some thousand kelvin.

**⭐ Result.** hydrogen: $C_V=\dfrac32R\ \to\ \dfrac52R\ \to$ towards $\dfrac72R$

**📎 Also useful.**

- That is why a single atom "cannot turn", and why a straight molecule has only $2$ ways of turning: the packet for spinning about its own line is far too large.
- The steps are smooth. Between them $C_V$ has values in between.
- **Molecules that break** into atoms: count the moles **and** the ways again.

</details>

> 🟡 **Key idea:** This curve was one of the first hints that energy comes in packets.

> 🟢 **Tip:** In the exam take the $f$ that the question tells you: "rigid" $5$, "with vibration" $7$.

> 🔴 **Careful:** Vibration adds **two**: energy of motion and energy of the spring.



### ✋ Your turn

A diatomic gas also vibrates. Find $C_V$ and $\gamma$.

<details><summary>💡 Hint</summary>

$f=7$.

</details>

<details><summary>✅ Answer</summary>

$\frac72R$ and $\frac97=\mathbf{1.29}$.

</details>

### 🎓 Exam level

In a closed vessel there is $1$ mol of a rigid diatomic gas at the temperature $T$. Half of the molecules break into single atoms, $T$ is held constant. By which factor do the pressure and the inner energy (of motion) change?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Count: molecules left, atoms made.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $0.5$ mol molecules and $1$ mol atoms: together $1.5$ mol. Pressure $\mathbf{1.5}$ **times**.

**Step 2.** Before: $\dfrac52RT$. After: $0.5\cdot\dfrac52RT+1\cdot\dfrac32RT=2.75RT$.

**Step 3.** $\mathbf{1.1}$ **times**.

**🔍 Test.** One molecule ($5$ ways) becomes two atoms ($6$ ways): a bit more. Right.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13) · [A10](./02-solved-numericals.md#a10) · [P33](./03-practice.md#p33) · [P43](./03-practice.md#p43) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** With the fast tail and the slow crowd you can now answer a question of astronomers: who may keep his air?

---

<a id="9-astronomy"></a>
## 🤿 9. Who keeps his air?

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** escape speed (Gravitation, depth 3) and Maxwell's tail.<br>
**The next question:** why has the Moon no air? It pulls, too.

🎬 Blue molecules stay. The few that are faster than the escape speed leave for ever.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The fast tail escapes">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Escape of an atmosphere">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A molecule that is faster than $v_{esc}$ at the upper edge of the air flies away.

**Step 2.** Mean speed smaller than $v_{esc}$? That is not enough: the **tail** of the curve always has some fast ones.

**Step 3.** When they have gone, hits make new fast ones. Drop by drop the gas is lost.

**Step 4.** Rule of thumb for billions of years: $v_{esc}\gt6\ v_{rms}$.

**Step 5.** Light gas, warm place, small planet: lost. So we have no free hydrogen in our air.

**⭐ Result.** kept for billions of years if about $v_{esc}\gt6\ v_{rms}$

**📎 Also useful.**

| Body | $v_{esc}$ | Gas | $v_{rms}$ | ratio | kept? |
|---|---|---|---|---|---|
| Earth (upper air $1000$ K) | $11.2$ km/s | $\mathrm{H_2}$ | $3.5$ | $3.2$ | no |
| Earth | $11.2$ | $\mathrm{O_2}$ | $0.88$ | $13$ | yes |
| Moon ($390$ K) | $2.4$ | $\mathrm{O_2}$ | $0.55$ | $4.4$ | no |

- **Jupiter** ($60$ km/s, cold) has kept even hydrogen.
- **Pinhole:** rate $\propto\frac p{\sqrt{MT}}$. Light gases leak faster. So uranium is separated.
- **Height:** the pressure falls to half every $5.5$ km, $p=p_0e^{-Mgh/RT}$.
- **Centre of the Sun:** denser than any metal, but so hot that it still behaves like an ideal gas.
- Fast atoms make the lines in starlight **wider** (Doppler): so we measure the temperature of gas clouds.

</details>

> 🟡 **Key idea:** Not the average molecule decides, but the fastest ones.

> 🟢 **Tip:** For a leak take $v_{avg}$, for the escape rule $v_{rms}$.

> 🔴 **Careful:** The temperature of the **upper** air counts, not that on the ground.



### ✋ Your turn

Which leaks faster through a pinhole, helium or oxygen at the same pressure? How many times?

<details><summary>💡 Hint</summary>

$\frac1{\sqrt M}$.

</details>

<details><summary>✅ Answer</summary>

Helium, $\sqrt8=\mathbf{2.8}$ **times** as many molecules.

</details>

### 🎓 Exam level

Titan is hardly larger than our Moon ($v_{esc}=2.6$ km/s), but has thick nitrogen air. Its upper air has about $180$ K. Check the rule, and compare with the Moon ($2.4$ km/s, $390$ K).

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$v_{rms}$ of nitrogen at both temperatures.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Titan:** $\sqrt{\dfrac{3\cdot8.31\cdot180}{0.028}}=400$ m/s. Ratio $\mathbf{6.5}$: it can keep it.

**Moon:** $590$ m/s. Ratio $\mathbf{4.1}$: lost.

**🔍 Test.** Nearly the same pull. The **cold** saved the air of Titan. Right.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5) · [A8](./02-solved-numericals.md#a8) · [A11](./02-solved-numericals.md#a11) · [A14](./02-solved-numericals.md#a14) · [P13](./03-practice.md#p13) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39) · [P44](./03-practice.md#p44) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Tiny balls | 1, 2, 4, 6 | Drumming is pressure, energy of flying is temperature, and speeds are spread. |
| Count the ways | 3, 7, 8 | One number $f$ gives all heat capacities, if the ways are not frozen. |
| Look at the edges | 5, 9 | The walls, or the escape speed, decide what the gas may do. |

### 🏁 The last dive

An insulated cylinder has a fixed wall in the middle. On the left: $1$ mol helium at $600$ K. On the right: $1$ mol nitrogen at $300$ K, same volume. First the wall is made conducting, later it is taken out. Find the ratio of the pressures at the start, the common temperature, $\gamma$ of the mixture, and how many times as fast the helium atoms are as the nitrogen molecules in the end.

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Same $n$ and $V$ (depth 5).
2. Conducting wall: $U$ together stays (depths 3, 5).
3. Mixture (depth 3), same temperature (depth 2).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Start (depth 5).** $p\propto T$: $\mathbf{2:1}$.

**Common temperature (depths 3, 5).** $\dfrac32R(600-T)=\dfrac52R(T-300)$: $900-1.5T=2.5T-750$, $T=\mathbf{412.5}$ **K**.

**Mixture.** Same temperature on both sides, so taking the wall out changes nothing. $C_V=2R$, $\gamma=\mathbf{1.5}$.

**Speeds (depth 2).** $\sqrt{\dfrac{28}4}=\mathbf{2.6}$ **times**.

**🔍 Does it make sense?** $412.5$ is nearer to $300$ than to $600$: nitrogen has more ways to store energy, so it gives way less. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Air for a new planet](https://namansinghpatel.github.io/JEE-Forge/play/kinetic-theory.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Size.** Speeds of some $100$ to $2000$ m/s at room temperature. A result of $16$ m/s means: $M$ was in gram.
- **Kelvin.** Always.
- **Between.** $C_V$, $\gamma$ and $T$ of a mixture lie between the parts.
- **Order.** $v_{mp}\lt v_{avg}\lt v_{rms}$.
- **Moles.** Is the sum the same before and after? Did something break or leak?

</details>

> 🟢 **Tip:** For light and heavy gases use ratios: $\sqrt{\frac{M_1}{M_2}}$. You need no $R$ and no kelvin value.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Kelvin**, and $M$ in **kg per mole**.
> - [ ] **$R$** with $M$ and moles, **$k_B$** with $m$ and molecules.
> - [ ] **$v_{rms}$** for energy and pressure, **$v_{avg}$** for hits and leaks.
> - [ ] **Energy of flying** is always $\frac32k_BT$. The **total** needs $f$.
> - [ ] **$\mathrm{CO_2}$** is straight: $f=5$.
> - [ ] **Vibration** adds two, not one.
> - [ ] **Mixture:** mean of $C_V$ over the moles, never of $\gamma$.
> - [ ] **$\lambda$** at constant volume does not depend on $T$.
> - [ ] **Molecules split or combine:** count the moles again.
> - [ ] **Free piston:** equal pressures, not equal volumes.
> - [ ] **Depth under water:** add the air pressure.
> - [ ] **Into empty space:** no work, so $T$ stays (ideal gas).

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
