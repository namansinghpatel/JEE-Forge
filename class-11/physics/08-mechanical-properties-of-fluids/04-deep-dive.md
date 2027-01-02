# Mechanical Properties of Fluids — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [Harbour of the kraken](https://namansinghpatel.github.io/JEE-Forge/play/fluids.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The weight above you](#pressure-in-a-liquid)
2. [Why ships float](#8-floating-and-stable)
3. [Slanted and curved water](#water-that-is-pushed)
4. [Narrow, fast, low](#2-where-does-bernoulli-come-fr)
5. [Holes, jets and wings](#3-lift-of-a-wing)
6. [Falling through honey](#4-terminal-speed-step-by-step)
7. [Power four in your arteries](#5-why-r-to-the-fourth-power)
8. [The skin of the water](#7-energy-questions-about-surfa)
9. [Water that climbs](#6-two-ways-to-the-height-in-a)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="pressure-in-a-liquid"></a>
## 🤿 1. The weight above you

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** pressure is force per area, and a solid pushes only downwards.<br>
**The next question:** you dive, and your ears hurt. From which side does the water press, and how strongly?

<img src="./assets/deep/depth1.webp" width="600" alt="1. Pressure in a liquid">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Liquids have no fixed shape, they slip away. So they press in **all** directions, always at a right angle to the wall.

**Step 2.** Take a column of water above you: weight $\rho Ahg$ on the area $A$. So $p=\rho gh$, plus the air above: $p=p_0+\rho gh$.

**Step 3.** Only the **depth** counts, not the width or shape of the vessel. Same liquid, same level: same pressure.

**Step 4.** $10$ m of water press as much as the whole air: $10^5$ Pa.

**Step 5.** A push on a closed liquid is passed on everywhere (**Pascal**). A small piston lifts a car: $\dfrac{F_1}{A_1}=\dfrac{F_2}{A_2}$.

**⭐ Result.** $$p=p_0+\rho gh\qquad\frac{F_1}{A_1}=\frac{F_2}{A_2}$$

**📎 Also useful.**

- **On a wall** the pressure grows from $0$ to $\rho gh$: take the mean. $F=\frac12\rho gh^2\cdot$ width. It acts at $\frac h3$ above the bottom.
- **U-tube:** compare both arms at one level **inside the same liquid**.
- **A star** is a ball of fluid in balance: $\frac{dp}{dr}=-\rho g(r)$. It is our $\rho gh$ with changing $\rho$ and $g$. Centre of the Sun: about $2\cdot10^{16}$ Pa.

</details>

> 🟡 **Key idea:** Same liquid at rest, same level: same pressure. With this one sentence you solve every U-tube.

> 🟢 **Tip:** The hydraulic lift gives you force, not energy: the small piston moves much farther.

> 🔴 **Careful:** Pressure of the water alone, or with the air? Read the question twice.



### ✋ Your turn

In a U-tube with water you pour $10$ cm of oil ($800\ \mathrm{kg/m^3}$) into one arm. How high stands the water in the other arm above the border oil–water?

<details><summary>💡 Hint</summary>

Level of the border.

</details>

<details><summary>✅ Answer</summary>

$800\cdot10=1000\cdot h$: $h=\mathbf8$ **cm**.

</details>

### 🎓 Exam level

A lock gate is $5$ m wide, the water stands $4$ m high on one side. Find the force of the water and its torque about the bottom edge.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Mean pressure times area. Where does the force act?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Mean pressure: $\dfrac12\rho gh=2\cdot10^4$ Pa.

**Step 2.** $F=2\cdot10^4\cdot20=\mathbf{4\cdot10^5}$ **N**.

**Step 3.** At $\dfrac h3$: $\tau=4\cdot10^5\cdot\dfrac43=\mathbf{5.3\cdot10^5}$ **N m**.

**🔍 Test.** Twice the height: four times the force, eight times the torque. That is why dams get thick at the bottom. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B5](./02-solved-numericals.md#b5) · [M3](./02-solved-numericals.md#m3) · [A5](./02-solved-numericals.md#a5) · [A12](./02-solved-numericals.md#a12) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P4](./03-practice.md#p4) · [P42](./03-practice.md#p42) · [P44](./03-practice.md#p44) · [JM9](./06-iit-jee.md#jm9) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** Below the pressure is larger than above. What does that do to a body **in** the water?

---

<a id="8-floating-and-stable"></a>
## 🤿 2. Why ships float

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** the lower face of a body feels a larger pressure than the upper one.<br>
**The next question:** how large is the push upwards? And why does a steel ship float?

🎬 The raft is pushed a bit too deep, then it is a bit too high: it swings around the right depth.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Upthrust: pushed harder from below">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Upthrust and floating">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Difference of both pressures: $\rho_f g(h_2-h_1)$. Times the area: $F_b=\rho_fVg$.

**Step 2.** That is just the weight of the liquid that had to go away (**Archimedes**). The material of the body does not matter.

**Step 3.** Too heavy for its volume: $\rho_{body}\gt\rho_f$, it sinks.

**Step 4.** Lighter: it comes up until the part **in** the water gives enough push: $\dfrac{V_{in}}V=\dfrac{\rho_{body}}{\rho_f}$.

**Step 5.** A steel ship is mostly air. What counts is the **mean** density.

**⭐ Result.** $$F_b=\rho_fV_{in}g\qquad\frac{V_{in}}V=\frac{\rho_{body}}{\rho_f}$$

**📎 Also useful.**

- **Stable?** Under water the centre of mass must lie **below** the centre of the upthrust. A ship may have it higher: when it tilts, the upthrust moves to the lower side and turns it back.
- Ships carry heavy load at the bottom.
- Bobbing of a body with upright sides: $T=2\pi\sqrt{\frac dg}$, where $d$ is its depth in the water.

</details>

> 🟡 **Key idea:** Density of the **liquid**, volume **in** the liquid.

> 🟢 **Tip:** Weighed in air and in water: the difference is $\rho_wVg$. So you get the volume of any strange body.

> 🔴 **Careful:** The liquid feels the reaction. A finger dipped into a glass on a scale makes it heavier, even if the finger touches no wall.



### ✋ Your turn

Wood with $600\ \mathrm{kg/m^3}$ floats in water. Which part is under water?

<details><summary>💡 Hint</summary>

Ratio of densities.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{60\ \%}$.

</details>

### 🎓 Exam level

A stone weighs $10$ N in air, $6$ N in water and $6.8$ N in oil. Find the density of the stone and of the oil.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Both losses come from the same volume.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Loss in water $4$ N: the same volume of water weighs $4$ N.

**Step 2.** Stone: $\dfrac{10}4\cdot1000=\mathbf{2500}\ \mathrm{kg/m^3}$.

**Step 3.** Oil: $\dfrac{3.2}4\cdot1000=\mathbf{800}\ \mathrm{kg/m^3}$.

**🔍 Test.** Lighter than water, and it pushes less. Without knowing the volume. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [P3](./03-practice.md#p3) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P30](./03-practice.md#p30) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P45](./03-practice.md#p45) · [JM3](./06-iit-jee.md#jm3) · [JM7](./06-iit-jee.md#jm7) · [JA1](./06-iit-jee.md#ja1) · [JA4](./06-iit-jee.md#ja4) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Until now the vessel was at rest. What does the water do in a truck that brakes, or in a turning glass?

---

<a id="water-that-is-pushed"></a>
## 🤿 3. Slanted and curved water

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** the surface is level, at a right angle to gravity.<br>
**The next question:** why does your tea climb up the side when the car starts?

<img src="./assets/deep/depth3.webp" width="600" alt="3. Accelerated and turning liquids">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Sit in the truck (Laws of Motion, depth 4). You feel $g$ downwards and $a$ **backwards**.

**Step 2.** Both together: a slanted, a bit stronger gravity. The surface lies at a right angle to it: $\tan\theta=\dfrac ag$.

**Step 3.** In a **lift** it stays level, but $g$ becomes $g\pm a$: pressure and upthrust change. In free fall there is neither.

**Step 4.** **Turning vessel:** you feel $\omega^2r$ outwards, more and more with $r$. So the slope grows: $\dfrac{dy}{dr}=\dfrac{\omega^2r}g$.

**Step 5.** Add up: $y=\dfrac{\omega^2r^2}{2g}$, a **parabola**.

**⭐ Result.** $$\tan\theta=\frac ag\qquad y=\frac{\omega^2r^2}{2g}$$

**📎 Also useful.**

- The mean height of the paraboloid is half of its rim: the centre sinks as much as the rim rises.
- **Liquid mirrors:** a parabola is just the shape a telescope needs. A slowly turning dish of mercury has the focal length $\frac g{2\omega^2}$. Large glass mirrors are cast in turning ovens.

</details>

> 🟡 **Key idea:** Put the felt gravity in the place of $g$. Everything else stays as you know it.

> 🟢 **Tip:** U-tube in a truck: the height difference is $\frac{aL}g$, where $L$ is the distance of the arms.

> 🔵 **Note:** A floating body lies just as deep in an accelerated lift: its weight and the upthrust change equally.



### ✋ Your turn

A tank truck, $2$ m long, speeds up with $2.5\ \mathrm{m/s^2}$. What is the difference between the water levels at the back and the front?

<details><summary>💡 Hint</summary>

$\tan\theta=\frac ag$.

</details>

<details><summary>✅ Answer</summary>

$2\cdot0.25=\mathbf{0.5}$ **m**, higher at the **back**.

</details>

### 🎓 Exam level

A round glass with the radius $10$ cm holds water $30$ cm high and turns with $20$ rad/s. How high is the water in the middle and at the rim?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Difference first. The volume stays.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac{\omega^2R^2}{2g}=\dfrac{400\cdot0.01}{20}=0.2$ m.

**Step 2.** The centre sinks by half of it, the rim rises by half.

**Step 3.** Middle $\mathbf{20}$ **cm**, rim $\mathbf{40}$ **cm**.

**🔍 Test.** Mean of $20$ and $40$ is $30$: no water has gone. Right.

</details>

🎯 **More of this kind:** [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [A6](./02-solved-numericals.md#a6) · [P29](./03-practice.md#p29) · [JM8](./06-iit-jee.md#jm8)

⬇️ **Why go deeper?** Now let the water **flow**. What happens where the pipe gets narrow?

---

<a id="2-where-does-bernoulli-come-fr"></a>
## 🤿 4. Narrow, fast, low

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** work and energy. Pressure is force per area.<br>
**The next question:** the pipe gets narrower. Does the pressure there rise or fall?

🎬 The drops hurry through the narrow part. The thin tubes show the pressure.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Narrow means fast, and fast means low pressure">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Bernoulli">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** What goes in must come out: $A_1v_1=A_2v_2$. Narrow means **fast**.

**Step 2.** So the water is speeded up on its way into the narrow part. Something must push it: the pressure behind is **larger** than in front.

**Step 3.** Count the energy for a volume $V$: work $(p_1-p_2)V$.

**Step 4.** It becomes speed, $\dfrac12\rho V(v_2^2-v_1^2)$, and height, $\rho Vg(h_2-h_1)$.

**Step 5.** Divide by $V$ and sort: $p+\dfrac12\rho v^2+\rho gh$ stays the same.

**⭐ Result.** $$A_1v_1=A_2v_2\qquad p+\frac12\rho v^2+\rho gh=\text{const}$$

**📎 Also useful.**

| The question speaks of | Use |
|---|---|
| liquid at rest, levels | same level, same pressure |
| floats, sinks | upthrust |
| narrower pipe, hole, siphon | $Av$ and Bernoulli |
| honey, falling ball, long thin tube | viscosity |
| drop, bubble, film | surface tension |
| jet hits something | momentum per second |

</details>

> 🟡 **Key idea:** Bernoulli is the energy law for one cubic metre of a flowing liquid, without friction.

> 🟢 **Tip:** Two unknown speeds? $Av$ always gives the second equation.

> 🔴 **Careful:** "Fast means low pressure" compares points of **one** flow line. Two different flows cannot be compared like this.



### ✋ Your turn

A pipe gets half the **radius**. How does the speed change?

<details><summary>💡 Hint</summary>

Area.

</details>

<details><summary>✅ Answer</summary>

$\mathbf4$ **times** as fast.

</details>

### 🎓 Exam level

In a level pipe the area falls from $4\ \mathrm{cm^2}$ to $2\ \mathrm{cm^2}$. The pressure falls by $6000$ Pa. How much water flows per second?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Which speed follows from the areas? Then Bernoulli at equal height.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $v_2=2v_1$.

**Step 2.** $6000=\dfrac12\cdot1000(4v_1^2-v_1^2)=1500v_1^2$: $v_1=2$ m/s.

**Step 3.** $Q=A_1v_1=8\cdot10^{-4}\ \mathrm{m^3/s}=\mathbf{0.8}$ **litres per second**.

**🔍 Test.** A strong tap, about a bucket in ten seconds. Right. This is a Venturi meter.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B8](./02-solved-numericals.md#b8) · [M7](./02-solved-numericals.md#m7) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P41](./03-practice.md#p41) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** One law, many machines: tanks with holes, fire hoses, wings. Let us use it.

---

<a id="3-lift-of-a-wing"></a>
## 🤿 5. Holes, jets and wings

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** Bernoulli.<br>
**The next question:** how fast does water leave a hole? And how can a wing carry an aircraft?

🎬 Three holes. The one in the middle throws farthest. The upper and the lower one meet on the ground.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Three holes in one tank">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Water from a tank">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Top of the tank and hole: both have the pressure of the air. The top hardly moves. So $\rho gh=\dfrac12\rho v^2$: $v=\sqrt{2gh}$, as after a **free fall**.

**Step 2.** The jet then flies like a ball: range $2\sqrt{h(H-h)}$. Greatest at half height.

**Step 3.** A jet carries momentum. Force $=$ momentum per second $=\rho Av^2$.

**Step 4.** **Wing:** above it the air is faster, so the pressure is lower. Lift $=\Delta p\cdot A=\dfrac12\rho(v_1^2-v_2^2)A$.

**Step 5.** Just as true: the wing pushes air **down**, the air pushes the wing **up** (Newton 3).

**⭐ Result.** $$v=\sqrt{2gh}\qquad\text{range}=2\sqrt{h(H-h)}\qquad F=\rho Av^2$$

**📎 Also useful.**

- $h$ is measured from the **surface** down to the hole.
- Tank gets empty: $t=\frac{A}{a}\sqrt{\frac{2H}g}$. It gets slower and slower.
- **Siphon:** the speed depends on how far the **end** lies below the surface, not on the height of the bend.
- **Spinning ball:** it drags air along, one side is faster, the ball curves to this side (Magnus).

</details>

> 🟡 **Key idea:** Hole, siphon, wing: choose two points on one flow line, and write Bernoulli between them.

> 🟢 **Tip:** Force on a tank with a hole: $2\rho gha$. Twice the "resting" force $\rho gha$.

> 🔴 **Careful:** "The air above has the longer way and must arrive at the same time" is **wrong**. It even arrives earlier. The two speeds are given in the question.



### ✋ Your turn

A hole lies $80$ cm below the water level. How fast is the jet?

<details><summary>💡 Hint</summary>

Free fall.

</details>

<details><summary>✅ Answer</summary>

$\sqrt{2\cdot10\cdot0.8}=\mathbf4$ **m/s**.

</details>

### 🎓 Exam level

A tank is filled $5$ m high. Where must a hole of $1\ \mathrm{cm^2}$ be so that the jet lands as far away as possible? How far? Which force does the jet put on the tank?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Range as a function of $h$. Then momentum per second.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $h(5-h)$ is greatest at $h=\mathbf{2.5}$ **m**. Range $2\cdot2.5=\mathbf5$ **m**.

**Step 2.** $v^2=2gh=50$.

**Step 3.** $F=\rho av^2=1000\cdot10^{-4}\cdot50=\mathbf5$ **N**, backwards.

**🔍 Test.** Holes at $1$ m and at $4$ m reach the same $4$ m. Less than $5$. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [M6](./02-solved-numericals.md#m6) · [M8](./02-solved-numericals.md#m8) · [A1](./02-solved-numericals.md#a1) · [A14](./02-solved-numericals.md#a14) · [P9](./03-practice.md#p9) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [JM4](./06-iit-jee.md#jm4) · [JA7](./06-iit-jee.md#ja7) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** All this was without friction. Put a ball into **honey**, and Bernoulli is lost.

---

<a id="4-terminal-speed-step-by-step"></a>
## 🤿 6. Falling through honey

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** a falling body gets faster and faster.<br>
**The next question:** why do raindrops not hit us like bullets?

🎬 The drag grows with the speed until both arrows are equal. Then the speed stays.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Falling through honey: soon the speed stays">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Terminal speed">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Layers of a liquid rub on each other: **viscosity** $\eta$. Force between layers: $F=\eta A\dfrac{dv}{dx}$.

**Step 2.** A small slow ball feels the drag $6\pi\eta rv$ (**Stokes**). It **grows with the speed**.

**Step 3.** At the start: $a_0=g\left(1-\dfrac{\rho_f}{\rho_s}\right)$, only weight and upthrust.

**Step 4.** It gets faster, the drag grows, the acceleration falls. In the end all forces cancel: **terminal speed**.

**Step 5.** $6\pi\eta rv_t=\dfrac43\pi r^3(\rho_s-\rho_f)g$, so $v_t=\dfrac{2r^2(\rho_s-\rho_f)g}{9\eta}$.

**⭐ Result.** $$F=6\pi\eta rv\qquad v_t=\frac{2r^2(\rho_s-\rho_f)g}{9\eta}$$

**📎 Also useful.**

- On the way: $v=v_t(1-e^{-t/\tau})$ with $\tau=\frac m{6\pi\eta r}$. After $3\tau$ to $5\tau$ it is there.
- Heat per second at the end: $6\pi\eta rv_t^2\propto r^5$.
- Lighter than the liquid (bubble): the same formula, upwards.
- **Titan:** it rains methane there. Small $g$, thick air: the drops fall with only about $1.6$ m/s.

</details>

> 🟡 **Key idea:** A force that grows with the speed always leads to a speed that stays.

> 🟢 **Tip:** $v_t\propto r^2$. Twice the radius: four times as fast.

> 🔴 **Careful:** Subtract the density of the liquid. And a ball that enters **faster** than $v_t$ gets slower until it has $v_t$.



### ✋ Your turn

Eight equal raindrops join to one. How does the terminal speed change (Stokes)?

<details><summary>💡 Hint</summary>

Volume $8$ times. And the radius?

</details>

<details><summary>✅ Answer</summary>

Radius $2$ times, $v_t$ $\mathbf4$ **times**.

</details>

### 🎓 Exam level

A steel ball ($r=1$ mm, $7800\ \mathrm{kg/m^3}$) falls in glycerine ($1300\ \mathrm{kg/m^3}$, $\eta=1$ Pa s). Find its terminal speed. How long does it take, about, to reach it?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Formula, then $\tau=\frac m{6\pi\eta r}$. It can be shortened.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $v_t=\dfrac{2\cdot10^{-6}\cdot6500\cdot10}{9}=1.4\cdot10^{-2}$ m/s $=\mathbf{1.4}$ **cm/s**.

**Step 2.** $\tau=\dfrac{2r^2\rho_s}{9\eta}=\dfrac{2\cdot10^{-6}\cdot7800}9=1.7$ ms.

**Step 3.** After about $\mathbf8$ **ms** it has practically reached it.

**🔍 Test.** So in the experiment the ball falls evenly almost from the start. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [M9](./02-solved-numericals.md#m9) · [A13](./02-solved-numericals.md#a13) · [P14](./03-practice.md#p14) · [P43](./03-practice.md#p43) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** Friction at a ball. And friction along a whole **pipe**, as in your arteries?

---

<a id="5-why-r-to-the-fourth-power"></a>
## 🤿 7. Power four in your arteries

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** layers rub on each other. At the wall the liquid stands still.<br>
**The next question:** why is a slightly narrower artery so dangerous?

🎬 All dots start together. In the middle they run ahead.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: In a tube the middle runs, the wall rests">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Flow through a tube">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In the middle the liquid is fastest, at the wall it rests: $v(x)=\dfrac{\Delta p}{4\eta l}(r^2-x^2)$.

**Step 2.** A wider tube has more area: $r^2$.

**Step 3.** And its middle is farther from the wall, so faster: another $r^2$.

**Step 4.** Together $Q\propto r^4$ (**Poiseuille**): $Q=\dfrac{\pi r^4\Delta p}{8\eta l}$.

**Step 5.** To keep up the flow you need a pressure difference **all along** the tube. Bernoulli would say: none. It forgets friction.

**⭐ Result.** $$Q=\frac{\pi r^4}{8\eta l}\Delta p\qquad Re=\frac{\rho vd}\eta$$

**📎 Also useful.**

- Mean speed $=$ half of the speed in the middle.
- Like a resistor: $\Delta p=QR$ with $R=\frac{8\eta l}{\pi r^4}$. In a row: same $Q$, side by side: same $\Delta p$.
- **Smooth or wild?** Reynolds number below about $2000$: smooth layers. Above about $3000$: whirls.
- An artery $16\ \%$ narrower lets through only half of the blood: $0.84^4\approx0.5$.

</details>

> 🟡 **Key idea:** $r^4$: area times speed, each with $r^2$.

> 🟢 **Tip:** Small changes: $1\ \%$ less radius, $4\ \%$ less flow.

> 🔴 **Careful:** $1$ poise $=0.1$ Pa s. And radius is not diameter.



### ✋ Your turn

A tube gets half the radius. How much flows at the same pressure difference?

<details><summary>💡 Hint</summary>

Power four.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac1{16}}$.

</details>

### 🎓 Exam level

Two tubes of the same length, with the radii $r$ and $2r$, are joined in a row. The pressure difference over both is $17$ kPa. Which part falls along the thin tube?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

What is the same in both tubes? Compare them with resistors.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Same $Q$, so $\Delta p\propto\dfrac1{r^4}$: $16:1$.

**Step 2.** $17$ kPa in $17$ parts.

**Step 3.** Thin tube: $\mathbf{16}$ **kPa**, wide tube $1$ kPa.

**🔍 Test.** The narrow place takes nearly everything. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M14](./02-solved-numericals.md#m14) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [A15](./02-solved-numericals.md#a15) · [P10](./03-practice.md#p10) · [P12](./03-practice.md#p12) · [P15](./03-practice.md#p15) · [P25](./03-practice.md#p25)

⬇️ **Why go deeper?** Inside, the liquid is clear now. Look at its **skin**. Why are drops round?

---

<a id="7-energy-questions-about-surfa"></a>
## 🤿 8. The skin of the water

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** things go to the lowest energy.<br>
**The next question:** why are drops round, and why can an insect walk on water?

🎬 The small bubble has the higher pressure. It empties itself into the large one.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The small bubble blows up the large one">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Two soap bubbles">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Inside, a molecule is held from all sides. At the surface neighbours are missing: that costs energy.

**Step 2.** Energy per area $=T$, the **surface tension**. So every liquid makes its surface as small as possible: a **ball**.

**Step 3.** Or: each edge pulls with the force $T$ per metre: $F=T\ell$. A soap film has **two** sides: $2T\ell$.

**Step 4.** Cut a drop in the middle: skin pulls with $2\pi rT$, the pressure pushes with $\Delta p\cdot\pi r^2$. So $\Delta p=\dfrac{2T}r$.

**Step 5.** A soap bubble has two skins: $\dfrac{4T}r$. **Small** bubbles have the **higher** pressure.

**⭐ Result.** $$W=T\Delta A\qquad\Delta p_{\text{drop}}=\frac{2T}r\qquad\Delta p_{\text{soap bubble}}=\frac{4T}r$$

**📎 Also useful.**

- Drops join: the **volume** stays, surface gets smaller, heat is set free: $\Delta\theta=\frac{3T}{\rho s}\left(\frac1r-\frac1R\right)$ ($s$: specific heat).
- Soap bubbles join at constant temperature in empty space: $r^2=r_1^2+r_2^2$.
- Common wall of two bubbles: $\frac1r=\frac1{r_1}-\frac1{r_2}$.
- Large drops are flattened by their weight.

</details>

> 🟡 **Key idea:** Count the surfaces: drop one, bubble in water one, soap bubble **two**.

> 🟢 **Tip:** $n$ equal drops: $R=n^{1/3}r$. Surface all together: $n\cdot4\pi r^2$.

> 🔴 **Careful:** Drops: the volume stays. Bubbles: the **amount of gas** stays, and the pressure changes.



### ✋ Your turn

Two soap bubbles, radii $1$ cm and $3$ cm. In which one is the pressure above the outside larger, and how many times?

<details><summary>💡 Hint</summary>

$\frac{4T}r$.

</details>

<details><summary>✅ Answer</summary>

In the small one, $\mathbf3$ **times**.

</details>

### 🎓 Exam level

$1000$ water drops of $1$ mm radius join to one ($T=0.07$ N/m). How much energy is set free? By how much does the water get warmer? ($s=4200$ J/(kg K))

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Volume gives the new radius. Then areas.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $R=10$ mm.

**Step 2.** $\Delta A=4\pi(1000\cdot10^{-6}-10^{-4})=0.0113\ \mathrm{m^2}$, so $\mathbf{0.8}$ **mJ**.

**Step 3.** Mass $4.2$ g: $\Delta\theta=\dfrac{7.9\cdot10^{-4}}{0.0042\cdot4200}=\mathbf{4.5\cdot10^{-5}}$ **K**.

**🔍 Test.** Nobody feels that. Surfaces matter only for very small things. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [B14](./02-solved-numericals.md#b14) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [M13](./02-solved-numericals.md#m13) · [M15](./02-solved-numericals.md#m15) · [A7](./02-solved-numericals.md#a7) · [A11](./02-solved-numericals.md#a11) · [P11](./03-practice.md#p11) · [P24](./03-practice.md#p24) · [P26](./03-practice.md#p26) · [P39](./03-practice.md#p39) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** The skin pulls at every edge. Put a very thin tube into water, and it even **lifts** it.

---

<a id="6-two-ways-to-the-height-in-a"></a>
## 🤿 9. Water that climbs

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** an edge pulls with $T$ per metre.<br>
**The next question:** how does water climb up in a sponge or in a wall, without any pump?

🎬 The same water, three tubes. In the thinnest one it climbs highest.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The thinner the tube, the higher the water">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Water in thin tubes">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Water clings to glass: its edge is pulled upwards, with the **contact angle** $\theta$ (nearly $0$).

**Step 2.** Force of the edge: $2\pi r\cdot T\cos\theta$.

**Step 3.** It carries the column: $\pi r^2h\rho g$.

**Step 4.** Equal: $h=\dfrac{2T\cos\theta}{\rho gr}$. Half the radius: twice as high.

**Step 5.** Second way: below the curved skin the pressure is lower by $\dfrac{2T\cos\theta}r$. The outer air pushes the water up. Same result.

**⭐ Result.** $$h=\frac{2T\cos\theta}{\rho gr}$$

**📎 Also useful.**

| Shape ($\theta=0$) | Height |
|---|---|
| tube | $\frac{2T}{\rho gr}$ |
| two plates, distance $d$ | $\frac{2T}{\rho gd}$ |
| ring gap, $r_1\lt r_2$ | $\frac{2T}{\rho g(r_2-r_1)}$ |

- **Slanted** tube: the same **height**, a longer column.
- **Mercury** does not wet glass: $\theta\gt90°$, it sinks.

</details>

> 🟡 **Key idea:** Edge length times $T$ against weight. That works for every shape with upright walls.

> 🟢 **Tip:** On the Moon $g$ is a sixth: six times as high.

> 🔴 **Careful:** Tube too short? The water does **not** run over. The skin only becomes flatter, until $Rh$ fits: $Rh=$ const.



### ✋ Your turn

In a tube water climbs $6$ cm. How high in a tube with a third of the radius?

<details><summary>💡 Hint</summary>

$h\propto\frac1r$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{18}$ **cm**.

</details>

### 🎓 Exam level

How high does water climb in a glass tube with $r=0.2$ mm ($T=0.07$ N/m)? Only $5$ cm of the tube stand out of the water. What happens at its upper end?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

First the free height. Then: which curvature is needed for only $5$ cm?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $h=\dfrac{2\cdot0.07}{1000\cdot10\cdot2\cdot10^{-4}}=0.07$ m $=\mathbf7$ **cm**.

**Step 2.** It stops at the edge. Needed: $\dfrac{2T}R=\rho g\cdot0.05$.

**Step 3.** $R=0.2\cdot\dfrac75=\mathbf{0.28}$ **mm**: a flatter surface.

**🔍 Test.** If it ran over, we would have a fountain without energy. That cannot be. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [M12](./02-solved-numericals.md#m12) · [A10](./02-solved-numericals.md#a10) · [P13](./03-practice.md#p13) · [P27](./03-practice.md#p27) · [P28](./03-practice.md#p28) · [P36](./03-practice.md#p36) · [P40](./03-practice.md#p40) · [JM10](./06-iit-jee.md#jm10) · [JA5](./06-iit-jee.md#ja5) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Weight above you | 1, 2, 3 | Pressure grows with depth, and its difference carries ships. |
| Energy of a cubic metre | 4, 5 | Pressure, speed and height share one sum. |
| Rubbing and pulling | 6, 7, 8, 9 | Layers rub, surfaces pull: small things live in this world. |

### 🏁 The last dive

A tank with the floor area $0.1\ \mathrm{m^2}$ holds water up to $1.25$ m. A wooden cube ($10$ cm, $600\ \mathrm{kg/m^3}$) floats in it. How deep does it lie in the water? Which force presses it just fully under? By how much does the level rise then? At the bottom a small hole of $1\ \mathrm{cm^2}$ is opened: how fast is the jet, and how many litres flow per second?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Floating and pressing under (depth 2).
2. Level: which volume is pushed away in addition?
3. Hole: Torricelli and $Av$ (depths 4 and 5).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Floating (depth 2).** $60\ \%$ of $10$ cm: $\mathbf6$ **cm**.

**Pressing.** Upthrust of the remaining $4$ cm: $1000\cdot4\cdot10^{-4}\cdot10=\mathbf4$ **N**.

**Level.** $4\cdot10^{-4}\ \mathrm{m^3}$ on $0.1\ \mathrm{m^2}$: $\mathbf4$ **mm**.

**Hole (depths 4, 5).** $v=\sqrt{2\cdot10\cdot1.25}=\mathbf5$ **m/s**, $Q=10^{-4}\cdot5=\mathbf{0.5}$ **litres per second**.

**🔍 Does it make sense?** The $4$ mm do not change the speed noticeably. And the floor feels $4$ N more: $\rho g\cdot4$ mm $\cdot\ 0.1\ \mathrm{m^2}=4$ N. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Harbour of the kraken](https://namansinghpatel.github.io/JEE-Forge/play/fluids.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Units.** $\rho gh$, $\frac12\rho v^2$ and $\frac Tr$ are all pressures, in Pa.
- **Size.** $10$ m of water: $1$ bar. A drop of $1$ mm: only about $150$ Pa.
- **Upthrust.** Never larger than the weight of a body that **floats** at rest: just equal.
- **Direction.** Narrower: faster. Smaller bubble: more pressure. Thinner tube: higher.
- **Extreme values.** $\rho_s=\rho_f$: no terminal speed, it just floats in the liquid.

</details>

> 🟢 **Tip:** First decide which world you are in: at rest, flowing without friction, flowing with friction, or a surface. Each has its own law.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Pressure:** of the water alone, or with the air?
> - [ ] **Upthrust:** density of the liquid, volume **in** the liquid.
> - [ ] **Diameter or radius?** Square it.
> - [ ] **$h$ of the hole** from the surface.
> - [ ] **$v_t$:** subtract the density of the liquid.
> - [ ] **Powers:** $Q\propto r^4$, $v_t\propto r^2$.
> - [ ] **Soap bubble** $\frac{4T}r$, bubble in water $\frac{2T}r$.
> - [ ] **Soap film:** two sides.
> - [ ] **Drops:** the volume stays. **Bubbles:** the amount of gas stays.
> - [ ] **Units:** $1$ poise $=0.1$ Pa s, $1$ dyn/cm $=10^{-3}$ N/m.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
