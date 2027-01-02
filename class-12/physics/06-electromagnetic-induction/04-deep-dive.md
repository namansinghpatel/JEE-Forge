# Electromagnetic Induction — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $\mu_0=4\pi\times10^{-7}$ T m/A. We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [The roller coaster without brakes](https://namansinghpatel.github.io/JEE-Forge/play/induction.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Only change counts](#flux-and-faraday)
2. [Against the change](#lenz)
3. [A moving rod is a battery](#3-rod-as-a-battery)
4. [Two reasons, one law](#1-two-reasons-one-law)
5. [Who pays?](#5-does-the-magnetic-force-do-w)
6. [Turning: fans and generators](#turning)
7. [Inertia for the current](#4-mechanics-and-electricity)
8. [Time, and two coils](#time-and-two-coils)
9. [Around us](#7-around-us)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="flux-and-faraday"></a>
## 🤿 1. Only change counts

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** a current makes a magnetic field.<br>
**The next question:** can a magnetic field make a current?

🎬 The magnet goes in and out. Where it stops for a moment, the pointer stands at zero.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Only change makes a voltage">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Flux and Faraday">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Flux** $\Phi=BA\cos\theta$: how many field lines go through the loop. $\theta$ from the **normal**.

**Step 2.** Faraday: $\mathcal E=-N\dfrac{d\Phi}{dt}$. Not the flux makes a voltage, its **change** does.

**Step 3.** Three ways to change it: $B$, $A$ or $\theta$.

**Step 4.** Charge that flows: $q=\dfrac{N\Delta\Phi}R$. The time is **not** in it.

**Step 5.** Graph: voltage = slope of $\Phi(t)$, with a minus sign.

**⭐ Result.** $\mathcal E=-N\dfrac{d\Phi}{dt},\qquad q=\dfrac{N\Delta\Phi}R$

**📎 Also useful.**

<a id="2-a-plan-for-every-question"></a>

**A plan for every question of this chapter**

| You see | Do |
|---|---|
| $\Phi(t)$ or $B(t)$ given | derivative |
| straight wire moves | $Blv$, then replace it by a battery |
| loop enters or leaves a field | only the side inside counts |
| something turns | $\frac12B\omega l^2$ |
| "charge flows" | $\frac{N\Delta\Phi}R$ |
| rod with a load | force $BIl$, then Newton |
| switch just closed, long closed | open; wire |
| two coils | flux of the easy one through the other |

- Field not uniform: $\Phi=\int B\thinspace dA$, strips parallel to the wire.

</details>

> 🟡 **Key idea:** No change, no voltage, however strong the field is.

> 🟢 **Tip:** Coil turned over by $180^\circ$: $\Delta\Phi=2BA$.

> 🔴 **Careful:** $\theta$ is the angle to the normal, not to the plane.



### ✋ Your turn

$100$ turns, $20\ \mathrm{cm^2}$, $0.5$ T at a right angle to the plane, pulled out in $0.1$ s. Mean voltage?

<details><summary>💡 Hint</summary>

$N\dfrac{\Delta\Phi}{\Delta t}$.

</details>

<details><summary>✅ Answer</summary>

$100\cdot\dfrac{10^{-3}}{0.1}=\mathbf1$ **V**.

</details>

### 🎓 Exam level

$\Phi=6t^2-5t+1$ (Wb, s), $R=10\ \Omega$. (a) Current at $t=0.25$ s? (b) When does it change its direction? (c) Charge from $0$ to $1$ s?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Derivative. Net charge needs only $\Delta\Phi$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathcal E=-(12t-5)=2$ V: $\mathbf{0.2}$ **A**.

**(b)** $12t=5$: $\mathbf{0.42}$ **s**.

**(c)** $\Phi(1)-\Phi(0)=1$: net charge $\mathbf{0.1}$ **C**.

**🔍 Test.** Mean voltage in (c): from $+5$ to $-7$ V, mean $-1$ V, times $1$ s, over $10\ \Omega$: $0.1$ C. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B15](./02-solved-numericals.md#b15) · [M3](./02-solved-numericals.md#m3) · [M6](./02-solved-numericals.md#m6) · [M12](./02-solved-numericals.md#m12) · [A14](./02-solved-numericals.md#a14) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P21](./03-practice.md#p21) · [P29](./03-practice.md#p29) · [P31](./03-practice.md#p31) · [JM1](./06-iit-jee.md#jm1) · [JM4](./06-iit-jee.md#jm4)

⬇️ **Why go deeper?** And the minus sign? It is a law of its own.

---

<a id="lenz"></a>
## 🤿 2. Against the change

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** change of flux drives a current.<br>
**The next question:** in which direction?

🎬 The magnet comes: the ring pushes it away. It goes: the ring pulls it back.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Against the change">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Lenz's law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Lenz:** the current makes a field **against the change**.

**Step 2.** Flux grows: its field points against the outer field. Flux falls: along it.

**Step 3.** So a coming N pole meets a N pole. A leaving N pole meets a S pole.

**Step 4.** Always a **brake**: you must work, and the work becomes electric energy.

**Step 5.** If it were the other way round, the magnet would speed up by itself: energy for nothing.

**⭐ Result.** current $\to$ field against $\dfrac{d\Phi}{dt}$

**📎 Also useful.**

Four steps to the direction:

1. Outer field through the loop: into the page or out?
2. Is the flux growing or falling?
3. Own field: against (growing) or along (falling).
4. Right hand: thumb = own field, fingers = current.

- A cut ring has a voltage but no current: no brake.
- Ring beside a long wire with growing current: it is pushed away.

</details>

> 🟡 **Key idea:** Ask only: is the flux growing or falling? Then act against it.

> 🟢 **Tip:** Any attempt to change something is slowed down. Use it as a test for every answer.

> 🔴 **Careful:** Not "against the field"! If the field falls, the ring helps it.



### ✋ Your turn

Field into the page, growing. Current in the loop?

<details><summary>💡 Hint</summary>

Own field out of the page.

</details>

<details><summary>✅ Answer</summary>

**Anticlockwise.**

</details>

### 🎓 Exam level

A loop moves with constant speed from left to right through a broad region with the field into the page. Direction of the current (a) while entering, (b) completely inside, (c) while leaving?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Growing, constant, falling.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** anticlockwise. **(b)** none. **(c)** clockwise.

**🔍 Test.** In (a) and (c) the force on the loop must be to the left. Entering: right side, current up, field into the page: $\vec L\times\vec B$ points left. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [M15](./02-solved-numericals.md#m15) · [A15](./02-solved-numericals.md#a15) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P33](./03-practice.md#p33) · [P40](./03-practice.md#p40) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** How large is the voltage of a wire that simply moves?

---

<a id="3-rod-as-a-battery"></a>
## 🤿 3. A moving rod is a battery

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** the force $q\vec v\times\vec B$.<br>
**The next question:** what happens to the charges in a rod that moves?

🎬 The rod carries its charges with it. The field pushes them along the rod.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: A moving rod is a battery">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Motional emf">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Charges move with the rod: force $qvB$ **along** the rod.

**Step 2.** They pile up until the electric field holds them back: $E=vB$, voltage $\mathcal E=Blv$.

**Step 3.** Same result from the flux: area $l\cdot x$ grows with $lv$ each second.

**Step 4.** Replace the rod by a battery with $\mathcal E=Blv$ and its own resistance. Inside, the current runs from $-$ to $+$.

**Step 5.** Only the part of $l$, $v$, $B$ that stand at right angles to each other counts.

**⭐ Result.** $\mathcal E=Blv,\qquad I=\dfrac{Blv}{R+r}$

**📎 Also useful.**

- Then it is Chapter 3. Rod to the right, $B$ into the page: the upper end is $+$.
- Bent wire: the straight line from end to end.
- Aeroplane: $l$ = span, $B$ = vertical part of the field.
- Two rods: two batteries, in a row or against each other.
- Slanted rod: $Blv\sin\theta$.

</details>

> 🟡 **Key idea:** First draw the battery into the picture, with $+$ and $-$. Only then calculate.

> 🟢 **Tip:** Loop that enters a field: only one side is a battery.

> 🔴 **Careful:** Loop completely inside a uniform field: two equal batteries against each other: no current.



### ✋ Your turn

$B=0.5$ T, $l=40$ cm, $v=5$ m/s, $R=0.5\ \Omega$. Voltage and current?

<details><summary>💡 Hint</summary>

$Blv$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf1$ **V**, $\mathbf2$ **A**.

</details>

### 🎓 Exam level

A rod ($l=1$ m, own resistance $2\ \Omega$) moves with $6$ m/s in $B=2$ T on rails. Left end: $6\ \Omega$, right end: $3\ \Omega$. Current in the rod?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Battery with $r=2\ \Omega$, outside two side by side.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\mathcal E=12$ V. Outside $6\parallel3=2\ \Omega$. $I=\dfrac{12}{4}=\mathbf3$ **A** ($1$ A and $2$ A outside).

**🔍 Test.** Outside voltage $6$ V: $\dfrac66+\dfrac63=3$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M2](./02-solved-numericals.md#m2) · [A1](./02-solved-numericals.md#a1) · [A7](./02-solved-numericals.md#a7) · [A12](./02-solved-numericals.md#a12) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P18](./03-practice.md#p18) · [P35](./03-practice.md#p35) · [P43](./03-practice.md#p43) · [JM3](./06-iit-jee.md#jm3) · [JM8](./06-iit-jee.md#jm8) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** What if nothing moves and only the field grows? There is no force on charges at rest …

---

<a id="1-two-reasons-one-law"></a>
## 🤿 4. Two reasons, one law

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** rod: $q\vec v\times\vec B$.<br>
**The next question:** who pushes charges that do not move?

🎬 Left the loop moves. Right nothing moves, but the field grows, and a ring of electric field appears.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Two reasons, one law">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Motion or induced electric field">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **The rod moves:** the magnetic force pushes the charges along the rod.

**Step 2.** **The field changes, nothing moves:** no magnetic force on charges at rest. An **electric** field in rings pushes them.

**Step 3.** Both give exactly $-\dfrac{d\Phi}{dt}$.

**Step 4.** Field growing in a round region (radius $R$): inside $E=\dfrac r2\dfrac{dB}{dt}$, outside $E=\dfrac{R^2}{2r}\dfrac{dB}{dt}$.

**Step 5.** These field lines are closed: here a "potential" makes no sense.

**⭐ Result.** $\oint\vec E\cdot d\vec l=-\dfrac{d\Phi}{dt}$

**📎 Also useful.**

This strange fact led Einstein to the theory of relativity (first lines of his paper of 1905).

- Rod in a growing field: lines from the centre to both ends have no voltage ($\vec E$ stands across them). So the rod has the voltage of the whole **triangle**: $\dfrac12l\thinspace h\dfrac{dB}{dt}$.
- Charged ring in a growing field begins to turn: $\tau=qRE$.
- Both reasons at once: $\dfrac{d\Phi}{dt}=A\dfrac{dB}{dt}+B\dfrac{dA}{dt}$.

</details>

> 🟡 **Key idea:** Moving wire: magnetic force. Growing field: electric rings. One formula for both.

> 🟢 **Tip:** Inside $E$ grows with $r$, outside it falls with $\frac1r$, like the magnetic field of a thick wire.

> 🔴 **Careful:** With both reasons at once, do not forget the second term.



### ✋ Your turn

In a round region ($R=10$ cm) $B$ grows by $0.2$ T each second. $E$ at $r=5$ cm?

<details><summary>💡 Hint</summary>

$\dfrac r2\dfrac{dB}{dt}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{5\times10^{-3}}$ **V/m**.

</details>

### 🎓 Exam level

The same region. (a) $E$ at $r=20$ cm? (b) Voltage in a ring of wire with $r=20$ cm around it? (c) And in a ring beside it?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Flux inside your ring.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{0.01}{0.4}\cdot0.2=\mathbf{5\times10^{-3}}$ **V/m**.

**(b)** $\pi R^2\dfrac{dB}{dt}=\mathbf{6.3}$ **mV**, although there is no $B$ at the wire!

**(c)** $\mathbf0$.

**🔍 Test.** (b) $E\cdot2\pi r=5\times10^{-3}\cdot1.257=6.3$ mV. Right.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [P34](./03-practice.md#p34) · [JM2](./06-iit-jee.md#jm2) · [JA7](./06-iit-jee.md#ja7) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Your lamp shines. Who pays for the energy?

---

<a id="5-does-the-magnetic-force-do-w"></a>
## 🤿 5. Who pays?

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** rod as a battery.<br>
**The next question:** where does the energy come from, and how fast can a rod fall?

🎬 The faster the rod falls, the stronger the brake. In the end both forces are equal.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: The falling rod finds its speed">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Force, power, terminal speed">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The current in the rod feels a force $F=BIl=\dfrac{B^2l^2v}R$, always a brake.

**Step 2.** Power of the hand $Fv=\dfrac{(Blv)^2}R$ = heat in $R$. Every joule is counted.

**Step 3.** The magnetic force itself does **no** work: its part along the rod drives the current, its part against the motion brakes. Together zero. The **hand** delivers.

**Step 4.** Falling rod: $mg=\dfrac{B^2l^2v}R$ gives the greatest speed.

**Step 5.** One push, then free: $v=v_0e^{-t/\tau}$ with $\tau=\dfrac{mR}{B^2l^2}$.

**⭐ Result.** $F=\dfrac{B^2l^2v}R,\qquad v_{\max}=\dfrac{mgR}{B^2l^2}$

**📎 Also useful.**

- Way after one push: $x=\dfrac{mRv_0}{B^2l^2}$ (from momentum: $B l q=mv_0$ and $q=\dfrac{Blx}R$).
- Rod with a **capacitor** instead of $R$: constant acceleration $a=\dfrac F{m+CB^2l^2}$.
- Rod with a **coil** instead of $R$: it swings up and down.

</details>

> 🟡 **Key idea:** Momentum and charge belong together: $m\Delta v=Bl\thinspace q$. No time needed.

> 🟢 **Tip:** Greatest speed: forces equal, acceleration zero.

> 🔴 **Careful:** Constant speed does not mean no force: the hand pulls, the field brakes.



### ✋ Your turn

$m=20$ g, $l=40$ cm, $B=0.5$ T, $R=0.5\ \Omega$. Greatest falling speed?

<details><summary>💡 Hint</summary>

$\dfrac{mgR}{B^2l^2}$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{0.2\cdot0.5}{0.04}=\mathbf{2.5}$ **m/s**.

</details>

### 🎓 Exam level

A rod ($m=0.1$ kg, $l=0.5$ m) on smooth rails ($R=1\ \Omega$, $B=1$ T) gets a push of $4$ m/s. (a) Way until it stops? (b) Whole charge? (c) Heat?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Momentum, then energy.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{mRv_0}{B^2l^2}=\dfrac{0.4}{0.25}=\mathbf{1.6}$ **m**.

**(b)** $\dfrac{mv_0}{Bl}=\mathbf{0.8}$ **C**.

**(c)** $\dfrac12mv_0^2=\mathbf{0.8}$ **J**.

**🔍 Test.** $q=\dfrac{B\cdot l\cdot x}R=0.5\cdot1.6=0.8$ C. Right.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1) · [M11](./02-solved-numericals.md#m11) · [M14](./02-solved-numericals.md#m14) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A13](./02-solved-numericals.md#a13) · [P20](./03-practice.md#p20) · [P41](./03-practice.md#p41) · [JM9](./06-iit-jee.md#jm9) · [JA1](./06-iit-jee.md#ja1) · [JA2](./06-iit-jee.md#ja2) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Pulling rods for ever is boring. Better: turn.

---

<a id="turning"></a>
## 🤿 6. Turning: fans and generators

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** $Blv$ and $\Phi=BA\cos\theta$.<br>
**The next question:** what voltage comes from something that turns?

🎬 Watch: where the blue flux goes through zero, the red voltage is greatest.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Turning makes a sine">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Rotating rod and generator">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Rod turning about its end: the outer part is fast, the inner slow. Mean speed $\dfrac{\omega l}2$.

**Step 2.** So $\mathcal E=\dfrac12B\omega l^2$. Copper disc: the same between centre and edge.

**Step 3.** Wheel with $n$ spokes: $n$ batteries **side by side**: the same voltage.

**Step 4.** Coil in a field: $\Phi=NBA\cos\omega t$, so $\mathcal E=NBA\omega\sin\omega t$.

**Step 5.** Greatest voltage when the flux is **zero** (plane along the field).

**⭐ Result.** $\mathcal E_{\text{rod}}=\dfrac12B\omega l^2,\qquad\mathcal E_0=NBA\omega$

**📎 Also useful.**

- Rod turned about its middle: both ends have the same potential. Centre to end $\dfrac18B\omega l^2$.
- Faster turning: higher voltage **and** higher frequency.
- A motor is a generator, too: its back voltage $\mathcal E$ limits the current: $I=\dfrac{V-\mathcal E}R$. Blocked: full current, it burns.
- Half ring turning about its diameter: $A=\dfrac{\pi r^2}2$.

</details>

> 🟡 **Key idea:** Flux and voltage are a quarter turn apart: one is greatest when the other is zero.

> 🟢 **Tip:** $\omega=2\pi f$: turns per **second**.

> 🔴 **Careful:** Turning rod: the factor $\dfrac12$!



### ✋ Your turn

Rod of $1$ m, $10$ turns per second, $B=0.1$ T. Voltage?

<details><summary>💡 Hint</summary>

$\omega=62.8$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac12\cdot0.1\cdot62.8=\mathbf{3.1}$ **V**.

</details>

### 🎓 Exam level

A coil ($200$ turns, $50\ \mathrm{cm^2}$) turns at $50$ Hz in $0.1$ T, $R=10\ \Omega$. (a) Greatest voltage? (b) Voltage $\dfrac1{600}$ s after the flux was greatest? (c) Mean power?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$NBA\omega$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $200\cdot0.1\cdot0.005\cdot314=\mathbf{31.4}$ **V**.

**(b)** $\omega t=\dfrac\pi6$: $\mathbf{15.7}$ **V**.

**(c)** $\dfrac{31.4^2}{2\cdot10}=\mathbf{49}$ **W**.

**🔍 Test.** A round of $0.02$ s, $\frac1{600}$ s is a twelfth of it: $30^\circ$. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [M4](./02-solved-numericals.md#m4) · [A10](./02-solved-numericals.md#a10) · [P19](./03-practice.md#p19) · [P28](./03-practice.md#p28) · [P36](./03-practice.md#p36) · [JM7](./06-iit-jee.md#jm7) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** A coil also feels its **own** field. What does it do when its current changes?

---

<a id="4-mechanics-and-electricity"></a>
## 🤿 7. Inertia for the current

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** a coil makes a flux through itself.<br>
**The next question:** why does a spark jump when you pull the plug of a motor?

🎬 A heavy cart does not start at once. A current through a coil neither.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: A coil is inertia for the current">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Self-induction">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Own flux $N\Phi=LI$. $L$: inductance, in henry.

**Step 2.** Change of the current: $\mathcal E=-L\dfrac{dI}{dt}$: the coil wants to keep its current.

**Step 3.** Solenoid: $L=\mu_0n^2Al$: **turns squared**.

**Step 4.** Energy $\dfrac12LI^2$. In each cubic metre of field: $\dfrac{B^2}{2\mu_0}$.

**Step 5.** In a row: $L_1+L_2$. Side by side: like resistors (without coupling).

**⭐ Result.** $V=L\dfrac{dI}{dt},\qquad U=\dfrac12LI^2$

**📎 Also useful.**

| Mechanics | Electricity |
|---|---|
| mass $m$ | $L$ |
| speed $v$ | $I$ |
| force $F=m\frac{dv}{dt}$ | $V=L\frac{dI}{dt}$ |
| $\frac12mv^2$ | $\frac12LI^2$ |
| momentum $mv$ | flux $LI$ |
| friction | $R$ |

An inductor is inertia for the current.

<a id="6-how-strong-is-a-magnetic-sto"></a>

**How strong is a magnetic store?**

| Field | Energy in $1$ litre |
|---|---|
| $1$ T | $400$ J |
| $3\times10^6$ V/m (air breaks down) | $0.04$ J |

That is why motors use magnetic and not electric fields.

</details>

> 🟡 **Key idea:** The current in a coil never jumps. The voltage may.

> 🟢 **Tip:** Constant current: no voltage at a coil, however large the current is.

> 🔴 **Careful:** Twice the turns on the same length: $L$ becomes **four** times.



### ✋ Your turn

The current in $0.5$ H falls from $4$ A to $0$ in $10$ ms. Voltage?

<details><summary>💡 Hint</summary>

$L\dfrac{\Delta I}{\Delta t}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{200}$ **V**: there is the spark.

</details>

### 🎓 Exam level

A solenoid: $1000$ turns per metre, $10\ \mathrm{cm^2}$, $50$ cm long, $4$ A. (a) $L$? (b) Energy? (c) The same wire, pulled apart to twice the length: $L$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\mu_0n^2Al$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $4\pi\times10^{-7}\cdot10^6\cdot10^{-3}\cdot0.5=\mathbf{0.63}$ **mH**.

**(b)** $\dfrac12\cdot6.3\times10^{-4}\cdot16=\mathbf{5}$ **mJ**.

**(c)** $n$ halved, $l$ doubled: $\dfrac14\cdot2$: $\mathbf{0.31}$ **mH**.

**🔍 Test.** (b) $\dfrac{B^2}{2\mu_0}=10$ J/m³ with $B=5$ mT, volume $5\times10^{-4}$ m³: $5$ mJ. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [B12](./02-solved-numericals.md#b12) · [M5](./02-solved-numericals.md#m5) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [A9](./02-solved-numericals.md#a9) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P30](./03-practice.md#p30) · [P39](./03-practice.md#p39) · [P42](./03-practice.md#p42) · [P45](./03-practice.md#p45) · [JM5](./06-iit-jee.md#jm5) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** How long does the current need? And can one coil talk to another?

---

<a id="time-and-two-coils"></a>
## 🤿 8. Time, and two coils

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $V=L\dfrac{dI}{dt}$.<br>
**The next question:** how fast does the current grow, and how does a neighbour feel it?

🎬 Red: the current grows to its final value. Blue: the voltage at the coil dies away.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Current through a coil after switching">

<img src="./assets/deep/depth8.webp" width="600" alt="8. LR circuit and mutual inductance">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Battery, $R$ and $L$: $I=\dfrac VR\left(1-e^{-t/\tau}\right)$ with $\tau=\dfrac LR$.

**Step 2.** First moment: coil = **open** switch. Long after: coil = **plain wire**.

**Step 3.** Battery replaced by a wire: $I=I_0e^{-t/\tau}$. Heat $=\dfrac12LI_0^2$.

**Step 4.** **Two coils:** $N_2\Phi_2=MI_1$, $\mathcal E_2=-M\dfrac{dI_1}{dt}$. $M$ is the same both ways.

**Step 5.** Coupling: $M=k\sqrt{L_1L_2}$. In a row: $L_1+L_2\pm2M$.

**⭐ Result.** $\tau=\dfrac LR,\qquad\mathcal E_2=-M\dfrac{dI_1}{dt}$

**📎 Also useful.**

- Short coil ($N_2$) on a long solenoid: $M=\mu_0n_1N_2A_1$.
- Small ring in the centre of a large one: $M=\dfrac{\mu_0\pi r^2}{2R}$. Take the **easy** field (of the large one).
- Energy is stored fastest when $I=\dfrac12I_0$, at $t=\tau\ln2$.
- After $1,2,3\ \tau$: $63$, $86$, $95\ \%$.
- Two ideal coils side by side share the current like $\dfrac1L$.

</details>

> 🟡 **Key idea:** Three pictures: first moment, in between, long after. Most questions ask for the first and the last.

> 🟢 **Tip:** $M$: choose the coil whose field is easy, and take the flux through the other.

> 🔴 **Careful:** Long after: wire, but with the energy $\frac12LI^2$ in it.



### ✋ Your turn

$L=2$ H, $R=10\ \Omega$, $20$ V. Final current, $\tau$, current after $\tau$?

<details><summary>💡 Hint</summary>

$\dfrac LR$.

</details>

<details><summary>✅ Answer</summary>

$2$ A, $\mathbf{0.2}$ **s**, $0.63\cdot2=\mathbf{1.26}$ **A**.

</details>

### 🎓 Exam level

The same circuit. (a) $\dfrac{dI}{dt}$ in the first moment? (b) Voltage at the coil when $I=1$ A? (c) Power that flows into the field at this moment?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Kirchhoff: $V=IR+V_L$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac VL=\mathbf{10}$ **A/s**.

**(b)** $20-10=\mathbf{10}$ **V**.

**(c)** $V_LI=\mathbf{10}$ **W**.

**🔍 Test.** It is the fastest storing ($I=\frac12I_0$): $\dfrac{V^2}{4R}=10$ W. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B13](./02-solved-numericals.md#b13) · [M7](./02-solved-numericals.md#m7) · [M10](./02-solved-numericals.md#m10) · [M13](./02-solved-numericals.md#m13) · [A8](./02-solved-numericals.md#a8) · [A11](./02-solved-numericals.md#a11) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P22](./03-practice.md#p22) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P32](./03-practice.md#p32) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [P44](./03-practice.md#p44) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** All this works around you every day.

---

<a id="7-around-us"></a>
## 🤿 9. Around us

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** Lenz: always a brake.<br>
**The next question:** why does a magnet fall slowly through a copper pipe, although copper is not magnetic?

🎬 The stone is through at once. The magnet sinks slowly: currents in rings hold it back.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Stone and magnet in a copper pipe">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Eddy currents">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Eddy currents:** changing flux in a thick piece of metal drives currents in rings.

**Step 2.** **Induction stove:** $20$ to $100$ kHz field, eddy currents in the pot, the plate itself stays nearly cold.

**Step 3.** **Drop tower:** copper fins fall between magnets. Works without power, never fails, but holds nothing at rest.

**Step 4.** **Card and phone:** a coil in the reader feeds a coil in the card.

**Step 5.** **Spark in a car:** the current in a coil is cut off, $\dfrac{dI}{dt}$ is huge, $20{,}000$ V.

**⭐ Result.** brake $\propto$ speed: no speed, no brake

**📎 Also useful.**

- **Metal detector and traffic loop:** metal changes the inductance of a coil in the ground.
- **Transformer cores** are made of thin sheets with varnish between them: the rings stay small, the loss small. Loss $\propto$ (thickness)$^2$.
- Slits in the plate: weak brake.

</details>

> 🟡 **Key idea:** Eddy currents are the same law without wires: the metal finds its own loops.

> 🔵 **Note:** Falling magnet in a pipe: at its steady speed all the lost height energy becomes heat in the copper.



### ✋ Your turn

A magnet of $50$ g falls with a steady $10$ cm/s in a copper pipe. Heat each second?

<details><summary>💡 Hint</summary>

$mgv$.

</details>

<details><summary>✅ Answer</summary>

$0.5\cdot0.1=\mathbf{0.05}$ **W**.

</details>

### 🎓 Exam level

An eddy brake slows a cabin: $F=kv$, $m=1000$ kg, $k=2000$ kg/s. (a) Steady falling speed? (b) On a flat track: after which time is the speed halved?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$mg=kv$; $v=v_0e^{-kt/m}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{10000}{2000}=\mathbf5$ **m/s**.

**(b)** $\dfrac mk\ln2=0.5\cdot0.69=\mathbf{0.35}$ **s**.

**🔍 Test.** It never stops completely: for the last bit you need a normal brake. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Change makes voltage | 1, 3, 4, 6 | Moving, turning or growing: always $-\frac{d\Phi}{dt}$. |
| Nature brakes | 2, 5, 9 | The current works against the change; somebody must pay. |
| Coils are lazy | 7, 8 | They keep their current and store energy in their field. |

### 🏁 The last dive

A rod ($0.5$ m) slides with $6$ m/s on rails, $B=0.8$ T at a right angle. The circuit has $R=1.2\ \Omega$. (a) Voltage and current? (b) Force of the hand? (c) Power? (d) Charge while the rod moves $30$ cm? (e) Now a coil of $0.6$ H is put in a row with $R$. Current in the first moment, after $0.5$ s and much later? (f) Energy in the coil at the end?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Rod = battery (depth 3).
2. Brake (depth 5).
3. Energy (depth 5).
4. $\dfrac{\Delta\Phi}R$ (depth 1).
5. $\tau=\dfrac LR$ (depth 8).
6. $\dfrac12LI^2$ (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $0.8\cdot0.5\cdot6=\mathbf{2.4}$ **V**, $\mathbf2$ **A**.

**(b)** $BIl=\mathbf{0.8}$ **N**.

**(c)** $0.8\cdot6=\mathbf{4.8}$ **W**.

**(d)** $\dfrac{0.8\cdot0.5\cdot0.3}{1.2}=\mathbf{0.1}$ **C**.

**(e)** $0$; $\tau=0.5$ s: $0.63\cdot2=\mathbf{1.26}$ **A**; $\mathbf2$ **A**.

**(f)** $\dfrac12\cdot0.6\cdot4=\mathbf{1.2}$ **J**.

**🔍 Does it make sense?** (c) $I^2R=4\cdot1.2=4.8$ W ✓. (d) $30$ cm take $0.05$ s, $2$ A $\cdot0.05$ s $=0.1$ C ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The roller coaster without brakes](https://namansinghpatel.github.io/JEE-Forge/play/induction.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Change.** What exactly changes: $B$, $A$ or $\theta$?
- **Brake.** Does your current slow the motion down? It must.
- **Energy.** Power of the hand = heat + growing field energy?
- **Coil.** Current before and after switching: the same?
- **Size.** $Blv$ in normal life: millivolts to volts.

</details>

> 🟢 **Tip:** Net charge, way until stop, whole heat: do not calculate with time. Use $\Delta\Phi$, momentum and energy.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $\theta$ from the normal.
> - [ ] Against the **change**, not against the flux.
> - [ ] Loop completely inside a uniform field: no emf when it moves.
> - [ ] $N$ turns: $N\Phi$.
> - [ ] Turned by $180°$: $\Delta\Phi=2BA$.
> - [ ] Turning rod: $\frac12$.
> - [ ] Inductor after a long time: wire, but with energy.
> - [ ] Two coils: sign of $M$ from the direction of winding.
> - [ ] Rod with a resistance of its own: add it to $R$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
