# Continuity and Differentiability — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $f'(a^-)$, $f'(a^+)$: slope from the left and from the right. $y_1=\frac{dy}{dx}$, $y_2=\frac{d^2y}{dx^2}$. Angles in radians.

> 🎮 **Play the chapter:** [The railway of the night mail](https://namansinghpatel.github.io/JEE-Forge/play/continuity-differentiability.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [No gap: three equal numbers](#1-a-plan-for-every-question)
2. [Limits at the joint](#2-limits-you-need-at-the-joint)
3. [The slope at one point](#slope-at-a-point)
4. [Join the pieces](#joints-bars-brackets)
5. [Layer by layer](#4-why-is-the-derivative-of-e-t)
6. [When y hides](#hidden-y)
7. [Mirror, disguise, twice](#5-inverse-function-the-slope-t)
8. [Somewhere on the way](#6-rolle-with-a-helper-function)
9. [Motion in the sky](#8-motion-in-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 1. No gap: three equal numbers

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** limits from the left and from the right.<br>
**The next question:** when can you draw a graph without lifting the pencil?

🎬 Blue comes from the left, violet from the right. Do they meet, and is the value there?

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Three ways to break">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Kinds of discontinuity">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Continuous at** $a$: limit from the left = limit from the right = $f(a)$.

**Step 2.** **Hole:** limit exists, value missing or wrong: can be repaired.

**Step 3.** **Jump:** the two limits are different. **Infinite**, **oscillating** ($\sin\frac1x$): no repair.

**Step 4.** Known functions are continuous on their domain: test only **joints** and undefined points.

**Step 5.** **Intermediate values:** continuous with different signs at $a$ and $b$: a zero in between.

**⭐ Result.** $\displaystyle\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)$

**📎 Also useful.**

**A plan for every question of this chapter**

| Question | First step |
|---|---|
| constants in pieces | write continuity, then slopes |
| where not continuous? | joints, zeros of denominators, whole numbers in $[\ldots]$ |
| where not differentiable? | the same, and zeros inside $\lvert\ldots\rvert$ |
| derivative of a monster | simplify: substitution, $\ln$, identity |
| $x$ and $y$ mixed | implicit, or $-\frac{F_x}{F_y}$ |
| "show that $\ldots y_2\ldots y_1$" | remove roots, differentiate again |
| at least one $c$ | Rolle with a helper function |

- For "how many points without derivative" always draw the graph first.
- Height of a jump: $|\text{right}-\text{left}|$.
- Continuous $+$ discontinuous is discontinuous. Two discontinuous ones: anything can happen.
- $f\circ g$: gaps where $g$ has one **or** where $g(x)$ hits a gap of $f$.

</details>

> 🟡 **Key idea:** Three numbers: left, right, value.

> 🟢 **Tip:** On a closed interval only the inner side counts at the ends.

> 🔴 **Careful:** Left = right is not enough. The value must fit, too.



### ✋ Your turn

$f(x)=\dfrac{x^2-4}{x-2}$ for $x\ne2$. Which $f(2)$ closes the hole?

<details><summary>💡 Hint</summary>

Cancel.

</details>

<details><summary>✅ Answer</summary>

$\mathbf4$.

</details>

### 🎓 Exam level

(a) Kind of break: $\dfrac{x^2-9}{x-3}$ at $3$; $\dfrac{|x|}x$ at $0$; $\dfrac1{(x-1)^2}$ at $1$; $\sin\dfrac1x$ at $0$. (b) Has $x^3+x-1=0$ a solution between $0$ and $1$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Both sides. Signs.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** Hole (repair with $6$); jump of height $2$; infinite; oscillating.

**(b)** $f(0)=-1$, $f(1)=1$, continuous: **yes**.

**🔍 Test.** (b) $f(0.68)=-0.006$, $f(0.69)=0.019$. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** To close a hole you need the limit. Which limits occur again and again?

---

<a id="2-limits-you-need-at-the-joint"></a>
## 🤿 2. Limits at the joint

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $\frac00$ is not a number.<br>
**The next question:** how do you find the value that closes the hole?

🎬 The curve is caught between $\cos x$ and $1$. At $0$ both walls are at $1$.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: A limit between two walls">

<img src="./assets/deep/depth2.webp" width="600" alt="2. sin x over x">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Most "find $k$" questions are limits in disguise.

**Step 2.** Bring it to a known limit: make the **same** expression above and below.

**Step 3.** Roots: multiply with the sum of the roots.

**Step 4.** $1^\infty$: $(1+u)^{1/u}\to e$.

**Step 5.** L'Hospital for $\frac00$: differentiate above and below **separately**.

**⭐ Result.** $\dfrac{\sin ax}x\to a,\quad\dfrac{1-\cos ax}{x^2}\to\dfrac{a^2}2,\quad\dfrac{e^{ax}-1}x\to a$

**📎 Also useful.**

| Limit $x\to0$ | Value |
|---|---|
| $\frac{\sin ax}x$, $\frac{\tan ax}x$ | $a$ |
| $\frac{1-\cos ax}{x^2}$ | $\frac{a^2}2$ |
| $\frac{e^{ax}-1}x$, $\frac{\ln(1+ax)}x$ | $a$ |
| $(1+ax)^{1/x}$ | $e^a$ |
| $\frac{(1+x)^n-1}x$ | $n$ |
| $\frac{\tan x-\sin x}{x^3}$ | $\frac12$ |
| $x\sin\frac1x$ | $0$ |

</details>

> 🟡 **Key idea:** Replace by the first useful term: $\sin u\approx u$, $1-\cos u\approx\frac{u^2}2$, $e^u-1\approx u$.

> 🟢 **Tip:** A joint with three pieces: find both limits, then $k$.

> 🔴 **Careful:** $\sin\frac1x$ is not small for small $x$. But $x\sin\frac1x$ is.



### ✋ Your turn

$f(x)=\dfrac{\sin5x}{2x}$, $f(0)=k$. Continuous for?

<details><summary>💡 Hint</summary>

$\frac{5x}{2x}$.

</details>

<details><summary>✅ Answer</summary>

$k=\mathbf{\dfrac52}$.

</details>

### 🎓 Exam level

(a) $f(x)=\dfrac{1-\cos4x}{x^2}$ for $x\lt0$, $f(0)=a$, $f(x)=\dfrac{\sqrt x}{\sqrt{16+\sqrt x}-4}$ for $x\gt0$: $a$? (b) $\displaystyle\lim_{x\to0}(1+3x)^{2/x}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Both sides. Root: multiply out.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** Left: $\dfrac{16}2=8$. Right: $\sqrt{16+\sqrt x}+4\to8$. $a=\mathbf8$.

**(b)** $\mathbf{e^6}$.

**🔍 Test.** (b) $x=0.001$: $1.003^{2000}=e^{2000\cdot0.0029955}=e^{5.99}$. Right.

</details>

🎯 **More of this kind:** [P2](./03-practice.md#p2) · [P16](./03-practice.md#p16) · [P33](./03-practice.md#p33) · [M1](./02-solved-numericals.md#m1) · [A4](./02-solved-numericals.md#a4) · [JM2](./06-iit-jee.md#jm2)

⬇️ **Why go deeper?** No gap. But is the track also smooth?

---

<a id="slope-at-a-point"></a>
## 🤿 3. The slope at one point

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** slope of a line through two points.<br>
**The next question:** what is a slope, if there is only one point?

🎬 The orange point slides towards the black one. The line becomes the tangent.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: The secant becomes the tangent">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Secant and tangent">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $f'(a)=\displaystyle\lim_{h\to0}\frac{f(a+h)-f(a)}h$.

**Step 2.** Do it from the left and from the right. Equal and finite: **differentiable**.

**Step 3.** Differentiable $\Rightarrow$ continuous. **Not** the other way round.

**Step 4.** No slope: corner ($|x|$), cusp ($x^{2/3}$), vertical tangent ($x^{1/3}$).

**Step 5.** $\displaystyle\lim_{h\to0}\frac{f(a+mh)-f(a+nh)}h=(m-n)f'(a)$.

**⭐ Result.** smooth $\Rightarrow$ no gap

**📎 Also useful.**

<a id="3-a-slope-that-jumps-a-derivat"></a>

**A slope that jumps, a derivative that does not.** $f(x)=x^2\sin\dfrac1x$, $f(0)=0$.

- $f'(0)=\displaystyle\lim_{h\to0}h\sin\frac1h=0$: it **exists**.
- $x\ne0$: $f'(x)=2x\sin\dfrac1x-\cos\dfrac1x$: no limit for $x\to0$.

So $f'$ exists everywhere, but is not continuous at $0$.

- $x^n\sin\frac1x$ with $f(0)=0$: continuous at $0$ for $n\ge1$, differentiable for $n\ge2$, derivative continuous for $n\ge3$ (whole $n$).
- $[x]$ **is** differentiable between the whole numbers: $f'=0$ there.

</details>

> 🟡 **Key idea:** Zoom in: a smooth graph looks like a line, a corner stays a corner.

> 🟢 **Tip:** If $f$ is continuous and $\lim f'(x)=L$ from both sides, then $f'(a)=L$.

> 🔴 **Careful:** Never conclude "$f'(a)$ does not exist, because $\lim f'(x)$ does not exist".



### ✋ Your turn

$f(x)=x^2$: $f'(3)$ from the definition?

<details><summary>💡 Hint</summary>

$\dfrac{(3+h)^2-9}h$.

</details>

<details><summary>✅ Answer</summary>

$6+h\to\mathbf6$.

</details>

### 🎓 Exam level

(a) $f'(2)=5$: $\displaystyle\lim_{h\to0}\frac{f(2+3h)-f(2-h)}h$? (b) Is $x|x|$ differentiable at $0$? (c) And $x\sin\frac1x$ with $f(0)=0$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Definition.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $(3-(-1))\cdot5=\mathbf{20}$. **(b)** $\dfrac{h|h|}h=|h|\to0$: **yes**, $f'(0)=0$. **(c)** $\sin\dfrac1h$: no limit: **no**.

**🔍 Test.** (a) with $f(x)=5x$: $\dfrac{20h}h$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [P5](./03-practice.md#p5) · [P19](./03-practice.md#p19) · [P45](./03-practice.md#p45) · [JM4](./06-iit-jee.md#jm4) · [JA1](./06-iit-jee.md#ja1) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Most questions have several pieces. How do they fit together?

---

<a id="joints-bars-brackets"></a>
## 🤿 4. Join the pieces

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** continuity, two slopes.<br>
**The next question:** how do you find the constants, and where do bars make corners?

🎬 First the red track rises until it meets the blue one. Then it turns until the slopes agree.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Join two tracks">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Joining parabola and line">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** At the joint first **continuous**: one equation.

**Step 2.** Then **slopes equal**: second equation.

**Step 3.** $|f(x)|$: corner where $f$ changes its sign with slope $\ne0$. Double zero: no corner.

**Step 4.** $g(x)\cdot|x-a|$ is smooth at $a$ $\iff$ $g(a)=0$.

**Step 5.** $[f(x)]$: test where $f(x)$ is a whole number. $\max$, $\min$: corner where the graphs cross.

**⭐ Result.** meet, then same slope

**📎 Also useful.**

- **Example:** $x^2$ for $x\le1$, $ax+b$ for $x\gt1$: $1=a+b$, $2=a$: $a=2$, $b=-1$.
- $|x-a|$ has a corner at $a$; $(x-a)|x-a|$ has not.
- $|x-1|+|x-2|$: corners at $1$ and $2$. In a sum of bars each keeps its corner.
- $[x^2]$ on $(0,2)$: breaks at $1,\sqrt2,\sqrt3$. At an extremum of the inside it may still be continuous.
- $f(x)=\displaystyle\lim_{n\to\infty}\ldots x^{2n}$: cases $|x|\lt1$, $=1$, $\gt1$.

</details>

> 🟡 **Key idea:** Count corners: draw, mark zeros inside bars, test the factor in front.

> 🟢 **Tip:** Factor the inside of the bars first.

> 🔴 **Careful:** First continuity, then slopes. With slopes alone one could join two parallel pieces that do not meet.



### ✋ Your turn

How many corners has $||x|-1|$?

<details><summary>💡 Hint</summary>

Zeros of $|x|-1$, and $0$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf3$.

</details>

### 🎓 Exam level

(a) $f(x)=x^2+3x+a$ for $x\le1$, $bx+2$ for $x\gt1$ is differentiable: $a$, $b$? (b) Where is $(x^2-1)\thinspace|x^2-3x+2|$ not differentiable?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two equations. Factors.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $5=b$; $4+a=b+2$: $a=\mathbf3$, $b=\mathbf5$.

**(b)** $(x-1)(x+1)\thinspace|x-1|\thinspace|x-2|$: at $1$ the factor in front is $0$: smooth. Only at $\mathbf{x=2}$.

**🔍 Test.** (a) Both sides give $7$ at $x=1$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B14](./02-solved-numericals.md#b14) · [P1](./03-practice.md#p1) · [P6](./03-practice.md#p6) · [P20](./03-practice.md#p20) · [P27](./03-practice.md#p27) · [P34](./03-practice.md#p34) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A1](./02-solved-numericals.md#a1) · [A3](./02-solved-numericals.md#a3) · [A6](./02-solved-numericals.md#a6) · [JM1](./06-iit-jee.md#jm1) · [JM3](./06-iit-jee.md#jm3) · [JM5](./06-iit-jee.md#jm5) · [JM6](./06-iit-jee.md#jm6) · [JM8](./06-iit-jee.md#jm8) · [JM10](./06-iit-jee.md#jm10) · [JA4](./06-iit-jee.md#ja4) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Away from the joints you need quick rules for the slope.

---

<a id="4-why-is-the-derivative-of-e-t"></a>
## 🤿 5. Layer by layer

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** table of derivatives.<br>
**The next question:** how do you differentiate functions inside functions?

🎬 A small change runs through three machines. Each one multiplies it.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Layer by layer">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Chain rule">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Chain:** from outside to inside, multiply: $\left(f(g(x))\right)'=f'(g(x))\cdot g'(x)$.

**Step 2.** **Product:** $u'v+uv'$. **Quotient:** $\dfrac{u'v-uv'}{v^2}$.

**Step 3.** All "co"-functions get a minus.

**Step 4.** $|u|'=\dfrac u{|u|}u'$ for $u\ne0$.

**Step 5.** First simplify: logarithm rules, identities.

**⭐ Result.** $\left(\sin^3(x^2)\right)'=3\sin^2(x^2)\cos(x^2)\cdot2x$

**📎 Also useful.**

| $f$ | $f'$ | $f$ | $f'$ |
|---|---|---|---|
| $x^n$ | $nx^{n-1}$ | $\sin^{-1}x$ | $\frac1{\sqrt{1-x^2}}$ |
| $a^x$ | $a^x\ln a$ | $\tan^{-1}x$ | $\frac1{1+x^2}$ |
| $\ln\lvert x\rvert$ | $\frac1x$ | $\sec^{-1}x$ | $\frac1{\lvert x\rvert\sqrt{x^2-1}}$ |
| $\tan x$ | $\sec^2x$ | $\sec x$ | $\sec x\tan x$ |

**Why is the derivative of $e^x$ again $e^x$?** $\dfrac{a^{x+h}-a^x}h=a^x\cdot\dfrac{a^h-1}h$: the slope is always proportional to the value. The factor is $\ln a$: $0.69$ for $a=2$, $1.10$ for $a=3$. In between lies the base with the factor exactly $1$: $e=2.718\ldots$ That is why $e$ appears wherever something grows in proportion to what is there.

**Rules for $f(x+y)$:** put the rule into $\dfrac{f(x+h)-f(x)}h$. $f(x+y)=f(x)f(y)$ gives $f'(x)=f'(0)f(x)$: $e^{kx}$. $|f(x)-f(y)|\le(x-y)^2$: $f'=0$, constant.

</details>

> 🟡 **Key idea:** Small changes multiply along the chain.

> 🟢 **Tip:** $\log_xa=\dfrac{\ln a}{\ln x}$: change the base first.

> 🔴 **Careful:** $\sin x^\circ=\sin\dfrac{\pi x}{180}$: factor $\dfrac\pi{180}$.



### ✋ Your turn

$\left(e^{\sin3x}\right)'$?

<details><summary>💡 Hint</summary>

Three layers.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{3\cos3x\cdot e^{\sin3x}}$.

</details>

### 🎓 Exam level

(a) $f(x)=e^{x^2}\ln x$: $f'(1)$? (b) $g(x)=(x-1)(x-2)\cdots(x-10)$: $g'(1)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(b) Only one term of the product rule survives.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $2xe^{x^2}\ln x+\dfrac{e^{x^2}}x$ at $1$: $\mathbf e$.

**(b)** The term without $(x-1)$: $(-1)(-2)\cdots(-9)=\mathbf{-9!=-362\thinspace880}$.

**🔍 Test.** (b) with two factors: $(x-1)(x-2)$: $g'(1)=-1=-1!$. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P21](./03-practice.md#p21) · [P23](./03-practice.md#p23) · [P26](./03-practice.md#p26) · [P35](./03-practice.md#p35) · [P44](./03-practice.md#p44) · [M2](./02-solved-numericals.md#m2) · [M5](./02-solved-numericals.md#m5) · [A2](./02-solved-numericals.md#a2)

⬇️ **Why go deeper?** What if $y$ does not stand alone on the left?

---

<a id="hidden-y"></a>
## 🤿 6. When y hides

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** chain rule.<br>
**The next question:** how do you differentiate $x^2+y^2=25$, $x^x$ or a curve with a parameter?

🎬 At every point the tangent stands at a right angle to the radius: $-\frac xy$.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: y hides in the equation">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Implicit differentiation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Implicit:** differentiate both sides; every $y$ brings $y'$. Shortcut: $-\dfrac{F_x}{F_y}$.

**Step 2.** **Exponent with** $x$: $y=u^v$: first $\ln y=v\ln u$.

**Step 3.** **Parameter:** $y'=\dfrac{dy/dt}{dx/dt}$.

**Step 4.** **Twice with a parameter:** $\dfrac{d^2y}{dx^2}=\dfrac{d}{dt}(y')\cdot\dfrac{dt}{dx}$.

**Step 5.** **One function against another:** $\dfrac{du}{dv}=\dfrac{u'}{v'}$.

**⭐ Result.** $(x^x)'=x^x(1+\ln x)$

**📎 Also useful.**

- $y=u^v$: $y'=u^v\left(v'\ln u+\dfrac{vu'}u\right)$.
- **Endless roots:** $y=\sqrt{f+\sqrt{f+\ldots}}$ means $y^2=f+y$: $y'=\dfrac{f'}{2y-1}$. Endless tower $y=x^{x^{\cdots}}$ means $y=x^y$.
- Sums like $x^y+y^x=c$: differentiate **each** term with its own logarithm.
- Long products: $\dfrac{y'}y$ is the sum of the single $\dfrac{u'}u$.
- $x^my^n=(x+y)^{m+n}$: always $y'=\dfrac yx$.

</details>

> 🟡 **Key idea:** Differentiate first, solve for $y'$ afterwards.

> 🟢 **Tip:** Only the value at a point? Put the numbers in before solving.

> 🔴 **Careful:** $\dfrac{d^2y}{dx^2}$ is **not** $\dfrac{d^2y/dt^2}{d^2x/dt^2}$. And $\ln(u+v)$ cannot be split.



### ✋ Your turn

$x^2+y^2=25$: slope at $(3,4)$?

<details><summary>💡 Hint</summary>

$-\frac xy$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{-\dfrac34}$.

</details>

### 🎓 Exam level

(a) $x^y=e^{x-y}$: $y'$ at $x=e$? (b) $x=a(t-\sin t)$, $y=a(1-\cos t)$: $y'$ and $y''$ at $t=\pi$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Logarithm. (b) Half angles.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $y\ln x=x-y$: $y=\dfrac x{1+\ln x}$, $y'=\dfrac{\ln x}{(1+\ln x)^2}$: $\mathbf{\dfrac14}$.

**(b)** $y'=\cot\dfrac t2=\mathbf0$; $y''=\dfrac{-\frac12\mathrm{cosec}^2\frac t2}{2a\sin^2\frac t2}=\mathbf{-\dfrac1{4a}}$.

**🔍 Test.** (b) $t=\pi$ is the top of the arch: slope $0$, bent down. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P13](./03-practice.md#p13) · [P22](./03-practice.md#p22) · [P24](./03-practice.md#p24) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [A9](./02-solved-numericals.md#a9) · [A10](./02-solved-numericals.md#a10) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** Some monsters become small with one good idea.

---

<a id="5-inverse-function-the-slope-t"></a>
## 🤿 7. Mirror, disguise, twice

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** inverse functions, $x=\tan\theta$.<br>
**The next question:** how do you get the slope of $f^{-1}$, and how do you tame monsters?

🎬 Steep on the blue curve means flat on the red one: $m$ and $\frac1m$.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: The slope turns over">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Slope of the inverse function">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $(f^{-1})'(b)=\dfrac1{f'(a)}$ with $b=f(a)$.

**Step 2.** Monsters with $\tan^{-1}$, $\sin^{-1}$: substitute, simplify, then differentiate.

**Step 3.** Watch the range: $\sin^{-1}\dfrac{2x}{1+x^2}$ has another formula for $|x|\gt1$.

**Step 4.** **"Show that":** differentiate, remove the root, square if necessary, differentiate again.

**Step 5.** $n$-th derivative: find the pattern.

**⭐ Result.** $f(x)=x^3+x$: $(f^{-1})'(2)=\dfrac1{f'(1)}=\dfrac14$

**📎 Also useful.**

| Seen | Put |
|---|---|
| $\sin^{-1}\frac{2x}{1+x^2}$, $\tan^{-1}\frac{2x}{1-x^2}$ | $x=\tan\theta$ |
| $\sin^{-1}(2x\sqrt{1-x^2})$, $\sin^{-1}(3x-4x^3)$ | $x=\sin\theta$ |
| $\tan^{-1}\frac{a+x}{1-ax}$ | $\tan^{-1}a+\tan^{-1}x$ |

| $y$ | $n$-th derivative |
|---|---|
| $e^{ax}$ | $a^ne^{ax}$ |
| $\sin(ax+b)$ | $a^n\sin\left(ax+b+\frac{n\pi}2\right)$ |
| $\frac1{x+a}$ | $\frac{(-1)^nn!}{(x+a)^{n+1}}$ |

- **Second derivative of the inverse:** $\dfrac{d^2x}{dy^2}=-\dfrac{y_2}{y_1^3}$.
- **Leibniz:** $(uv)''=u''v+2u'v'+uv''$.
- Polynomial with a double zero at $a$: $P(a)=P'(a)=0$; triple: $P''(a)=0$ as well.

</details>

> 🟡 **Key idea:** Mirror in $y=x$: slope $m$ becomes $\frac1m$.

> 🟢 **Tip:** Two derivatives of $\sin$: a minus. Four: back again.

> 🔴 **Careful:** $\dfrac{dx}{dy}=\dfrac1{dy/dx}$ is right, but $\dfrac{d^2x}{dy^2}=\dfrac1{d^2y/dx^2}$ is **wrong**.



### ✋ Your turn

$f(x)=x+e^x$: $(f^{-1})'(1)$?

<details><summary>💡 Hint</summary>

$f(0)=1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac12}$.

</details>

### 🎓 Exam level

(a) Derivative of $\sin^{-1}\dfrac{2x}{1+x^2}$ at $x=2$? (b) $y=\sin^{-1}x$: show $(1-x^2)y_2-xy_1=0$. (c) $2027$th derivative of $\sin x$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $|x|\gt1$! (c) Remainder by $4$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\pi-2\tan^{-1}x$: $-\dfrac2{1+x^2}=\mathbf{-\dfrac25}$.

**(b)** $(1-x^2)y_1^2=1$; differentiate: $-2xy_1^2+2(1-x^2)y_1y_2=0$; divide by $2y_1$.

**(c)** $2027=4\cdot506+3$: $\mathbf{-\cos x}$.

**🔍 Test.** (b) $y_1=(1-x^2)^{-1/2}$, $y_2=x(1-x^2)^{-3/2}$: fits. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [B15](./02-solved-numericals.md#b15) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P25](./03-practice.md#p25) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P38](./03-practice.md#p38) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [M10](./02-solved-numericals.md#m10) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A5](./02-solved-numericals.md#a5) · [A8](./02-solved-numericals.md#a8) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [JM7](./06-iit-jee.md#jm7)

⬇️ **Why go deeper?** From the slope back to the function: what does it force?

---

<a id="6-rolle-with-a-helper-function"></a>
## 🤿 8. Somewhere on the way

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** continuous, differentiable.<br>
**The next question:** what can you say about $f'$ if you know only the two ends?

🎬 The orange tangent rolls along the curve. Once it is parallel to the chord.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Somewhere the slope is the average">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Lagrange mean value theorem">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Conditions:** continuous on $[a,b]$, differentiable on $(a,b)$.

**Step 2.** **Rolle:** $f(a)=f(b)\Rightarrow f'(c)=0$ for some $c$ inside.

**Step 3.** **Lagrange:** $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.

**Step 4.** Between two zeros of $f$ lies a zero of $f'$: $f'$ has at most $k$ zeros, so $f$ at most $k+1$.

**Step 5.** $|f'|\le M\Rightarrow|f(b)-f(a)|\le M|b-a|$.

**⭐ Result.** average slope = slope at some point

**📎 Also useful.**

**Rolle with a helper function.** Show: there is $c$ with $f'(c)+f(c)=0$, if $f(a)=f(b)=0$. Look for a function whose derivative contains the expression: $g(x)=e^xf(x)$, $g'=e^x(f+f')$, $g(a)=g(b)=0$: done.

| Wanted | Helper $g$ |
|---|---|
| $f'+f=0$ | $e^xf$ |
| $f'+kf=0$ | $e^{kx}f$ |
| $xf'+f=0$ | $xf$ |
| $xf'-f=0$ | $\frac fx$ |
| $f'=2x$ | $f-x^2$ |

<a id="7-zeros-of-a-polynomial"></a>

**Zeros of a polynomial.** If $\dfrac a3+\dfrac b2+c=0$, then $ax^2+bx+c=0$ has a solution in $(0,1)$. **Proof:** $g(x)=\dfrac{ax^3}3+\dfrac{bx^2}2+cx$: $g(0)=g(1)=0$. Rolle.

**Counting:** $x^3+3x+1$ has $f'=3x^2+3\gt0$: at most one zero. Odd degree: at least one. So exactly one.

</details>

> 🟡 **Key idea:** Existence: intermediate values or Rolle. "At most": number of zeros of $f'$.

> 🟢 **Tip:** "At least one $c$ with $\ldots$": search the helper function.

> 🔴 **Careful:** $|x|$ on $[-1,1]$: equal ends, but no $c$. The corner breaks the condition.



### ✋ Your turn

$f(x)=x^2$ on $[1,3]$: $c$?

<details><summary>💡 Hint</summary>

$\dfrac{9-1}2=2c$.

</details>

<details><summary>✅ Answer</summary>

$c=\mathbf2$.

</details>

### 🎓 Exam level

(a) $f(x)=(x-1)(x-2)(x-3)$ on $[1,3]$: all $c$ of Rolle? (b) $f(1)=2$ and $f'(x)\le3$ everywhere: largest possible $f(5)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $f'=0$. (b) Lagrange.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** With $u=x-2$: $u^3-u$: $3u^2=1$: $c=\mathbf{2\pm\dfrac1{\sqrt3}}$.

**(b)** $2+3\cdot4=\mathbf{14}$.

**🔍 Test.** (a) $1.42$ and $2.58$: both inside. Right.

</details>

🎯 **More of this kind:** [P30](./03-practice.md#p30) · [P43](./03-practice.md#p43) · [M15](./02-solved-numericals.md#m15) · [A7](./02-solved-numericals.md#a7) · [A13](./02-solved-numericals.md#a13) · [A14](./02-solved-numericals.md#a14) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Slopes rule the sky, too.

---

<a id="8-motion-in-the-sky"></a>
## 🤿 9. Motion in the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** implicit, parameter, corner.<br>
**The next question:** why do comets rush past the Sun?

🎬 White dots: equal times. Near the Sun they lie far apart.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The comet rushes past the Sun">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Comet and Kepler equation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Kepler:** $M=E-e\sin E$, $M$ grows evenly with time. Implicit: $\dfrac{dE}{dM}=\dfrac1{1-e\cos E}$.

**Step 2.** Near the Sun ($E=0$): $\dfrac1{1-e}$, far away: $\dfrac1{1+e}$.

**Step 3.** $e=0.9$: $10$ against $0.53$.

**Step 4.** **Exploding stars:** the derivative of the light curve (how fast it fades) tells how bright the star really was: so astronomers get its distance.

**Step 5.** **Rocket:** it fires for a short time: the place is continuous, the velocity jumps: a corner.

**⭐ Result.** fast : slow $=\dfrac{1+e}{1-e}$

**📎 Also useful.**

**The cycloid.** A point on a rolling wheel: $x=a(t-\sin t)$, $y=a(1-\cos t)$. $\dfrac{dy}{dx}=\cot\dfrac t2$. At the ground the tangent is vertical: a cusp. For a moment the point stands still, even on a fast train.

- The orbit speed has the same ratio: nearest : farthest $=\dfrac{1+e}{1-e}$.

</details>

> 🟡 **Key idea:** The equation gives no formula for $E$, but its slope is easy.

> 🟢 **Tip:** $e=0$: circle, $\dfrac{dE}{dM}=1$: everything even.

> 🔴 **Careful:** Kepler's equation needs $E$ in radians.



### ✋ Your turn

Halley's comet, $e=0.967$: $\dfrac{dE}{dM}$ nearest to the Sun?

<details><summary>💡 Hint</summary>

$\dfrac1{1-e}$.

</details>

<details><summary>✅ Answer</summary>

About $\mathbf{30}$.

</details>

### 🎓 Exam level

A small planet with $e=0.6$. (a) How many times faster is it near the Sun than far away? (b) $\dfrac{d^2E}{dM^2}$ at $E=\dfrac\pi2$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(b) Chain: $\frac{d}{dE}(\ldots)\cdot\frac{dE}{dM}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{1.6}{0.4}=\mathbf4$.

**(b)** $-\dfrac{e\sin E}{(1-e\cos E)^3}=\mathbf{-0.6}$.

**🔍 Test.** (b) On the way out it becomes slower: minus. Right.

</details>

🎯 **More of this kind:** [A15](./02-solved-numericals.md#a15)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Gap and corner | 1, 2, 3, 4 | Left, right, value; then left slope and right slope. |
| Rules for the slope | 5, 6, 7 | Layer by layer, differentiate what is there, turn over. |
| What the slope tells | 8, 9 | Somewhere it is the average; in the sky it tells the speed. |

### 🏁 The last dive

$f(x)=\dfrac{e^{2x}-1}x$ for $x\lt0$, $f(0)=c$, $f(x)=ax+b$ for $x\gt0$. (a) For which $b$, $c$ is $f$ continuous? (b) For which $a$ also differentiable? (c) $g(x)=x^x$: $g'(1)$? (d) $x^2+xy+y^2=3$: slope at $(1,1)$? (e) $h(x)=x^3$ on $[0,3]$: $c$ of Lagrange? (f) $(h^{-1})'(8)$? (g) Corners of $|x-1|+|x^2-4|$?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Known limit (depth 2).
2. Left slope: next term of $e^{2x}$ (depths 3, 4).
3. Logarithm (depth 6).
4. Implicit (depth 6).
5. Average slope (depth 8).
6. Turn over (depth 7).
7. Zeros inside the bars (depth 4).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $b=c=\mathbf2$.

**(b)** $\dfrac{e^{2x}-1}x=2+2x+\ldots$: left slope $2$: $a=\mathbf2$.

**(c)** $x^x(1+\ln x)=\mathbf1$.

**(d)** $-\dfrac{2x+y}{x+2y}=\mathbf{-1}$.

**(e)** $3c^2=\dfrac{27}3=9$: $c=\mathbf{\sqrt3}$.

**(f)** $h(2)=8$, $h'(2)=12$: $\mathbf{\dfrac1{12}}$.

**(g)** $\mathbf{x=1,\ 2,\ -2}$.

**🔍 Does it make sense?** (d) The curve is symmetric in $x$ and $y$: at $(1,1)$ the slope must be $-1$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The railway of the night mail](https://namansinghpatel.github.io/JEE-Forge/play/continuity-differentiability.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Three** numbers compared?
- First gap, then slope?
- Innermost factor of the chain?
- $|x|\gt1$: another formula?
- Conditions of Rolle named?

</details>

> 🟢 **Tip:** Check a derivative with numbers: $\dfrac{f(x+0.01)-f(x)}{0.01}$ on the calculator.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] Continuity needs **three** equal numbers.
> - [ ] Differentiable: test continuity first.
> - [ ] $[x]$ has the derivative $0$ between the whole numbers.
> - [ ] $x|x|$ is differentiable at $0$.
> - [ ] $\sqrt{x^2}=|x|$, not $x$.
> - [ ] Chain rule: do not forget the innermost factor.
> - [ ] $x^x$: logarithm.
> - [ ] Second derivative with a parameter: times $\frac{dt}{dx}$.
> - [ ] $\sin^{-1}\frac{2x}{1+x^2}$: another formula for $|x|\gt1$.
> - [ ] Angles in radians. $\sin x^\circ$ has the derivative $\frac\pi{180}\cos x^\circ$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
