# Rotational Motion — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [Spin circus](https://namansinghpatel.github.io/JEE-Forge/play/rotational-motion.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [What makes things turn: torque](#1-choose-point)
2. [How lazy is a body to turn?](#8-inertia-tricks)
3. [Newton for turning, and the link](#7-method)
4. [The falling rod that beats gravity](#6-falling-rod)
5. [Rolling: two motions or one?](#5-instant-axis)
6. [Friction in rolling: which way?](#3-friction)
7. [Angular momentum: what stays](#4-conserved)
8. [Hits, and sliding that becomes rolling](#8-hits)
9. [From a skater to a pulsar](#9-astronomy)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-choose-point"></a>
## 🤿 1. What makes things turn: torque

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** a force changes the motion of a body.<br>
**The next question:** the same force at the handle opens the door, at the hinge it does nothing. What else counts, besides the force?

<img src="./assets/deep/depth1.webp" width="600" alt="1. Torque">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The **distance** from the turning point. Twice the distance, half the force is enough.

**Step 2.** Only the part of the force at a right angle helps. Pulling along the arm turns nothing: $\tau=rF\sin\theta$.

**Step 3.** Another view: $\tau=$ force times the shortest distance from the point to the **line** of the force.

**Step 4.** In balance **two** things must be zero: the sum of the forces and the sum of the torques, and that about **every** point.

**Step 5.** So choose the point cleverly. A force whose line goes through the point has **no** torque. Put the point where the unknown forces meet, and they vanish.

**⭐ Result.** $$\vec\tau=\vec r\times\vec F\qquad \tau=rF\sin\theta$$

Balance: $\sum\vec F=0$ **and** $\sum\vec\tau=0$

**📎 Also useful.**

| Problem | Point | What drops out |
|---|---|---|
| hinged rod, door | hinge | force of the hinge |
| ladder | its foot | floor: push and friction |
| beam on two supports | one support | its force |
| rolling body | contact point | friction and push |

</details>

> 🟡 **Key idea:** Choosing the point is half the battle: take the one where the forces you do **not** want go through.

> 🟢 **Tip:** The weight of a whole body acts as if it sat in the centre of mass.

> 🔴 **Careful:** A torque without a point has no meaning. Always say: torque **about** which point.



### ✋ Your turn

A $10$ kg ladder, $5$ m long, leans on a smooth wall, its foot $3$ m from the wall. How strongly does the wall push? How large is the friction at the foot?

<details><summary>💡 Hint</summary>

Point: the foot. Height at the wall $4$ m, weight $1.5$ m beside the foot.

</details>

<details><summary>✅ Answer</summary>

$N\cdot4=100\cdot1.5$, $N=\mathbf{37.5}$ **N**. Sideways only these two forces act: friction $\mathbf{37.5}$ **N**.

</details>

### 🎓 Exam level

A uniform plank ($20$ kg, $4$ m) lies on two supports, one at the left end, the other $3$ m from it. A $60$ kg man walks to the right over the second support. How far beyond it can he go before the plank tips?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

What is special at the moment of tipping? Which support pushes no longer?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** At tipping the left support pushes with $0$. Point: the right support.

**Step 2.** Weight of the plank acts at $2$ m, so $1$ m to the left: $200\cdot1$. Man: $600\cdot x$.

**Step 3.** $x=\dfrac{200}{600}=\mathbf{0.33}$ **m**.

**🔍 Test.** Three times as heavy as the plank: a third of its distance. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [M13](./02-solved-numericals.md#m13) · [M15](./02-solved-numericals.md#m15) · [P11](./03-practice.md#p11) · [P25](./03-practice.md#p25) · [A14](./02-solved-numericals.md#a14) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** Torque makes things turn. But a heavy gate starts slowly. What is the "mass" of turning?

---

<a id="8-inertia-tricks"></a>
## 🤿 2. How lazy is a body to turn?

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** mass is laziness against a change of velocity.<br>
**The next question:** why is it harder to spin a long rod than a short one with the **same** mass?

🎬 The same two masses. Close to the axis they are quick to turn, far out they are slow.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Same mass, nearer or farther from the axis">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Moment of inertia">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Turn a body with $\omega$. A piece $m$ at the distance $r$ has the speed $v=r\omega$ and the energy $\dfrac12mr^2\omega^2$.

**Step 2.** Add up all pieces: $K=\dfrac12\left(\sum mr^2\right)\omega^2$. Compare with $\dfrac12mv^2$: in the place of the mass stands $I=\sum mr^2$.

**Step 3.** The distance counts **squared**. Mass far out is expensive. Ring: all at $R$: $MR^2$. Disc: spread out: $\dfrac12MR^2$.

**Step 4.** Other axis, **parallel** to the one through the centre of mass: $I=I_{cm}+Md^2$. So $I_{cm}$ is always the smallest.

**Step 5.** Holes: whole minus hole, both about the **same** axis.

**⭐ Result.** $$I=\sum mr^2\qquad I=I_{cm}+Md^2$$

Ring $MR^2$ · disc $\frac12MR^2$ · ball $\frac25MR^2$ · rod $\frac1{12}ML^2$, at its end $\frac13ML^2$

**📎 Also useful.**

- Slide mass **along** the axis: $I$ stays. So a long cylinder is like a disc, a door like a rod.
- Flat bodies: $I_z=I_x+I_y$. Disc about a diameter: $\frac14MR^2$.
- Half disc about the same centre: $\frac12MR^2$ with its **own** mass.
- Twice as large in all directions: $2^3\cdot2^2=32$ times $I$.

</details>

> 🟡 **Key idea:** $I$ belongs to a body **and an axis**. The same body has many values.

> 🟢 **Tip:** First find a known shape. Then move the axis, add pieces or take a hole away. Integrals are rarely needed.

> 🔴 **Careful:** The step with $Md^2$ must **start** at the centre of mass. From one outer axis to another: back to the centre first.



### ✋ Your turn

A uniform rod has $3$ kg and $2$ m. Find $I$ about the middle and about one end.

<details><summary>💡 Hint</summary>

$Md^2$ with $d=1$ m.

</details>

<details><summary>✅ Answer</summary>

$\frac1{12}\cdot3\cdot4=\mathbf1$, at the end $1+3\cdot1^2=\mathbf4\ \mathrm{kg\thinspace m^2}$.

</details>

### 🎓 Exam level

From a uniform disc (mass $M$, radius $R$) a hole of radius $\frac R2$ is cut, which touches the centre and the rim. Find $I$ of the rest about the axis through the centre of the big disc.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Mass of the cut piece? And its $I$ about the **big** centre.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** A quarter of the area: $\dfrac M4$.

**Step 2.** About its own centre $\dfrac12\cdot\dfrac M4\cdot\dfrac{R^2}4=\dfrac{MR^2}{32}$. Moved by $\dfrac R2$: plus $\dfrac M4\cdot\dfrac{R^2}4=\dfrac{2MR^2}{32}$. Together $\dfrac{3MR^2}{32}$.

**Step 3.** Rest: $\dfrac{16-3}{32}MR^2=\mathbf{\dfrac{13}{32}MR^2}$.

**🔍 Test.** A quarter of the mass is gone, but less than a quarter of $I$, because it lay near the centre. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [P7](./03-practice.md#p7) · [P9](./03-practice.md#p9) · [P16](./03-practice.md#p16) · [P39](./03-practice.md#p39) · [A13](./02-solved-numericals.md#a13)

⬇️ **Why go deeper?** We have the cause (torque) and the laziness ($I$). Now Newton for turning.

---

<a id="7-method"></a>
## 🤿 3. Newton for turning, and the link

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $F=ma$.<br>
**The next question:** a block hangs on a drum with mass. It falls, the drum turns. How do both fit together?

🎬 The block falls and the drum turns. The string joins both motions.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: A block on a string unwinds a heavy drum">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Newton for turning">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** One piece of the body: $F=ma$ with $a=r\alpha$. Times $r$: $\tau=mr^2\alpha$. All pieces together: $\tau=I\alpha$.

**Step 2.** So each body gets its law. Block: $mg-T=ma$. Drum: $TR=I\alpha$.

**Step 3.** Three unknowns: $a,\alpha,T$. The third equation is the **link**: the string does not slip, so $a=R\alpha$.

**Step 4.** Put it in: $T=\dfrac I{R^2}a$. The drum behaves like an extra mass $\dfrac I{R^2}$. For a disc $\dfrac M2$.

**Step 5.** So $a=\dfrac{mg}{m+\frac I{R^2}}$. Test: $I=0$ gives $a=g$, free fall.

**⭐ Result.** $$\sum F=Ma_{cm}\qquad\sum\tau=I\alpha\qquad a=R\alpha$$

**📎 Also useful.**

| Situation | Link |
|---|---|
| rolls on fixed ground | $a=R\alpha$ |
| thread from the **top** of a rolling body | thread has $2a$ |
| rolls on a plank with $A$ | $a+R\alpha=A$ |
| slips | no link, but $f=\mu_kN$ |

$\tau=I\alpha$ is safe about a fixed axis, about the centre of mass (always), and about the contact point of a round body that rolls.

</details>

> 🟡 **Key idea:** Every problem: forces, torques, link. Three unknowns, three equations.

> 🟢 **Tip:** Put $I=0$ into your result. It must become the old one from Laws of Motion.

> 🔴 **Careful:** A pulley **with** mass has two different tensions. If they were equal, nothing would turn it.



### ✋ Your turn

A $3$ kg block hangs on a string wound on a $4$ kg disc. Find the acceleration and the tension.

<details><summary>💡 Hint</summary>

The disc counts like half its mass.

</details>

<details><summary>✅ Answer</summary>

$a=\frac{30}{3+2}=\mathbf6\ \mathrm{m/s^2}$. $T=2\cdot6=\mathbf{12}$ **N**. Check: $30-12=18=3\cdot6$.

</details>

### 🎓 Exam level

A solid $4$ kg cylinder lies on a rough floor. A thread is wound round it and pulled flat from the **top** with $12$ N. It rolls without slipping. Find the acceleration of its centre and the friction. Which way does the friction act?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Which point makes the unknown friction vanish? Then $I$ about the same point.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Point: contact. $12\cdot2R=\left(\dfrac12MR^2+MR^2\right)\alpha=6R^2\alpha$.

**Step 2.** $a=R\alpha=\dfrac{24}6=\mathbf4\ \mathrm{m/s^2}$.

**Step 3.** $12+f=4\cdot4$: $f=\mathbf{+4}$ **N**, **forward**.

**🔍 Test.** The pull at the top spins it more than needed, so the contact point would slip back. Friction pushes forward. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B11](./02-solved-numericals.md#b11) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [M11](./02-solved-numericals.md#m11) · [A3](./02-solved-numericals.md#a3) · [A8](./02-solved-numericals.md#a8) · [P27](./03-practice.md#p27) · [JM3](./06-iit-jee.md#jm3) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** Let us use this on something that looks impossible: a rod that falls **faster than free fall**.

---

<a id="6-falling-rod"></a>
## 🤿 4. The falling rod that beats gravity

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $\tau=I\alpha$ about a hinge.<br>
**The next question:** a rod on a hinge is let go from the horizontal. How fast does its end start to fall?

🎬 Coins lie on the rod. The outer ones cannot follow: the rod falls away under them.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: A falling hinged rod leaves the coins behind">

<img src="./assets/deep/depth4.webp" width="600" alt="4. The falling rod">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Point: the hinge, then its force drops out. Torque of the weight: $Mg\dfrac L2$.

**Step 2.** $I=\dfrac13ML^2$, so $\alpha=\dfrac{Mg\frac L2}{\frac13ML^2}=\dfrac{3g}{2L}$.

**Step 3.** A point at the distance $r$: $a=r\alpha=\dfrac32g\cdot\dfrac rL$. At the end $\mathbf{1.5\ g}$!

**Step 4.** How can that be? The inner part wants to fall faster than its place on the rod allows. It pushes the outer part down.

**Step 5.** Beyond $r=\dfrac23L$ the rod is faster than $g$. A loose coin there can only have $g$ and stays behind.

**⭐ Result.** $$\alpha=\frac{3g}{2L}\qquad a_{end}=\frac32g$$

Hinge force at the start: $\dfrac{Mg}4$

**📎 Also useful.**

- At $\frac23L$ the acceleration is exactly $g$. The same place is the **sweet spot**: hit the rod there, and the hinge feels nothing.
- Later, at the angle $\theta$ below the horizontal: $\alpha=\frac{3g}{2L}\cos\theta$. Never use $\omega=\alpha t$ here.

</details>

> 🟡 **Key idea:** First moment: torque gives $\alpha$. Later speed: energy gives $\omega$.

> 🟢 **Tip:** The force of the hinge comes last: $\sum F=Ma_{cm}$, with $a_{cm}=\frac L2\alpha$ along and $\frac L2\omega^2$ inward.

> 🔴 **Careful:** The energy of the falling rod uses the drop of the **centre of mass**, $\frac L2$, not $L$.



### ✋ Your turn

A $1.2$ m rod is hinged at one end and let go from the horizontal. Where must a coin lie so that it just does not lose contact?

<details><summary>💡 Hint</summary>

Where is $a=g$?

</details>

<details><summary>✅ Answer</summary>

At $\frac23\cdot1.2=\mathbf{0.8}$ **m** from the hinge, or nearer.

</details>

### 🎓 Exam level

A $2$ kg rod, $0.3$ m long, is let go from the horizontal. Find the speed of its end and the force of the hinge when it hangs straight down.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two laws: energy for $\omega$, then the inward equation for the centre of mass.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $Mg\dfrac L2=\dfrac12\cdot\dfrac13ML^2\omega^2$: $\omega^2=\dfrac{3g}L=100$, $\omega=10$. End: $L\omega=\mathbf3$ **m/s**.

**Step 2.** Inward (up): $N-Mg=M\dfrac L2\omega^2=\dfrac32Mg$.

**Step 3.** $N=\dfrac52Mg=\mathbf{50}$ **N**.

**🔍 Test.** A point mass on a light rod would give $3Mg$. Here the mass sits nearer to the axis: less. Right.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7) · [A1](./02-solved-numericals.md#a1) · [A6](./02-solved-numericals.md#a6) · [P31](./03-practice.md#p31) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [JM7](./06-iit-jee.md#jm7)

⬇️ **Why go deeper?** So far the axis stood still. A wheel turns **and** moves on. Where is its axis?

---

<a id="5-instant-axis"></a>
## 🤿 5. Rolling: two motions or one?

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** how to treat turning about a fixed axis.<br>
**The next question:** every point of a rolling wheel has a different speed. Is there a simple picture?

🎬 The wheel rolls. The point at the bottom stands still for a moment. The yellow point shows its path.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Rolling wheel: every point turns about the contact point">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Rolling">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Rolling = moving with $v$ **plus** turning with $\omega$. At the bottom both are opposite: $v-R\omega$.

**Step 2.** It does not slip: this must be zero. So $v=R\omega$. At the top they add up: $2v$.

**Step 3.** The contact point **stands still** for this moment. So the whole wheel simply turns about it, with the same $\omega$.

**Step 4.** Speed of any point: $\omega$ times its distance from the contact point, at a right angle to it.

**Step 5.** Energy in one step: $K=\dfrac12I_{contact}\omega^2=\dfrac12Mv^2\left(1+\dfrac{I}{MR^2}\right)$. The second part is the turning.

**⭐ Result.** $$v=R\omega\qquad K=\frac12Mv^2\left(1+\frac I{MR^2}\right)$$

**📎 Also useful.**

- $\frac I{MR^2}$: ring $1$, hollow ball $\frac23$, disc $\frac12$, ball $\frac25$.
- Any body: draw the perpendiculars to the velocities of two points. They meet at the axis of this moment. For a ladder sliding at a wall it is the fourth corner of the rectangle.

</details>

> 🟡 **Key idea:** Rolling is pure turning about the contact point, at each moment.

> 🔵 **Note:** Friction does **no** work in pure rolling: its point does not move. So energy is conserved.

> 🔴 **Careful:** The contact point is at rest only for this moment. Its **acceleration** is not zero.



### ✋ Your turn

A wheel rolls with $10$ m/s. Find the speed of the top, of the bottom and of a point at the height of the centre.

<details><summary>💡 Hint</summary>

Distance from the contact point: $2R$, $0$, $\sqrt2R$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{20}$, $\mathbf0$ and $10\sqrt2=\mathbf{14.1}$ **m/s** (at $45^\circ$).

</details>

### 🎓 Exam level

A solid ball rolls without slipping from $0.7$ m height down one side of a valley. The other side is perfectly smooth. How high does it rise there?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Friction is needed to change the spin. What happens to the spin on the smooth side?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** At the bottom: $Mgh=\dfrac12Mv^2\left(1+\dfrac25\right)$, so $\dfrac12Mv^2=\dfrac57Mgh$.

**Step 2.** On the smooth side no torque acts: it keeps spinning. Only $\dfrac12Mv^2$ can turn into height.

**Step 3.** $h^{\prime}=\dfrac57\cdot0.7=\mathbf{0.5}$ **m**.

**🔍 Test.** Energy is not lost: $\frac27$ still sits in the spin. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B15](./02-solved-numericals.md#b15) · [A10](./02-solved-numericals.md#a10) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P30](./03-practice.md#p30) · [JM1](./06-iit-jee.md#jm1) · [JM4](./06-iit-jee.md#jm4)

⬇️ **Why go deeper?** "Friction does no work", but without it nothing would roll. **Which way** does it act?

---

<a id="3-friction"></a>
## 🤿 6. Friction in rolling: which way?

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** friction acts against sliding (Laws of Motion, depth 3).<br>
**The next question:** a rolling wheel does not slide. Does friction act on it at all? And which way?

<img src="./assets/deep/depth6.webp" width="600" alt="6. Friction in rolling">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Ask one question: **which way would the contact point slip, if there were no friction?** Friction acts against that.

**Step 2.** Pulled at the centre: it would only slide on, the contact point forward. Friction acts **backward** and makes it turn.

**Step 3.** An engine turns the wheel: the contact point would slip back. Friction acts **forward**: it drives the car!

**Step 4.** Down a slope: without friction it slides without turning. Friction acts **up** the slope: $Mg\sin\theta-f=Ma$, $fR=I\alpha$, $a=R\alpha$.

**Step 5.** So $a=\dfrac{g\sin\theta}{1+\frac I{MR^2}}$. Mass and radius go away. Only the **shape** decides the race.

**⭐ Result.** Slope: $a=\dfrac{g\sin\theta}{1+\beta}\qquad \mu\ge\dfrac{\beta}{1+\beta}\tan\theta\qquad \beta=\dfrac I{MR^2}$

**📎 Also useful.**

| Situation | Friction |
|---|---|
| rolls down a slope | up the slope |
| rolls **up** a slope | also up the slope |
| driven wheel | forward |
| free wheel of a car that speeds up | backward |
| constant speed on flat ground | **zero** |

</details>

> 🟡 **Key idea:** Friction in rolling is static friction: just as large as needed, up to $\mu_sN$.

> 🟢 **Tip:** Not sure about the direction? Choose one and solve. A minus sign means: the other way.

> 🔴 **Careful:** Do not write $f=\mu N$ for a rolling body, unless it says "just about to slip".



### ✋ Your turn

A solid cylinder rolls down a $30^\circ$ slope. Find its acceleration and the least $\mu$.

<details><summary>💡 Hint</summary>

$\beta=\frac12$.

</details>

<details><summary>✅ Answer</summary>

$a=\frac{5}{1.5}=\mathbf{3.3}\ \mathrm{m/s^2}$. $\mu\ge\frac13\tan30^\circ=\mathbf{0.19}$.

</details>

### 🎓 Exam level

A solid $4$ kg cylinder is pulled flat at its centre with $12$ N. Find $a$ and the friction if it rolls. What happens if $\mu_s=\mu_k=0.05$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

First assume rolling and find the **needed** friction. Then check it.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Rolling:** $12-f=4a$ and $fR=\dfrac12MR^2\alpha$, so $f=2a$. $12=6a$: $a=\mathbf2\ \mathrm{m/s^2}$, $f=\mathbf4$ **N** backward.

**Check:** possible are only $0.05\cdot40=2$ N. It slips, $f=2$ N.

**Slipping:** $a=\dfrac{12-2}4=\mathbf{2.5}\ \mathrm{m/s^2}$. Turning: $2R=2R^2\alpha$, $R\alpha=\mathbf1\ \mathrm{m/s^2}$.

**🔍 Test.** $R\alpha\lt a$: the contact point slips forward. Friction backward. Right.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6) · [M8](./02-solved-numericals.md#m8) · [M14](./02-solved-numericals.md#m14) · [A12](./02-solved-numericals.md#a12) · [P22](./03-practice.md#p22) · [P34](./03-practice.md#p34) · [P41](./03-practice.md#p41) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** Torque changes the turning. And if there is **no** torque?

---

<a id="4-conserved"></a>
## 🤿 7. Angular momentum: what stays

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** no outer force: momentum stays.<br>
**The next question:** a skater pulls in her arms and spins faster. Who turns her?

🎬 The arms come in: $I$ gets small, $\omega$ large. The red bar $L$ never changes.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Arms in: the skater spins faster">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Angular momentum">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Nobody. Newton for turning in its deeper form: $\tau=\dfrac{dL}{dt}$, with $L=I\omega$.

**Step 2.** **No outer torque: $L$ stays.** $I$ gets smaller, so $\omega$ must grow: $I_1\omega_1=I_2\omega_2$.

**Step 3.** Her energy $\dfrac{L^2}{2I}$ **grows**. Her muscles pull the arms in and do this work.

**Step 4.** A single body on a straight line has $L$, too: $L=mvr_\perp$, with the shortest distance from the point to the line.

**Step 5.** Joining, dropping, sticking: $L$ about the axle stays, but energy is always **lost** as heat.

**⭐ Result.** $$\vec\tau=\frac{d\vec L}{dt}\qquad L=I\omega\qquad L=mvr_\perp$$

**📎 Also useful.**

| Event | Momentum | $L$ | Energy |
|---|---|---|---|
| arms pulled in | – | yes | grows |
| ring dropped on a spinning disc | – | yes | lost |
| clay sticks to a **hinged** rod | no | yes, about the hinge | lost |
| clay sticks to a **free** rod | yes | yes | lost |
| rolls down a slope | no | no | yes |

</details>

> 🟡 **Key idea:** Ask first: about **which point** is there no outer torque? About this point $L$ stays.

> 🟢 **Tip:** Two discs are joined: the loss is $\frac12\frac{I_1I_2}{I_1+I_2}\omega_{rel}^2$. You know this form from collisions.

> 🔴 **Careful:** Two discs on **different** axles that rub: $L$ does **not** stay, because the axles push.



### ✋ Your turn

A skater has $6\ \mathrm{kg\thinspace m^2}$ with open arms and turns once per second. With closed arms she has $2\ \mathrm{kg\thinspace m^2}$. How fast does she turn? How does her energy change?

<details><summary>💡 Hint</summary>

$L$ stays. Energy $\frac{L^2}{2I}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf3$ **turns per second**. The energy is **three times** as large.

</details>

### 🎓 Exam level

A disc with $I_1=2\ \mathrm{kg\thinspace m^2}$ turns with $12$ rad/s. A second disc with $I_2=1\ \mathrm{kg\thinspace m^2}$, at rest, is dropped on it, on the same axle. Find the common $\omega$ and the heat.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

What stays and what does not?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $2\cdot12=3\omega$: $\omega=\mathbf8$ **rad/s**.

**Step 2.** Before $\dfrac12\cdot2\cdot144=144$ J, after $\dfrac12\cdot3\cdot64=96$ J. Heat: $\mathbf{48}$ **J**.

**🔍 Test.** $\frac12\cdot\frac{2\cdot1}3\cdot12^2=48$ J. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [A11](./02-solved-numericals.md#a11) · [A15](./02-solved-numericals.md#a15) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P43](./03-practice.md#p43) · [JM8](./06-iit-jee.md#jm8) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** With the right point you can now solve hits in which an unknown force acts.

---

<a id="8-hits"></a>
## 🤿 8. Hits, and sliding that becomes rolling

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $L$ stays about a point without outer torque.<br>
**The next question:** friction acts all the time on a sliding ball. Can I find the end speed **without** knowing $\mu$?

🎬 The ball is thrown without spin. Friction slows it down and turns it, until it rolls.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: From sliding to rolling">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Hits and sliding">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Choose a point **on the floor**. The line of the friction goes through it: no torque! Weight and push of the floor cancel.

**Step 2.** So $L$ about this point stays. It has two parts: $L=Mvr_\perp+I_{cm}\omega=MvR+I\omega$.

**Step 3.** Start: no spin: $Mv_0R$. End: rolling, $\omega=\dfrac vR$: $MvR\left(1+\dfrac I{MR^2}\right)$.

**Step 4.** So $v=\dfrac{v_0}{1+\beta}$. A ball: $\dfrac57v_0$. Without $\mu$, without time.

**Step 5.** The same trick for a hit on a **hinged** rod: about the hinge the unknown push of the hinge has no torque.

**⭐ Result.** From sliding to rolling: $v=\dfrac{v_0}{1+\beta}$, ball $\dfrac57v_0$

Hit on a hinged body: $mvr=I_{\text{total}}\ \omega$

**📎 Also useful.**

- Time until it rolls: $t=\frac{v_0-v}{\mu g}$.
- Hit a ball at the height $\frac75R$ above the floor: it rolls **at once**.
- Backspin: the sign of $I\omega$ is negative. The ball can come back.

</details>

> 🟡 **Key idea:** The best point is where the unknown force goes through. Then you need not know it.

> 🟢 **Tip:** After the hit comes a new part: swinging up. There energy holds again. Crash first, then energy.

> 🔴 **Careful:** For a moving and turning body $L$ has **two** parts: $MvR$ of the centre and $I_{cm}\omega$ of the spin.



### ✋ Your turn

A $3$ kg rod, $1$ m long, hangs from a hinge. A $0.5$ kg lump of clay with $10$ m/s hits its lower end and sticks. Find $\omega$ just after.

<details><summary>💡 Hint</summary>

About the hinge. $I$ of rod and clay.

</details>

<details><summary>✅ Answer</summary>

$0.5\cdot10\cdot1=\left(1+0.5\right)\omega$: $\omega=\mathbf{3.3}$ **rad/s**.

</details>

### 🎓 Exam level

A bowling ball is thrown with $7$ m/s without spin, $\mu=0.2$. With which speed does it roll in the end? After which time and distance? Which part of the energy is lost?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

End speed from $L$ about a floor point. Then ordinary Kinematics with $a=\mu g$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $v=\dfrac57\cdot7=\mathbf5$ **m/s**.

**Step 2.** $a=-2$: $t=\dfrac{7-5}2=\mathbf1$ **s**, distance $\dfrac{7+5}2\cdot1=\mathbf6$ **m**.

**Step 3.** Before $\dfrac12M\cdot49$. After $\dfrac12M\cdot25\cdot\dfrac75=\dfrac12M\cdot35$. Lost: $\dfrac{14}{49}=\mathbf{\dfrac27}$.

**🔍 Test.** Spin at the end: $\alpha t=\frac{5\mu g}{2R}=\frac5R$, so $R\omega=5$ m/s. Right.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12) · [A2](./02-solved-numericals.md#a2) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [P32](./03-practice.md#p32) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [JM6](./06-iit-jee.md#jm6) · [JM9](./06-iit-jee.md#jm9) · [JA6](./06-iit-jee.md#ja6) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** A law that holds without knowing the force must hold in the sky, too.

---

<a id="9-astronomy"></a>
## 🤿 9. From a skater to a pulsar

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** no torque: $L$ stays.<br>
**The next question:** what does a planet have in common with a skater?

🎬 The planet is fast near the Sun and slow far away. The coloured areas belong to the same time.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: A planet sweeps equal areas in equal times">

<img src="./assets/deep/depth9.webp" width="600" alt="9. From a skater to a pulsar">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The Sun pulls the planet **towards itself**. The line goes through the Sun: no torque about it. So $L=mvr_\perp$ stays.

**Step 2.** Near the Sun $r$ is small, so $v$ is large. Exactly like the arms of the skater.

**Step 3.** In a short time the line Sun–planet sweeps the area $\dfrac12r\cdot v_\perp\ dt=\dfrac L{2m}\ dt$. Constant! That is **Kepler's second law**.

**Step 4.** A gas cloud shrinks: $I\propto R^2$, so $\omega\propto\dfrac1{R^2}$. It spins up and becomes a disc. Planets are born there.

**Step 5.** The core of a dying star shrinks from thousands of kilometres to about $10$ km: a **pulsar**. $1000$ times smaller means a million times faster.

**⭐ Result.** $$\frac{dA}{dt}=\frac L{2m}=\text{const}\qquad \omega\propto\frac1{R^2}$$

**📎 Also useful.**

- Nearest and farthest point: $r_1v_1=r_2v_2$.
- The Moon raises tides and slows the Earth: the day grows by about $2$ milliseconds in a century. The lost $L$ goes to the Moon, which moves away by about $3.8$ cm a year.

</details>

> 🟡 **Key idea:** A force towards a fixed centre never changes $L$ about this centre.

> 🟢 **Tip:** Quick estimate: $20$ minutes per turn, radius $1000$ times smaller: $\frac{1200}{10^6}$ s, about $800$ turns per second.

> 🔴 **Careful:** $r_1v_1=r_2v_2$ holds only at the nearest and farthest point. Elsewhere use $r_\perp$.



### ✋ Your turn

A comet is three times as far from the Sun at its farthest point as at its nearest. Compare the speeds.

<details><summary>💡 Hint</summary>

$L$ at both points.

</details>

<details><summary>✅ Answer</summary>

At the nearest point it is $\mathbf3$ **times** as fast.

</details>

### 🎓 Exam level

The core of a star ($R=7000$ km) turns once in $1000$ s. It shrinks to a ball of $10$ km without losing mass. How long does one turn take now?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$I\propto MR^2$, and nobody outside turns it.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $R$ gets $700$ times smaller, $I$ gets $490\thinspace000$ times smaller.

**Step 2.** $\omega$ gets $490\thinspace000$ times larger.

**Step 3.** $T=\dfrac{1000}{490\thinspace000}\approx\mathbf2$ **ms**.

**🔍 Test.** Pulsars with a few milliseconds are really observed. Right.

</details>

🎯 **More of this kind:** [P12](./03-practice.md#p12) · [P15](./03-practice.md#p15) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Force, mass, momentum get a partner | 1, 2, 3, 7 | $F\to\tau$, $m\to I$, $p\to L$. The same laws again. |
| The clever point | 1, 4, 8 | Put it where the unknown force goes through. |
| The contact point rests | 5, 6 | Rolling is turning about it. |

### 🏁 The last dive

A solid cylinder ($2$ kg) lies on a rough table. A light string leads from its axle, flat over a light pulley at the edge, to a $1$ kg block that hangs freely. The cylinder rolls without slipping. Find the acceleration, the tension, the friction with the least $\mu$, and the speed after the block has fallen $0.8$ m.

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Forces, torques, link for each body (depth 3). How much "extra mass" is the turning?
2. Which way would the contact point slip (depth 6)?
3. Speed: with $a$, or as a check with energy (depth 5).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Equations (depth 3).** Block: $10-T=a$. Cylinder: $T-f=2a$. Turning: $fR=\dfrac12\cdot2R^2\alpha$, so $f=a$.

**Add all.** $10=4a$: $a=\mathbf{2.5}\ \mathrm{m/s^2}$, $T=\mathbf{7.5}$ **N**.

**Friction (depth 6).** $f=\mathbf{2.5}$ **N**, backward. $\mu\ge\dfrac{2.5}{20}=\mathbf{0.125}$.

**Speed.** $v=\sqrt{2\cdot2.5\cdot0.8}=\mathbf2$ **m/s**.

**🔍 Energy (depth 5).** Lost height $1\cdot10\cdot0.8=8$ J. Block $\frac12\cdot1\cdot4=2$ J, cylinder $\frac34\cdot2\cdot4=6$ J. Together $8$ J. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Spin circus](https://namansinghpatel.github.io/JEE-Forge/play/rotational-motion.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Units.** $I$ in kg m$^2$, torque in N m, $L$ in kg m$^2$/s.
- **Extreme values.** $I=0$: the result without turning must come out.
- **Compare.** Rolling is slower than sliding without friction: $a\lt g\sin\theta$.
- **Energy.** After joining or sticking there must be less than before.
- **Smallest $I$.** No parallel axis has a smaller $I$ than the one through the centre of mass.

</details>

> 🟢 **Tip:** Solved a rolling problem with forces? Check it with energy: $Mgh=\frac12Mv^2(1+\beta)$. It takes ten seconds.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Torque about which point?** And is $I$ about the same point?
> - [ ] **Perpendicular axes:** only for flat bodies. **Parallel axes:** start at the centre of mass.
> - [ ] **$v=R\omega$** only without slipping.
> - [ ] **Rolling energy** has two parts. Do not write $v=\sqrt{2gh}$.
> - [ ] **Friction in rolling** is not $\mu N$, unless it is about to slip.
> - [ ] **Race down a slope:** mass and radius do not matter, only the shape.
> - [ ] **Two tensions** on a pulley with mass.
> - [ ] **Hinge:** momentum does not stay in a hit, only $L$ about the hinge.
> - [ ] **A straight motion** can have angular momentum.
> - [ ] **The centre of mass rests** only if it rested before and no outer force acts.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
