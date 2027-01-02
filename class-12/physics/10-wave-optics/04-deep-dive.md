# Wave Optics — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Light: $400$ nm (violet) to $700$ nm (red). $1$ nm $=10^{-9}$ m. Small angles: $\sin\theta=\tan\theta=\theta$.

> 🎮 **Play the chapter:** [The butterfly of light](https://namansinghpatel.github.io/JEE-Forge/play/wave-optics.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Every point sends a wave](#huygens)
2. [Light plus light](#two-waves-add)
3. [Two slits](#double-slit)
4. [Where does the energy go?](#3-where-does-the-energy-go)
5. [Counting a shift](#4-counting-a-shift)
6. [Half a wave lost](#5-half-a-wave-lost-where)
7. [One slit: pairs that cancel](#2-why-is-dark)
8. [The limit of seeing](#limit-of-seeing)
9. [Across, not along](#polarisation)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="huygens"></a>
## 🤿 1. Every point sends a wave

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** rays and Snell.<br>
**The next question:** why does light bend at a border?

🎬 The fronts are slower in the glass. So they must turn, like a marching row that runs into sand on one side first.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Fronts slow down and turn">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Huygens principle">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Front:** all points that swing in step. The ray stands at a right angle to it.

**Step 2.** **Huygens:** each point of a front sends a small wave. Their common edge is the next front.

**Step 3.** Point lamp: spheres. Far away, or after a lens: planes. Line: cylinders.

**Step 4.** In glass the small waves are slower. In the same time $t$: $v_1t$ outside, $v_2t$ inside.

**Step 5.** $\dfrac{\sin i}{\sin r}=\dfrac{v_1}{v_2}=\dfrac{n_2}{n_1}$: Snell, without rays.

**⭐ Result.** $\dfrac{\sin i}{\sin r}=\dfrac{v_1}{v_2},\qquad$ optical path $=n\cdot l$

**📎 Also useful.**

- **Optical path** $nl$: the way that light would have gone in vacuum in the same time. Phase $=\dfrac{2\pi}\lambda nl$.
- Lens: the middle is thick, so the front is held back there and becomes a hollow bowl that runs to the focus. All ways to the focus have the same optical path.
- Prism: the thick side holds the front back.

</details>

> 🟡 **Key idea:** Light bends because one side of the front slows down first.

> 🟢 **Tip:** Same optical path = in step.

> 🔴 **Careful:** Newton thought light is **faster** in glass. Foucault measured: slower. So it is a wave.



### ✋ Your turn

While light runs $3$ cm in air, how far does it run in glass ($n=1.5$)?

<details><summary>💡 Hint</summary>

$\div n$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf2$ **cm**.

</details>

### 🎓 Exam level

A plane front meets glass ($n=\sqrt3$) at $60^\circ$. (a) Angle inside? (b) The beam is $10$ cm wide outside. How wide is it inside?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

The strip on the surface is the same.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\sin r=\dfrac12$: $\mathbf{30^\circ}$.

**(b)** Strip on the surface $\dfrac{10}{\cos60^\circ}=20$ cm, inside $20\cos30^\circ=\mathbf{17.3}$ **cm**.

**🔍 Test.** Closer to the normal, wider beam. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** When two fronts meet, do they add or cancel?

---

<a id="two-waves-add"></a>
## 🤿 2. Light plus light

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** waves add.<br>
**The next question:** can light plus light make darkness?

🎬 The blue wave comes more and more late. The green sum is large, small, nothing, and large again.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Two waves add">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Superposition">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Fields add, not brightness. Brightness goes with the **square** of the amplitude.

**Step 2.** Path difference $\Delta$: phase $\varphi=\dfrac{2\pi}\lambda\Delta$.

**Step 3.** $I=I_1+I_2+2\sqrt{I_1I_2}\cos\varphi$. Equal waves: $4I_0\cos^2\dfrac\varphi2$.

**Step 4.** Bright: $\Delta=m\lambda$. Dark: $\Delta=(m+\frac12)\lambda$.

**Step 5.** **Coherent:** the phase difference must stay. Two lamps never do that: then only $I_1+I_2$.

**⭐ Result.** $I=4I_0\cos^2\dfrac\varphi2,\qquad\varphi=\dfrac{2\pi}\lambda\Delta$

**📎 Also useful.**

- Unequal: $I_{\max}=(\sqrt{I_1}+\sqrt{I_2})^2$, $I_{\min}=(\sqrt{I_1}-\sqrt{I_2})^2$.
- Contrast $=\dfrac{I_{\max}-I_{\min}}{I_{\max}+I_{\min}}$.
- Three or more: add arrows.

</details>

> 🟡 **Key idea:** First add amplitudes with their phase, then square.

> 🟢 **Tip:** $\Delta=\dfrac\lambda6$: $\varphi=60^\circ$: $\dfrac34$ of the largest. $\dfrac\lambda4$: half. $\dfrac\lambda3$: a quarter.

> 🔴 **Careful:** Is $I_0$ one wave or the largest brightness? Read twice.



### ✋ Your turn

Two coherent waves with intensities $4:1$. Brightest to darkest?

<details><summary>💡 Hint</summary>

Amplitudes $2:1$.

</details>

<details><summary>✅ Answer</summary>

$3^2:1^2=\mathbf{9:1}$.

</details>

### 🎓 Exam level

At a point with $\Delta=\lambda$ the brightness is $K$. How large is it at $\Delta=\dfrac\lambda3$ and at $\Delta=\dfrac\lambda4$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$K$ is the largest: $4I_0$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\varphi=120^\circ$: $\cos^260^\circ$: $\mathbf{\dfrac K4}$. $\varphi=90^\circ$: $\mathbf{\dfrac K2}$.

**🔍 Test.** Arrows: two of length $1$ at $120^\circ$ give length $1$: $I_0=\dfrac K4$. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B6](./02-solved-numericals.md#b6) · [M1](./02-solved-numericals.md#m1) · [M15](./02-solved-numericals.md#m15) · [A12](./02-solved-numericals.md#a12) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P14](./03-practice.md#p14) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P23](./03-practice.md#p23) · [P28](./03-practice.md#p28) · [JM6](./06-iit-jee.md#jm6) · [JM7](./06-iit-jee.md#jm7)

⬇️ **Why go deeper?** How do you get two waves in step? Take them from one.

---

<a id="double-slit"></a>
## 🤿 3. Two slits

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** bright if $\Delta=m\lambda$.<br>
**The next question:** how far apart are the bright lines?

🎬 The two rays go to the same point. Right: how bright it is there.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Two slits and a screen">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Double slit">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** One front falls on two slits: two sources in step.

**Step 2.** At height $y$: $\Delta=d\sin\theta=\dfrac{dy}D$.

**Step 3.** Bright at $y_m=\dfrac{m\lambda D}d$. All gaps equal: $\beta=\dfrac{\lambda D}d$.

**Step 4.** Dark in between: third dark line at $2.5\beta$.

**Step 5.** In water $\lambda\to\dfrac\lambda n$: $\beta\to\dfrac\beta n$.

**⭐ Result.** $\beta=\dfrac{\lambda D}d,\qquad\Delta=\dfrac{dy}D$

**📎 Also useful.**

- Angle between the lines: $\dfrac\lambda d$: does not change with $D$.
- White light: white in the middle, then violet edge inside, red outside.
- Lloyd's mirror, biprism: same formula with two virtual sources.
- Highest order: $m\le\dfrac d\lambda$.
- **Grating** (many slits): same places, but very sharp lines.

</details>

> 🟡 **Key idea:** Everything follows from $\Delta=\dfrac{dy}D$.

> 🟢 **Tip:** Two colours meet where $m_1\lambda_1=m_2\lambda_2$: shortest whole numbers.

> 🔴 **Careful:** $d$ = distance of the slits, $a$ = width of one slit.



### ✋ Your turn

$\lambda=600$ nm, $D=1$ m, $d=0.5$ mm. $\beta$?

<details><summary>💡 Hint</summary>

$\dfrac{\lambda D}d$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{1.2}$ **mm**.

</details>

### 🎓 Exam level

Light with $600$ nm and $450$ nm falls on two slits, $d=1$ mm, $D=1.5$ m. At which distance from the middle do bright lines of both colours lie together for the first time?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$m_1:m_2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$600m_1=450m_2$: $3$ and $4$.

$y=\dfrac{3\cdot600\times10^{-9}\cdot1.5}{10^{-3}}=\mathbf{2.7}$ **mm**.

**🔍 Test.** $4\cdot450=1800=3\cdot600$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B7](./02-solved-numericals.md#b7) · [B12](./02-solved-numericals.md#b12) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M8](./02-solved-numericals.md#m8) · [A2](./02-solved-numericals.md#a2) · [A9](./02-solved-numericals.md#a9) · [A14](./02-solved-numericals.md#a14) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P24](./03-practice.md#p24) · [P29](./03-practice.md#p29) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [P39](./03-practice.md#p39) · [P42](./03-practice.md#p42) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JA4](./06-iit-jee.md#ja4) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** In the bright lines there is four times the light of one slit, not two. Where does it come from?

---

<a id="3-where-does-the-energy-go"></a>
## 🤿 4. Where does the energy go?

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $4I_0$ and $0$.<br>
**The next question:** does interference make energy?

🎬 The hills above the green line fill exactly the valleys below it.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Energy is only moved">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Energy is only moved">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Bright places $4I_0$, dark ones $0$.

**Step 2.** The mean of $\cos^2$ is $\dfrac12$: mean over the screen $2I_0$.

**Step 3.** Exactly the sum of both slits: interference only **moves** energy.

**Step 4.** Brightness at height $y$: $I=I_{\max}\cos^2\dfrac{\pi y}\beta$.

**Step 5.** Half as bright: at $\dfrac\beta4$, **not** at $\dfrac\beta2$.

**⭐ Result.** $I(y)=I_{\max}\cos^2\dfrac{\pi y}\beta$

**📎 Also useful.**

- One slit covered with a filter: lines stay at the same place, bright ones get weaker, dark ones are no longer dark.
- A lens anti-reflection coat does not destroy the light: what is not reflected goes through.

</details>

> 🟡 **Key idea:** Always find $\varphi$ first: $\varphi=2\pi\dfrac y\beta$.

> 🟢 **Tip:** $y=\dfrac\beta6$: $\dfrac34$. $\dfrac\beta4$: $\dfrac12$. $\dfrac\beta3$: $\dfrac14$.



### ✋ Your turn

$\beta=1.2$ mm. Brightness $0.2$ mm from the middle?

<details><summary>💡 Hint</summary>

$\dfrac\beta6$.

</details>

<details><summary>✅ Answer</summary>

$\cos^230^\circ=\mathbf{\dfrac34}$ of the top.

</details>

### 🎓 Exam level

One slit gets a filter that lets only a quarter of its light through. (a) Brightest and darkest places in units of the old single $I_0$? (b) Mean?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Amplitudes $1$ and $\dfrac12$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $1.5^2=\mathbf{2.25}$ and $0.5^2=\mathbf{0.25}$.

**(b)** $1+0.25=\mathbf{1.25}$.

**🔍 Test.** $\dfrac{2.25+0.25}2=1.25$. Right.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7) · [A7](./02-solved-numericals.md#a7) · [A15](./02-solved-numericals.md#a15) · [P6](./03-practice.md#p6) · [P9](./03-practice.md#p9) · [P37](./03-practice.md#p37) · [JM9](./06-iit-jee.md#jm9) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** Put a thin glass in front of one slit. What happens?

---

<a id="4-counting-a-shift"></a>
## 🤿 5. Counting a shift

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** optical path $nl$.<br>
**The next question:** how can light measure a glass thinner than a hair?

🎬 The plate grows, and the whole pattern wanders to the side of the plate.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: A glass plate moves the pattern">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Glass plate in front of a slit">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Cover one slit with a plate ($n$, $t$). Its light has the extra optical path $(n-1)t$.

**Step 2.** The point $O$ in the middle was bright of order $0$. Now its order is $\dfrac{(n-1)t}\lambda$.

**Step 3.** Whole number: bright. Half: dark.

**Step 4.** The whole pattern moves by $y=\dfrac{(n-1)tD}d$ **towards** the plate.

**Step 5.** Width $\beta$ stays.

**⭐ Result.** shift in fringes $=\dfrac{(n-1)t}\lambda$

**📎 Also useful.**

- Two plates of the same $t$ on both slits: $\dfrac{(n_1-n_2)t}\lambda$.
- Slanted light or a source moved up: the middle goes the other way.
- In a liquid: $\left(\dfrac n{n_0}-1\right)t$ against $\lambda'=\dfrac\lambda{n_0}$.
- White light finds the new middle: only there it is white.

</details>

> 🟡 **Key idea:** The bright middle is where both **optical** paths are equal.

> 🟢 **Tip:** $1$ fringe per $\dfrac\lambda{n-1}$ of glass: about $1.2\ \mathrm{\mu m}$.

> 🔴 **Careful:** The shift in mm does not depend on $\lambda$, the **number** of fringes does.



### ✋ Your turn

Glass $6\ \mathrm{\mu m}$, $n=1.5$, $600$ nm. Shift?

<details><summary>💡 Hint</summary>

$\dfrac{0.5\cdot6000}{600}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf5$ **fringes**.

</details>

### 🎓 Exam level

One slit gets a plate with $n=1.7$, the other one with $n=1.4$, same thickness. With $480$ nm the middle is now where the fifth bright line was. Thickness?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Difference of both.

</details>

<details><summary>✅ <b>Solution</b></summary>

$(1.7-1.4)t=5\cdot480$ nm: $t=\mathbf8\ \mathrm{\mu m}$.

**🔍 Test.** Alone: $\dfrac{0.7\cdot8000}{480}=11.67$ and $\dfrac{0.4\cdot8000}{480}=6.67$: difference $5$. Right.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [A1](./02-solved-numericals.md#a1) · [A6](./02-solved-numericals.md#a6) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [JM8](./06-iit-jee.md#jm8) · [JA8](./06-iit-jee.md#ja8) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Two surfaces of a thin film also make two waves. Why is a soap bubble coloured?

---

<a id="5-half-a-wave-lost-where"></a>
## 🤿 6. Half a wave lost

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** path difference.<br>
**The next question:** why does a soap film turn black before it breaks?

🎬 Left: the colours of a film that hangs, calculated from its thickness. Right: the two waves.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Soap film">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Thin films">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Two waves come back: from the front and from the back. Extra way $2nt$.

**Step 2.** Reflection on something **denser** turns the wave over: $\dfrac\lambda2$.

**Step 3.** Film in air: one turned over: **bright** at $2nt=(m+\frac12)\lambda$, **dark** at $2nt=m\lambda$.

**Step 4.** Both (or none) turned: the rules change places.

**Step 5.** Coat on a lens ($n$ between air and glass): both turned. No reflection: $2nt=\dfrac\lambda2$, $t=\dfrac\lambda{4n}$.

**⭐ Result.** film in air: dark if $2nt=m\lambda$

**📎 Also useful.**

| Reflection | Turned over? |
|---|---|
| in air on glass (thin to dense) | yes, $\frac\lambda2$ |
| in glass on air (dense to thin) | no |
| passing through | never |

Count how many reflections are turned: one: the rules for bright and dark change places.

<a id="6-coloured-soap-films-and-dark"></a>

**Coloured soap films and dark spots.** A soap film gets thinner at the top. Before it breaks, it becomes **black**: path nearly $0$, but one reflection is turned over.

- Two glass plates with a hair: dark line at the edge, one more line for each $\dfrac\lambda2$ of height.
- Newton's rings: dark middle, radii $\sqrt{mR\lambda}$.

</details>

> 🟡 **Key idea:** Two questions: how long is the extra way $2nt$? How many waves are turned over?

> 🟢 **Tip:** What is missing in reflection goes through: through the film the colours are the opposite ones.

> 🔴 **Careful:** Use $2nt$, not $2t$.



### ✋ Your turn

Coat with $n=1.38$ on glass. Thickness against reflection at $550$ nm?

<details><summary>💡 Hint</summary>

$\dfrac\lambda{4n}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{100}$ **nm**.

</details>

### 🎓 Exam level

(a) A soap film ($n=1.33$) is $100$ nm thick. Which visible light is reflected best? (b) Two glass plates, $10$ cm long, a hair at one end. With $600$ nm the dark lines are $0.5$ mm apart. How thick is the hair?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $2nt=\dfrac\lambda2$. (b) Count the lines.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\lambda=4nt=\mathbf{532}$ **nm**: green.

**(b)** $\dfrac{100}{0.5}=200$ lines, each $300$ nm: $\mathbf{60\ \mu m}$.

**🔍 Test.** Next one in (a): $\dfrac{2nt}{1.5}=177$ nm: not visible. So only green. Right.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [A10](./02-solved-numericals.md#a10) · [A13](./02-solved-numericals.md#a13) · [P38](./03-practice.md#p38) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Even one single slit makes stripes. With which partner does the light cancel there?

---

<a id="2-why-is-dark"></a>
## 🤿 7. One slit: pairs that cancel

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $\dfrac\lambda2$ difference = dark.<br>
**The next question:** why is $a\sin\theta=\lambda$ dark and not bright?

🎬 Each red point has a blue partner half a slit below. Together: nothing.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Pairs that cancel">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Single slit">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Cut the slit into two halves.

**Step 2.** Each point of the upper half has a partner in the lower half, $\dfrac a2$ away.

**Step 3.** At $a\sin\theta=\lambda$ their path difference is $\dfrac\lambda2$: they cancel, pair by pair. **Dark**.

**Step 4.** In general dark: $a\sin\theta=m\lambda$, $m=1,2,3\ldots$

**Step 5.** Bright middle: width $\dfrac{2\lambda D}a$. Side bands: half as wide and much weaker ($4.5\ \%$, $1.6\ \%$).

**⭐ Result.** dark: $a\sin\theta=m\lambda,\qquad$ middle: $\dfrac{2\lambda D}a$

**📎 Also useful.**

<a id="1-two-slits-or-one-slit"></a>

**Two slits or one slit?**

| | Two slits | One slit |
|---|---|---|
| $\ldots=m\lambda$ means | **bright** ($d\sin\theta$) | **dark** ($a\sin\theta$) |
| widths | all $\frac{\lambda D}d$ | middle $\frac{2\lambda D}a$, others $\frac{\lambda D}a$ |
| brightness | nearly equal | falls quickly |

- Real double slit: the two-slit lines sit inside the one-slit hill. In the middle hill: about $\dfrac{2d}a$ lines. Missing orders: $m=\dfrac da,2\dfrac da\ldots$
- Side maximum about at $a\sin\theta=\dfrac{3\lambda}2$.
- Lens behind the slit: $D=f$.

</details>

> 🟡 **Key idea:** Narrower slit, wider pattern.

> 🟢 **Tip:** First dark line: path difference between the **edges** is exactly $\lambda$.

> 🔴 **Careful:** Twice the width $a$: half as wide, but the middle is **four** times as bright.



### ✋ Your turn

$a=0.1$ mm, $500$ nm, $D=2$ m. Width of the middle?

<details><summary>💡 Hint</summary>

$\dfrac{2\lambda D}a$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{20}$ **mm**.

</details>

### 🎓 Exam level

With a slit of width $a$ the first dark line for $600$ nm lies at $30^\circ$. (a) $a$? (b) Angle of the first side maximum? (c) How many dark lines exist on each side?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$a=2\lambda$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{1.2\ \mu m}$.

**(b)** $\sin\theta=\dfrac{1.5}2$: $\mathbf{48.6^\circ}$.

**(c)** $m\le\dfrac a\lambda=2$, and $m=2$ would be at $90^\circ$: **one** that can be seen.

**🔍 Test.** For so narrow a slit the small-angle formula must not be used. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [M4](./02-solved-numericals.md#m4) · [A8](./02-solved-numericals.md#a8) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P25](./03-practice.md#p25) · [P43](./03-practice.md#p43) · [JM4](./06-iit-jee.md#jm4) · [JM5](./06-iit-jee.md#jm5) · [JA6](./06-iit-jee.md#ja6) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Every opening spreads the light. Is there a limit for seeing?

---

<a id="limit-of-seeing"></a>
## 🤿 8. The limit of seeing

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** opening $D$ spreads light by about $\dfrac\lambda D$.<br>
**The next question:** why can no telescope show the flag on the Moon?

🎬 The two stars come closer. At some point the two hills melt into one.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Two stars, one spot">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Resolution">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Every star becomes a small round spot with the angle $\dfrac{1.22\lambda}D$.

**Step 2.** **Rayleigh:** two stars are just seen as two if the middle of one falls on the first dark ring of the other.

**Step 3.** Smallest angle $\theta=\dfrac{1.22\lambda}D$. Resolving power $\dfrac1\theta$.

**Step 4.** Larger objective or shorter wave: finer.

**Step 5.** When may you use rays? Up to the distance $\dfrac{a^2}\lambda$ (Fresnel distance).

**⭐ Result.** $\theta_{\min}=\dfrac{1.22\lambda}D,\qquad z_F=\dfrac{a^2}\lambda$

**📎 Also useful.**

- Microscope: smallest distance $\dfrac{1.22\lambda}{2n\sin\beta}$. Oil makes $n$ larger.
- Electrons have a wave, too, thousands of times shorter: electron microscope.
- More magnification does not help beyond this limit: you only see a larger blur.

</details>

> 🟡 **Key idea:** The opening decides, not the magnification.

> 🟢 **Tip:** Eye ($3$ mm, green): about $2\times10^{-4}$ rad: $1$ cm at $50$ m.

> 🔴 **Careful:** Microscope: shorter wave is better. Blue, not red.



### ✋ Your turn

A mirror of $2.44$ m, $500$ nm. Smallest detail on the Moon ($3.8\times10^8$ m)?

<details><summary>💡 Hint</summary>

$\theta=2.5\times10^{-7}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{95}$ **m**. The flag is $1$ m.

</details>

### 🎓 Exam level

The headlights of a car are $1.2$ m apart. At which distance do they melt into one for an eye with a $3$ mm pupil ($550$ nm)?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac sL=\theta$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\theta=\dfrac{1.22\cdot5.5\times10^{-7}}{3\times10^{-3}}=2.2\times10^{-4}$. $L=\dfrac{1.2}{2.2\times10^{-4}}=\mathbf{5.4}$ **km**.

**🔍 Test.** Real eyes do a little worse, and the air shimmers. But the order is right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [P12](./03-practice.md#p12) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27)

⬇️ **Why go deeper?** One question is still open: along or across?

---

<a id="polarisation"></a>
## 🤿 9. Across, not along

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** light is a wave with $\vec E$.<br>
**The next question:** how do we know that light swings across its way?

🎬 The second polaroid turns. The spot is bright, dark, bright, dark.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Turning a polaroid">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Polarisation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Sound cannot be stopped by turning a grid. Light can: so it swings **across**.

**Step 2.** Lamp light swings in all directions. First polaroid: **half** goes through.

**Step 3.** Second polaroid at the angle $\theta$: $\cos^2\theta$ (**Malus**).

**Step 4.** **Brewster:** at $\tan i=n$ the reflected and the refracted ray stand at $90^\circ$, and the reflected light is fully polarised.

**Step 5.** Interference and diffraction do not prove that light is transverse. Polarisation does.

**⭐ Result.** $I=\dfrac{I_0}2\cos^2\theta,\qquad\tan i_B=n$

**📎 Also useful.**

- Crossed polaroids: dark. A third one **between** them at $45^\circ$: $\dfrac{I_0}8$ comes through!
- Sunglasses: light from a wet road is polarised flat, the glasses let only upright light pass.
- Blue sky at $90^\circ$ from the Sun is polarised.
- Partly polarised light: rotating polaroid gives $\dfrac{I_u}2+I_p$ and $\dfrac{I_u}2$.

</details>

> 🟡 **Key idea:** A polaroid keeps only the part of $\vec E$ along its axis: $E\cos\theta$. Square it.

> 🟢 **Tip:** After a polaroid, the light swings along **its** axis. Forget what was before.

> 🔴 **Careful:** First polaroid with lamp light: half, whatever its direction.



### ✋ Your turn

Lamp light $I_0$ through two polaroids at $60^\circ$?

<details><summary>💡 Hint</summary>

$\dfrac12\cdot\dfrac14$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac{I_0}8}$.

</details>

### 🎓 Exam level

(a) Three polaroids: the second turned by $30^\circ$, the third by $90^\circ$ against the first. What comes through of lamp light? (b) Brewster angle for water, and the angle inside?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Angle between neighbours.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac12\cdot\cos^230^\circ\cdot\cos^260^\circ=\dfrac12\cdot\dfrac34\cdot\dfrac14=\mathbf{\dfrac3{32}}$.

**(b)** $\tan i=1.33$: $\mathbf{53.1^\circ}$, inside $90-53.1=\mathbf{36.9^\circ}$.

**🔍 Test.** $\sin53.1=0.8$, $\sin36.9=0.6$: ratio $1.33$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A11](./02-solved-numericals.md#a11) · [P13](./03-practice.md#p13) · [P15](./03-practice.md#p15) · [P30](./03-practice.md#p30) · [JM3](./06-iit-jee.md#jm3) · [JM10](./06-iit-jee.md#jm10) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Path difference decides | 2, 3, 4, 5, 6 | Whole waves: bright. Half waves: dark. Count turned waves. |
| Every opening spreads light | 1, 7, 8 | Huygens: a narrow slit gives a wide pattern, a large mirror a sharp picture. |
| Light swings across | 9 | Only the part along the axis of the polaroid gets through. |

### 🏁 The last dive

Two slits ($d=0.6$ mm, each $0.1$ mm wide), screen at $1.5$ m, $600$ nm. (a) Fringe width? (b) Brightness $0.25$ mm from the middle? (c) How many bright lines lie in the middle hill of the single slit? (d) A plate ($n=1.5$) in front of one slit makes the middle dark for the first time. Thickness? (e) Everything in water: fringe width? (f) Two crossed polaroids, one in front of each slit, and lamp light. Pattern?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. $\beta$ (depth 3).
2. $\cos^2$ (depth 4).
3. Single slit hill (depth 7).
4. $(n-1)t=\dfrac\lambda2$ (depth 5).
5. $\dfrac\beta n$ (depth 3).
6. $\vec E$ at right angles (depth 9).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{6\times10^{-7}\cdot1.5}{6\times10^{-4}}=\mathbf{1.5}$ **mm**.

**(b)** $\dfrac\beta6$: $\mathbf{\dfrac34}$ of the top.

**(c)** Missing order $\dfrac da=6$: orders $-5\ldots5$: $\mathbf{11}$.

**(d)** $0.5t=300$ nm: $\mathbf{600}$ **nm**.

**(e)** $\div\dfrac43$: $\mathbf{1.125}$ **mm**.

**(f)** **No stripes:** two fields at a right angle cannot cancel.

**🔍 Does it make sense?** (c) Hill width $\dfrac{2\lambda D}a=18$ mm $=12\beta$: lines at $0,\pm1,\ldots,\pm5$ inside, $\pm6$ on the dark edge ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The butterfly of light](https://namansinghpatel.github.io/JEE-Forge/play/wave-optics.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Units.** nm, mm and m all turned into metres?
- **Bright or dark:** $m\lambda$ means bright for two slits, dark for one.
- **Medium.** $\lambda\to\dfrac\lambda n$ everywhere?
- **Turned waves** counted in films?
- **Size.** Fringes on a screen: about a millimetre.

</details>

> 🟢 **Tip:** Always write the path difference first. Everything else is this one number compared with $\lambda$.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $d$ and $a$: distance of slits, width of a slit.
> - [ ] Third **dark** fringe: $2.5\beta$.
> - [ ] $I_0$: of one slit, or the largest?
> - [ ] $\sqrt I$ is the amplitude: ratio $4:1$ gives $9:1$.
> - [ ] First polaroid: half, not $\cos^2$.
> - [ ] In a liquid $\lambda$ changes, also inside $(n-1)t$.
> - [ ] Shift does not depend on $\lambda$, the number of fringes does.
> - [ ] Interference and diffraction do not prove that light is transverse. Polarisation does.
> - [ ] $\frac{I_{max}}2$ is at $\frac\beta4$, not at $\frac\beta2$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
