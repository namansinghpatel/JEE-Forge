# Gravitation — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [Mission control](https://namansinghpatel.github.io/JEE-Forge/play/gravitation.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The apple and the Moon](#1-which-tool-for-which-questio)
2. [Down into the Earth](#2-why-is-there-no-field-inside)
3. [The gravity well](#3-the-potential-inside-a-solid)
4. [Staying up: the circular orbit](#4-orbit)
5. [One gun, many speeds](#4-one-gun-many-speeds)
6. [Brakes that make you faster](#5-the-satellite-paradox)
7. [Travelling: half an ellipse](#6-from-one-orbit-to-another)
8. [Tides: gravity that pulls apart](#8-tides)
9. [Weighing stars](#9-how-astronomers-use-gravitat)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-which-tool-for-which-questio"></a>
## 🤿 1. The apple and the Moon

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** things fall with $g=10\ \mathrm{m/s^2}$.<br>
**The next question:** does the Moon fall, too? And why does it never arrive?

<img src="./assets/deep/depth1.webp" width="600" alt="1. The law of gravitation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The Moon goes round us. So it has an acceleration $\dfrac{v^2}r$ towards us: it **does** fall. It measures $0.0027\ \mathrm{m/s^2}$.

**Step 2.** Compare: that is $\dfrac g{3600}$. And the Moon is $60$ Earth radii away: $60^2=3600$. Newton saw: the pull falls with $\dfrac1{r^2}$.

**Step 3.** The pull is mutual, so both masses count: $F=\dfrac{GMm}{r^2}$.

**Step 4.** The **field** is the pull per kilogram: $g=\dfrac{GM}{r^2}$. It does not ask who is standing there.

**Step 5.** At the ground $g=\dfrac{GM}{R^2}$, so $GM=gR^2$. With this trick you never need $G$ or $M$.

**⭐ Result.** $$F=\frac{GMm}{r^2}\qquad g(r)=\frac{GM}{r^2}=g\ \frac{R^2}{r^2}\qquad GM=gR^2$$

**📎 Also useful.**

| The question asks for | Use |
|---|---|
| force of a few bodies | vectors |
| speed after a fall | energy with $-\frac{GMm}r$ |
| speed or period in a circle | gravity does the inward job |
| two points of an ellipse | energy **and** $L$ |
| period | Kepler: $T^2\propto a^3$ |
| two bodies, both move | common centre |
| body with a hole | full minus removed |

</details>

> 🟡 **Key idea:** $r$ always starts at the **centre** of the Earth, not at the ground.

> 🟢 **Tip:** Write heights in Earth radii. At the height $R$ you are at $2R$: a quarter.

> 🔴 **Careful:** $g\left(1-\frac{2h}R\right)$ is only for small heights. At $h=R$ it would give nonsense.



### ✋ Your turn

How large is $g$ at the height of one Earth radius? And at two?

<details><summary>💡 Hint</summary>

Distance from the centre.

</details>

<details><summary>✅ Answer</summary>

$r=2R$: $\frac{10}4=\mathbf{2.5}$. $r=3R$: $\frac{10}9=\mathbf{1.1}\ \mathrm{m/s^2}$.

</details>

### 🎓 Exam level

The Earth has $81$ times the mass of the Moon. Their centres are $60$ Earth radii apart. Where between them does a probe feel no pull?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two pulls in opposite directions. Set them equal and take the root, no quadratic needed.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac{81}{x^2}=\dfrac1{(60R-x)^2}$.

**Step 2.** Root: $\dfrac9x=\dfrac1{60R-x}$, so $x=540R-9x$.

**Step 3.** $x=\mathbf{54\ R}$ from the Earth.

**🔍 Test.** Nine times as far from the heavy one as from the light one. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [M1](./02-solved-numericals.md#m1) · [P10](./03-practice.md#p10) · [P15](./03-practice.md#p15) · [P21](./03-practice.md#p21) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** Above the ground it gets weaker with $\frac1{r^2}$. And **below** the ground?

---

<a id="2-why-is-there-no-field-inside"></a>
## 🤿 2. Down into the Earth

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** outside a ball pulls as if all its mass sat in the centre.<br>
**The next question:** you climb down into a deep shaft. Now mass is above you, too. Does $g$ grow or fall?

<img src="./assets/deep/depth2.webp" width="600" alt="2. Inside a shell">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** First only a hollow shell. Stand anywhere inside. Look through a narrow cone to one side and to the opposite side.

**Step 2.** The far patch is larger: with $r^2$. Its pull per kilogram is weaker: with $\dfrac1{r^2}$. **Both cancel exactly.**

**Step 3.** So for every direction: inside a shell there is **no** field at all.

**Step 4.** In the Earth at the distance $r$ all layers above you are such shells: they do nothing. Only the ball below you counts, with the mass $M\dfrac{r^3}{R^3}$.

**Step 5.** $g=\dfrac G{r^2}\cdot\dfrac{Mr^3}{R^3}=\dfrac{GM}{R^3}r$: inside it falls in a **straight line** to zero at the centre.

**⭐ Result.** Inside (even density): $g(r)=g\ \dfrac rR\qquad$ Shell: field inside $0$

**📎 Also useful.**

- So $g$ is greatest at the surface.
- A tunnel through the Earth: the force is like that of a spring. You swing to the other side in $\pi\sqrt{\frac Rg}\approx42$ minutes, in every straight tunnel.
- The real Earth has a heavy core, so there $g$ stays nearly the same for a while.

</details>

> 🟡 **Key idea:** Inside: only the mass **below** you counts.

> 🔵 **Note:** This works only because the force falls exactly with $\frac1{r^2}$. Charges do the same: you will meet it again in Electrostatics.

> 🔴 **Careful:** No field inside a shell does **not** mean no potential. The potential is constant there, not zero.



### ✋ Your turn

At which depth is $g$ half as large as at the ground? At which height?

<details><summary>💡 Hint</summary>

Inside straight line, outside $\frac1{r^2}$.

</details>

<details><summary>✅ Answer</summary>

Depth $\mathbf{\frac R2}$. Height: $\frac{R^2}{r^2}=\frac12$, $r=1.41R$: $h=\mathbf{0.41\ R}$.

</details>

### 🎓 Exam level

From a ball (mass $M$, radius $R$) a ball of radius $\frac R2$ is cut out, which touches the centre and the surface. Find the pull on $m$ at the distance $2R$ from the centre, on the side of the hole.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Full ball minus removed ball. Where is the centre of the removed one, and how heavy was it?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Removed: $\dfrac M8$, centre at $\dfrac R2$, so $1.5R$ from $m$.

**Step 2.** $F=\dfrac{GMm}{4R^2}-\dfrac{GMm}{8\cdot2.25R^2}=\dfrac{GMm}{R^2}\left(\dfrac14-\dfrac1{18}\right)$.

**Step 3.** $F=\mathbf{\dfrac7{36}\dfrac{GMm}{R^2}}$.

**🔍 Test.** Full: $\frac9{36}$. An eighth of the mass is missing, but on the near side: more than an eighth less. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B8](./02-solved-numericals.md#b8) · [M2](./02-solved-numericals.md#m2) · [M13](./02-solved-numericals.md#m13) · [M15](./02-solved-numericals.md#m15) · [P11](./03-practice.md#p11) · [A3](./02-solved-numericals.md#a3) · [A8](./02-solved-numericals.md#a8) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** We know the force everywhere. Climbing against it costs work. How much, if you never want to come back?

---

<a id="3-the-potential-inside-a-solid"></a>
## 🤿 3. The gravity well

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** work is the area under the force. $U=mgh$ for small heights.<br>
**The next question:** far up $g$ gets weaker. How much energy does it cost to get away **for ever**?

🎬 Both balls climb out of the well. The red one has too little energy and falls back. The green one escapes.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The gravity well: a throw that comes back and one that escapes">

<img src="./assets/deep/depth3.webp" width="600" alt="3. The gravity well">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Choose the zero **far away**, where nothing pulls. Coming nearer you lose: $U$ is **negative**, a well.

**Step 2.** Area under $\dfrac{GMm}{r^2}$ from $r$ to infinity: $\dfrac{GMm}r$. So $U=-\dfrac{GMm}r$.

**Step 3.** To get out you must pay this depth: $\dfrac12mv^2\ge\dfrac{GMm}R$.

**Step 4.** So $v_e=\sqrt{\dfrac{2GM}R}=\sqrt{2gR}=11.3$ km/s. Your mass and the direction do not matter.

**Step 5.** Less speed? Then $\dfrac12v^2-\dfrac{GM}R=-\dfrac{GM}{r_{max}}$ tells where it turns round.

**⭐ Result.** $$U=-\frac{GMm}r\qquad v_e=\sqrt{\frac{2GM}R}=\sqrt{2gR}$$

**📎 Also useful.**

- Lifting from the ground to the height $h$: $\Delta U=\frac{mgh}{1+\frac hR}$. Only for $h\ll R$ this is $mgh$.
- Inside a solid ball: $V=-\frac{GM(3R^2-r^2)}{2R^3}$. At the centre $1.5$ times the value at the surface.
- Potentials of several bodies simply **add** (numbers, no directions).

</details>

> 🟡 **Key idea:** Negative energy: bound. Zero or more: free.

> 🟢 **Tip:** With $gR^2$ for $GM$ and $gR=64\ \mathrm{km^2/s^2}$ most numbers come out in km/s at once.

> 🔴 **Careful:** Do not use $mgh$ for rockets. And $V=-\frac{GM}{R-d}$ at the depth $d$, as some notes say, is wrong.



### ✋ Your turn

How much work lifts $1$ kg from the ground to the height $R$? Compare with $mgh$. ($R=6400$ km)

<details><summary>💡 Hint</summary>

Depth of the well at $R$ and at $2R$.

</details>

<details><summary>✅ Answer</summary>

$-\frac{mgR}2+mgR=\frac{mgR}2=\mathbf{32}$ **MJ**. $mgh$ would say $64$ MJ: twice too much.

</details>

### 🎓 Exam level

A probe leaves the Earth with $12$ km/s. How fast is it far away? ($gR=64\ \mathrm{km^2/s^2}$)

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Energy at the ground $=$ energy far away. Do not subtract speeds!

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac12v^2-gR=\dfrac12v_\infty^2$.

**Step 2.** $v_\infty^2=144-128=16$.

**Step 3.** $v_\infty=\mathbf4$ **km/s**.

**🔍 Test.** Not $12-11.3=0.7$! Energies subtract, speeds do not. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [P7](./03-practice.md#p7) · [P16](./03-practice.md#p16) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [A9](./02-solved-numericals.md#a9) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6) · [JM10](./06-iit-jee.md#jm10) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** You need not leave to stay up. There is a cheaper way: fall **past** the Earth all the time.

---

<a id="4-orbit"></a>
## 🤿 4. Staying up: the circular orbit

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** a circle needs $\frac{mv^2}r$ towards the centre.<br>
**The next question:** who gives it to a satellite, and how fast must it be?

🎬 The satellite (blue: its speed) is always falling (red: the pull). It falls round the Earth.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: A satellite falls round the Earth">

<img src="./assets/deep/depth4.webp" width="600" alt="4. The circular orbit">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Only gravity: $\dfrac{mv^2}r=\dfrac{GMm}{r^2}$, so $v=\sqrt{\dfrac{GM}r}$. For each circle exactly **one** speed.

**Step 2.** Near the ground: $\sqrt{gR}=8$ km/s. Farther out it is **slower**.

**Step 3.** Period: $T=\dfrac{2\pi r}v$, so $T^2=\dfrac{4\pi^2}{GM}r^3$. That is Kepler's third law.

**Step 4.** Energy: $K=\dfrac{GMm}{2r}$ and $U=-\dfrac{GMm}r$. So $U=-2K$ and $E=-K$.

**Step 5.** To escape from this circle it needs $E=0$: once more the same $K$. So $\sqrt2$ times the speed: $41\ \%$ more speed, $100\ \%$ more $K$.

**⭐ Result.** $$v=\sqrt{\frac{GM}r}\qquad T^2=\frac{4\pi^2}{GM}r^3\qquad E=-\frac{GMm}{2r}=-K$$

**📎 Also useful.**

- Geostationary: $T=24$ h, $r\approx42\thinspace000$ km, above the equator.
- Astronauts float, although $g$ is still about $9$ there: everything falls together.

</details>

> 🟡 **Key idea:** A satellite is not "beyond gravity". Gravity holds it on the circle.

> 🟢 **Tip:** Compare orbits with powers of $r$: $v\propto r^{-1/2}$, $T\propto r^{3/2}$, $E\propto r^{-1}$.

> 🔴 **Careful:** Bringing a satellite into orbit costs the lift **and** the speed. Do not forget $K$.



### ✋ Your turn

How long does a satellite need for one turn just above the ground? ($R=6400$ km)

<details><summary>💡 Hint</summary>

Speed $8$ km/s.

</details>

<details><summary>✅ Answer</summary>

$T=\frac{2\pi\cdot6400}8=5027$ s $=\mathbf{84}$ **min**. No satellite of the Earth can be quicker.

</details>

### 🎓 Exam level

How much energy does $1$ kg need to get from the ground into a circular orbit at the height $R$? (without the spin of the Earth)

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Energy there minus energy here. There $E=-\frac{GMm}{2r}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Start at rest: $-mgR$.

**Step 2.** Orbit at $r=2R$: $-\dfrac{gR^2m}{4R}=-\dfrac{mgR}4$.

**Step 3.** Difference $\dfrac34mgR=0.75\cdot64=\mathbf{48}$ **MJ**.

**🔍 Test.** Lift $32$ MJ (depth 3) plus $K=16$ MJ. Together $48$. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [M11](./02-solved-numericals.md#m11) · [P8](./03-practice.md#p8) · [P22](./03-practice.md#p22) · [P35](./03-practice.md#p35) · [P44](./03-practice.md#p44) · [A14](./02-solved-numericals.md#a14) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** Exactly one speed for the circle. What happens with a little more, or a little less?

---

<a id="4-one-gun-many-speeds"></a>
## 🤿 5. One gun, many speeds

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** circle at $v_0=\sqrt{\frac{GM}r}$, escape at $\sqrt2v_0$.<br>
**The next question:** and between the two?

🎬 Four shots from the same point, all flat, with different speeds.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: One gun, many speeds">

<img src="./assets/deep/depth5.webp" width="600" alt="5. One gun, many speeds">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Too slow for the circle: gravity wins, it comes **nearer**. On the other side it is fast enough and climbs again: an **ellipse**. The start is its farthest point.

**Step 2.** A bit too fast: it goes farther out. Also an ellipse, but the start is the **nearest** point.

**Step 3.** Two things stay all the way: energy, and $L$, because the pull goes to the centre (Rotation, depth 9).

**Step 4.** At the nearest and the farthest point the velocity is at a right angle to $r$: $r_1v_1=r_2v_2$.

**Step 5.** Both laws together give: the energy depends only on the **long axis**: $E=-\dfrac{GMm}{2a}$.

**⭐ Result.** $$v^2=GM\left(\frac2r-\frac1a\right)\qquad r_1v_1=r_2v_2\qquad 2a=r_1+r_2$$

**📎 Also useful.**

| Speed | Path |
|---|---|
| $v\lt v_0$ | ellipse, start is the farthest point |
| $v=v_0$ | circle |
| $v_0\lt v\lt\sqrt2v_0$ | ellipse, start is the nearest point |
| $v=\sqrt2v_0$ | parabola, it just escapes |
| $v\gt\sqrt2v_0$ | hyperbola, it has speed left |

</details>

> 🟡 **Key idea:** Energy and $L$: two laws for two unknowns. So every ellipse problem is solved.

> 🟢 **Tip:** First find $a$. Then everything else follows: energy, period, speed at any point.

> 🔴 **Careful:** $v=\sqrt{\frac{GM}r}$ holds **only** on circles, not at a point of an ellipse.



### ✋ Your turn

A satellite has its nearest point at $2R$ and its farthest at $6R$ from the centre. Compare the speeds. How large is $a$?

<details><summary>💡 Hint</summary>

$L$ at both points.

</details>

<details><summary>✅ Answer</summary>

At the nearest point it is $\mathbf3$ **times** as fast. $a=\frac{2R+6R}2=\mathbf{4R}$.

</details>

### 🎓 Exam level

A satellite on a circle with the radius $r$ and the speed $v_0$ suddenly gets $\sqrt{1.5}\ v_0$ in the same direction. How far out does it go now? How fast is it there?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Nearest point is here. First $a$ from the speed.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $1.5\dfrac{GM}r=GM\left(\dfrac2r-\dfrac1a\right)$: $\dfrac1a=\dfrac{0.5}r$, $a=2r$.

**Step 2.** Farthest point: $2a-r=\mathbf{3r}$.

**Step 3.** Speed there: a third, $\dfrac{\sqrt{1.5}}3v_0=\mathbf{0.41\ v_0}$.

**🔍 Test.** $22\ \%$ more speed, three times as far. At $41\ \%$ more it would never return. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M3](./02-solved-numericals.md#m3) · [M12](./02-solved-numericals.md#m12) · [A1](./02-solved-numericals.md#a1) · [A4](./02-solved-numericals.md#a4) · [P27](./03-practice.md#p27) · [P34](./03-practice.md#p34) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [JM3](./06-iit-jee.md#jm3) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** Then braking must make a satellite slower. Really? Look at what happens in thin air.

---

<a id="5-the-satellite-paradox"></a>
## 🤿 6. Brakes that make you faster

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** on a circle $E=-K$.<br>
**The next question:** thin air brakes a satellite. Does it get slower?

🎬 The satellite loses energy, sinks and becomes faster and faster.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Brakes on, and the satellite gets faster">

<img src="./assets/deep/depth6.webp" width="600" alt="6. The satellite paradox">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The air takes energy away as heat. So $E$ **falls**.

**Step 2.** $E=-\dfrac{GMm}{2r}$ gets more negative: $r$ gets smaller. It sinks.

**Step 3.** But $K=-E$. If $E$ falls, $K$ **grows**. The satellite gets **faster**!

**Step 4.** Where does this energy come from? From the height: $U=2E$ falls by twice as much. Half of it goes into speed, half into heat.

**Step 5.** In pictures: the path slopes down a little. Gravity now has a part along the path, and it is stronger than the air.

**⭐ Result.** Loss of $Q$: $\ \Delta E=-Q\qquad\Delta K=+Q\qquad\Delta U=-2Q$

**📎 Also useful.**

- Small changes: $r$ falls by $1\ \%$: $v$ grows by $0.5\ \%$, $T$ falls by $1.5\ \%$.
- A star that loses energy shrinks and gets **hotter**. That is how the Sun was born.

</details>

> 🟡 **Key idea:** Bound by gravity: take energy away, and it gets faster.

> 🟢 **Tip:** Want to catch up with a station ahead of you on the same orbit? **Brake.** You sink and overtake it below.

> 🔴 **Careful:** This is true only while the path stays nearly a circle, so for a **small** braking force.



### ✋ Your turn

A satellite loses $1$ GJ to the air. How do its $K$ and $U$ change?

<details><summary>💡 Hint</summary>

$E=-K$, $U=2E$.

</details>

<details><summary>✅ Answer</summary>

$K$: $\mathbf{+1}$ **GJ**. $U$: $\mathbf{-2}$ **GJ**.

</details>

### 🎓 Exam level

The air takes $r$ of a satellite down by $1\ \%$. By how much per cent do its speed, its period and its energy change?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Write each one as a power of $r$. Small changes: multiply the per cent by the power.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Speed** $\propto r^{-1/2}$: $\mathbf{+0.5\ \%}$.

**Period** $\propto r^{3/2}$: $\mathbf{-1.5\ \%}$.

**Energy** $\propto-\dfrac1r$: $1\ \%$ deeper, so it **falls** by $\mathbf{1\ \%}$ of its size.

**🔍 Test.** $T=\frac{2\pi r}v$: $-1-0.5=-1.5$. Right.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [P23](./03-practice.md#p23) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** Now you can also steer on purpose: from one orbit to another, with as little fuel as possible.

---

<a id="6-from-one-orbit-to-another"></a>
## 🤿 7. Travelling: half an ellipse

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** ellipses, their long axis $2a$ and their energy.<br>
**The next question:** how does a probe fly from the Earth to Mars, and how long does it take?

🎬 Two short burns. In between the probe coasts on half an ellipse without any engine.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: From orbit to orbit with two short burns">

<img src="./assets/deep/depth7.webp" width="600" alt="7. From orbit to orbit">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** First burn: a little faster. The circle becomes an ellipse, and the start is its nearest point.

**Step 2.** Choose the burn so that the farthest point just touches the new orbit: $2a=r_1+r_2$.

**Step 3.** There it is too slow for the big circle. Second burn: a little faster again.

**Step 4.** The time: Kepler holds for ellipses too, with $a$ in the place of $r$: $T^2=\dfrac{4\pi^2}{GM}a^3$. The trip is **half** a period.

**Step 5.** Mars: $a\approx1.26$ times the distance Earth–Sun. $1.26^{1.5}=1.42$ years, half of it: nearly $9$ months.

**⭐ Result.** $$T^2=\frac{4\pi^2}{GM}a^3\qquad t_{\text{trip}}=\frac T2,\quad 2a=r_1+r_2$$

**📎 Also useful.**

- Downwards it is the other way round: brake twice.
- **Falling straight** into a point mass from rest at $r$: that is an infinitely thin ellipse with $a=\frac r2$. Time $\frac{T}{4\sqrt2}$, where $T$ is the period of the circle at $r$.

</details>

> 🟡 **Key idea:** The period asks only for the long axis, not for the shape of the ellipse.

> 🟢 **Tip:** In units "years" and "distance Earth–Sun" Kepler is simply $T^2=a^3$.

> 🔴 **Careful:** For the trip take $a$ of the **ellipse**, not the radius of one of the circles.



### ✋ Your turn

A moon is four times as far from its planet as another one. How much longer is its period?

<details><summary>💡 Hint</summary>

$T\propto r^{3/2}$.

</details>

<details><summary>✅ Answer</summary>

$4^{1.5}=\mathbf8$ **times**.

</details>

### 🎓 Exam level

If the Earth suddenly stopped on its orbit, how long would it take to fall into the Sun?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

A thin ellipse from here to the Sun. What is its $a$? How much of the period is the fall?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Long axis $2a=r$, so $a=\dfrac r2$.

**Step 2.** Its period: $\left(\dfrac12\right)^{3/2}$ years $=0.354$ years.

**Step 3.** Falling in is half of it: $0.177$ years $=\mathbf{65}$ **days**.

**🔍 Test.** Shorter than a quarter of a year, because the Sun pulls it straight in. Right.

</details>

🎯 **More of this kind:** [M10](./02-solved-numericals.md#m10) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [A15](./02-solved-numericals.md#a15) · [P26](./03-practice.md#p26) · [P42](./03-practice.md#p42) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** We treated the Earth as a point. But its near side is closer to the Moon than its far side.

---

<a id="8-tides"></a>
## 🤿 8. Tides: gravity that pulls apart

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** the pull falls with $\frac1{r^2}$.<br>
**The next question:** the Moon pulls the sea towards itself. Why is there high tide on the **far** side, too?

<img src="./assets/deep/depth8.webp" width="600" alt="8. Tides">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The Earth as a whole falls towards the Moon, with the acceleration of its **centre**.

**Step 2.** The near side is pulled more than the centre: the water there runs ahead.

**Step 3.** The far side is pulled less than the centre: the water there stays **behind**. So there are two bulges.

**Step 4.** Only the **difference** of the pull counts. From $\dfrac{GM}{d^2}$ over a distance $R$: $\Delta g\approx\dfrac{2GMR}{d^3}$.

**Step 5.** The Earth turns below both bulges: two high tides in about $25$ hours.

**⭐ Result.** $$\Delta g\approx\frac{2GM_{Moon}R}{d^3}$$

**📎 Also useful.**

- Full Moon and new Moon: Sun and Moon act along one line, the tides are especially high.
- Too close to a planet a moon is torn apart by its tides. The rings of Saturn lie in this zone.

</details>

> 🟡 **Key idea:** Sit on the falling centre (Laws of Motion, depth 4). What is left is the tide.

> 🔵 **Note:** The field falls with $\frac1{d^2}$, its **difference** with $\frac1{d^3}$. Near bodies win.

> 🔴 **Careful:** The far bulge is not thrown out by the spin of the Earth. It is simply pulled too little.



### ✋ Your turn

Long ago the Moon was half as far away. How much stronger were the tides?

<details><summary>💡 Hint</summary>

Power three.

</details>

<details><summary>✅ Answer</summary>

$2^3=\mathbf8$ **times**.

</details>

### 🎓 Exam level

The Sun has $2.7\cdot10^7$ times the mass of the Moon and is $390$ times as far away. Compare the pull on the Earth and the tides.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Pull with $\frac M{d^2}$, tide with $\frac M{d^3}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Pull:** $\dfrac{2.7\cdot10^7}{390^2}\approx\mathbf{180}$: the Sun pulls $180$ times more strongly.

**Tide:** $\dfrac{180}{390}\approx\mathbf{0.46}$: the Sun makes less than **half** of the tide of the Moon.

**🔍 Test.** We do go round the Sun, but the tides follow the Moon. Right.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [P28](./03-practice.md#p28) · [JA6](./06-iit-jee.md#ja6) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** One law explains apples, moons and tides. Now turn it round: what can we **weigh** with it?

---

<a id="9-how-astronomers-use-gravitat"></a>
## 🤿 9. Weighing stars

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** Kepler: $T^2=\frac{4\pi^2}{GM}r^3$.<br>
**The next question:** how do we know the mass of something nobody can touch, or even see?

🎬 Two stars circle about their common centre, always on opposite sides.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: A double star: both circle about the common centre">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Weighing stars">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Turn Kepler round: $M=\dfrac{4\pi^2r^3}{GT^2}$. Anything with a moon can be weighed.

**Step 2.** If both are heavy, both move. The centre of mass rests: $m_1r_1=m_2r_2$, with $r_1+r_2=d$.

**Step 3.** Force on star 1: $\dfrac{Gm_1m_2}{d^2}=m_1\omega^2r_1$. The force takes the distance $d$, the circle takes $r_1$!

**Step 4.** Both together: $\omega^2=\dfrac{G(m_1+m_2)}{d^3}$. Kepler with the **whole** mass and the whole distance.

**Step 5.** The star S2 circles something dark in the middle of our galaxy: $16$ years, $1000$ times the distance Earth–Sun. $M=\dfrac{1000^3}{16^2}\approx4$ million Suns. Nothing to see: a black hole.

**⭐ Result.** $$M=\frac{4\pi^2r^3}{GT^2}\qquad \omega^2=\frac{G(m_1+m_2)}{d^3}\qquad m_1r_1=m_2r_2$$

**📎 Also useful.**

- A planet makes its star wobble. Jupiter moves the Sun with $12.5$ m/s. So we find planets of other stars.
- Stars far out in galaxies are too fast: $v$ should fall like $\frac1{\sqrt r}$, but stays nearly the same. There is much more mass than we see: **dark matter**, most astronomers think.

</details>

> 🟡 **Key idea:** Period and distance give the mass. That is the scale of the astronomers.

> 🟢 **Tip:** Units of the Sun: years, distance Earth–Sun, mass of the Sun. Then $M=\frac{a^3}{T^2}$.

> 🔴 **Careful:** Double star: $d$ in the force, $r_1$ in the circle. Mixing them is the classic mistake.



### ✋ Your turn

A planet of another star needs $2$ years at $2$ times the distance Earth–Sun. How heavy is the star?

<details><summary>💡 Hint</summary>

$M=\frac{a^3}{T^2}$.

</details>

<details><summary>✅ Answer</summary>

$\frac84=\mathbf2$ **Suns**.

</details>

### 🎓 Exam level

Two stars with $M$ and $2M$ circle each other at the distance $d$. Find the radii, $\omega$ and the ratio of their kinetic energies.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Common centre first. Both have the same $\omega$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $r_1=\dfrac23d$ (light one), $r_2=\dfrac13d$.

**Step 2.** $\omega=\sqrt{\dfrac{3GM}{d^3}}$.

**Step 3.** $K\propto mr^2$: $M\cdot\dfrac49$ to $2M\cdot\dfrac19$: $\mathbf{2:1}$ for the **light** star.

**🔍 Test.** Same momentum, so $K=\frac{p^2}{2m}$: the light one has more. Right.

</details>

🎯 **More of this kind:** [M14](./02-solved-numericals.md#m14) · [B7](./02-solved-numericals.md#b7) · [A2](./02-solved-numericals.md#a2) · [A7](./02-solved-numericals.md#a7) · [A13](./02-solved-numericals.md#a13) · [P31](./03-practice.md#p31) · [P41](./03-practice.md#p41) · [P43](./03-practice.md#p43) · [JM2](./06-iit-jee.md#jm2) · [JA3](./06-iit-jee.md#ja3) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| The pull goes with $\frac1{r^2}$ | 1, 2, 8 | Outside from the centre, inside only the mass below you, differences make tides. |
| The well | 3, 5, 6 | Energy tells who is bound, who escapes and where he turns. |
| Falling round | 4, 7, 9 | Gravity does the inward job. So Kepler, and so we weigh stars. |

### 🏁 The last dive

A satellite circles the Earth at $r=4R$ ($gR=64\ \mathrm{km^2/s^2}$, $R=6400$ km). Find its speed and its period. By how much must it speed up to leave the Earth for ever? And if it were stopped instead, how fast would it hit the ground (no air)?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Circle: who gives the inward force (depth 4)?
2. Leaving: which energy is needed (depths 3 and 4)?
3. Falling: energy from $4R$ to $R$ (depth 3).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Circle (depth 4).** $v=\sqrt{\dfrac{gR^2}{4R}}=\sqrt{16}=\mathbf4$ **km/s**. $T=\dfrac{2\pi\cdot25600}4=40\thinspace200$ s $=\mathbf{11.2}$ **h**.

**Leaving.** $\sqrt2\cdot4=5.66$ km/s, so $\mathbf{1.66}$ **km/s** more.

**Falling (depth 3).** $\dfrac12v^2=gR^2\left(\dfrac1R-\dfrac1{4R}\right)=\dfrac34\cdot64=48$: $v=\sqrt{96}=\mathbf{9.8}$ **km/s**.

**🔍 Does it make sense?** A bit less than the escape speed $11.3$ km/s, because it did not start infinitely far away. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Mission control](https://namansinghpatel.github.io/JEE-Forge/play/gravitation.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Units.** $gR$ and $\frac{GM}r$ are squares of speeds. $gR=64\ \mathrm{km^2/s^2}$ for the Earth.
- **Sign.** Bound bodies have $E\lt0$. $U$ is never positive.
- **Extreme values.** $h\ll R$ must give $mgh$. $r\to\infty$ must give no pull.
- **Size.** Near the Earth: orbit $8$, escape $11.3$ km/s. No period below $84$ min.
- **Direction.** Farther out: slower, and a longer period.

</details>

> 🟢 **Tip:** Replace $GM$ by $gR^2$ before you put in numbers. Most answers become short, and mistakes with powers of ten disappear.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **$r$ starts at the centre:** $R+h$.
> - [ ] **$mgh$** only for $h\ll R$.
> - [ ] **$1-\frac{2h}R$** only for $h\ll R$.
> - [ ] **Inside a shell:** field zero, potential not.
> - [ ] **$E=-K$,** not $+K$.
> - [ ] **Into orbit:** do not forget the kinetic energy.
> - [ ] **Highest point of a slanted throw:** the speed is not zero.
> - [ ] **$v=\sqrt{\frac{GM}r}$** only on circles.
> - [ ] **Double stars:** distance $d$ and radius are different.
> - [ ] **Escape from an orbit:** $41\ \%$ more speed, but $100\ \%$ more kinetic energy.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
