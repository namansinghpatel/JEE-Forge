# Electromagnetic Induction — Learn It Step by Step

> **Start here if the chapter is new for you.** From a magnet that moves near a wire to power stations, sparks and falling rods.
> You need only: the field of a coil and the force $BIl$ (Chapter 4), Ohm's law, and the derivative as "how fast something changes".
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Counting lines](#l1)
2. [A change makes a voltage](#l2)
3. [Against the change](#l3) 🎬
4. [A wire that flies](#l4) 🎬
5. [On rails](#l5) 🎬
6. [Turning rods and discs](#l6)
7. [The generator](#l7) 🎬
8. [Currents in a block of metal](#l8) 🎬
9. [A coil does not like changes](#l9)
10. [Two coils](#l10)
11. [The current needs time](#l11) 🎬
12. [Electric field without charges](#l12) 🎬
13. [Free rods, and currents that cannot jump](#l13) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Counting lines

![1. Counting lines](./assets/learn/l1.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Hold a ring in the rain. Flat: much rain goes through. Upright: none. Slanted: something in between. Magnetic lines through a loop are counted in the same way.


**🤔 Think**

1. More field, more lines: $\Phi\propto B$.
2. Larger loop, more lines: $\Phi\propto A$.
3. Slanted by $\theta$: the loop looks smaller, $A\cos\theta$.
4. $\theta$ is measured from the **normal** (a stick that stands upright on the loop).
5. Lines the other way count minus.

**⭐ Result**

$$\boxed{\Phi=BA\cos\theta=\vec B\cdot\vec A}$$

**🔍 Test it**

$\theta=0$: $BA$, all. $\theta=90°$: $0$. Correct.

**⚠️ A common wrong idea**

"The plane makes $30°$ with the field, so $\cos30°$." Then the normal makes $60°$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can the flux through a loop be zero although the field is strong?

*Answer:* Yes. The loop stands along the field, or as many lines go in as come out.

**Step 1 (easy).** $B=0.3$ T, $A=0.2\ \mathrm{m^2}$, normal along $\vec B$. Flux?

*Answer:* $\mathbf{0.06}$ Wb.

**Step 2 (medium).** The plane of this loop makes $30°$ with $\vec B$. Flux?

*Answer:* Normal at $60°$: $\mathbf{0.03}$ Wb.

**Step 3 (hard).** $\vec B=(0.2\hat i+0.5\hat k)$ T, a loop of $0.4\ \mathrm{m^2}$ in the $xy$ plane. Flux?

*Answer:* Normal $\hat k$: $0.5\cdot0.4=\mathbf{0.2}$ **Wb**.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--flux) · [P1](./03-practice.md#p1--flux-zero) · [P2](./03-practice.md#p2--weber)

---

<a id="l2"></a>
## 2. A change makes a voltage

![2. A change makes a voltage](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Faraday tried for years: a strong magnet beside a wire, no current. Then he pulled the magnet away, and the needle moved. Not the magnet makes the current. The **change** does.


**🤔 Think**

1. Fast change, large voltage: $\mathcal E=\frac{d\Phi}{dt}$: the **slope** of the $\Phi$ graph.
2. Each turn gets the same. $N$ turns in series: $N$ times.
3. Three ways to change: $B$, $A$, or $\theta$.
4. The current is only the consequence: $I=\frac{\mathcal E}R$.
5. Charge that flows: $q=\int I\thinspace dt=\frac1R\int\mathcal E\thinspace dt=\frac{N\Delta\Phi}R$. The time is gone!

**⭐ Result**

$$\boxed{\mathcal E=-N\frac{d\Phi}{dt}\qquad q=\frac{N\Delta\Phi}R}$$

**🔍 Test it**

$\mathrm{\frac{T\thinspace m^2}s=\frac{N}{A\thinspace m}\cdot\frac{m^2}s=\frac J{A\thinspace s}=V}$. Correct.

**⚠️ A common wrong idea**

"Largest flux, largest voltage." At the top of the flux curve the slope is zero, and so is the voltage.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You turn a coil once slowly, once quickly by $90°$. What is equal, what not?

*Answer:* Equal: the charge. Not equal: voltage, current, heat.

**Step 1 (easy).** $\Phi$ falls from $8$ mWb to $2$ mWb in $0.01$ s, $N=20$. Average emf?

*Answer:* $20\cdot0.6=\mathbf{12}$ V.

**Step 2 (medium).** $\Phi=t^3-3t^2$ (mWb). When is the emf zero (after the start)?

*Answer:* $3t^2-6t=0$: $\mathbf{t=2}$ **s**.

**Step 3 (hard).** A coil ($N=200$, $A=5\ \mathrm{cm^2}$, $R=40\ \Omega$) is pulled out of a magnet. $5$ mC flow. $B$?

*Answer:* $B=\frac{qR}{NA}=\frac{0.2}{0.1}=\mathbf{2}$ **T**.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--growing-field) · [B3](./02-solved-numericals.md#b3--flux-as-a-function) · [B15](./02-solved-numericals.md#b15--charge) · [M3](./02-solved-numericals.md#m3--turned-over) · [M12](./02-solved-numericals.md#m12--read-the-graph) · [P3](./03-practice.md#p3--field-off) · [P13](./03-practice.md#p13--at-rest) · [P16](./03-practice.md#p16--derivative) · [P17](./03-practice.md#p17--quarter-turn) · [P21](./03-practice.md#p21--how-much-charge)

---

<a id="l3"></a>
## 3. Against the change

![3. Against the change](./assets/learn/l3.webp)

🎬 **Moving picture.** Comes: pushed back. Goes: held back. The loop never wants a change.

![Moving picture: lenz](./assets/anim/lenz.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A stubborn person: you push him in, he pushes you out. You want to go, he holds you. A loop is like that.


**🤔 Think**

1. Which way do the lines go through the loop? Do they become more or fewer?
2. More: the loop makes own lines **against** them. Fewer: own lines **along** them.
3. Right hand: thumb along the own lines, fingers show the current.
4. Why so? If the loop helped, the magnet would be pulled in, faster, more current, more pull: energy from nothing.
5. So whoever moves the magnet must do work. That becomes the electric energy.

**⭐ Result**

$$\boxed{\text{induced current}\ \rightarrow\ \text{against the change of flux}}$$

**🔍 Test it**

N pole comes: loop shows N: pushes away. You need force. Energy is right. Correct.

**⚠️ A common wrong idea**

"The induced field is always against the outer field." When the outer field **falls**, it helps.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A magnet falls through a horizontal ring. Is its acceleration above and below the ring more or less than $g$?

*Answer:* Both times less. Above it is pushed back, below held back.

**Step 1 (easy).** $\vec B$ into the page grows. Sense of the current in a loop on the page?

*Answer:* Own lines out of the page: **against the clock**.

**Step 2 (medium).** $\vec B$ out of the page falls. Sense?

*Answer:* Own lines out of the page: **against the clock**.

**Step 3 (hard).** Two rings lie side by side on a table. In the left one the current (with the clock) grows. Sense in the right one?

*Answer:* Outside the left ring its lines come **out** of the table and grow. So the right ring makes lines into the table: **with the clock**.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--north-pole-comes) · [P12](./03-practice.md#p12--south-pole-leaves)

---

<a id="l4"></a>
## 4. A wire that flies

![4. A wire that flies](./assets/learn/l4.webp)

🎬 **Moving picture.** Only while the loop enters or leaves the field is there an emf.

![Moving picture: loopin](./assets/anim/loopin.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Move a rod through a field. The electrons in it fly along, so they feel the sideways push of Chapter 4. They gather at one end. The rod has become a battery!


**🤔 Think**

1. Force on a charge: $qvB$, along the rod.
2. Work from end to end: $qvB\cdot l$. For each unit of charge: $\mathcal E=Blv$.
3. Or with flux: in the time $dt$ the rod sweeps $l\thinspace v\thinspace dt$ more area: $\frac{d\Phi}{dt}=Blv$. The same!
4. Only the length **across** the motion counts. Bent wire: straight line between the ends.
5. $+$ end: where $\vec v\times\vec B$ points.
6. A whole loop inside a uniform field: front and back side are two equal batteries against each other: nothing.

**⭐ Result**

$$\boxed{\mathcal E=Blv\qquad(\vec B\perp\vec l\perp\vec v)}$$

**🔍 Test it**

$\mathrm{T\cdot m\cdot\frac ms=\frac{Wb}s=V}$. Correct.

**⚠️ A common wrong idea**

Drawing the plus end by the motion of the electrons. They go to the **minus** end.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** An iron rod falls, lying east–west. Is there an emf from the Earth's field?

*Answer:* Yes: $\vec v$ down, $B_H$ to the north, rod east–west: all at right angles.

**Step 1 (easy).** $B=0.5$ T, $l=0.4$ m, $v=3$ m/s. Emf?

*Answer:* $\mathbf{0.6}$ V.

**Step 2 (medium).** An L-shaped wire (sides $3$ cm and $4$ cm) moves at right angles to the line between its ends, $v=2$ m/s, $B=1$ T across. Emf between the ends?

*Answer:* Straight line $5$ cm: $\mathbf{0.10}$ **V**.

**Step 3 (hard).** A square loop of side $a$ enters a field $B$ with $v$ along its **diagonal**. Greatest emf?

*Answer:* Greatest width across the motion: the diagonal: $\mathbf{\sqrt2Bav}$.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--moving-rod) · [B6](./02-solved-numericals.md#b6--aeroplane) · [M2](./02-solved-numericals.md#m2--loop-leaves-the-field) · [P4](./03-practice.md#p4--small-rod) · [P5](./03-practice.md#p5--which-end) · [P18](./03-practice.md#p18--slanted-rod) · [P35](./03-practice.md#p35--half-ring) · [P42](./03-practice.md#p42--away-from-a-wire)

---

<a id="l5"></a>
## 5. On rails

![5. On rails](./assets/learn/l5.webp)

🎬 **Moving picture.** Pulled with constant speed. The field brakes, the hand must keep on pulling.

![Moving picture: rail](./assets/anim/rail.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Close the circuit with rails and a lamp. The lamp shines, and suddenly the rod is hard to pull, as if in honey. That is a power station.


**🤔 Think**

1. Battery $Blv$, so $I=\frac{Blv}R$.
2. A current in a field feels a force: $F=BIl$. By Lenz: against the motion.
3. Put in: $F=\frac{B^2l^2v}R$: grows with $v$, like honey.
4. Your power: $Fv=\frac{B^2l^2v^2}R$. Heat in the lamp: $I^2R=\frac{B^2l^2v^2}R$. Equal!
5. Two rods or a rod with own resistance: draw the batteries and do Chapter 3.

**⭐ Result**

$$\boxed{I=\frac{Blv}R\qquad F=\frac{B^2l^2v}R\qquad Fv=I^2R}$$

**🔍 Test it**

$R=\infty$ (circuit open): $F=0$. No current, no brake. Correct.

**⚠️ A common wrong idea**

"Constant speed, so no force is needed." The hand works against the magnetic brake.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $v$ is doubled. What happens to $\mathcal E$, $I$, $F$, $P$?

*Answer:* $\times2$, $\times2$, $\times2$, $\times4$.

**Step 1 (easy).** $B=1$ T, $l=0.5$ m, $v=4$ m/s, $R=2\ \Omega$. Current and force?

*Answer:* $\mathbf{1}$ A, $\mathbf{0.5}$ N.

**Step 2 (medium).** The rod itself has $0.5\ \Omega$ and lies on rails with $R_1=3\ \Omega$ at the left end and $R_2=6\ \Omega$ at the right end. $Blv=2.5$ V. Current in the rod?

*Answer:* $R_1\parallel R_2=2\ \Omega$: $\frac{2.5}{2.5}=\mathbf1$ **A**.

**Step 3 (hard).** Two rods on the same rails move in the **same** direction with $5$ and $3$ m/s, $Bl=0.2$ T m, $R=0.1\ \Omega$. Current?

*Answer:* Difference: $\frac{0.2\cdot2}{0.1}=\mathbf4$ **A**.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1--pulled-rod) · [M11](./02-solved-numericals.md#m11--pull-a-loop-out) · [P20](./03-practice.md#p20--force) · [P43](./03-practice.md#p43--two-moving-rods)

---

<a id="l6"></a>
## 6. Turning rods and discs

![6. Turning rods and discs](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A propeller in the field of the Earth: the tip flies fast, the middle hardly. Every bit of the blade is a small battery, but not equally strong.


**🤔 Think**

1. At the distance $r$ the speed is $\omega r$. Small piece: $d\mathcal E=B\thinspace \omega r\thinspace dr$.
2. Sum: $\int_0^lB\omega r\thinspace dr=\frac12B\omega l^2$.
3. Or: the average speed is $\frac{\omega l}2$: $\mathcal E=Bl\cdot\frac{\omega l}2$. The same.
4. Or with area: in one turn $\pi l^2$, in $\frac{2\pi}\omega$. Again the same.
5. Disc: thousands of rods **in parallel**: same emf.
6. Axis in the middle: two rods against each other: between the ends $0$.

**⭐ Result**

$$\boxed{\mathcal E=\tfrac12B\omega l^2}$$

**🔍 Test it**

Longer blade: more speed **and** more length: $l^2$. Correct.

**⚠️ A common wrong idea**

"A disc in a uniform field: the flux does not change, so no emf." The metal moves: the force $q\vec v\times\vec B$ is there. (Faraday's own dynamo!)

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A wheel has $10$ metal spokes instead of $5$. Emf between axis and rim?

*Answer:* The same: they are in parallel.

**Step 1 (easy).** $l=0.2$ m, $\omega=100$ rad/s, $B=0.5$ T. Emf?

*Answer:* $\mathbf{1.0}$ V.

**Step 2 (medium).** A rod turns about a point at $\frac l4$ from one end. Emf between its ends?

*Answer:* $\frac12B\omega\left(\frac{9l^2}{16}-\frac{l^2}{16}\right)=\mathbf{\frac14B\omega l^2}$.

**Step 3 (hard).** A disc ($r=10$ cm, $B=1$ T) gives $1$ V. Turns per second?

*Answer:* $\omega=\frac2{0.01}=200$: $\mathbf{32}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--turning-rod) · [M4](./02-solved-numericals.md#m4--copper-disc) · [A10](./02-solved-numericals.md#a10--turning-rod-on-a-ring) · [A12](./02-solved-numericals.md#a12--half-a-disc-of-wire) · [P19](./03-practice.md#p19--blade-of-a-fan) · [P36](./03-practice.md#p36--turned-in-the-middle)

---

<a id="l7"></a>
## 7. The generator

![7. The generator](./assets/learn/l7.webp)

🎬 **Moving picture.** The red curve is the slope of the blue one, turned round.

![Moving picture: gen](./assets/anim/gen.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Turn a loop in a field: the lines through it become fewer, zero, they come from behind, zero again... The voltage goes up and down with it. All our mains voltage is made in this way.


**🤔 Think**

1. $\theta=\omega t$: $\Phi=BA\cos\omega t$.
2. Slope with minus: $\mathcal E=NBA\omega\sin\omega t$.
3. Coil across the field: flux greatest, but it just does not change: $\mathcal E=0$.
4. Coil along the field: its wires cut the lines head-on: $\mathcal E$ greatest.
5. With a current the coil is a magnet in a field: torque against the turning. The turbine must work: $\tau\omega=\mathcal EI$.

**⭐ Result**

$$\boxed{\mathcal E=\mathcal E_0\sin\omega t\qquad\mathcal E_0=NBA\omega}$$

**🔍 Test it**

Double speed: slope twice as steep: $\mathcal E_0$ double. Correct.

**⚠️ A common wrong idea**

"No current is taken, but the generator still costs the same work." Without current there is no magnetic torque.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What changes if the coil turns half as fast?

*Answer:* Greatest emf half **and** frequency half.

**Step 1 (easy).** $N=100$, $B=0.2$ T, $A=0.02\ \mathrm{m^2}$, $\omega=50$ rad/s. Greatest emf?

*Answer:* $\mathbf{20}$ V.

**Step 2 (medium).** The same coil, $30°$ after the position of zero emf?

*Answer:* $20\sin30°=\mathbf{10}$ **V**.

**Step 3 (hard).** Average emf of this coil during the quarter turn from "across" to "along"?

*Answer:* $\frac{NBA}{T/4}=\frac{0.4}{0.0314}=12.7$ V $=\mathbf{\frac2\pi\mathcal E_0}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--generator) · [M14](./02-solved-numericals.md#m14--what-the-generator-costs) · [P14](./03-practice.md#p14--faster) · [P28](./03-practice.md#p28--motor) · [P29](./03-practice.md#p29--flux-at-the-top) · [P44](./03-practice.md#p44--half-of-the-greatest)

---

<a id="l8"></a>
## 8. Currents in a block of metal

![8. Currents in a block of metal](./assets/learn/l8.webp)

🎬 **Moving picture.** The copper is not magnetic. Its currents hold the magnet.

![Moving picture: tube](./assets/anim/tube.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Drop a magnet through a copper pipe. It floats down like a feather! Copper does not attract magnets. What holds it?


**🤔 Think**

1. The falling magnet changes the flux in every ring of the pipe.
2. In each ring runs a current, by Lenz against the change.
3. Rings below push it up, rings above pull it up.
4. Faster fall, stronger currents, stronger brake. Soon brake = weight: constant speed.
5. The lost height becomes heat in the copper.
6. In cores this heat is a nuisance: cut the ways with thin insulated sheets.

**⭐ Result**

$$\boxed{\text{eddy currents: brake and heat. Sheets make them small}}$$

**🔍 Test it**

Slit along the whole pipe: big rings are cut: it falls much faster. Correct.

**⚠️ A common wrong idea**

"An eddy brake can hold a lift in its place." At rest nothing changes: no current, no force.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does an induction stove not heat a glass pot?

*Answer:* Glass does not conduct: no eddy currents.

**Step 1 (easy).** A copper plate swings like a pendulum through a field and stops soon. One with slots like a comb swings longer. Why?

*Answer:* The slots cut the wide ways: **smaller eddy currents**.

**Step 2 (medium).** A magnet of $20$ g falls evenly with $0.1$ m/s in a pipe. Heating power?

*Answer:* $mgv=0.2\cdot0.1=\mathbf{0.02}$ **W**.

**Step 3 (hard).** Sheets half as thick: the eddy loss goes with (thickness)². What is left?

*Answer:* $\mathbf{\frac14}$.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--thin-sheets) · [P15](./03-practice.md#p15--tubes) · [A15](./02-solved-numericals.md#a15--falling-magnets)

---

<a id="l9"></a>
## 9. A coil does not like changes

![9. A coil does not like changes](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A heavy wagon: hard to start, hard to stop. A coil is a heavy wagon for the current: its own field goes through its own turns.


**🤔 Think**

1. Own current makes own flux: $N\Phi\propto I$. Write $N\Phi=LI$.
2. Current changes, flux changes, emf against it: $\mathcal E=-L\frac{dI}{dt}$.
3. Solenoid: $B=\mu_0\frac NlI$, $N\Phi=NBA$: $L=\frac{\mu_0N^2A}l$. One $N$ for the field, one for collecting.
4. To push the current up you work against the emf: $dU=L\frac{dI}{dt}\cdot I\thinspace dt=LI\thinspace dI$. Sum: $\frac12LI^2$.
5. Where is it? In the field. Divide by the volume $Al$: $\frac{B^2}{2\mu_0}$.

**⭐ Result**

$$\boxed{L=\frac{\mu_0N^2A}l\qquad\mathcal E=-L\frac{dI}{dt}\qquad U=\tfrac12LI^2\qquad u=\frac{B^2}{2\mu_0}}$$

**🔍 Test it**

$\frac12LI^2$ looks like $\frac12mv^2$: inertia. Correct.

**⚠️ A common wrong idea**

"A coil stores energy only while the current changes" (coaching notes). While the current is steady the energy is **there**, it only does not grow.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does it spark when you pull the plug of a big coil?

*Answer:* The current must stop at once: $\frac{dI}{dt}$ and the voltage become huge.

**Step 1 (easy).** $L=2$ H, the current falls from $3$ A to $1$ A in $0.1$ s. Emf?

*Answer:* $\mathbf{40}$ V.

**Step 2 (medium).** A solenoid is stretched to twice its length (same $N$, $A$). $L$?

*Answer:* **Half.**

**Step 3 (hard).** A coil is wound on a tube. A second one has the same tube and the same turns per metre, but **twice** as much wire. Its $L$?

*Answer:* $N$ double, $l$ double: $\frac{4}{2}$: $\mathbf2$ **times**.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--self-induction) · [B10](./02-solved-numericals.md#b10--energy-in-a-coil) · [B12](./02-solved-numericals.md#b12--solenoid) · [M8](./02-solved-numericals.md#m8--energy-of-two-fields) · [M9](./02-solved-numericals.md#m9--joined-inductors) · [M15](./02-solved-numericals.md#m15--switched-off) · [P6](./03-practice.md#p6--find-l) · [P7](./03-practice.md#p7--stored) · [P10](./03-practice.md#p10--twice-the-turns) · [P11](./03-practice.md#p11--steady) · [P23](./03-practice.md#p23--parallel) · [P24](./03-practice.md#p24--toroid) · [P25](./03-practice.md#p25--density) · [P45](./03-practice.md#p45--volume)

---

<a id="l10"></a>
## 10. Two coils

![10. Two coils](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Put an electric toothbrush on its holder: it charges, with no metal contact. One coil in the holder, one in the brush.


**🤔 Think**

1. Coil 1 makes flux through coil 2: $N_2\Phi_2=MI_1$.
2. $I_1$ changes: $\mathcal E_2=-M\frac{dI_1}{dt}$.
3. $M_{12}=M_{21}$, always. So let the coil carry the current whose field is **easy**.
4. All lines shared: $M=\sqrt{L_1L_2}$. Only a part: $M=k\sqrt{L_1L_2}$.
5. In series: own fluxes plus those of the neighbour, twice: $L_1+L_2\pm2M$.

**⭐ Result**

$$\boxed{N_2\Phi_2=MI_1\qquad M=k\sqrt{L_1L_2}\qquad L=L_1+L_2\pm2M}$$

**🔍 Test it**

Two equal coils on the same place, same sense: $L+L+2L=4L$: like twice as many turns. Correct.

**⚠️ A common wrong idea**

Taking the area of the larger coil around a solenoid. Outside the solenoid there is no field: only the **solenoid's** area counts.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How must two coils stand so that $M=0$?

*Answer:* Axes at right angles, one in the middle plane of the other: no line of one goes through the other.

**Step 1 (easy).** $I_1$ falls from $4$ A to $0$ in $0.02$ s, $M=0.1$ H. Emf in coil 2?

*Answer:* $\mathbf{20}$ V.

**Step 2 (medium).** $L_1=L_2=5$ mH, in series with the same sense: $16$ mH. $k$?

*Answer:* $2M=6$: $M=3$: $k=\mathbf{0.6}$.

**Step 3 (hard).** A small square loop (side $a$) in the centre of a large one (side $b$). $M$?

*Answer:* Large one: $B=\frac{2\sqrt2\mu_0I}{\pi b}$ (Chapter 4): $M=\mathbf{\frac{2\sqrt2\mu_0a^2}{\pi b}}$.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--two-coils) · [A11](./02-solved-numericals.md#a11--small-loop-in-a-large-one) · [M5](./02-solved-numericals.md#m5--loop-in-a-solenoid) · [M6](./02-solved-numericals.md#m6--frame-beside-a-wire) · [M10](./02-solved-numericals.md#m10--find-m) · [P8](./03-practice.md#p8--neighbour) · [P26](./03-practice.md#p26--coil-on-a-solenoid) · [P27](./03-practice.md#p27--coupling)

---

<a id="l11"></a>
## 11. The current needs time

![11. The current needs time](./assets/learn/l11.webp)

🎬 **Moving picture.** First the coil takes the whole voltage, at the end nothing.

![Moving picture: grow](./assets/anim/grow.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Switch on a lamp with a big coil in series: it gets bright slowly. The current cannot jump.


**🤔 Think**

1. $V=IR+L\frac{dI}{dt}$. At the start $I=0$: the whole voltage at the coil: $\frac{dI}{dt}=\frac VL$.
2. At the end $\frac{dI}{dt}=0$: $I=\frac VR$: the coil is a wire.
3. Between: what is missing to the end value dies out as $e^{-t/\tau}$, $\tau=\frac LR$.
4. Off (with a closed way): $I_0e^{-t/\tau}$.
5. Questions "at once" and "after long": replace the coil by a **gap** or a **wire**. No exponential needed.
6. At the moment of switching the current in the coil goes on **as it was**.

**⭐ Result**

$$\boxed{I=\frac VR\left(1-e^{-t/\tau}\right)\qquad\tau=\frac LR}$$

**🔍 Test it**

$\mathrm{\frac H\Omega}=\mathrm{\frac{V\thinspace s/A}{V/A}=s}$. Correct.

**⚠️ A common wrong idea**

"After $\tau$ it is finished." Only $63\%$. After $5\tau$ more than $99\%$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Large $R$: is the final current reached earlier or later?

*Answer:* Earlier ($\tau$ small), but it is smaller.

**Step 1 (easy).** $L=0.5$ H, $R=10\ \Omega$, $V=5$ V. $\tau$, final current, first $\frac{dI}{dt}$?

*Answer:* $\mathbf{50}$ ms, $\mathbf{0.5}$ A, $\mathbf{10}$ A/s.

**Step 2 (medium).** After which time are $90\%$ reached?

*Answer:* $\tau\ln10=\mathbf{2.3\tau}$.

**Step 3 (hard).** A coil ($L$, no resistance) and $R_2$ in parallel, before them $R_1$, battery $V$, closed for long. Now the battery is cut off. Voltage at $R_2$ at once?

*Answer:* The coil keeps $I=\frac V{R_1}$, and drives it through $R_2$: $\mathbf{\frac{VR_2}{R_1}}$. It can be larger than $V$!

</details>

🎯 **More of this kind:** [A8](./02-solved-numericals.md#a8--fastest-storing) · [A13](./02-solved-numericals.md#a13--shared-heat) · [B13](./02-solved-numericals.md#b13--time-constant) · [M7](./02-solved-numericals.md#m7--half-the-current) · [M13](./02-solved-numericals.md#m13--first-and-last-moment) · [P9](./03-practice.md#p9--tau) · [P22](./03-practice.md#p22--after-two-tau) · [P30](./03-practice.md#p30--half-the-energy) · [P38](./03-practice.md#p38--how-fast) · [P39](./03-practice.md#p39--a-quarter-of-the-energy)

---

<a id="l12"></a>
## 12. Electric field without charges

![12. Electric field without charges](./assets/learn/l12.webp)

🎬 **Moving picture.** B grows in the grey area. E runs around it, also outside.

![Moving picture: ering](./assets/anim/ering.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A loop at rest, a field that grows. Who pushes the electrons? Not the magnetic force: they are at rest. There must be an electric field, one that runs in **circles**.


**🤔 Think**

1. Emf around a ring = push once around: $\oint\vec E\cdot d\vec l=-\frac{d\Phi}{dt}$.
2. Ring inside: $E\cdot2\pi r=\pi r^2\frac{dB}{dt}$: $E=\frac r2\frac{dB}{dt}$.
3. Ring outside: flux only from $\pi R^2$: $E=\frac{R^2}{2r}\frac{dB}{dt}$.
4. Straight rod: join its ends to the centre. Along the radii $\vec E$ stands across: nothing. So the rod has the whole emf of the **triangle**.
5. It needs no wire. The ring only shows it.
6. Field that changes in time **and** place: add both reasons.

**⭐ Result**

$$\boxed{E_{in}=\frac r2\frac{dB}{dt}\qquad E_{out}=\frac{R^2}{2r}\frac{dB}{dt}}$$

**🔍 Test it**

At $r=R$ both give $\frac R2\frac{dB}{dt}$. Correct.

**⚠️ A common wrong idea**

Speaking of the "potential" of a point here. Once around you gain energy: a potential does not exist.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A voltmeter is joined to two points of a ring in a changing field. Does it matter on which side its wires lie?

*Answer:* Yes. The wires enclose different fluxes.

**Step 1 (easy).** $\frac{dB}{dt}=4$ T/s, $r=5$ cm inside. $E$?

*Answer:* $\mathbf{0.10}$ V/m.

**Step 2 (medium).** At which $r$ outside is $E$ as large as at $\frac R3$?

*Answer:* $\frac{R^2}{r}=\frac R3$: $\mathbf{3R}$.

**Step 3 (hard).** A rod of length $R$ starts at the centre and goes to the edge. Emf in it?

*Answer:* Along a radius: $\mathbf0$.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4--field-in-rings) · [A5](./02-solved-numericals.md#a5--rod-in-a-growing-field) · [A6](./02-solved-numericals.md#a6--ring-that-starts-to-turn) · [A14](./02-solved-numericals.md#a14--two-reasons-at-once) · [P33](./03-practice.md#p33--outside) · [P34](./03-practice.md#p34--dying-field)

---

<a id="l13"></a>
## 13. Free rods, and currents that cannot jump

![13. Free rods, and currents that cannot jump](./assets/learn/l13.webp)

🎬 **Moving picture.** Left with a resistor: constant speed. Right with a capacitor: constant acceleration, smaller than g.

![Moving picture: freefall](./assets/anim/freefall.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Let a rod fall on vertical rails. In air it would get faster and faster. Here the magnetic honey holds it. What if there is a capacitor instead of the resistor?


**🤔 Think**

1. **With $R$:** brake $\frac{B^2l^2v}R$ grows until it equals $mg$: $v=\frac{mgR}{B^2l^2}$.
2. **Only a push:** $m\frac{dv}{dt}=-\frac{B^2l^2}Rv$. Because $v\thinspace dt=dx$: the speed falls evenly with the **way**.
3. **With $C$:** $q=CBlv$, $I=CBl\thinspace a$, brake $B^2l^2C\thinspace a$: like extra mass. $a=\frac{mg}{m+B^2l^2C}$: constant.
4. **Two free rods:** opposite equal forces: momentum stays. Current stops when both are equally fast.
5. **Coil without $R$:** its flux $LI$ stays. Core out: $L$ smaller, $I$ larger. You pull against the field: that is where the energy comes from.
6. Coils in parallel: same voltage at every moment: $L_1I_1=L_2I_2$.

**⭐ Result**

$$\boxed{v_{max}=\frac{mgR}{B^2l^2}\qquad a=\frac{mg}{m+B^2l^2C}\qquad LI=\text{const}}$$

**🔍 Test it**

$B=0$: $a=g$, no greatest speed. Correct.

**⚠️ A common wrong idea**

"Energy of the coil stays when the core is pulled out." The **flux** stays, the energy grows.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** In case 2, does the rod stop after a finite way? After a finite time?

*Answer:* Finite way $\frac{mv_0R}{B^2l^2}$. In theory it needs infinitely long.

**Step 1 (easy).** $m=20$ g, $Bl=0.5$ T m, $R=1\ \Omega$. Greatest falling speed?

*Answer:* $\frac{0.2}{0.25}=\mathbf{0.8}$ m/s.

**Step 2 (medium).** At half of this speed: acceleration?

*Answer:* Brake $\frac{mg}2$: $\mathbf{\frac g2}$.

**Step 3 (hard).** A rod on level rails is pulled by a string over a pulley with a hanging mass $M$ (same as the rod's $m$), circuit with $R$. Greatest speed? First acceleration?

*Answer:* $\mathbf{\frac{mgR}{B^2l^2}}$**;** $\mathbf{\frac g2}$.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--falling-rod) · [A2](./02-solved-numericals.md#a2--one-push) · [A3](./02-solved-numericals.md#a3--rod-with-a-capacitor) · [A7](./02-solved-numericals.md#a7--two-rods) · [A9](./02-solved-numericals.md#a9--core-pulled-out) · [P31](./03-practice.md#p31--stronger-field) · [P32](./03-practice.md#p32--halfway) · [P37](./03-practice.md#p37--two-ideal-coils) · [P40](./03-practice.md#p40--superconducting-ring) · [P41](./03-practice.md#p41--pulled-with-a-capacitor)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
