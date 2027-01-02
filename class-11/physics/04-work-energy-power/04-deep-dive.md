# Work, Energy and Power — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [Coaster park](https://namansinghpatel.github.io/JEE-Forge/play/work-energy-power.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Force over a distance: work](#3-area)
2. [Work turns into speed](#1-when-work-energy)
3. [Energy that can be saved](#2-conservation)
4. [The landscape of $U$](#4-force-from-potential)
5. [Power: energy per second](#6-power)
6. [The chain: energy, force, flight](#9-chain)
7. [Collisions: momentum first](#5-collisions)
8. [Seen from the centre of mass](#8-one-idea)
9. [The bottom: everything together](#bottom)
10. [Check your answer in ten seconds](#8-checks)
11. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="3-area"></a>
## 🤿 1. Force over a distance: work

🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** a force changes the velocity (Laws of Motion).<br>
**The next question:** if it acts along a whole way, can we put its effect into **one number**?

🎬 The block moves and the force grows. The yellow area under the force is the work done so far.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The force grows with the distance: the area is the work">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Work as an area">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** You push with $F$ along the way $d$. Twice the force or twice the way: twice the effect. So $W=F\cdot d$.

**Step 2.** You push at an angle? Only the part **along the way** helps: $W=Fd\cos\theta=\vec F\cdot\vec d$.

**Step 3.** At a right angle the work is **zero**. Against the motion it is **negative**: the force takes something away.

**Step 4.** The force changes on the way? Cut the way into thin strips. In each strip $F$ hardly changes: $F\cdot\Delta x$ is a thin **area**. Add them: $W=\int F\ dx$.

**Step 5.** A spring pulls back with $kx$. The area is a triangle with base $x$ and height $kx$: $\dfrac12kx^2$.

**⭐ Result.** $$W=\vec F\cdot\vec d=Fd\cos\theta\qquad W=\int F\ dx$$

Work is the area under $F$–$x$.

**📎 Also useful.**

- Area below the axis counts minus.
- Spring from $x_1$ to $x_2$: $\frac12k(x_2^2-x_1^2)$, **not** $\frac12k(x_2-x_1)^2$.

</details>

> 🟡 **Key idea:** Time has an area, too: $F$–$t$ gives momentum (Laws of Motion). $F$–$x$ gives work.

> 🟢 **Tip:** For a force that grows evenly take the average force times the way. No integral needed.

> 🔴 **Careful:** Carrying a heavy bag along a flat road does **no** work on the bag: force up, way sideways.



### ✋ Your turn

A force grows evenly from $0$ to $20$ N over $4$ m, then stays at $20$ N for $3$ m. Find the work.

<details><summary>💡 Hint</summary>

Triangle and rectangle.

</details>

<details><summary>✅ Answer</summary>

$\frac12\cdot4\cdot20+3\cdot20=40+60=\mathbf{100}$ **J**.

</details>

### 🎓 Exam level

A bucket with $10$ kg of water is pulled up $20$ m slowly. Water leaks out evenly, and only $6$ kg arrive. Find the work (the bucket itself is light).

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

The force falls in a straight line over the height. What is its average?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Force at the start $100$ N, at the end $60$ N, evenly in between.

**Step 2.** Average $80$ N. $W=80\cdot20=\mathbf{1600}$ **J**.

**🔍 Test.** Between $60\cdot20=1200$ J and $100\cdot20=2000$ J. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B5](./02-solved-numericals.md#b5) · [B7](./02-solved-numericals.md#b7) · [P4](./03-practice.md#p4) · [P6](./03-practice.md#p6) · [M15](./02-solved-numericals.md#m15) · [JM1](./06-iit-jee.md#jm1)

⬇️ **Why go deeper?** Now we have a number. What is it good for?

---

<a id="1-when-work-energy"></a>
## 🤿 2. Work turns into speed

🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** work is the area under $F$–$x$.<br>
**The next question:** what does a body **get** from this work?

<img src="./assets/deep/depth2.webp" width="600" alt="2. Work turns into speed">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Newton: $F=ma$. Distance matters, not time, so write $a=v\dfrac{dv}{dx}$ (Kinematics, depth 3).

**Step 2.** $F\ dx=mv\ dv$. Add up the whole way: left the work, right $\dfrac12mv^2-\dfrac12mu^2$.

**Step 3.** So the work of **all** forces together is the change of one quantity: the kinetic energy $K=\dfrac12mv^2$.

**Step 4.** Braking: the force takes $F\cdot d=\dfrac12mv^2$. Twice the speed has **four** times the energy, so four times the way.

**Step 5.** **When do I use it?** The question joins force, distance and speed, and nobody asks for the time.

**⭐ Result.** $$W_{\text{all forces}}=\Delta K=\frac12mv^2-\frac12mu^2$$

**📎 Also useful.**

- With momentum: $K=\frac{p^2}{2m}$. Same $p$: the light body has more $K$.
- Time asked? Then $F=ma$ or momentum.

</details>

> 🟡 **Key idea:** Force and distance and speed, no time: use energy. One equation without directions instead of two with directions.

> 🟢 **Tip:** Small changes: $1\ \%$ more speed is about $2\ \%$ more $K$. For large changes square it properly.

> 🔴 **Careful:** It is the work of **all** forces, friction and gravity too, not only of your hand.



### ✋ Your turn

A bullet loses half its speed in the first $3$ cm of a plank. How much farther does it go? (same force all the time)

<details><summary>💡 Hint</summary>

How much of its energy is left after $3$ cm?

</details>

<details><summary>✅ Answer</summary>

Half the speed: $\frac14$ of $K$ is left, $\frac34$ was used for $3$ cm. So $\frac14$ lasts for $\mathbf1$ **cm**.

</details>

### 🎓 Exam level

A $2$ kg block rests on the floor, $\mu_k=0.5$. You pull it flat with $20$ N over $5$ m and then let go. How fast is it then? How far does it slide on?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Energy twice: with your pull, then without it. Or once for the whole way!

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Friction $0.5\cdot20=10$ N. $(20-10)\cdot5=50=\dfrac12\cdot2\cdot v^2$: $v=\mathbf{7.1}$ **m/s**.

**Step 2.** $10\cdot d=50$: $d=\mathbf5$ **m**.

**🔍 Test in one line.** From rest to rest: your work $100$ J $=$ friction $10\cdot(5+5)$ J. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B6](./02-solved-numericals.md#b6) · [M8](./02-solved-numericals.md#m8) · [P5](./03-practice.md#p5) · [P15](./03-practice.md#p15) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** Friction eats the energy. But if you lift a stone, the work is not gone: it comes back when you let it fall.

---

<a id="2-conservation"></a>
## 🤿 3. Energy that can be saved

🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** work of all forces $=\Delta K$.<br>
**The next question:** gravity first takes speed and then gives it back. Can we keep **accounts** of that?

🎬 The ball slows down going up and gets everything back. The red and the blue part change places. The whole bar stays.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: A ball in a bowl: K and U change places, the sum stays">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Energy that can be saved">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Lift a body by $h$: gravity does the work $-mgh$. Whether straight up or on a long ramp: only the **height** counts.

**Step 2.** So this work can be booked as savings: $U=mgh$. The same for a spring: $U=\dfrac12kx^2$.

**Step 3.** Gravity does $-\Delta U$. Put it into $W=\Delta K$: $-\Delta U=\Delta K$, so $K+U$ does **not change**.

**Step 4.** Friction never gives anything back. It takes $f\cdot$ (length of the **path**), there and back.

**Step 5.** So the complete account: start $=$ end $+$ loss.

**⭐ Result.** $$K_1+U_1=K_2+U_2+f\cdot(\text{path length})$$

**📎 Also useful.**

- Conservative force: the work depends only on start and end. Once round and back: zero.
- Choose the zero of height where it suits you.
- Heat made by friction $=$ friction times path.

</details>

> 🟡 **Key idea:** Choose two moments, write both accounts, compare. What happens between them does not matter.

> 🟢 **Tip:** A smooth slide of any shape gives the same speed at the bottom: $v=\sqrt{2gh}$.

> 🔴 **Careful:** Never count gravity twice: **either** as work **or** as $U$.



### ✋ Your turn

A child slides $5$ m down (height), once on a straight slide, once on a curved one, both smooth. How fast is it at the bottom each time?

<details><summary>💡 Hint</summary>

Only the heights count.

</details>

<details><summary>✅ Answer</summary>

$v=\sqrt{2\cdot10\cdot5}=\mathbf{10}$ **m/s** both times. Only the **time** is different.

</details>

### 🎓 Exam level

A $2$ kg block falls from $0.8$ m above an upright spring with $k=1000$ N/m. How far is the spring pressed together at most? Where is the block fastest?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Greatest compression: what is the speed there? And gravity goes on working while the spring is pressed.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Start at rest, end at rest: $mg(h+x)=\dfrac12kx^2$.

**Step 2.** $20(0.8+x)=500x^2$: $x=\dfrac{20+\sqrt{400+32000}}{1000}=\mathbf{0.2}$ **m**.

**Step 3.** Fastest where no net force acts: $kx=mg$, $x=\mathbf{2}$ **cm**, **not** at the first touch.

**🔍 Test.** $20\cdot1=20$ J and $500\cdot0.04=20$ J. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B15](./02-solved-numericals.md#b15) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [A1](./02-solved-numericals.md#a1) · [P19](./03-practice.md#p19) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Savings depend on the place. Draw them over the place, and you see the whole motion in one picture.

---

<a id="4-force-from-potential"></a>
## 🤿 4. The landscape of $U$

🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $K+U$ stays the same.<br>
**The next question:** what does a curve of $U$ over $x$ tell me about the **force** and the motion?

🎬 The ball rolls in the right valley. It turns round where the curve reaches its energy line.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: A ball on the landscape of U: it turns where its energy line meets the curve">

<img src="./assets/deep/depth4.webp" width="600" alt="4. The landscape of U">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Gravity does the work $F\ dx=-dU$. So $F=-\dfrac{dU}{dx}$: the force is the slope of the curve, **downhill**.

**Step 2.** Think of a ball on hills. It is pushed towards lower $U$. Steep curve: strong force. Flat: no force.

**Step 3.** Flat places are in balance. **Valley:** pushed a little, it comes back: stable. **Top:** it rolls away: unstable.

**Step 4.** Draw the energy $E$ as a flat line. The gap between the line and the curve is $K$. Where they meet, $K=0$: it **turns round**.

**Step 5.** So with one look: can it cross the hill? Only if $E$ is higher than the top.

**⭐ Result.** $$F=-\frac{dU}{dx}$$

Valley: stable. Top: unstable. $E=U$: turning point.

**📎 Also useful.**

- Minimum: $\frac{d^2U}{dx^2}\gt0$. Maximum: $\lt0$.
- Close to a valley every curve looks like $\frac12kx^2$ with $k=\frac{d^2U}{dx^2}$: the body swings like on a spring (chapter Oscillations).

</details>

> 🟡 **Key idea:** The curve is a landscape, the particle is a ball on it.

> 🟢 **Tip:** To escape needs $K\ge$ (top of the hill) $-$ ($U$ where it is now).

> 🔴 **Careful:** $U=0$ does not mean $F=0$. The **slope** decides.



### ✋ Your turn

$U=x^2-4x$ (SI units). Where is the body in balance? Is it stable? Find $F$ at $x=0$.

<details><summary>💡 Hint</summary>

Slope of $U$.

</details>

<details><summary>✅ Answer</summary>

$F=-(2x-4)=4-2x$. Balance at $x=\mathbf2$ **m**, a minimum: **stable**. At $x=0$: $F=\mathbf{+4}$ **N**, towards $x=2$.

</details>

### 🎓 Exam level

A $2$ kg body can move on the $x$ axis with $U=x^3-3x$ (joule, metre). It lies at rest in the valley. Which least speed must it get to escape? To which side?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

First find valley and top. Which height difference must it climb?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac{dU}{dx}=3x^2-3=0$: $x=\pm1$. Valley at $x=1$ ($U=-2$ J), top at $x=-1$ ($U=+2$ J).

**Step 2.** It needs $2-(-2)=4$ J: $\dfrac12\cdot2\cdot v^2=4$, $v=\mathbf2$ **m/s**.

**Step 3.** It escapes over the top to the **left**.

**🔍 Test.** To the right $x^3$ grows without end: no escape there. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [M2](./02-solved-numericals.md#m2) · [P7](./03-practice.md#p7) · [P17](./03-practice.md#p17) · [A10](./02-solved-numericals.md#a10) · [P40](./03-practice.md#p40) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** So far only "how much" counted. An engine is also asked: **how fast** can you deliver it?

---

<a id="6-power"></a>
## 🤿 5. Power: energy per second

🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** an engine does work.<br>
**The next question:** two engines do the same work, one in half the time. What is different? And why does every car have a top speed?

<img src="./assets/deep/depth5.webp" width="600" alt="5. Power">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Power is work per second: $P=\dfrac{dW}{dt}$. In a short time the work is $F\ dx$, so $P=F\dfrac{dx}{dt}=Fv$.

**Step 2.** Turn it round: $F=\dfrac Pv$. With the same power a **fast** car has **less** force left.

**Step 3.** The engine pulls with $\dfrac Pv$, air and road pull back. The difference speeds the car up.

**Step 4.** Top speed: nothing is left. $\dfrac Pv=F_{\text{back}}$, so $v_{max}=\dfrac P{F_{\text{back}}}$.

**Step 5.** Uphill a part of the weight also pulls back: $P=(mg\sin\theta+f)\ v$.

**⭐ Result.** $$P=\frac{dW}{dt}=\vec F\cdot\vec v\qquad v_{max}=\frac P{F_{\text{back}}}$$

**📎 Also useful.**

- Water pump: $P=\frac{mgh+\frac12mv^2}t$. Do not forget the speed of the water.
- Drag $\propto v^2$: power $\propto v^3$. Twice the speed needs 8 times the power.
- Constant power from rest: $v\propto\sqrt t$.

</details>

> 🟡 **Key idea:** Not the force but the power is the fixed budget of an engine.

> 🟢 **Tip:** Constant power $P$ for the time $t$ is simply the work $Pt$. Then use depth 2.

> 🔴 **Careful:** Constant **power** is not constant force. Then $v=u+at$ is wrong.



### ✋ Your turn

A $1000$ kg car has $30$ kW. Air and road pull back with $1000$ N (take it as constant). Find the top speed and the acceleration at $15$ m/s.

<details><summary>💡 Hint</summary>

Force of the engine at $15$ m/s?

</details>

<details><summary>✅ Answer</summary>

Top speed $\frac{30000}{1000}=\mathbf{30}$ **m/s**. At $15$ m/s: $2000$ N, $1000$ N are left: $\mathbf1\ \mathrm{m/s^2}$.

</details>

### 🎓 Exam level

A $1000$ kg car starts from rest with a constant power of $20$ kW, no losses. Find its speed after $10$ s and the distance.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Speed: all work becomes $K$. Distance: then you know $v(t)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $Pt=\dfrac12mv^2$: $v^2=\dfrac{2\cdot20000\cdot10}{1000}=400$, $v=\mathbf{20}$ **m/s**.

**Step 2.** $v\propto\sqrt t$. The area under it: $x=\dfrac23vt=\dfrac23\cdot20\cdot10=\mathbf{133}$ **m**.

**🔍 Test.** Constant acceleration would give $\frac12vt=100$ m. Here it is fast early, so it gets farther. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [M1](./02-solved-numericals.md#m1) · [M3](./02-solved-numericals.md#m3) · [P16](./03-practice.md#p16) · [P30](./03-practice.md#p30) · [JM5](./06-iit-jee.md#jm5) · [JM8](./06-iit-jee.md#jm8)

⬇️ **Why go deeper?** Energy gives speeds, forces give curves. The next problem needs **both**, and then Kinematics, too.

---

<a id="9-chain"></a>
## 🤿 6. The chain: energy, force, flight

🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** energy gives the speed at every height. The inward force gives $\frac{mv^2}r$ (Laws of Motion, depth 6).<br>
**The next question:** a bob is too slow for the full circle. **Where** does it leave the circle, and what then?

🎬 The bob climbs on the circle. At the green point the string goes slack. From there it is a thrown ball.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: The string goes slack and the bob flies on">

<img src="./assets/deep/depth6.webp" width="600" alt="6. The chain: energy, force, flight">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Stage 1, energy.** Start with $u$ at the lowest point. At the angle $\theta$ above the horizontal it is $\ell(1+\sin\theta)$ higher: $v^2=u^2-2g\ell(1+\sin\theta)$.

**Step 2.** **Stage 2, force.** Inward: $T+mg\sin\theta=\dfrac{mv^2}\ell$. Slack means $T=0$: $v^2=g\ell\sin\theta$.

**Step 3.** Two equations for $v^2$. Set them equal: $u^2=g\ell(2+3\sin\theta)$. That is the place.

**Step 4.** **Stage 3, flight.** It leaves at a right angle to the string with this $v$. Now only Kinematics is needed.

**Step 5.** For the full circle the place must be the top, $\sin\theta=1$: $u^2=5g\ell$.

**⭐ Result.** Slack at $\sin\theta=\dfrac{u^2-2g\ell}{3g\ell}$, if $2g\ell\lt u^2\lt5g\ell$.

**📎 Also useful.**

- $u^2\le2g\ell$: it only swings, the string stays tight.
- A **rod** can push, too: full circle already for $u^2=4g\ell$.
- Loop from rest: least start height $\frac52r$.
- Ball that slides down a smooth sphere: it leaves at $\cos\theta=\frac23$.

</details>

> 🟡 **Key idea:** Energy tells how fast. The force equation tells how long it stays. You always need both.

> 🟢 **Tip:** "Leaves the surface", "goes slack", "just makes it": put $N=0$ or $T=0$.

> 🔴 **Careful:** After the string goes slack the bob does **not** stop. It keeps its horizontal speed, so it never reaches $\frac{u^2}{2g}$.



### ✋ Your turn

A bob hangs at $\ell=0.8$ m. Which least speed at the bottom gives a full circle, on a string and on a light rod?

<details><summary>💡 Hint</summary>

At the top: string $T=0$, rod $v=0$.

</details>

<details><summary>✅ Answer</summary>

String: $\sqrt{5\cdot10\cdot0.8}=\mathbf{6.3}$ **m/s**. Rod: $\sqrt{4\cdot10\cdot0.8}=\mathbf{5.7}$ **m/s**.

</details>

### 🎓 Exam level

A bob on a string of length $\ell$ gets $u=\sqrt{3.5\ g\ell}$ at the lowest point. Find the **greatest height** it reaches above this point.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

All three stages. At the slack point only the upward part of the velocity brings it higher.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\sin\theta=\dfrac{3.5-2}3=\dfrac12$: $\theta=30^\circ$, height $1.5\ell$.

**Step 2.** There $v^2=\dfrac12g\ell$. Upward part: $v\cos\theta$.

**Step 3.** Extra height: $\dfrac{v^2\cos^2\theta}{2g}=\dfrac{0.5\cdot0.75}2\ell=0.1875\ell$. Together $\mathbf{1.69\ \boldsymbol\ell}$.

**🔍 Test.** Less than $\frac{u^2}{2g}=1.75\ell$, because it is still moving sideways at the top. Right.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13) · [A3](./02-solved-numericals.md#a3) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [A14](./02-solved-numericals.md#a14) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P36](./03-practice.md#p36) · [JM10](./06-iit-jee.md#jm10) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Energy worked as long as we knew where it went. In a **crash** we do not.

---

<a id="5-collisions"></a>
## 🤿 7. Collisions: momentum first

🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** without outer force the momentum stays (Laws of Motion, depth 9).<br>
**The next question:** in a crash some energy is lost, nobody knows how much. How can I calculate at all?

🎬 Three times the same hit with equal blocks: they swap, something in between, they stick.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: The same hit with three kinds of balls">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Collisions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The crash is so short that outer forces change nothing. **Momentum stays, always:** $m_1u_1+m_2u_2=m_1v_1+m_2v_2$.

**Step 2.** Two unknowns, one equation. The second one comes from the **material**: how fast do they fly apart, compared with how fast they came?

**Step 3.** $e=\dfrac{v_2-v_1}{u_1-u_2}$. Steel balls nearly $1$, clay $0$.

**Step 4.** $e=1$: no energy lost, elastic. $e=0$: they stick, and the loss is greatest.

**Step 5.** Solve both. Example: equal masses and $e=1$: $v_1=u_2$ and $v_2=u_1$. They **swap** their velocities.

**⭐ Result.** $$m_1u_1+m_2u_2=m_1v_1+m_2v_2\qquad v_2-v_1=e(u_1-u_2)$$

**📎 Also useful.**

- Elastic, second at rest: $v_1=\frac{m_1-m_2}{m_1+m_2}u$, $v_2=\frac{2m_1}{m_1+m_2}u$.
- Equal masses, elastic, not head-on: they fly apart at $90^\circ$.
- Ball and floor: $e=\sqrt{h_{\text{after}}/h_{\text{before}}}$.
- Oblique hit: $e$ acts only on the part along the line of the push.

</details>

> 🟡 **Key idea:** Two equations: momentum, and $e$. Energy only if it says "elastic".

> 🟢 **Tip:** Crash and then climbing or sliding? Two chapters in one: momentum **during** the crash, energy **after** it.

> 🔴 **Careful:** Never start a collision with energy. And mind the signs of the velocities.



### ✋ Your turn

A $1$ kg ball with $6$ m/s hits a resting $2$ kg ball head-on, elastic. Find both velocities.

<details><summary>💡 Hint</summary>

Momentum $6$. Apart as fast as together: $v_2-v_1=6$.

</details>

<details><summary>✅ Answer</summary>

$v_1+2v_2=6$ and $v_2-v_1=6$: $v_2=\mathbf4$ **m/s**, $v_1=\mathbf{-2}$ **m/s** (it bounces back).

</details>

### 🎓 Exam level

A $10$ g bullet with $400$ m/s stays in a $1.99$ kg block that hangs on a long string. How high does the block swing? Which part of the energy is lost?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two stages with two different laws. Which one holds while the bullet digs in?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Crash, momentum:** $0.01\cdot400=2\cdot V$, $V=2$ m/s.

**Swing, energy:** $h=\dfrac{V^2}{2g}=\mathbf{0.2}$ **m**.

**Loss:** before $\dfrac12\cdot0.01\cdot160000=800$ J, after $\dfrac12\cdot2\cdot4=4$ J. Lost: $\mathbf{99.5\ \%}$.

**🔍 Test.** With energy from the start you would get $40$ m. Impossible for a small bullet. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M9](./02-solved-numericals.md#m9) · [M11](./02-solved-numericals.md#m11) · [P13](./03-practice.md#p13) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [A7](./02-solved-numericals.md#a7) · [JM9](./06-iit-jee.md#jm9) · [JA1](./06-iit-jee.md#ja1) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** Why can the crash never take **all** the energy, although nothing else holds it back?

---

<a id="8-one-idea"></a>
## 🤿 8. Seen from the centre of mass

🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** inner forces cannot change the total momentum.<br>
**The next question:** how much energy **can** two bodies lose or store at most?

🎬 The blocks swing against each other. The dashed line, their centre of mass, moves on as if nothing happened.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Two blocks and a spring: the middle point moves on steadily">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Seen from the centre of mass">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Total momentum stays, so the centre of mass keeps its speed $v_{cm}=\dfrac{m_1u_1+m_2u_2}{m_1+m_2}$.

**Step 2.** Sit on it (change the observer!). Then the total energy falls into two parts: the motion **of** the centre, and the motion **against each other**.

**Step 3.** $K=\dfrac12(m_1+m_2)v_{cm}^2+\dfrac12\mu v_{rel}^2$ with $\mu=\dfrac{m_1m_2}{m_1+m_2}$.

**Step 4.** The first part is **locked**: no inner force can touch it. Only the second part can become something else.

**Step 5.** Spring at its shortest, block at rest on the plank, clay stuck: in all cases $v_{rel}=0$ and $\dfrac12\mu v_{rel}^2$ has gone into the spring, the heat or the height.

**⭐ Result.** Free for other use: $\dfrac12\mu v_{rel}^2\qquad\mu=\dfrac{m_1m_2}{m_1+m_2}$

**📎 Also useful.**

| Situation | $\frac12\mu v_{rel}^2$ becomes |
|---|---|
| spring between two blocks | $\frac12kx_{max}^2$ |
| block on a free plank | $\mu_kmg\cdot$ (way on the plank) |
| crash with $e$ | heat: the part $(1-e^2)$ |
| block climbs a free wedge | $mgh_{max}$ |

</details>

> 🟡 **Key idea:** Four kinds of exam problems, one line: $\frac12\mu v_{rel}^2=$ what is stored or lost.

> 🔵 **Note:** One body very heavy: $\mu$ is nearly the light mass. Then it is a wall, and you are back at depth 3.

> 🔴 **Careful:** At the greatest compression the blocks are **not** at rest. They have the same speed $v_{cm}$.



### ✋ Your turn

A $2$ kg block with $6$ m/s runs into a light spring on a resting $4$ kg block (smooth floor). How much energy does the spring store at most? How fast are both then?

<details><summary>💡 Hint</summary>

$\mu$ first.

</details>

<details><summary>✅ Answer</summary>

$\mu=\frac86=\frac43$ kg. $\frac12\cdot\frac43\cdot36=\mathbf{24}$ **J**. Both move with $\frac{12}6=\mathbf2$ **m/s**.

</details>

### 🎓 Exam level

A $1$ kg block slides with $6$ m/s onto a resting $2$ kg plank on a smooth floor, $\mu_k=0.4$ between them. How long must the plank be at least, so that the block does not fall off?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Just not falling: the block comes to rest **on the plank** at its end. What has become of $\frac12\mu v_{rel}^2$?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\mu=\dfrac{1\cdot2}3=\dfrac23$ kg. Free energy: $\dfrac12\cdot\dfrac23\cdot36=12$ J.

**Step 2.** Friction $0.4\cdot10=4$ N along the way on the plank: $4\cdot L=12$, $L=\mathbf3$ **m**.

**🔍 Test.** Both end with $2$ m/s: $\frac12\cdot3\cdot4=6$ J. Before $18$ J. Lost $12$ J. Right.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12) · [A2](./02-solved-numericals.md#a2) · [A4](./02-solved-numericals.md#a4) · [A12](./02-solved-numericals.md#a12) · [P35](./03-practice.md#p35) · [P39](./03-practice.md#p39) · [P41](./03-practice.md#p41) · [A11](./02-solved-numericals.md#a11) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 9. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦 💎

Eight depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Work is an area | 1, 2, 5 | Force over a way becomes speed. Per second it is power. |
| Keep the accounts | 3, 4, 6 | $K+U$ stays. Only friction takes a share. |
| Momentum for the crash | 7, 8 | What belongs to the centre of mass is locked. The rest is free. |

### 🏁 The last dive

A $1$ kg block slides from rest down a smooth slide, $5$ m high. At the bottom it hits a resting $1$ kg block and they stick. Together they run on a smooth floor into a spring with $k=200$ N/m, are thrown back and climb the slide again. Find the greatest compression of the spring and the height they reach.

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Slide down: no loss (depth 3).
2. Crash: which law holds here (depth 7)?
3. Spring and the way back: no loss again (depth 3).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Down (depth 3).** $v=\sqrt{2\cdot10\cdot5}=10$ m/s.

**Crash (depth 7).** $1\cdot10=2\cdot V$, $V=5$ m/s. Left: $\dfrac12\cdot2\cdot25=25$ J of $50$ J.

**Spring (depth 3).** $\dfrac12\cdot200\cdot x^2=25$: $x=\mathbf{0.5}$ **m**.

**Up again.** $2\cdot10\cdot h=25$: $h=\mathbf{1.25}$ **m**.

**🔍 Does it make sense?** Half the energy, twice the mass: a quarter of the height. ✓ And depth 8: $\frac12\mu v_{rel}^2=\frac12\cdot\frac12\cdot100=25$ J lost. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Coaster park](https://namansinghpatel.github.io/JEE-Forge/play/work-energy-power.html)

---

<a id="8-checks"></a>
## 🔍 10. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Units.** $\frac12mv^2$, $mgh$, $\frac12kx^2$ and $Fd$ must all come out in joule.
- **Sign.** $K$ can never be negative. If it is, the body never reaches this place.
- **Extreme values.** No friction: it must return to its old height. $m_1=m_2$, elastic: they swap.
- **Loss.** After a crash the total $K$ must not be larger than before (no explosion).
- **Size.** Without push nothing rises above its start height.

</details>

> 🟢 **Tip:** Solved with forces? Check the speed with energy. Two different ways, one result: then it is right.

---

<a id="9-exam-traps"></a>
## ⚠️ 11. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Work can be zero or negative.** At a right angle it is zero. A force towards the centre does no work.
> - [ ] **Friction can also do positive work:** a box carried by a truck.
> - [ ] **Friction loss uses the path length,** not the displacement.
> - [ ] **Spring energy** is $\frac12kx^2$. Do not forget the $\frac12$.
> - [ ] **Collisions:** momentum first, then $e$ or energy.
> - [ ] **Ball and floor:** $e$ is the ratio of the **speeds**, $e^2$ that of the heights.
> - [ ] **Vertical circle:** top $\sqrt{gr}$, bottom $\sqrt{5gr}$, loop from rest $h=\frac52r$.
> - [ ] **$F=-\frac{dU}{dx}$:** minimum of $U$ is stable.
> - [ ] **Power** $P=Fv$. Constant power is not constant force.
> - [ ] **Work depends on the observer,** because the way does.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
