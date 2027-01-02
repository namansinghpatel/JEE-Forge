# Laws of Motion — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [Mountain rescue](https://namansinghpatel.github.io/JEE-Forge/play/laws-of-motion.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Who pushes, who pulls?](#1-fbd)
2. [System first, then cut](#2-connected)
3. [Friction: assume, check, correct](#3-friction)
4. [Forces from your own seat](#4-frames)
5. [Pulleys inside pulleys](#8-equivalent)
6. [Round the curve](#5-circular)
7. [Two twins: banked road and wedge](#6-same)
8. [Just after the cut](#7-sudden)
9. [Momentum: the law behind the law](#9-momentum)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-fbd"></a>
## 🤿 1. Who pushes, who pulls?

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** a force changes the velocity: $\vec F=m\vec a$.<br>
**The next question:** on a real body many forces act at once. How do I find **all** of them, and no extra one?

🎬 The slope gets steeper. The weight stays the same, but its two parts change.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The slope gets steeper: the parts of the weight change">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Free-body diagram">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Cut the body free.** Draw it alone. Only forces **on** it count, not forces it gives to others.

**Step 2.** **Name the giver of each force.** Earth gives $mg$. Every surface it touches gives $N$ and perhaps friction. Every string gives $T$. No giver, no force.

**Step 3.** **Put one axis along the acceleration.** Then nothing happens on the other axis: there the forces cancel.

**Step 4.** On a slope turn the axes with the slope. The weight splits: $mg\sin\theta$ along it, $mg\cos\theta$ into it. Test: at $\theta=0$ nothing pulls along, and $\sin0=0$.

**Step 5.** Write $\sum F=ma$ once for each axis. Only now calculate.

**⭐ Result.** Along: $\sum F=ma\qquad$ Across: $\sum F=0$

Smooth slope: $a=g\sin\theta$, $N=mg\cos\theta$

**📎 Also useful.**

- Lift going up with $a$: $N=m(g+a)$.
- Pulled upward at an angle: $N=mg-F\sin\theta$.
- Smooth wedge that carries a block along: $N=\frac{mg}{\cos\theta}$.

</details>

> 🔑 **Key idea:** Cannot name the giver of a force? Then the force does not exist.

> 💡 **Tip:** Most mistakes in this chapter are a missing or an extra force. Count the things that touch the body, then add the Earth.

> ⚠️ **Careful:** $N$ is an unknown. It is **not** automatically $mg$.



### ✋ Your turn

A $5$ kg box stands on a smooth floor. You pull with $20$ N at $30^\circ$ above the floor. Find $N$ and the acceleration.

<details><summary>💡 Hint</summary>

Two axes: up and along the floor. Your pull has a part on both.

</details>

<details><summary>✅ Answer</summary>

Up: $N=50-20\cdot\frac12=\mathbf{40}$ **N**. Along: $20\cos30^\circ=17.3$ N, $a=\mathbf{3.5}\ \mathrm{m/s^2}$.

</details>

### 🎓 Exam level

A smooth ball of $2$ kg rests in a groove. One side of the groove rises at $30^\circ$, the other at $60^\circ$. Find the two forces on the ball.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

A smooth surface pushes only at a right angle to itself. What is the angle between the two pushes here?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** The push of the $30^\circ$ side makes $30^\circ$ with the vertical, the other $60^\circ$. Between them: $90^\circ$.

**Step 2.** Put the axes along the two pushes. The weight $20$ N splits: $N_{30}=20\cos30^\circ=\mathbf{17.3}$ **N**, $N_{60}=20\cos60^\circ=\mathbf{10}$ **N**.

**🔍 Test.** Sideways: $17.3\cdot0.5=8.7$ and $10\cdot0.866=8.7$. They cancel. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [M1](./02-solved-numericals.md#m1) · [P17](./03-practice.md#p17) · [JM3](./06-iit-jee.md#jm3)

⬇️ **Why go deeper?** One body is easy now. But bodies hang together by strings and push each other.

---

<a id="2-connected"></a>
## 🤿 2. System first, then cut

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** how to treat one body alone.<br>
**The next question:** three blocks hang together. Do I need three diagrams?

<img src="./assets/deep/depth2.webp" width="600" alt="2. System first, then cut">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** All parts move with the **same** acceleration? Then see them as **one** body. The strings inside pull one block forward and the other back: these pairs cancel.

**Step 2.** **System:** $a=\dfrac{\text{outer force}}{\text{total mass}}=\dfrac{12}6=2\ \mathrm{m/s^2}$.

**Step 3.** Now you want the force **inside**. Cut there. An inner force becomes an outer one, and you can see it.

**Step 4.** Take the side with fewer forces. Behind the cut $T_2$ hang $1+2$ kg, and only $T_2$ pulls them: $T_2=3\cdot2=6$ N. In the same way $T_1=1\cdot2=2$ N.

**Step 5.** Check with the other side: on the $3$ kg block $12-6=6$ N, and $3\cdot2=6$. It fits.

**⭐ Result.** System gives $a$. The cut gives the force inside.

$$T=(\text{mass behind the cut})\cdot a$$

**📎 Also useful.**

- A heavy rope: cut it at any point. The tension there moves (and holds up) everything behind.
- Two touching blocks: the contact force depends on **which** side you push.

</details>

> 🔑 **Key idea:** You choose the body. It may be one block, two blocks or half a rope.

> 💡 **Tip:** Ask at each point: "What must be moved and held up from here?" That gives the tension in one line.

> ⚠️ **Careful:** This short form needs **one common** acceleration. With a movable pulley or a sliding wedge write separate equations.



### ✋ Your turn

Two blocks, $2$ kg and $3$ kg, touch on a smooth floor. You push with $10$ N, first on the $2$ kg block, then on the $3$ kg block. Find the contact force each time.

<details><summary>💡 Hint</summary>

System first: the acceleration is the same in both cases.

</details>

<details><summary>✅ Answer</summary>

$a=\frac{10}5=2$. Push on $2$ kg: the contact moves the $3$ kg: $\mathbf6$ **N**. Push on $3$ kg: it moves the $2$ kg: $\mathbf4$ **N**.

</details>

### 🎓 Exam level

A man ($60$ kg) stands on a platform ($20$ kg). A rope from the platform goes over a fixed smooth pulley into his hands. With which force must he pull to rise with $1\ \mathrm{m/s^2}$? With which force does he press on the platform?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Take man and platform as one body. How many ropes pull this body up?

</details>

<details><summary>✅ <b>Solution</b></summary>

**System.** Two ropes pull up: $2T-800=80\cdot1$, so $T=\mathbf{440}$ **N**.

**Cut: the man.** Up: $T$ and the push $N$ of the platform. $440+N-600=60$, so $N=\mathbf{220}$ **N**.

**🔍 Test with the platform.** $440-220-200=20=20\cdot1$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B15](./02-solved-numericals.md#b15) · [M8](./02-solved-numericals.md#m8) · [A7](./02-solved-numericals.md#a7) · [P25](./03-practice.md#p25) · [JM2](./06-iit-jee.md#jm2) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** So far all floors were smooth. A real floor answers back, and its answer **changes**.

---

<a id="3-friction"></a>
## 🤿 3. Friction: assume, check, correct

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** every surface gives $N$ and perhaps friction.<br>
**The next question:** how large is this friction? There is no single formula.

🎬 The pull grows. Friction grows with it, up to its limit. Then the block slips and friction drops a little.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The pull grows: friction follows, then the block slips">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Friction: assume, check, correct">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** As long as nothing slips, friction gives **exactly what is needed**. You pull with $10$ N, it holds with $10$ N.

**Step 2.** It has a limit: $f_s\le\mu_sN$. When it slips, $f=\mu_kN$, and that no longer depends on the pull.

**Step 3.** You do not know which case you have? **Assume** it holds. Find the friction that would be **needed**.

**Step 4.** **Check:** needed $\le\mu_sN$? Good, finished. The friction is the needed value.

**Step 5.** Needed $\gt\mu_sN$? Your guess was wrong. **Correct:** start again with $f=\mu_kN$, against the sliding.

**⭐ Result.** Holds: $f=$ what is needed, $\le\mu_sN$. Slips: $f=\mu_kN$.

**📎 Also useful.**

- Direction: switch the friction off in your mind. Which way would it slide? Friction acts the other way.
- On a slope it starts to slip at $\tan\theta=\mu_s$.
- Walking, driving, a box on a truck: here friction acts **along** the motion.

</details>

> 🔑 **Key idea:** Friction works against the **sliding** between two surfaces, not against the motion.

> 💡 **Tip:** "Find the **range** of $F$ (or $m$, $a$, $v$)" means two limits. At one limit friction points one way, at the other it has turned round.

> ⚠️ **Careful:** $f=\mu_sN$ is true only at the last moment before it slips.



### ✋ Your turn

A $10$ kg box, $\mu_s=0.5$, $\mu_k=0.4$. You pull flat with $30$ N, then with $60$ N. Find friction and acceleration each time.

<details><summary>💡 Hint</summary>

What is the limit? Compare the needed friction with it.

</details>

<details><summary>✅ Answer</summary>

Limit $50$ N. $30$ N: holds, $f=\mathbf{30}$ **N**, $a=0$. $60$ N: slips, $f=\mathbf{40}$ **N**, $a=\mathbf2\ \mathrm{m/s^2}$.

</details>

### 🎓 Exam level

A $2$ kg block lies on a $4$ kg block on a smooth floor. Between them $\mu_s=0.5$, $\mu_k=0.3$. You pull the **lower** block. Up to which force do they stay together? What happens at $42$ N?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

What moves the upper block at all? How strongly can this force speed it up at most?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Only friction moves the upper block. At most $\mu_smg=10$ N, so $a\le5\ \mathrm{m/s^2}$.

**Step 2.** Together: $F=(2+4)\cdot5=\mathbf{30}$ **N** at most.

**Step 3.** $42$ N is more: they slip, $f=0.3\cdot20=6$ N. Upper block: $\frac62=\mathbf3\ \mathrm{m/s^2}$. Lower block: $\frac{42-6}4=\mathbf9\ \mathrm{m/s^2}$.

**🔍 Test.** The lower one is faster, the upper one stays behind. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [M2](./02-solved-numericals.md#m2) · [M4](./02-solved-numericals.md#m4) · [M6](./02-solved-numericals.md#m6) · [A2](./02-solved-numericals.md#a2) · [JM6](./06-iit-jee.md#jm6) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** Seen from the lower block, the upper one slides **backwards**, though nobody pushes it backwards. What does one feel on an accelerating seat?

---

<a id="4-frames"></a>
## 🤿 4. Forces from your own seat

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** the real forces on a body.<br>
**The next question:** the bus brakes and you are thrown forward. **Who** pushes you?

<img src="./assets/deep/depth4.webp" width="600" alt="4. Forces from your own seat">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Nobody. Seen from the road you simply keep your velocity, while the bus gets slower. From the ground real forces are enough, **always**.

**Step 2.** But the calculation is often easier from the seat. If the seat has the acceleration $\vec a_0$, everything else seems to have an extra $-\vec a_0$ (Kinematics: change the observer).

**Step 3.** So in the seat add one helper force to every body: $-m\vec a_0$. It has no giver. It only repairs the view.

**Step 4.** What **rests** on the seat is now in balance. The lamp: $T\cos\theta=mg$ and $T\sin\theta=ma_0$, so $\tan\theta=\dfrac{a_0}g$.

**Step 5.** You can also say: in this seat gravity itself is tilted and stronger, $g_{\text{eff}}=\sqrt{g^2+a_0^2}$. In a lift going up: $g+a_0$.

**⭐ Result.** In the accelerating seat: real forces **and** $-m\vec a_0$. Then solve as if the seat stood still.

**📎 Also useful.**

- Lift in free fall: $g_{\text{eff}}=0$, the scale shows nothing.
- In the lift everything with $g$ changes: weight, friction, pendulum, pulley.

</details>

> 🔑 **Key idea:** Choose the seat in which the body **rests**. Then a hard problem becomes a balance of forces.

> 📝 **Note:** The direction of the **acceleration** counts, not of the motion. A lift that goes up and brakes feels light.

> ⚠️ **Careful:** Do not mix. If you write $m\frac{v^2}r$ outward as a force **and** use it again as $ma$, you have counted it twice.



### ✋ Your turn

In an accelerating car a $0.2$ kg bob hangs at $37^\circ$ to the vertical ($\tan=0.75$). Find the acceleration and the tension.

<details><summary>💡 Hint</summary>

From the seat the bob rests. Three forces.

</details>

<details><summary>✅ Answer</summary>

$a=g\tan\theta=\mathbf{7.5}\ \mathrm{m/s^2}$. $g_{\text{eff}}=12.5$, $T=0.2\cdot12.5=\mathbf{2.5}$ **N**.

</details>

### 🎓 Exam level

A $1$ kg block lies on a smooth wedge of $37^\circ$ ($\sin=0.6$, $\cos=0.8$). The wedge is pushed so that the block could ride along. Which acceleration lets the block rest on the wedge? What does the block do at $10\ \mathrm{m/s^2}$, and how large is $N$ then?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Sit on the wedge. The helper force is horizontal. Split everything along the slope and across it.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Along the slope: up $ma_0\cos\theta$, down $mg\sin\theta$. Balance: $a_0=g\tan\theta=\mathbf{7.5}\ \mathrm{m/s^2}$.

**Step 2.** At $a_0=10$: $10\cdot0.8-10\cdot0.6=\mathbf2\ \mathrm{m/s^2}$ **up** the slope, seen from the wedge.

**Step 3.** Across: $N=m(g\cos\theta+a_0\sin\theta)=8+6=\mathbf{14}$ **N**.

**🔍 Test.** More push than needed drives it upward. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [A10](./02-solved-numericals.md#a10) · [P23](./03-practice.md#p23) · [JM1](./06-iit-jee.md#jm1) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** The same trick opens the hardest pulley problems: pulleys that hang on pulleys.

---

<a id="8-equivalent"></a>
## 🤿 5. Pulleys inside pulleys

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** system and cut (depth 2), and how to sit on an accelerating seat (depth 4).<br>
**The next question:** the two ends of a rope move differently. What joins them?

🎬 The hand pulls two metres of rope. The load rises one metre, because both strings beside it get shorter.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Movable pulley: the rope end moves twice as far as the load">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Pulleys inside pulleys">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A light string needs no force for itself. So it pulls with the **same** $T$ at both ends, also round a light smooth pulley.

**Step 2.** Its **length** never changes. Fixed pulley: one side down by $x$, the other up by $x$, same $a$. For $m_1\gt m_2$: $m_1g-T=m_1a$ and $T-m_2g=m_2a$. Add them: $T$ goes away.

**Step 3.** Movable pulley: two strings get shorter together. Load up by $x$, hand $2x$. The force is halved, the way is doubled.

**Step 4.** A pair $m_1,m_2$ on a pulley that **itself** rises with $a$? Sit on this pulley: gravity is $g+a$ there. $T=\dfrac{2m_1m_2}{m_1+m_2}(g+a)$.

**Step 5.** The upper string carries $2T=\dfrac{4m_1m_2}{m_1+m_2}(g+a)$. Exactly like **one** mass $m_{eq}$. So replace the whole pair by it.

**⭐ Result.** $$a=\frac{m_1-m_2}{m_1+m_2}g\qquad T=\frac{2m_1m_2}{m_1+m_2}g\qquad m_{eq}=\frac{4m_1m_2}{m_1+m_2}$$

**📎 Also useful.**

- $m_{eq}$ is less than $m_1+m_2$, unless both are equal.
- The axle of the fixed pulley carries $2T$, not the whole weight.

</details>

> 🔑 **Key idea:** Write the length of the string, then take the slope twice. That gives the link between the accelerations.

> 💡 **Tip:** First find $m_{eq}$ of the lowest pair. Then only a simple pulley is left.

> ⚠️ **Careful:** Only for **light** strings and **light, smooth** pulleys. Otherwise $T$ is not the same on both sides.



### ✋ Your turn

$3$ kg and $2$ kg hang over a fixed smooth pulley. Find $a$, $T$ and the force on the axle.

<details><summary>💡 Hint</summary>

System: what drives, what is moved?

</details>

<details><summary>✅ Answer</summary>

$a=\frac{30-20}5=\mathbf2\ \mathrm{m/s^2}$. $T=2\cdot(10+2)=\mathbf{24}$ **N**. Axle: $\mathbf{48}$ **N**, less than the weight of $50$ N.

</details>

### 🎓 Exam level

Over a fixed pulley hangs $5$ kg on one side. On the other side hangs a light pulley with $1$ kg and $3$ kg. Find the accelerations of all three masses.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Replace the lower pair by one mass. Then sit on the lower pulley.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $m_{eq}=\dfrac{4\cdot1\cdot3}4=3$ kg. So $5$ against $3$: $a=\dfrac28\cdot10=2.5$. The $5$ kg goes **down** with $\mathbf{2.5}\ \mathrm{m/s^2}$, the lower pulley goes up.

**Step 2.** On this pulley $g_{\text{eff}}=12.5$. The pair: $\dfrac{3-1}4\cdot12.5=6.25$.

**Step 3.** Back to the ground: $1$ kg: $2.5+6.25=\mathbf{8.75}$ up. $3$ kg: $6.25-2.5=\mathbf{3.75}\ \mathrm{m/s^2}$ down.

**🔍 Test.** Lower string $T=\frac{2\cdot3}4\cdot12.5=18.75$ N. On $1$ kg: $18.75-10=8.75$. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [M5](./02-solved-numericals.md#m5) · [A3](./02-solved-numericals.md#a3) · [P20](./03-practice.md#p20) · [P33](./03-practice.md#p33) · [JM7](./06-iit-jee.md#jm7) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Until now the acceleration changed the speed. What if the force only **turns** the velocity?

---

<a id="5-circular"></a>
## 🤿 6. Round the curve

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** turning needs an acceleration $\frac{v^2}r$ towards the centre (Kinematics, last depth).<br>
**The next question:** which force gives it?

🎬 The weight stays the same. The string pulls most at the bottom and least at the top.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: A ball on a string in a vertical circle">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Round the curve">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** There is **no new force**. Draw the real ones as always. Their sum towards the centre must be $\dfrac{mv^2}r$.

**Step 2.** So ask: **who** pulls inward here? Flat road: friction. Conical pendulum: a part of $T$. Planet: gravity.

**Step 3.** Find the centre and the radius first. A bob that circles on a string of length $L$ at the angle $\theta$ has $r=L\sin\theta$, not $L$.

**Step 4.** Does the speed change, too? Then there is a second equation along the path: $F_t=ma_t$. In a vertical circle take $v$ from the energy.

**Step 5.** Vertical circle, top: $T+mg=\dfrac{mv^2}r$. The string is just tight at $T=0$: $v_{top}^2=gr$. Energy down to the bottom: $v_{bottom}^2=gr+4gr=5gr$.

**⭐ Result.** $$\sum F_{\text{inward}}=\frac{mv^2}r\qquad\sum F_{\text{along}}=ma_t$$

Full circle on a string: $v_{bottom}^2\ge5gr$

**📎 Also useful.**

- Speeding up on a flat curve: one friction does both jobs, $\sqrt{a_c^2+a_t^2}\le\mu_sg$.
- $T_{bottom}-T_{top}=6mg$.
- Bridge: $N=mg-\frac{mv^2}r$. Dip: $N=mg+\frac{mv^2}r$.

</details>

> 🔑 **Key idea:** "Centripetal force" is a **job**, not a force. Some real force must do it.

> 💡 **Tip:** Contact is lost: put $N=0$. The string goes slack: put $T=0$. The condition appears by itself.

> ⚠️ **Careful:** Never draw $\frac{mv^2}r$ into the free-body diagram.



### ✋ Your turn

A car takes a flat curve with $r=50$ m, $\mu_s=0.5$. What is its greatest speed? Does a heavy lorry have to go slower?

<details><summary>💡 Hint</summary>

Who pulls inward, and how much can it give?

</details>

<details><summary>✅ Answer</summary>

$\frac{mv^2}r=\mu_smg$: $v=\sqrt{0.5\cdot10\cdot50}=\mathbf{15.8}$ **m/s**. The mass cancels: the **same** for the lorry.

</details>

### 🎓 Exam level

A bob on a string of length $L$ gets the speed $u=\sqrt{3.5\ gL}$ at the lowest point. At which height above the lowest point does the string go slack?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

It passes the height of the centre but does not reach the top. Write two equations at the angle $\phi$ above the horizontal: energy, and inward with $T=0$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Inward: only the part $mg\sin\phi$ of the weight. $T=0$: $v^2=gL\sin\phi$.

**Step 2.** Energy: $v^2=3.5gL-2gL(1+\sin\phi)$.

**Step 3.** Equal: $3\sin\phi=1.5$, $\phi=30^\circ$. Height $L+L\sin\phi=\mathbf{1.5\ L}$.

**🔍 Test.** With $5gL$ it would give $\sin\phi=1$: the top. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [M13](./02-solved-numericals.md#m13) · [M15](./02-solved-numericals.md#m15) · [A4](./02-solved-numericals.md#a4) · [A6](./02-solved-numericals.md#a6) · [A15](./02-solved-numericals.md#a15) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** In a fast curve the road is tilted. Look at its force picture. You have already seen it at depth 4.

---

<a id="6-same"></a>
## 🤿 7. Two twins: banked road and wedge

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** the block that rides on a pushed wedge (depth 4) and the curve (depth 6).<br>
**The next question:** do I have to learn a new formula for the banked road?

<img src="./assets/deep/depth7.webp" width="600" alt="7. Banked road and wedge">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Draw both free bodies. Weight down, $N$ at a right angle to the slope. **The same picture.**

**Step 2.** And the same need: a **horizontal** acceleration. For the wedge it is $a$, for the car $\dfrac{v^2}r$, towards the centre.

**Step 3.** Smooth: $N\cos\theta=mg$ and $N\sin\theta=ma_h$. Divide: $a_h=g\tan\theta$.

**Step 4.** With friction at its limit, $N$ and $f$ together are one push, turned by the friction angle $\lambda$, where $\tan\lambda=\mu_s$. So simply $a_h=g\tan(\theta\pm\lambda)$.

**Step 5.** Plus: the car is fast and would slide **up**, friction points down. Minus: it is slow and would slide down.

**⭐ Result.** $$a_h=g\tan(\theta\pm\lambda)=g\ \frac{\tan\theta\pm\mu_s}{1\mp\mu_s\tan\theta}$$

Road: $a_h=\dfrac{v^2}r$. Wedge: $a_h=a$.

**📎 Also useful.**

| | Road | Wedge |
|---|---|---|
| plus | greatest speed | about to slip up |
| minus | least speed | about to slip down |
| $\mu_s=0$ | $v^2=rg\tan\theta$ | $a=g\tan\theta$ |

</details>

> 🔑 **Key idea:** Same free-body diagram, same equations. Learn pictures, not formulas.

> 📝 **Note:** $\lambda\ge\theta$: no lower limit, the car can even stand there. $\theta+\lambda\ge90^\circ$: no upper limit from slipping.

> ⚠️ **Careful:** On a banked road $N\ne mg\cos\theta$. The acceleration is horizontal, not along the slope.



### ✋ Your turn

A bend with $r=30$ m is banked with $\tan\theta=0.75$. At which speed does a car need no friction at all?

<details><summary>💡 Hint</summary>

Smooth twin: $a_h=g\tan\theta$.

</details>

<details><summary>✅ Answer</summary>

$v^2=30\cdot10\cdot0.75=225$, $v=\mathbf{15}$ **m/s**.

</details>

### 🎓 Exam level

A bend with $r=30$ m is banked at $45^\circ$, $\mu_s=0.5$. Find the least and the greatest safe speed.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two limits: friction points up the slope in one case and down in the other.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Greatest:** $a_h=10\cdot\dfrac{1+0.5}{1-0.5}=30$, $v=\sqrt{30\cdot30}=\mathbf{30}$ **m/s**.

**Least:** $a_h=10\cdot\dfrac{1-0.5}{1+0.5}=\dfrac{10}3$, $v=\sqrt{30\cdot\frac{10}3}=\mathbf{10}$ **m/s**.

**🔍 Test.** Without friction $\sqrt{300}=17.3$ m/s lies between them. Right.

</details>

🎯 **More of this kind:** [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A10](./02-solved-numericals.md#a10) · [P14](./03-practice.md#p14) · [P39](./03-practice.md#p39)

⬇️ **Why go deeper?** All these were steady situations. What happens in the very first moment after something breaks?

---

<a id="7-sudden"></a>
## 🤿 8. Just after the cut

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** how to find all forces in balance.<br>
**The next question:** the string is cut **now**. Which forces are still the same, and which change at once?

<img src="./assets/deep/depth8.webp" width="600" alt="8. Just after the cut">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Places and velocities cannot jump. In no time there is no way.

**Step 2.** A **spring** pulls with $kx$. Its length $x$ had no time to change. So its force is **the same** just after the cut.

**Step 3.** A **string** does not stretch. It pulls with whatever is needed, like the normal force and static friction. These forces **can jump**.

**Step 4.** The method: find all forces **before** the cut. Keep the springs. Take the cut string away. Calculate the rest new.

**Step 5.** In the picture: before, the spring carries both, $(m_A+m_B)g$. After the cut it still does. So A is pulled up with $m_Bg$ too much, and B falls freely.

**⭐ Result.** Spring: remembers. String, $N$, friction: adapt at once.

**📎 Also useful.**

- If one **end of a spring** becomes free, a light spring loses its force at once.
- At $v=0$ there is no $\frac{mv^2}r$: no acceleration along the remaining string.

</details>

> 🔑 **Key idea:** Spring forces need time. Contact and string forces do not.

> 💡 **Tip:** Draw two pictures, "before" and "just after". Copy the spring force from the first into the second.

> ⚠️ **Careful:** Do not say "the block was at rest, so $a=0$". Its velocity is zero, its acceleration is not.



### ✋ Your turn

In the picture A has $2$ kg and B $3$ kg. Find both accelerations just after the string is cut.

<details><summary>💡 Hint</summary>

How strongly did the spring pull before?

</details>

<details><summary>✅ Answer</summary>

Spring $50$ N before and after. A: $\frac{50-20}2=\mathbf{15}\ \mathrm{m/s^2}$ up. B: $\mathbf{10}\ \mathrm{m/s^2}$ down.

</details>

### 🎓 Exam level

A bob is held by a string at $37^\circ$ to the vertical and by a second, horizontal string. The horizontal string is cut. Compare the tension of the other string before and just after, and find the acceleration of the bob.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Before: balance in two directions. After: the bob can only start at a right angle to the string. Which axis has zero acceleration now?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Before.** Up and down: $T\cos\theta=mg$, $T=\dfrac{mg}{0.8}=1.25\ mg$.

**Just after.** $v=0$, so nothing along the string: $T^{\prime}=mg\cos\theta=0.8\ mg$. Ratio $\dfrac{T^{\prime}}T=\cos^2\theta=\mathbf{0.64}$.

**Acceleration** at a right angle to the string: $g\sin\theta=\mathbf6\ \mathrm{m/s^2}$.

**🔍 Test.** The tension **jumps**. That is allowed for a string. Right.

</details>

🎯 **More of this kind:** [A13](./02-solved-numericals.md#a13) · [P41](./03-practice.md#p41) · [P45](./03-practice.md#p45) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** One law still hides a word we never used: what if the **mass** itself changes, or a force acts only for a moment?

---

<a id="9-momentum"></a>
## 🤿 9. Momentum: the law behind the law

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** $F=ma$ for a body of fixed mass.<br>
**The next question:** what about a hit of a thousandth of a second, or a rocket that burns its own mass?

<img src="./assets/deep/depth9.webp" width="600" alt="9. Momentum">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Newton wrote it more deeply: force is the **change of momentum per second**, $\vec F=\dfrac{d\vec p}{dt}$ with $\vec p=m\vec v$. Fixed mass gives back $F=ma$.

**Step 2.** Turn it round: $\Delta p=\int F\ dt$, the **area** under $F$–$t$. A short hard hit and a long soft push can have the same area. That is why you bend your knees.

**Step 3.** Inside a system forces come in pairs, equal and opposite, for the same time. Their areas cancel. **No outer force: the total momentum stays.**

**Step 4.** A stream: every second the mass $\dfrac{dm}{dt}$ changes its velocity by $u$. The force for that: $F=u\dfrac{dm}{dt}$.

**Step 5.** Rocket: it throws gas back with $u$ and gets the thrust $u\dfrac{dm}{dt}$. Sand that falls on a belt: the belt must give it $v$, so $F=v\dfrac{dm}{dt}$.

**⭐ Result.** $$\vec F=\frac{d\vec p}{dt}\qquad\int F\ dt=\Delta p\qquad F_{\text{stream}}=u\frac{dm}{dt}$$

**📎 Also useful.**

- $u$ is the velocity of the new or lost mass **seen from the body**.
- Sand that simply **leaks out** gives no push: it leaves with the speed of the cart.
- Steady force of a machine gun: bullets per second times $mv$.

</details>

> 🔑 **Key idea:** Ask "how much momentum changes in one second?" Streams, hits and rockets become one-line problems.

> 💡 **Tip:** For a rebound use signs. $20$ m/s in and $30$ m/s back is a change of $50$ m/s.

> ⚠️ **Careful:** Momentum stays only in a direction **without** outer force.



### ✋ Your turn

A $0.15$ kg ball comes with $20$ m/s and goes straight back with $30$ m/s. The bat touches it for $0.005$ s. Find the average force.

<details><summary>💡 Hint</summary>

Signs! Then change of momentum ÷ time.

</details>

<details><summary>✅ Answer</summary>

$\Delta p=0.15\cdot50=7.5$ N s. $F=\frac{7.5}{0.005}=\mathbf{1500}$ **N**.

</details>

### 🎓 Exam level

A chain (mass $M$, length $L$) hangs just above a scale and is let go. What does the scale show when the length $x$ has landed?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two jobs: carry what lies there, and stop what arrives in this moment.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Lying part: weight $\dfrac{Mgx}L$.

**Step 2.** The arriving links fall with $v^2=2gx$. Mass per second: $\dfrac ML v$. Stopping force: $\dfrac MLv\cdot v=\dfrac{2Mgx}L$.

**Step 3.** Together $\mathbf{\dfrac{3Mgx}L}$: three times the weight that lies there.

**🔍 Test.** At the last moment $3Mg$, a moment later only $Mg$. Stopping is over. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B12](./02-solved-numericals.md#b12) · [M14](./02-solved-numericals.md#m14) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [JM4](./06-iit-jee.md#jm4) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Name every force | 1, 3, 6, 8 | Every force has a giver. Some know their size, some adapt. |
| Choose the body | 2, 5, 9 | One block, all blocks or a stream: you decide where to cut. |
| Choose the seat | 4, 5, 7 | Sit where things rest. Add $-m\vec a_0$ and balance. |

### 🏁 The last dive

In a lift that goes up with $2.5\ \mathrm{m/s^2}$ stands a table. On it lies a $3$ kg block A ($\mu_s=0.5$, $\mu_k=0.4$). A string leads from A over a smooth pulley at the edge to a $2$ kg block B, which hangs freely. Find the acceleration seen from the lift, the tension, and the acceleration of B **seen from the ground**.

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Choose the seat: the lift (depth 4). What is $g$ there?
2. Does A slip at all? Assume, check, correct (depth 3). Note that $N$ has changed, too.
3. System, then cut (depth 2).
4. Back to the ground.

</details>

<details><summary>✅ <b>Solution</b></summary>

**The seat (depth 4).** In the lift $g_{\text{eff}}=12.5\ \mathrm{m/s^2}$.

**Does it slip (depth 3)?** B pulls with $2\cdot12.5=25$ N. Friction holds at most $0.5\cdot3\cdot12.5=18.75$ N. It slips, $f=0.4\cdot37.5=15$ N.

**System (depth 2).** $a=\dfrac{25-15}5=\mathbf2\ \mathrm{m/s^2}$.

**Cut.** On A: $T-15=3\cdot2$, so $T=\mathbf{21}$ **N**.

**Ground.** B goes down with $2$ in a lift that goes up with $2.5$: $\mathbf{0.5}\ \mathrm{m/s^2}$ **upward**.

**🔍 Does it make sense?** On B from the ground: $21-20=1$ N up, $\frac12=0.5$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Mountain rescue](https://namansinghpatel.github.io/JEE-Forge/play/laws-of-motion.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Units.** $\frac{F}{m}$ is m/s$^2$. A $\mu$ has no unit.
- **Extreme values.** $m_1=m_2$: an Atwood machine must rest. $m_2=0$: free fall. $\mu=0$: the smooth formula.
- **Special angle.** $\theta=0$: nothing slides. $\theta=90^\circ$: free fall.
- **Size.** Without an engine or a hand nothing falls faster than $g$ by gravity alone.
- **Tension.** It must lie between the two weights of a simple pulley.

</details>

> 💡 **Tip:** After every friction result put it back: is the friction really at most $\mu_sN$? This one check saves most lost marks.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> ⚠️ **Careful:**
>
> - [ ] **Weight and normal force are no third-law pair.** Both act on the same body.
> - [ ] **$N$ is not always $mg$.** Work it out.
> - [ ] **$f=\mu_sN$** only at the point of slipping.
> - [ ] **Friction can act along the motion.** It works against the sliding.
> - [ ] **Kinetic friction follows the sliding velocity,** not the applied force.
> - [ ] **Lift:** the direction of the acceleration counts, not of the motion.
> - [ ] **Same tension along a string** only if string and pulley are light and the pulley is smooth.
> - [ ] **The axle of a pulley carries $2T$,** not the total weight.
> - [ ] **Centripetal force** is not drawn in a free-body diagram.
> - [ ] **Vertical circle:** $T_{bottom}-T_{top}=6mg$, not $2mg$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
