# Sets, Relations and Functions — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> You only need counting, a number line and squared paper. $[x]$ is the greatest integer $\le x$, and $\lbrace x\rbrace=x-[x]$.

> 🎮 **Play the chapter:** [The robot village](https://namansinghpatel.github.io/JEE-Forge/play/sets-functions.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Ask the element](#1-ask-element)
2. [Too much, too little, just right](#2-why-signs)
3. [Loop, arrow back, shortcut](#3-testing)
4. [The set falls into groups](#4-partition)
5. [What may go in?](#5-wavy)
6. [What can come out?](#6-discriminant)
7. [Moving graphs](#7-transform)
8. [Stairs and teeth](#8-floor)
9. [Running backwards](#9-astronomy)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-ask-element"></a>
## 🤿 1. Ask the element

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** union, intersection, subset.<br>
**The next question:** how many ways are there to choose two sets at the same time?

🎬 The green element visits its four possible places.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Each element chooses its place">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Counting with sets">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Do not ask "how many sets?". Take **one element** and ask: how many places can it go?

**Step 2.** For two sets $A$, $B$ there are four places: only $A$, only $B$, both, none.

**Step 3.** The next element has the same choice again: **multiply**.

**Step 4.** So $n$ elements give $4^n$ pairs $(A,B)$. One single subset: in or out, $2^n$.

**Step 5.** A condition forbids places: $A\cap B=\varnothing$ forbids "both", three are left: $3^n$.

**⭐ Result.** number $=$ (allowed places)$^n$

**📎 Also useful.**

| Question ($X$ has $n$ elements) | Places for each element | Number |
|---|---|---|
| one subset $A$ | in, out | $2^n$ |
| pairs with $A\cap B=\varnothing$ | $A$, $B$, neither | $3^n$ |
| pairs with $A\cup B=X$ | only $A$, only $B$, both | $3^n$ |
| pairs with $A\subseteq B$ | out, only $B$, both | $3^n$ |
| pairs with $A\cap B=\varnothing$ and $A\cup B=X$ | $A$, $B$ | $2^n$ |

- **Relations** from $A$ to $B$ are subsets of $A\times B$: $2^{mn}$.
- **Functions** from $m$ to $n$ elements: each input chooses one output, $n^m$.

</details>

> 🟡 **Key idea:** One element, its choices, then multiply.

> 🟢 **Tip:** If the order of $A$ and $B$ does not matter, halve carefully: the pair with $A=B$ is its own partner.

> 🔴 **Careful:** $\varnothing$ is a **subset** of every set, but not an **element** of every set.



### ✋ Your turn

$X$ has $4$ elements. How many pairs $(A,B)$ with $A\cap B=\varnothing$?

<details><summary>💡 Hint</summary>

Three places.

</details>

<details><summary>✅ Answer</summary>

$3^4=\mathbf{81}$.

</details>

### 🎓 Exam level

$X$ has $5$ elements. How many ordered pairs $(A,B)$ of subsets have exactly $2$ elements in $A\cap B$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

First choose who sits in "both".

</details>

<details><summary>✅ <b>Solution</b></summary>

**Both:** choose $2$ of $5$: $10$ ways.

**The other $3$** have three places (only $A$, only $B$, none): $3^3=27$.

**Together:** $10\cdot27=\mathbf{270}$.

**🔍 Test.** For $0,1,\dots,5$ common elements: $243+405+270+90+15+1=1024=4^5$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [M3](./02-solved-numericals.md#m3) · [M13](./02-solved-numericals.md#m13) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [P2](./03-practice.md#p2) · [P7](./03-practice.md#p7) · [P32](./03-practice.md#p32) · [P35](./03-practice.md#p35) · [P37](./03-practice.md#p37) · [JM5](./06-iit-jee.md#jm5) · [JA6](./06-iit-jee.md#ja6) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Counting is easy as long as nobody is counted twice. What if he is?

---

<a id="2-why-signs"></a>
## 🤿 2. Too much, too little, just right

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $n(A\cup B)=n(A)+n(B)-n(A\cap B)$.<br>
**The next question:** why do the signs change with three sets?

<img src="./assets/deep/depth2.webp" width="600" alt="2. Inclusion and exclusion">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Add the three circles. Somebody in two circles is counted twice, in three circles three times.

**Step 2.** Subtract the three overlaps. Now "exactly two" is right: $2-1=1$.

**Step 3.** But the middle: $3-3=0$. It has vanished.

**Step 4.** So add the middle once: $3-3+1=1$. Everybody is counted once.

**Step 5.** With more sets it goes on like this: plus, minus, plus, minus.

**⭐ Result.** $n(A\cup B\cup C)=\sum n(A)-\sum n(A\cap B)+n(A\cap B\cap C)$

**📎 Also useful.**

- **Only** $A$: $n(A)-n(A\cap B)-n(A\cap C)+n(A\cap B\cap C)$.
- **Exactly two:** $\sum n(A\cap B)-3n(A\cap B\cap C)$.
- **At least two:** $\sum n(A\cap B)-2n(A\cap B\cap C)$.
- **Smallest overlap** of two sets in $X$: $n(A)+n(B)-n(X)$, but never below $0$. **Largest:** the smaller set.

**The same idea** counts onto functions: take all functions, subtract those that miss one output, add back those that miss two.

$$n^m-\binom n1(n-1)^m+\binom n2(n-2)^m-\dots$$

</details>

> 🟡 **Key idea:** Draw the circles and fill in the **middle** first.

> 🟢 **Tip:** For "divisible by $a$ or $b$" the overlap needs the **LCM**: divisible by $4$ and $6$ means by $12$, not by $24$.

> 🔴 **Careful:** "Only", "exactly", "at least": three different numbers.



### ✋ Your turn

How many numbers from $1$ to $100$ are divisible by $4$ or $6$?

<details><summary>💡 Hint</summary>

LCM $12$.

</details>

<details><summary>✅ Answer</summary>

$25+16-8=\mathbf{33}$.

</details>

### 🎓 Exam level

How many **onto** functions are there from a set with $4$ to a set with $3$ elements?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

All, minus those that miss an output.

</details>

<details><summary>✅ <b>Solution</b></summary>

**All:** $3^4=81$.

**Miss one:** $3\cdot2^4=48$. **Miss two:** $3\cdot1=3$.

$81-48+3=\mathbf{36}$.

**🔍 Test.** Onto means: one pair and two singles. $6$ ways to choose the pair, $3!$ ways to give outputs: $36$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [A1](./02-solved-numericals.md#a1) · [A3](./02-solved-numericals.md#a3) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P31](./03-practice.md#p31) · [P44](./03-practice.md#p44) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** Now elements begin to look at each other: relations.

---

<a id="3-testing"></a>
## 🤿 3. Loop, arrow back, shortcut

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** a relation is a set of chosen pairs, drawn as arrows.<br>
**The next question:** how do I test the three properties quickly and safely?

🎬 The ball goes a → b → c. Transitive means: the direct way a → c exists, too.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Loop, double arrow, shortcut">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Testing relations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Reflexive:** every element has a loop. Not one may be missing.

**Step 2.** **Symmetric:** to each arrow there is one back.

**Step 3.** **Transitive:** whenever $a\to b$ and $b\to c$, there is $a\to c$.

**Step 4.** Do not forget the chain $a\to b\to a$: it needs the loop $(a,a)$.

**Step 5.** A property holds until you find **one** counterexample. So hunt for it: $0$, $1$, negative numbers, fractions.

**⭐ Result.** R: loops $\qquad$ S: arrows back $\qquad$ T: shortcuts

**📎 Also useful.**

| Rule on $\mathbb R$ | R | S | T | Counterexample |
|---|---|---|---|---|
| $a-b\in\mathbb Z$ | yes | yes | yes | |
| $\lvert a-b\rvert\le1$ | yes | yes | no | $0,1,2$ |
| $a^2+b^2=1$ | no | yes | no | $(0,0)$; $0\to1\to0$ |
| $ab\ge0$ | yes | yes | no | $1\to0\to-1$ |

On a set with $n$ elements ($n^2$ possible pairs, $n$ of them loops):

- reflexive relations: $2^{n^2-n}$
- symmetric relations: $2^{n(n+1)/2}$
- both: $2^{n(n-1)/2}$

</details>

> 🟡 **Key idea:** "If … then …" is true when the "if" never happens. The empty relation is symmetric and transitive.

> 🟢 **Tip:** Draw points and arrows. The eye finds the missing one.

> 🔴 **Careful:** Symmetric and transitive do **not** give reflexive. An element without any partner breaks it.



### ✋ Your turn

On $\lbrace1,2,3\rbrace$: $R=\lbrace(1,1),(2,2),(1,2),(2,1)\rbrace$. Which properties hold?

<details><summary>💡 Hint</summary>

What about $3$?

</details>

<details><summary>✅ Answer</summary>

Symmetric and transitive. **Not** reflexive: $(3,3)$ is missing.

</details>

### 🎓 Exam level

On $\lbrace1,2,3\rbrace$: $R=\lbrace(1,1),(2,2),(3,3),(1,2),(2,3)\rbrace$. How many pairs must be added at least to make it an equivalence relation?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Arrows back, then shortcuts.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Back:** $(2,1)$, $(3,2)$.

**Shortcuts:** $1\to2\to3$ needs $(1,3)$, and then $(3,1)$.

**$\mathbf4$ pairs.**

**🔍 Test.** Now all $9$ pairs are there: $5+4=9$. Everybody is with everybody. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [M10](./02-solved-numericals.md#m10) · [M9](./02-solved-numericals.md#m9) · [A13](./02-solved-numericals.md#a13) · [P8](./03-practice.md#p8) · [P13](./03-practice.md#p13) · [P25](./03-practice.md#p25) · [P26](./03-practice.md#p26) · [JM7](./06-iit-jee.md#jm7) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** If all three hold, something beautiful happens to the set.

---

<a id="4-partition"></a>
## 🤿 4. The set falls into groups

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** reflexive, symmetric, transitive.<br>
**The next question:** what does a relation with all three properties look like?

🎬 The numbers 1 to 10 fall into three drawers, by their remainder after dividing by 3.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Numbers fall into drawers">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Equivalence classes">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** All three together: **equivalence relation**. It means "is the same in some respect".

**Step 2.** The set falls into **classes** (drawers). Inside a drawer everybody is related to everybody, outside to nobody.

**Step 3.** Each element lies in exactly one drawer. Two drawers never overlap.

**Step 4.** A drawer with $k$ elements holds $k^2$ pairs.

**Step 5.** So $n(R)=k_1^2+k_2^2+\dots$

**⭐ Result.** equivalence relation $=$ cutting into drawers, $n(R)=\sum k^2$

**📎 Also useful.**

Every cutting gives an equivalence relation, and the other way round. So counting one means counting the other:

| Elements | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Equivalence relations | $1$ | $2$ | $5$ | $15$ | $52$ |

- "$a-b$ divisible by $m$" has $m$ classes, one for each remainder.
- "The smallest equivalence relation that contains $(1,2)$ and $(2,3)$": put $1,2,3$ into one drawer and leave all others alone.

</details>

> 🟡 **Key idea:** Say the relation in words: "has the same …". If you can, it is an equivalence relation.

> 🟢 **Tip:** "How many elements are related to $5$?" asks for the size of the drawer of $5$.

> 🔴 **Careful:** Count the loops, too. A drawer with one element holds one pair.



### ✋ Your turn

On $\lbrace1,2,3,4\rbrace$ one drawer has $3$ elements, one has $1$. How many pairs has $R$?

<details><summary>💡 Hint</summary>

Squares.

</details>

<details><summary>✅ Answer</summary>

$9+1=\mathbf{10}$.

</details>

### 🎓 Exam level

On $\lbrace1,2,\dots,10\rbrace$: $a\thinspace R\thinspace b$ if $a-b$ is divisible by $3$. Find the classes and $n(R)$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Sort by remainder.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Remainder 1:** $1,4,7,10$. **Remainder 2:** $2,5,8$. **Remainder 0:** $3,6,9$.

$n(R)=4^2+3^2+3^2=\mathbf{34}$.

**🔍 Test.** Count by differences: $0$: $10$ pairs, $\pm3$: $14$, $\pm6$: $8$, $\pm9$: $2$. Sum $34$. Right.

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2) · [JA9](./06-iit-jee.md#ja9) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [B5](./02-solved-numericals.md#b5)

⬇️ **Why go deeper?** A function is a special relation: exactly one arrow leaves each input. Which inputs are allowed?

---

<a id="5-wavy"></a>
## 🤿 5. What may go in?

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** function: each input has exactly one output.<br>
**The next question:** which $x$ may I put in?

🎬 The ball starts on the far right, above the line. At an odd power it crosses, at an even power it bounces.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: The wavy curve">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Domain and the wavy curve">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Three forbidden things: division by zero, root of a negative number, logarithm of zero or less.

**Step 2.** Write each as an inequality. The **domain** is where all are true together.

**Step 3.** For products and quotients use the **wavy curve**: mark all zeros, start far right with $+$.

**Step 4.** Odd power: the sign changes. Even power: it stays.

**Step 5.** Zeros above may belong to the answer ($\ge$), zeros below the line never.

**⭐ Result.** root: $\ge0\qquad$ log: $\gt0\qquad$ below: $\ne0$

**📎 Also useful.**

**Example of the picture:** $\dfrac{(x-1)(x+2)^2}{x-4}\ge0$.

Signs: right of $4$: $+$; between $1$ and $4$: $-$; left of $1$: $+$, also left of $-2$.

$$x\in(-\infty,1]\cup(4,\infty)$$

With $\le0$ the point $x=-2$ would be a **single** extra solution: $[1,4)\cup\lbrace-2\rbrace$. Such points are often forgotten.

- Each factor must have the form $x-a$. $(3-x)$ has the other sign: write $-(x-3)$ and turn the inequality round.
- Logarithm with a base below $1$: turn the inequality round.
- A base must be positive and not $1$.

</details>

> 🟡 **Key idea:** Write all conditions under each other, draw number lines, take what is common.

> 🟢 **Tip:** Test one easy number of your answer in the original. Ten seconds.

> 🔴 **Careful:** Never multiply an inequality by something whose sign you do not know.



### ✋ Your turn

Domain of $\sqrt{4-x^2}$?

<details><summary>💡 Hint</summary>

$x^2\le4$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{[-2,2]}$.

</details>

### 🎓 Exam level

Find the domain of $\sqrt{\log_{0.5}(x-1)}$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Root and log, and a base below $1$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Log:** $x-1\gt0$.

**Root:** $\log_{0.5}(x-1)\ge0=\log_{0.5}1$. The base is below $1$, so turn round: $x-1\le1$.

**Together:** $\mathbf{(1,2]}$.

**🔍 Test.** $x=1.5$: $\log_{0.5}0.5=1$, root $1$. Fine. $x=3$: $\log_{0.5}2=-1$: forbidden. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [A4](./02-solved-numericals.md#a4) · [P1](./03-practice.md#p1) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P33](./03-practice.md#p33) · [JM6](./06-iit-jee.md#jm6) · [JM8](./06-iit-jee.md#jm8)

⬇️ **Why go deeper?** What goes in is clear. What can come out?

---

<a id="6-discriminant"></a>
## 🤿 6. What can come out?

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** quadratic equation: real roots only if $D\ge0$.<br>
**The next question:** which outputs does a function really reach?

🎬 The red line moves up and down. Between −½ and ½ it meets the curve, outside it does not.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Which heights does the graph reach?">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Range">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Turn the question round: "For which $y$ is there an $x$ with $f(x)=y$?"

**Step 2.** Write $y=f(x)$ and solve for $x$.

**Step 3.** If it is a quadratic in $x$: a real $x$ exists only if $D\ge0$.

**Step 4.** $D\ge0$ is an inequality for $y$. Its solution is the **range**.

**Step 5.** Simple cases by eye: complete the square, or $-1\le\sin x\le1$.

**⭐ Result.** $y$ is reached $\iff$ $f(x)=y$ has a real solution in the domain

**📎 Also useful.**

**The two traps of this method:**

**Trap 1: the quadratic becomes linear.** For one $y$ the $x^2$ term vanishes. Check separately whether this $y$ is reached.

**Trap 2: a common factor.** $\dfrac{x^2-3x+2}{x^2-1}=\dfrac{(x-1)(x-2)}{(x-1)(x+1)}=\dfrac{x-2}{x+1}$ with $x\ne1$. The method says "all real", but the function misses $y=1$ and also $y=-\dfrac12$, the value it would have at $x=1$.

So the first step is always: **factorise** and look for common factors. See [A14](./02-solved-numericals.md#a14).

- $a\sin x+b\cos x$ lies between $-\sqrt{a^2+b^2}$ and $\sqrt{a^2+b^2}$.
- One over something: if it lies in $[2,4]$, then one over it in $\left[\dfrac14,\dfrac12\right]$.

</details>

> 🟡 **Key idea:** Range: move a horizontal line over the graph. Where does it meet?

> 🟢 **Tip:** Complete the square: $x^2-4x+7=(x-2)^2+3\ge3$.

> 🔴 **Careful:** $\dfrac1{[-1,2]}$ is not one interval: $0$ lies inside, so cut there.



### ✋ Your turn

Range of $y=\dfrac x{1+x^2}$?

<details><summary>💡 Hint</summary>

$yx^2-x+y=0$.

</details>

<details><summary>✅ Answer</summary>

$1-4y^2\ge0$: $\mathbf{\left[-\dfrac12,\dfrac12\right]}$.

</details>

### 🎓 Exam level

Find the range of $y=\dfrac{x^2-x+1}{x^2+x+1}$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Multiply out.

</details>

<details><summary>✅ <b>Solution</b></summary>

$(y-1)x^2+(y+1)x+(y-1)=0$.

$D=(y+1)^2-4(y-1)^2=(3y-1)(3-y)\ge0$, so $\dfrac13\le y\le3$.

**Trap 1:** $y=1$ gives $2x=0$: reached at $x=0$.

**Range** $\mathbf{\left[\dfrac13,3\right]}$.

**🔍 Test.** $x=1$: $\dfrac13$. $x=-1$: $3$. Both ends are reached. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [M6](./02-solved-numericals.md#m6) · [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [A8](./02-solved-numericals.md#a8) · [A14](./02-solved-numericals.md#a14) · [P20](./03-practice.md#p20) · [P22](./03-practice.md#p22) · [P34](./03-practice.md#p34) · [P45](./03-practice.md#p45) · [JM9](./06-iit-jee.md#jm9) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** Often one look at the graph is enough, if you can move graphs in your head.

---

<a id="7-transform"></a>
## 🤿 7. Moving graphs

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** graphs of $x$, $x^2$, $\lvert x\rvert$, $\sin x$.<br>
**The next question:** how do I draw a new graph from an old one?

🎬 The blue parabola slides 3 to the right and 1 up, and back.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Moving a graph">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Transformations">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Change **outside** the bracket: acts on $y$, as you expect. $f(x)+k$: up by $k$.

**Step 2.** Change **inside** the bracket: acts on $x$, the **opposite** way. $f(x-k)$: to the right.

**Step 3.** Why opposite? To get the old output, $x$ must now be larger by $k$.

**Step 4.** Minus outside: mirror in the $x$-axis. Minus inside: mirror in the $y$-axis.

**Step 5.** Bars outside fold the lower part **up**. Bars inside copy the **right** half to the left.

**⭐ Result.** outside: as expected $\qquad$ inside: the other way round

**📎 Also useful.**

| New function | What happens to the graph |
|---|---|
| $f(x)+k$ | up by $k$ |
| $f(x-k)$ | to the **right** by $k$ |
| $-f(x)$ | mirror in the $x$-axis |
| $f(-x)$ | mirror in the $y$-axis |
| $kf(x)$ | stretched upward by $k$ |
| $f(kx)$ | squeezed sideways by $k$ |
| $\lvert f(x)\rvert$ | part below the axis is folded **up** |
| $f(\lvert x\rvert)$ | left half is replaced by the mirror image of the **right** half |

- **Even:** $f(-x)=f(x)$, mirror in the $y$-axis. **Odd:** $f(-x)=-f(x)$, half turn round the origin.
- **Period:** if $f$ has period $p$, then $f(kx)$ has period $\dfrac p{\lvert k\rvert}$.

</details>

> 🟡 **Key idea:** "How many solutions?" means "how often do two graphs meet?" Draw both.

> 🟢 **Tip:** Several steps: work from the inside to the outside.

> 🔴 **Careful:** $f(2x-6)=f(2(x-3))$: only $3$ to the right, not $6$.



### ✋ Your turn

How do you get $y=x^2-6x+11$ from $y=x^2$?

<details><summary>💡 Hint</summary>

Complete the square.

</details>

<details><summary>✅ Answer</summary>

$(x-3)^2+2$: **$3$ to the right, $2$ up**.

</details>

### 🎓 Exam level

How many solutions has $\big\lvert\lvert x\rvert-3\big\rvert=a$ for $a=1$, $a=3$ and $a=5$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Draw: V, down by $3$, fold up.

</details>

<details><summary>✅ <b>Solution</b></summary>

The graph is a **W**: zeros at $\pm3$, a peak of height $3$ at $x=0$.

$a=1$: $\mathbf4$. $\quad a=3$: through the peak: $\mathbf3$. $\quad a=5$: $\mathbf2$.

**🔍 Test.** $a=3$: $\lvert x\rvert=0$ or $6$: $0,6,-6$. Three. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M15](./02-solved-numericals.md#m15) · [A7](./02-solved-numericals.md#a7) · [A15](./02-solved-numericals.md#a15) · [P21](./03-practice.md#p21) · [P27](./03-practice.md#p27) · [P29](./03-practice.md#p29) · [P30](./03-practice.md#p30) · [P39](./03-practice.md#p39)

⬇️ **Why go deeper?** Some graphs are not smooth at all. They are stairs.

---

<a id="8-floor"></a>
## 🤿 8. Stairs and teeth

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $[x]$: greatest integer not above $x$.<br>
**The next question:** how do I solve equations with $[x]$ and $\lbrace x\rbrace$?

🎬 The green point walks. On the left it climbs stairs, on the right it runs up a tooth and falls back.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Stairs and teeth">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Greatest integer and fractional part">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Split: $x=I+t$ with an integer $I$ and $0\le t\lt1$. Then $[x]=I$, $\lbrace x\rbrace=t$.

**Step 2.** Put this into the equation and solve for $t$.

**Step 3.** Now use $0\le t\lt1$: only a few integers $I$ survive.

**Step 4.** For each $I$ compute $t$ and $x$.

**Step 5.** If only $[x]$ appears: put $[x]=n$, solve for $n$, then $n\le x\lt n+1$.

**⭐ Result.** $x=[x]+\lbrace x\rbrace,\quad 0\le\lbrace x\rbrace\lt1$

**📎 Also useful.**

| Useful | |
|---|---|
| $[x]=n$ | $n\le x\lt n+1$ |
| $[x]\ge n$ | $x\ge n$ |
| $[x]\lt n$ | $x\lt n$ |
| $[x]\gt n$ | $x\ge n+1$ |
| $[x]+\left[x+\frac12\right]$ | $=[2x]$ |
| $[x+n]$ for an integer $n$ | $=[x]+n$ |

- $\lbrace x\rbrace$ has period $1$.
- $[x]+[-x]$ is $0$ for integers, otherwise $-1$.

</details>

> 🟡 **Key idea:** $0\le t\lt1$ is the key. It turns one equation into a short list.

> 🟢 **Tip:** $[-1.3]=-2$: go to the **left** on the number line.

> 🔴 **Careful:** $[x+y]$ is not always $[x]+[y]$. Take $0.6+0.6$: $[1.2]=1$, but $0+0=0$.



### ✋ Your turn

Solve $[x]^2-5[x]+6=0$.

<details><summary>💡 Hint</summary>

$[x]=2$ or $3$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{[2,4)}$.

</details>

### 🎓 Exam level

Solve $4\lbrace x\rbrace=x+[x]$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$x=I+t$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$4t=2I+t$, so $t=\dfrac{2I}3$.

$0\le\dfrac{2I}3\lt1$ allows $I=0$ and $I=1$.

$I=0$: $x=\mathbf0$. $\quad I=1$: $t=\dfrac23$, $x=\mathbf{\dfrac53}$.

**🔍 Test.** $x=\dfrac53$: left $\dfrac83$, right $\dfrac53+1=\dfrac83$. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [M14](./02-solved-numericals.md#m14) · [A5](./02-solved-numericals.md#a5) · [A9](./02-solved-numericals.md#a9) · [A10](./02-solved-numericals.md#a10) · [P14](./03-practice.md#p14) · [P41](./03-practice.md#p41)

⬇️ **Why go deeper?** In goes $x$, out comes $y$. Can the machine run backwards?

---

<a id="9-astronomy"></a>
## 🤿 9. Running backwards

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** function, domain, range.<br>
**The next question:** when can I get $x$ back from $y$, and what has that to do with stars?

🎬 A point and its mirror image. Swapping x and y means mirroring in the line y = x.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: A function and its mirror image">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Composition and inverse">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **One after the other:** $(f\circ g)(x)=f(g(x))$. First $g$, then $f$. The order matters.

**Step 2.** **One-one:** different inputs, different outputs. **Onto:** every element of the codomain is reached.

**Step 3.** Only if both hold, every output has exactly one input. Then there is an **inverse** $f^{-1}$.

**Step 4.** How: write $y=f(x)$, solve for $x$, swap the names.

**Step 5.** Domain and range swap, too. The graph is mirrored in $y=x$.

**⭐ Result.** $f^{-1}(f(x))=x\qquad$ only for one-one **and** onto

**📎 Also useful.**

- $m$ inputs, $n$ outputs: one-one functions $n(n-1)\cdots(n-m+1)$; bijections ($m=n$): $n!$.
- $(f\circ g)^{-1}=g^{-1}\circ f^{-1}$: shoes off before socks.
- A rising $f$ meets $f^{-1}$ only on the line $y=x$.

**How astronomers use all this:**

- **Sorting stars** is an equivalence relation: "same spectral class" cuts all stars into the classes O, B, A, F, G, K, M. The Sun is in class G.
- **Catalogues are sets.** A star map in radio light and one in X-rays: the intersection shows objects that shine in both, for example active galaxies.
- **One quantity from another is a function.** For normal stars the mass gives the brightness, about $L\propto M^{3.5}$. It rises, so it is one-one and can be **undone**: from the brightness one gets the mass.
- **When there is no inverse:** the brightness of a pulsating star goes up and down. One brightness belongs to many times. But its **period** gives the true brightness (Cepheid stars, Henrietta Leavitt $1912$). This gave the first distances to other galaxies.
- Magnitudes are a **falling** function: the brighter the star, the smaller the number.

</details>

> 🟡 **Key idea:** Onto depends on the **codomain** that is given, not only on the formula.

> 🟢 **Tip:** Always rising or always falling: one-one.

> 🔴 **Careful:** $f^{-1}(x)$ is not $\dfrac1{f(x)}$.



### ✋ Your turn

$f(x)=2x+3$. Find $f^{-1}(11)$.

<details><summary>💡 Hint</summary>

Which $x$ gives $11$?

</details>

<details><summary>✅ Answer</summary>

$\mathbf4$.

</details>

### 🎓 Exam level

$f:[2,\infty)\to[1,\infty)$, $f(x)=x^2-4x+5$. Find $f^{-1}$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Complete the square.

</details>

<details><summary>✅ <b>Solution</b></summary>

$y=(x-2)^2+1$, so $x-2=\pm\sqrt{y-1}$.

$x\ge2$ needs the **plus**: $f^{-1}(x)=\mathbf{2+\sqrt{x-1}}$.

**🔍 Test.** $f(4)=5$, and $f^{-1}(5)=2+2=4$. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A6](./02-solved-numericals.md#a6) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P15](./03-practice.md#p15) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P28](./03-practice.md#p28) · [P36](./03-practice.md#p36) · [P38](./03-practice.md#p38) · [P40](./03-practice.md#p40) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43) · [JA1](./06-iit-jee.md#ja1) · [JA5](./06-iit-jee.md#ja5) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Ask one element | 1, 2, 4 | Where may it go, how often is it counted, in which drawer does it lie? |
| Arrows | 3, 9 | A relation is arrows; a function has one from each input; an inverse turns them round. |
| Look at the graph | 5, 6, 7, 8 | Domain is its shadow on the floor, range its shadow on the wall. |

### 🏁 The last dive

$A=\lbrace1,2,\dots,6\rbrace$ and $g(x)=\sqrt{6+x-x^2}$. (a) On $A$: $a\thinspace R\thinspace b$ if $a-b$ is even. Classes and number of pairs? (b) How many pairs $(B,C)$ of subsets of $A$ have $B\cap C=\varnothing$? (c) Domain of $g$? (d) Range of $g$? (e) Is $g$ one-one? (f) For how many integers $x$ is $g(x)$ an integer?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Drawers, squares (depth 4).
2. Three places (depth 1).
3. Wavy curve (depth 5).
4. Complete the square (depth 6).
5. Two equal heights? (depth 9).
6. Try the integers of the domain.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\lbrace1,3,5\rbrace$ and $\lbrace2,4,6\rbrace$: $9+9=\mathbf{18}$ pairs.

**(b)** $3^6=\mathbf{729}$.

**(c)** $(x-3)(x+2)\le0$: $\mathbf{[-2,3]}$.

**(d)** $6+x-x^2=\dfrac{25}4-\left(x-\dfrac12\right)^2$: from $0$ to $\dfrac{25}4$. Root: $\mathbf{\left[0,\dfrac52\right]}$.

**(e)** No: $g(-2)=g(3)=0$.

**(f)** $x=-2,3$ give $0$; $x=-1,2$ give $2$; $x=0,1$ give $\sqrt6$. So $\mathbf4$.

**🔍 Does it make sense?** The graph is a half circle with radius $\dfrac52$ round $x=\dfrac12$: from $-2$ to $3$, height $2.5$. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The robot village](https://namansinghpatel.github.io/JEE-Forge/play/sets-functions.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Small case.** Try the formula with $n=1$ or $2$ and count by hand.
- **Ends.** Square or round bracket? Put the end into the function.
- **One number.** Take one value from your domain and really compute $f$.
- **Counterexample.** Have you tried $0$, $1$, a negative number, a fraction?
- **Whole numbers.** A number of people or pairs is never a fraction.

</details>

> 🟢 **Tip:** For a relation draw dots and arrows, for two sets draw circles, for a function draw the graph. This chapter is solved with the eyes.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $\lbrace a\rbrace\in$ or $\subset$? Look at what the elements are.
> - [ ] $\varnothing$ is a subset of every set, but not an element of every set.
> - [ ] "Only", "exactly", "at least": three different numbers.
> - [ ] **Reflexive** needs every $(a,a)$.
> - [ ] **Log:** strictly positive. **Root:** not negative. **Base:** positive and not $1$.
> - [ ] **Base below $1$:** turn the inequality round.
> - [ ] $\sqrt{x^2}=\lvert x\rvert$.
> - [ ] $[-1.3]=-2$.
> - [ ] **Onto** depends on the codomain.
> - [ ] $n^m$: outputs to the power of inputs.
> - [ ] **Cancel** only after noting the forbidden values.
> - [ ] $f^{-1}$ only for one-one **and** onto functions.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
