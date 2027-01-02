# Ray Optics — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Water $n=\dfrac43$, glass $n=1.5$, near point of the eye $D=25$ cm. Light comes from the left; to the right is plus.

> 🎮 **Play the chapter:** [The glass maker of Murano](https://namansinghpatel.github.io/JEE-Forge/play/ray-optics.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Mirrors and signs](#1-signs-without-fear)
2. [Bending at a surface](#bending)
3. [When nothing gets out](#5-a-fish-looks-up)
4. [One curved surface, then two: a lens](#curved-surface)
5. [The thin lens](#thin-lens)
6. [One method for every system](#2-one-method-for-every-system)
7. [Back to itself](#3-image-and-object-at-the-same)
8. [The prism](#4-why-is-the-smallest-deviatio)
9. [Eye and instruments](#6-why-mirrors-in-big-telescope)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-signs-without-fear"></a>
## 🤿 1. Mirrors and signs

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** angle in = angle out.<br>
**The next question:** where does a curved mirror put the image?

🎬 The red object walks. The blue image answers: closer object, farther and larger image.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The image walks">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Concave mirror">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Rays near the axis meet at the focus $F$, half way to the centre: $f=\dfrac R2$.

**Step 2.** $\dfrac1v+\dfrac1u=\dfrac1f$ with signs. Light goes to the right: right is plus.

**Step 3.** Real object: $u$ negative. Concave mirror: $f$ negative.

**Step 4.** Size: $m=-\dfrac vu=\dfrac f{f-u}$. Minus: upside down.

**Step 5.** Put signs **only** into the numbers you know. The unknown brings its own sign.

**⭐ Result.** $\dfrac1v+\dfrac1u=\dfrac1f,\qquad m=-\dfrac vu$

**📎 Also useful.**

| Quantity | Plus | Minus |
|---|---|---|
| $u$ | virtual object (rays run together) | real object |
| $v$ mirror | behind the mirror, virtual | in front, real |
| $v$ lens | behind the lens, real | in front, virtual |
| $f$ | convex mirror, convex lens | concave mirror, concave lens |
| $m$ | upright | upside down |

- Plane mirror turned by $\theta$: the ray turns by $2\theta$.
- Convex mirror: always small, upright, virtual.
- Measured from the focus: $x_1x_2=f^2$.
- Small object along the axis: $m^2$ times as long. Speed of the image along the axis: $m^2$ times.

</details>

> 🟡 **Key idea:** One formula, one sign rule, no list of cases.

> 🟢 **Tip:** $m=\dfrac f{f-u}$ finds $u$ directly when the size is given.

> 🔴 **Careful:** A mirror does not care about water: same $f$.



### ✋ Your turn

Concave mirror, $f=12$ cm, object at $20$ cm. Image?

<details><summary>💡 Hint</summary>

$\dfrac1v=-\dfrac1{12}+\dfrac1{20}$.

</details>

<details><summary>✅ Answer</summary>

$v=\mathbf{-30}$ **cm**, real, $m=-1.5$.

</details>

### 🎓 Exam level

A concave mirror with $f=12$ cm gives an image three times as large. Where is the object? (Two answers.)

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$m=-3$ or $+3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{-12}{-12-u}=-3$: $u=\mathbf{-16}$ **cm** (real).

$=+3$: $u=\mathbf{-8}$ **cm** (virtual).

**🔍 Test.** One outside, one inside the focus, both $4$ cm away from it. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [M1](./02-solved-numericals.md#m1) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P17](./03-practice.md#p17) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** Now let the light go into the water.

---

<a id="bending"></a>
## 🤿 2. Bending at a surface

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** light is slower in matter: $v=\dfrac cn$.<br>
**The next question:** why does a pool look less deep than it is?

🎬 The ray comes flatter and flatter. In the water it always stays closer to the normal.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Bending at the surface">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Snell's law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Snell:** $n_1\sin i=n_2\sin r$. Angles from the **normal**.

**Step 2.** Many parallel layers: $n\sin(\text{angle})$ stays the same all the way.

**Step 3.** Seen from straight above: depth $\dfrac hn$. Several layers: add $\dfrac{h_1}{n_1}+\dfrac{h_2}{n_2}$.

**Step 4.** The other way, a fish sees the bird **higher**: $n\cdot h$.

**Step 5.** A plate moves an image by $t\left(1-\dfrac1n\right)$, wherever it stands.

**⭐ Result.** $n\sin\theta=\text{constant},\qquad h'=\dfrac hn$

**📎 Also useful.**

- Plate, side shift of a slanted ray: $s=\dfrac{t\sin(i-r)}{\cos r}$.
- Star at the horizon stands a little lower than you see it.
- Layers of air with changing $n$: the ray bends. Hot road: mirage.

</details>

> 🟡 **Key idea:** $n\sin\theta$ is the number that never changes.

> 🟢 **Tip:** Fast side, large angle.

> 🔴 **Careful:** Look from water into air: **times** $n$.



### ✋ Your turn

A coin lies under $12$ cm of water. How deep does it look?

<details><summary>💡 Hint</summary>

$\div\dfrac43$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf9$ **cm**.

</details>

### 🎓 Exam level

A beaker holds $6$ cm of glass block and $8$ cm of water above it. A point on its bottom: seen depth, and by how much is it lifted?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Add the layers.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac6{1.5}+\dfrac8{4/3}=4+6=\mathbf{10}$ **cm**, lifted by $\mathbf4$ **cm**.

**🔍 Test.** Shifts alone: $6\cdot\dfrac13+8\cdot\dfrac14=2+2=4$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [M2](./02-solved-numericals.md#m2) · [M15](./02-solved-numericals.md#m15) · [A10](./02-solved-numericals.md#a10) · [A13](./02-solved-numericals.md#a13) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P20](./03-practice.md#p20) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [JM4](./06-iit-jee.md#jm4) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** From water into air the ray goes away from the normal. How far can that go?

---

<a id="5-a-fish-looks-up"></a>
## 🤿 3. When nothing gets out

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** Snell.<br>
**The next question:** what does a diver see when he looks up?

🎬 The ray turns. Beyond the critical angle it does not get out any more.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The edge of the light">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Total internal reflection">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** From dense to thin: the outer angle is larger. At $90^\circ$ it ends.

**Step 2.** Critical angle: $\sin C=\dfrac{n_{\text{thin}}}{n_{\text{dense}}}$.

**Step 3.** Beyond: **total reflection**, better than any metal mirror.

**Step 4.** Everything above the water is squeezed into a cone with half angle $48.6^\circ$: a circle of radius $\dfrac h{\sqrt{n^2-1}}$ on the surface. Around it the fish sees the mirrored bottom.

**Step 5.** Glass fibre: the light runs from wall to wall for kilometres.

**⭐ Result.** $\sin C=\dfrac1n,\qquad r=\dfrac h{\sqrt{n^2-1}}$

**📎 Also useful.**

- Fibre with core $n_1$ and coat $n_2$: $\sin i_{\max}=\sqrt{n_1^2-n_2^2}$.
- Prism $45^\circ$-$90^\circ$-$45^\circ$: a mirror if $n\gt\sqrt2$.
- No ray gets through a prism if $A\gt2C$.
- Diamonds sparkle: small $C$, light is caught for long.

</details>

> 🟡 **Key idea:** Two conditions: from dense to thin, and flatter than $C$.

> 🟢 **Tip:** $C=45^\circ$ means $n=\sqrt2$.

> 🔴 **Careful:** Glass in water: $\sin C=\dfrac{4/3}{1.5}=\dfrac89$: $C=62.7^\circ$, much larger.



### ✋ Your turn

Critical angle of a liquid is $30^\circ$. Speed of light in it?

<details><summary>💡 Hint</summary>

$n=2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{1.5\times10^8}$ **m/s**.

</details>

### 🎓 Exam level

A fibre has a core with $n=1.5$ and a coat with $n=1.2$. Up to which angle may light enter its end from air?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

At the wall: $C$. At the end: $90^\circ-C$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\sin i=\sqrt{1.5^2-1.2^2}=\sqrt{0.81}=0.9$: $\mathbf{64^\circ}$.

**🔍 Test.** $\sin C=0.8$, $\cos C=0.6$, $1.5\cdot0.6=0.9$. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M13](./02-solved-numericals.md#m13) · [A4](./02-solved-numericals.md#a4) · [A12](./02-solved-numericals.md#a12) · [P6](./03-practice.md#p6) · [P21](./03-practice.md#p21) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Flat surfaces bend. Curved ones collect.

---

<a id="curved-surface"></a>
## 🤿 4. One curved surface, then two: a lens

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** Snell for small angles.<br>
**The next question:** how does the shape of the glass decide the focus?

🎬 The same lens: in air strong, in water weak. The red focus walks away.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: The same lens in air and in water">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Lens maker formula">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** One curved surface: $\dfrac{n_2}v-\dfrac{n_1}u=\dfrac{n_2-n_1}R$.

**Step 2.** $R$ plus if its centre lies on the right.

**Step 3.** A thin lens is two surfaces: add both.

**Step 4.** **Lens maker:** $\dfrac1f=\left(\dfrac n{n_0}-1\right)\left(\dfrac1{R_1}-\dfrac1{R_2}\right)$.

**Step 5.** Glass in water: $\dfrac n{n_0}-1$ falls from $0.5$ to $0.125$: about $4f$.

**⭐ Result.** $\dfrac1f=\left(\dfrac n{n_0}-1\right)\left(\dfrac1{R_1}-\dfrac1{R_2}\right)$

**📎 Also useful.**

- Size at one surface: $m=\dfrac{n_1v}{n_2u}$.
- Different matter on both sides: $\dfrac{n_3}v-\dfrac{n_1}u=\dfrac{n_2-n_1}{R_1}+\dfrac{n_3-n_2}{R_2}$.
- Bubble in water: a **diverging** lens.
- Crystal ball with $n=2$: parallel light meets at the back surface.
- Blue is bent more: $f_{\text{blue}}\lt f_{\text{red}}$.

</details>

> 🟡 **Key idea:** A lens works by the **difference** of $n$ inside and outside.

> 🟢 **Tip:** $n=1.5$ and equal radii $R$: $f=R$. One side flat: $f=2R$.

> 🔴 **Careful:** Double convex: $R_1$ plus, $R_2$ minus.



### ✋ Your turn

Double convex, both radii $20$ cm, $n=1.5$. $f$ in air and in water?

<details><summary>💡 Hint</summary>

$f=R$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{20}$ **cm** and $\mathbf{80}$ **cm**.

</details>

### 🎓 Exam level

A glass rod ($n=1.5$) ends in a ball surface with $R=20$ cm. A point stands $100$ cm in front of it in air. Where is the image?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

One surface.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac{1.5}v+\dfrac1{100}=\dfrac{0.5}{20}$: $\dfrac{1.5}v=0.015$: $v=\mathbf{100}$ **cm** inside the glass.

**🔍 Test.** Object at $40$ cm: $\dfrac{1.5}v=0$: parallel rays. Farther than $40$ cm must give a real image. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [M5](./02-solved-numericals.md#m5) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A2](./02-solved-numericals.md#a2) · [P7](./03-practice.md#p7) · [P9](./03-practice.md#p9) · [P31](./03-practice.md#p31) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** From now on the lens is just a number $f$.

---

<a id="thin-lens"></a>
## 🤿 5. The thin lens

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $f$.<br>
**The next question:** where is the image, and how large?

🎬 The object comes closer to the focus. The image runs away and grows.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Lens: the image walks">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Convex lens">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\dfrac1v-\dfrac1u=\dfrac1f$. Real object: $u$ negative.

**Step 2.** $m=+\dfrac vu=\dfrac f{f+u}$.

**Step 3.** Convex lens: outside $F$ real and upside down, inside $F$ upright and larger (magnifier).

**Step 4.** Concave lens, real object: always small, upright, virtual.

**Step 5.** Power $P=\dfrac1f$ in dioptres, $f$ in **metres**. Lenses in contact: add $P$.

**⭐ Result.** $\dfrac1v-\dfrac1u=\dfrac1f,\qquad m=\dfrac vu$

**📎 Also useful.**

- **Two sharp pictures:** screen at distance $D\gt4f$: two places of the lens, $d$ apart: $f=\dfrac{D^2-d^2}{4D}$, $m_1m_2=1$, object $=\sqrt{h_1h_2}$.
- Lens cut along the axis plane (two halves): still $f$. Cut into two flat-backed halves: each $2f$.
- Half of the lens covered: the whole image, but weaker.
- Distance $d$ between two lenses: $P=P_1+P_2-dP_1P_2$.

</details>

> 🟡 **Key idea:** Mirror $\dfrac1v+\dfrac1u$, lens $\dfrac1v-\dfrac1u$. Mirror $m=-\dfrac vu$, lens $m=+\dfrac vu$.

> 🟢 **Tip:** Same size, real: object and image at $2f$.

> 🔴 **Careful:** Smallest distance from a real object to its real image: $4f$.



### ✋ Your turn

$f=20$ cm, object at $30$ cm. Image?

<details><summary>💡 Hint</summary>

$\dfrac1{20}-\dfrac1{30}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{60}$ **cm**, twice as large, upside down.

</details>

### 🎓 Exam level

Lamp and screen stand $90$ cm apart. A lens gives sharp pictures at two places $30$ cm apart. (a) $f$? (b) Sizes of the two pictures for a lamp of $3$ cm?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two-place method.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{8100-900}{360}=\mathbf{20}$ **cm**.

**(b)** $u=30,v=60$: $\mathbf6$ **cm**. $u=60,v=30$: $\mathbf{1.5}$ **cm**.

**🔍 Test.** $\sqrt{6\cdot1.5}=3$ cm. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [A7](./02-solved-numericals.md#a7) · [A15](./02-solved-numericals.md#a15) · [P8](./03-practice.md#p8) · [P11](./03-practice.md#p11) · [P16](./03-practice.md#p16) · [P19](./03-practice.md#p19) · [P28](./03-practice.md#p28) · [P32](./03-practice.md#p32) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37) · [JM3](./06-iit-jee.md#jm3) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6) · [JM8](./06-iit-jee.md#jm8) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** Two lenses, a lens and a plate, a mirror behind: is there one method?

---

<a id="2-one-method-for-every-system"></a>
## 🤿 6. One method for every system

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** one lens, one mirror.<br>
**The next question:** how do I go through a chain of lenses without getting lost?

🎬 The rays want to meet at image 1. The second lens catches them before and sends them farther.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Image 1 is object 2">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Two lenses in a row">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Draw the axis and the light direction.

**Step 2.** First surface or lens: $u_1$, find $v_1$.

**Step 3.** **Image 1 is object 2:** $u_2=v_1-d$. Plus if the rays still run together.

**Step 4.** After a **mirror** the light goes back: turn the plus direction round.

**Step 5.** $m=m_1m_2m_3\ldots$

**⭐ Result.** $u_2=v_1-d,\qquad m=m_1m_2\ldots$

**📎 Also useful.**

- Lens and plate: first the lens, then move the image by $t\left(1-\dfrac1n\right)$ away from the lens.
- Parallel in, parallel out: $d=f_1+f_2$ (concave lens: $f_2$ negative).

</details>

> 🟡 **Key idea:** Never think about the whole system. Do one step, write one number, go on.

> 🟢 **Tip:** Draw each image as a dot on the axis with its distance.

> 🔴 **Careful:** Measure $u_2$ from the **second** lens.



### ✋ Your turn

Lens 1 gives $v_1=60$ cm. Lens 2 stands $40$ cm behind lens 1. $u_2$?

<details><summary>💡 Hint</summary>

Sign!

</details>

<details><summary>✅ Answer</summary>

$\mathbf{+20}$ **cm**, virtual object.

</details>

### 🎓 Exam level

A convex lens ($f=10$ cm) has an object $15$ cm in front of it. $20$ cm behind stands a concave lens ($f=-15$ cm). Final image and size?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two steps.

</details>

<details><summary>✅ <b>Solution</b></summary>

$v_1=30$ cm, $m_1=-2$. $u_2=+10$.

$\dfrac1{v_2}=-\dfrac1{15}+\dfrac1{10}=\dfrac1{30}$: $\mathbf{30}$ **cm** behind lens 2, $m_2=3$, $m=\mathbf{-6}$.

**🔍 Test.** The concave lens makes the rays less steep: the image moves from $10$ to $30$ cm. Right.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6) · [P10](./03-practice.md#p10) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P43](./03-practice.md#p43) · [JA1](./06-iit-jee.md#ja1) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Sometimes the light comes back to where it started.

---

<a id="3-image-and-object-at-the-same"></a>
## 🤿 7. Back to itself

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** systems with mirrors.<br>
**The next question:** when does the image lie exactly at the object?

🎬 The light starts at the focus, hits the mirror straight and comes home on the same way.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: There and back the same way">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Lens with mirror">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The rays must hit the mirror **at right angles**. Then they run back the same way.

**Step 2.** Flat mirror behind a lens: rays must be parallel: object at the focus.

**Step 3.** Curved mirror: rays must aim at its centre $C$.

**Step 4.** **Silvered lens** = mirror with $P=2P_{\text{lens}}+P_{\text{mirror}}$ (light goes twice through the lens).

**Step 5.** It acts like one mirror with $F=\dfrac1P$. Object $=$ image at $2F$.

**⭐ Result.** $P=2P_L+P_M$

**📎 Also useful.**

- $P_M=\dfrac1{f_M}$, counted plus for a collecting (concave) mirror.
- Flat-convex lens, flat side silvered: $F=\dfrac f2$.
- Water in a concave mirror: $F=\dfrac{f}{n}$ for a thin layer.

</details>

> 🟡 **Key idea:** Ask only: where do the rays hit the mirror straight?

> 🟢 **Tip:** This finds $f$ of a lens in a minute: move a pin over a lens on a mirror.

> 🔴 **Careful:** Silvered: the back surface seen from inside. Convex outside means concave mirror inside.



### ✋ Your turn

A lens with $f=20$ cm lies on a flat mirror. Where must a pin be so that it sits on its own image?

<details><summary>💡 Hint</summary>

Parallel rays to the mirror.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{20}$ **cm** above.

</details>

### 🎓 Exam level

A double convex lens (both radii $20$ cm, $n=1.5$) is silvered on one side. Where does an object coincide with its image?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$P=2P_L+P_M$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$P_L=\dfrac1{20}$, $f_M=10$: $P_M=\dfrac1{10}$. $P=\dfrac2{20}+\dfrac1{10}=\dfrac15$: $F=5$ cm, place $2F=\mathbf{10}$ **cm**.

**🔍 Test.** One surface: $\dfrac{1.5}{-20}+\dfrac1{10}=0.025=\dfrac{0.5}{20}$: inside the rays come from the centre of the silvered side. Right.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1) · [A9](./02-solved-numericals.md#a9) · [A14](./02-solved-numericals.md#a14)

⬇️ **Why go deeper?** Two surfaces that are not parallel: the prism.

---

<a id="4-why-is-the-smallest-deviatio"></a>
## 🤿 8. The prism

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** Snell, twice.<br>
**The next question:** why is the smallest deviation symmetric?

🎬 The ray comes in at different angles. The deviation falls, turns round and grows again.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The smallest deviation">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Minimum deviation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $r_1+r_2=A$ and $\delta=i+e-A$.

**Step 2.** A ray can be run backwards: $i$ and $e$ change places, $\delta$ stays.

**Step 3.** So each $\delta$ belongs to **two** angles, except the smallest one. There both must be equal: $i=e$.

**Step 4.** Then $r=\dfrac A2$, $i=\dfrac{A+\delta_m}2$: $n=\dfrac{\sin\frac{A+\delta_m}2}{\sin\frac A2}$.

**Step 5.** Thin prism: $\delta=(n-1)A$.

**⭐ Result.** $n=\dfrac{\sin\frac{A+\delta_m}2}{\sin\frac A2}$

**📎 Also useful.**

- Each colour has its own $n$: violet is bent most. Spread $(n_V-n_R)A$, dispersive power $\omega=\dfrac{n_V-n_R}{n_Y-1}$.
- Two thin prisms without colour: $(n_V-n_R)A=(n_V'-n_R')A'$.
- Two lenses without colour error: $\dfrac{\omega_1}{f_1}+\dfrac{\omega_2}{f_2}=0$.
- Ray at a right angle to the first face: $r_1=0$, $r_2=A$.
- Rainbow: one reflection in the drop, red at $42^\circ$.

</details>

> 🟡 **Key idea:** Smallest deviation: inside the ray runs parallel to the base (equal sides).

> 🟢 **Tip:** $A=60^\circ$: $r=30^\circ$, so $\sin i=\dfrac n2$.

> 🔴 **Careful:** No way out if $A\gt2C$.



### ✋ Your turn

$A=60^\circ$, smallest deviation $30^\circ$. $n$?

<details><summary>💡 Hint</summary>

$\dfrac{\sin45^\circ}{\sin30^\circ}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\sqrt2}$.

</details>

### 🎓 Exam level

A prism has $A=60^\circ$ and $n=\sqrt3$. (a) Smallest deviation and $i$? (b) Deviation for a ray that leaves grazing ($e=90^\circ$)?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(b) $r_2=C$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\sin i=\dfrac{\sqrt3}2$: $i=\mathbf{60^\circ}$, $\delta_m=120-60=\mathbf{60^\circ}$.

**(b)** $\sin C=0.577$: $C=35.3^\circ$, $r_1=24.7^\circ$, $\sin i=1.732\cdot0.418$: $i=46.4^\circ$, $\delta=46.4+90-60=\mathbf{76.4^\circ}$.

**🔍 Test.** Larger than the smallest one. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [M7](./02-solved-numericals.md#m7) · [A8](./02-solved-numericals.md#a8) · [A11](./02-solved-numericals.md#a11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P18](./03-practice.md#p18) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P38](./03-practice.md#p38) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** Put it all into a tube: eye, microscope, telescope.

---

<a id="6-why-mirrors-in-big-telescope"></a>
## 🤿 9. Eye and instruments

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** lenses.<br>
**The next question:** the Moon does not come closer in a telescope. What becomes larger?

🎬 Three parallel rays from a star come in nearly flat and leave steep: the angle has grown.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Telescope">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Telescope">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** What counts is the **angle** under which the eye sees the thing.

**Step 2.** **Magnifier:** $M=1+\dfrac Df$ (image at $25$ cm) or $\dfrac Df$ (relaxed eye).

**Step 3.** **Microscope:** $M=m_o\cdot M_e\approx\dfrac L{f_o}\cdot\dfrac D{f_e}$: both $f$ short.

**Step 4.** **Telescope:** $M=\dfrac{f_o}{f_e}$, length $f_o+f_e$: objective long.

**Step 5.** Near point at $25$ cm: $M=\dfrac{f_o}{f_e}\left(1+\dfrac{f_e}D\right)$, tube a little shorter.

**⭐ Result.** telescope $M=\dfrac{f_o}{f_e}$, $\quad$ magnifier $M=1+\dfrac Df$

**📎 Also useful.**

**Why mirrors in big telescopes?** No colour error, a mirror can be held from behind, only one surface to grind, and it can be made parabolic against the spherical error.

**Glasses:**

- Short-sighted, sees clearly only up to $d$: $P=-\dfrac1d$.
- Long-sighted, near point at $d$: $P=\dfrac1{0.25}-\dfrac1d$.
- Large objective: more light, finer details.

</details>

> 🟡 **Key idea:** Telescope: long + short. Microscope: short + short.

> 🟢 **Tip:** Glasses: put the far thing where the eye can see it. That gives $f$ at once.

> 🔴 **Careful:** Distances in metres for dioptres.



### ✋ Your turn

A man sees clearly only up to $50$ cm. Glasses?

<details><summary>💡 Hint</summary>

Far things to $-0.5$ m.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{-2}$ **dioptres**.

</details>

### 🎓 Exam level

A telescope has $f_o=100$ cm, $f_e=5$ cm. $M$ and length (a) relaxed, (b) image at $25$ cm?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(b) $u_e$ from the lens formula.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{20}$, $\mathbf{105}$ **cm**.

**(b)** $20\cdot1.2=\mathbf{24}$. $u_e=\dfrac{25\cdot5}{30}=4.17$ cm: $\mathbf{104.2}$ **cm**.

**🔍 Test.** More magnification, shorter tube, but the eye must work. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M14](./02-solved-numericals.md#m14) · [A3](./02-solved-numericals.md#a3) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P29](./03-practice.md#p29) · [P30](./03-practice.md#p30) · [JM7](./06-iit-jee.md#jm7)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Light bends at a border | 2, 3, 8 | Only Snell: pools, fibres, prisms. |
| Curved borders collect | 1, 4, 5 | One formula each for mirror, surface and lens, with signs. |
| One step after the other | 6, 7, 9 | The image of the first is the object of the next. |

### 🏁 The last dive

A double convex lens has equal radii, $n=1.5$ and $f=20$ cm. A lamp stands $30$ cm in front of it. (a) Radii? (b) Image and size? (c) A glass plate ($15$ cm thick, $n=1.5$) comes between lens and image. Where is the image now? (d) Without the plate, a flat mirror stands $40$ cm behind the lens. Where do the rays meet after it? (e) They go on through the lens again. How do they leave it? (f) Everything is put into water. Image of the lamp (first lens only)?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Lens maker (depth 4).
2. Lens (depth 5).
3. Plate: $t(1-\frac1n)$ (depth 2).
4. Mirror catches the rays (depth 6).
5. Distance $=f$?
6. $4f$ (depth 4).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $f=R$: $\mathbf{20}$ **cm**.

**(b)** $v=\mathbf{60}$ **cm**, $m=\mathbf{-2}$.

**(c)** $5$ cm farther: $\mathbf{65}$ **cm**.

**(d)** They want to meet $20$ cm behind the mirror, so they meet $20$ cm in front of it: $\mathbf{20}$ **cm behind the lens**.

**(e)** That is the focus: they leave **parallel**.

**(f)** $f=80$ cm: $\dfrac1v=\dfrac1{80}-\dfrac1{30}$: $v=\mathbf{-48}$ **cm**, virtual and upright.

**🔍 Does it make sense?** In water the lamp stands inside the focus: then the lens is only a magnifier, $m=\dfrac{-48}{-30}=1.6$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The glass maker of Murano](https://namansinghpatel.github.io/JEE-Forge/play/ray-optics.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Sketch.** Two rays drawn: does the picture agree with the number?
- **Sign.** Real image: mirror $v$ minus, lens $v$ plus?
- **Dense or thin** outside: did $f$ get longer in water?
- **Limits.** Object at infinity: image at $f$?
- **Size.** $m$ and the distances: does the larger one lie farther away?

</details>

> 🟢 **Tip:** Draw first, calculate second. A drawing with a ruler is right to about $10\ \%$: enough to kill wrong options.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Mirror: $m=-\frac vu$. Lens: $m=+\frac vu$.
> - [ ] Mirror in water: same $f$. Lens in water: about $4f$.
> - [ ] Virtual object: $u\gt0$.
> - [ ] Apparent depth: divide by $n$; bird seen by a fish: **times** $n$.
> - [ ] Critical angle only from dense to thin.
> - [ ] Half lens covered: whole image, weaker.
> - [ ] $\omega$ has $n_y-1$ below, not $n$.
> - [ ] Shift of a slab does not depend on its place.
> - [ ] Telescope with image at $D$: shorter than $f_o+f_e$.
> - [ ] $f$ in metres for dioptres.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
