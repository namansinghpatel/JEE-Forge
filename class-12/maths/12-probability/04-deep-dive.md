# Probability — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $P(A\mid B)$: chance of $A$ if $B$ is known. $A'$: not $A$. $q=1-p$.

> 🎮 **Play the chapter:** [The theatre of the magicians](https://namansinghpatel.github.io/JEE-Forge/play/probability.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [If you know something already](#2-two-children)
2. [The tree](#tree-and-all-ways)
3. [Independent](#3-exclusive-or-independent)
4. [Looking back](#1-the-test-is-right-and-still)
5. [Mean and spread](#mean-and-variance)
6. [The same throw, n times](#binomial-distribution)
7. [Endless rounds](#endless-rounds)
8. [Areas and mixed-up hats](#area-and-matching)
9. [Chance in the sky](#chance-in-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="2-two-children"></a>
## 🤿 1. If you know something already

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** good cases : all cases.<br>
**The next question:** how does a piece of news change a probability?

🎬 Each sentence crosses out some cases. Count again in the smaller world.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The world gets smaller">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Conditional probability">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$: $B$ has happened, $B$ is the new whole.

**Step 2.** With equal cases: count only inside $B$.

**Step 3.** $P(A'\mid B)=1-P(A\mid B)$.

**Step 4.** In general $P(A\mid B)\ne P(B\mid A)$.

**Step 5.** $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ is still needed often.

**⭐ Result.** new knowledge, new whole

**📎 Also useful.**

**Two children.** "At least one girl": GG, GB, BG: $\frac13$. "The **elder** is a girl": GG, GB: $\frac12$. The more exactly you know who, the more it helps.

- $A\subset B$: $P(A\mid B)=\dfrac{P(A)}{P(B)}$.
- "Or" in the condition: first find $P(A\cup B')$, for example.
- Table with two rows and two columns: the quickest way for three given numbers.

</details>

> 🟡 **Key idea:** Cross out the impossible, then count.

> 🟢 **Tip:** "If", "given", "it is known that": what follows is the new whole.

> 🔴 **Careful:** "Given" and "and" are different.



### ✋ Your turn

Two children, at least one is a girl. Both girls?

<details><summary>💡 Hint</summary>

Three cases.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac13}$.

</details>

### 🎓 Exam level

(a) Two dice, the sum is $6$. Chance that a $4$ has appeared? (b) $P(A)=\frac6{11}$, $P(B)=\frac5{11}$, $P(A\cup B)=\frac7{11}$: $P(A\mid B)$ and $P(B\mid A)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Five cases. (b) First $A\cap B$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $(1,5),(2,4),(3,3),(4,2),(5,1)$: $\mathbf{\dfrac25}$.

**(b)** $P(A\cap B)=\dfrac4{11}$: $\mathbf{\dfrac45}$ and $\mathbf{\dfrac23}$.

**🔍 Test.** (b) $\frac45\cdot5=\frac23\cdot6=4$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [M15](./02-solved-numericals.md#m15) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P16](./03-practice.md#p16) · [A7](./02-solved-numericals.md#a7) · [A14](./02-solved-numericals.md#a14) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JM2](./06-iit-jee.md#jm2)

⬇️ **Why go deeper?** Mostly things happen one after the other.

---

<a id="tree-and-all-ways"></a>
## 🤿 2. The tree

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** $P(A\cap B)=P(A)\thinspace P(B\mid A)$.<br>
**The next question:** how do you calculate several steps in a row?

🎬 The orange ball takes both ways that end in red, one after the other.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Along the branch: times. Between branches: plus">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Probability tree">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Along a branch:** multiply.

**Step 2.** **Several branches to the same end:** add.

**Step 3.** Without putting back: the numbers go down in every step.

**Step 4.** **Total probability:** $P(A)=P(E_1)P(A\mid E_1)+P(E_2)P(A\mid E_2)+\ldots$

**Step 5.** The $E_i$ must cover everything and exclude each other.

**⭐ Result.** times along, plus between

**📎 Also useful.**

- Three steps: $P(ABC)=P(A)\thinspace P(B\mid A)\thinspace P(C\mid AB)$.
- Drawing at once = drawing one after the other without putting back.
- The second ball (without looking at the first) has the same chance as the first: $\frac{\text{red}}{\text{all}}$.
- A ball travels from one bag to another: two cases for the bag you draw from.

</details>

> 🟡 **Key idea:** Draw the tree, write the numbers on the branches, then it is only arithmetic.

> 🟢 **Tip:** Branches from one point always add up to $1$.

> 🔴 **Careful:** With or without putting back? Read twice.



### ✋ Your turn

$5$ red, $3$ white balls, two without putting back: both red?

<details><summary>💡 Hint</summary>

$\frac58\cdot\frac47$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac5{14}}$.

</details>

### 🎓 Exam level

(a) Bag 1: $3$ red, $4$ black; bag 2: $5$ red, $6$ black. Choose a bag, then a ball: red? (b) Three cards without putting back: king, king, ace?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Tree.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac12\cdot\dfrac37+\dfrac12\cdot\dfrac5{11}=\mathbf{\dfrac{34}{77}}$.

**(b)** $\dfrac4{52}\cdot\dfrac3{51}\cdot\dfrac4{50}=\mathbf{\dfrac2{5525}}$.

**🔍 Test.** (a) Between $\frac37=0.43$ and $\frac5{11}=0.45$: $0.44$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B8](./02-solved-numericals.md#b8) · [M9](./02-solved-numericals.md#m9) · [P3](./03-practice.md#p3) · [P17](./03-practice.md#p17) · [P25](./03-practice.md#p25) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [JM1](./06-iit-jee.md#jm1) · [JM5](./06-iit-jee.md#jm5) · [JA4](./06-iit-jee.md#ja4) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Sometimes the first step tells nothing about the second.

---

<a id="3-exclusive-or-independent"></a>
## 🤿 3. Independent

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $P(B\mid A)$.<br>
**The next question:** when may you simply multiply?

🎬 The blue border moves, but the red share stays the same on both sides.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Independent: a clean cut">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Independence as area">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Independent:** $P(A\cap B)=P(A)\thinspace P(B)$, the same as $P(A\mid B)=P(A)$.

**Step 2.** Then also $A,B'$ and $A',B$ and $A',B'$.

**Step 3.** **At least one:** $1-P(A')P(B')P(C')\cdots$

**Step 4.** **Exactly one:** add the single cases.

**Step 5.** Three events: all pairs **and** the triple.

**⭐ Result.** at least one $=1-$ none

**📎 Also useful.**

| | Exclusive | Independent |
|---|---|---|
| means | never both | one tells nothing about the other |
| $P(AB)$ | $0$ | $P(A)P(B)$ |
| both together? | only if one has $P=0$ | |

<a id="4-pairs-are-not-enough"></a>

**Pairs are not enough.** Two coins: $A$ first is head, $B$ second is head, $C$ both equal. Each pair is independent ($\frac14$), but $P(ABC)=\frac14\ne\frac18$.

</details>

> 🟡 **Key idea:** Independent: news about $B$ changes nothing for $A$.

> 🟢 **Tip:** Unknown $P(A)$, $P(B)$: sum and product are often given: a quadratic.

> 🔴 **Careful:** **Exclusive** events are as dependent as possible.



### ✋ Your turn

$A,B$ independent, $P(A)=0.3$, $P(B)=0.4$: $P(A\cup B)$?

<details><summary>💡 Hint</summary>

$1-0.7\cdot0.6$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.58}$.

</details>

### 🎓 Exam level

(a) Two people solve a problem with the chances $\frac12$ and $\frac13$. Solved? Exactly one solves it? (b) $A,B$ independent, $P(A)=0.35$, $P(A\cup B)=0.6$: $P(B)$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) None first. (b) $1-P(A')P(B')$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $1-\dfrac12\cdot\dfrac23=\mathbf{\dfrac23}$; exactly one: $\dfrac12\cdot\dfrac23+\dfrac12\cdot\dfrac13=\mathbf{\dfrac12}$.

**(b)** $0.4=0.65\thinspace P(B')$: $P(B)=\mathbf{\dfrac5{13}}$.

**🔍 Test.** (a) Both: $\frac16$; $\frac12+\frac16=\frac23$. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [M8](./02-solved-numericals.md#m8) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [A1](./02-solved-numericals.md#a1) · [A13](./02-solved-numericals.md#a13) · [JA2](./06-iit-jee.md#ja2) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Now backwards: you see the result. What was the cause?

---

<a id="1-the-test-is-right-and-still"></a>
## 🤿 4. Looking back

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** tree.<br>
**The next question:** a test is positive. How likely is the illness really?

🎬 One red dot, ten orange ones. Who is positive is mostly healthy.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Ten false alarms for one sick person">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Bayes theorem with 1000 dots">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Bayes:** $P(E_i\mid A)=\dfrac{P(E_i)P(A\mid E_i)}{\sum P(E_j)P(A\mid E_j)}$.

**Step 2.** In words: **this branch divided by all branches** to $A$.

**Step 3.** Draw the tree forwards, then look back.

**Step 4.** Or imagine $1000$ people and count.

**Step 5.** New evidence? The result is the start for the next step.

**⭐ Result.** odds after = odds before $\times\dfrac{P(A\mid E_1)}{P(A\mid E_2)}$

**📎 Also useful.**

**The test is $99\%$ right, and still …** A disease has $1$ of $1000$. The test finds $99\%$ of the sick and gives $1\%$ false alarm. Of $1000$ people: about $1$ sick and positive, about $10$ healthy and positive. So a positive person is sick with only $\frac1{11}\approx9\%$. Rare things stay rare.

- **Odds form:** $\dfrac{P(E_1\mid A)}{P(E_2\mid A)}=\dfrac{P(E_1)}{P(E_2)}\cdot\dfrac{P(A\mid E_1)}{P(A\mid E_2)}$.
- "Speaks the truth in $3$ of $4$ cases and reports a six": both ways to this report.
- Lost card: the seen cards change the chances of the lost one.

</details>

> 🟡 **Key idea:** Do not forget how rare the cause was at the beginning.

> 🟢 **Tip:** Equal first chances cancel: only the second numbers count.

> 🔴 **Careful:** $P(\text{positive}\mid\text{sick})$ is not $P(\text{sick}\mid\text{positive})$.



### ✋ Your turn

Illness $0.1\%$, test finds $99\%$ of the sick, false alarm $0.5\%$. Sick, if positive?

<details><summary>💡 Hint</summary>

$0.00099$ and $0.004995$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{22}{133}=\mathbf{17\%}$.

</details>

### 🎓 Exam level

(a) A man speaks the truth in $3$ of $4$ cases. He throws a die and says "six". Was it a six? (b) The test above ($1$ of $1000$, $99\%$, $1\%$) is positive **twice** (independent). Sick?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) Two branches. (b) Odds.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{\frac16\cdot\frac34}{\frac16\cdot\frac34+\frac56\cdot\frac14}=\mathbf{\dfrac38}$.

**(b)** Odds $\dfrac1{999}\cdot99\cdot99=9.8$: $\dfrac{9.8}{10.8}=\mathbf{91\%}$.

**🔍 Test.** (b) After one test: $\dfrac{99}{999}=0.099$: $9\%$. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [A8](./02-solved-numericals.md#a8) · [A15](./02-solved-numericals.md#a15) · [JM3](./06-iit-jee.md#jm3) · [JM6](./06-iit-jee.md#jm6) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** Now every result gets a number.

---

<a id="mean-and-variance"></a>
## 🤿 5. Mean and spread

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** distribution.<br>
**The next question:** what comes out on average, and how much does it vary?

🎬 The bars swing and come to rest on the point $2.25$: the mean.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: The mean is the balance point">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Mean as balance point">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** All probabilities add up to $1$: this gives $k$.

**Step 2.** $E(X)=\sum x\thinspace P(x)$.

**Step 3.** $\mathrm{Var}(X)=E(X^2)-\left(E(X)\right)^2$, $\ \sigma=\sqrt{\mathrm{Var}(X)}$.

**Step 4.** $E(aX+b)=aE(X)+b$, $\ \mathrm{Var}(aX+b)=a^2\thinspace\mathrm{Var}(X)$.

**Step 5.** $E(X+Y)=E(X)+E(Y)$ **always**. Variances add only if independent.

**⭐ Result.** one die: $E=3.5$, $\mathrm{Var}=\dfrac{35}{12}$

**📎 Also useful.**

- **Mean by parts:** count with $0$ and $1$: $X=X_1+X_2+\ldots$, $E(X_i)=P(\text{part }i)$. Dependence does not matter. Hats: everybody gets his own with $\frac1n$, so on average exactly one person does.
- Fair game: $E(\text{gain})=0$.
- $E\left((2X-1)^2\right)=4E(X^2)-4E(X)+1$.
- Endless many values: a geometric series.

</details>

> 🟡 **Key idea:** Mean: where. Variance: how wide.

> 🟢 **Tip:** A symmetric distribution has its mean in the middle.

> 🔴 **Careful:** $E(X^2)\ne(E(X))^2$. The difference **is** the variance.



### ✋ Your turn

Mean and variance of one die?

<details><summary>💡 Hint</summary>

$\frac{21}6$, $\frac{91}6$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{3.5}$ and $\mathbf{\dfrac{35}{12}}$.

</details>

### 🎓 Exam level

$P(X=0)=0.1$, $P(1)=k$, $P(2)=2k$, $P(3)=2k$, $P(4)=k$. Find $k$, mean and variance.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Sum $1$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$6k=0.9$: $k=\mathbf{0.15}$. $E=0.15+0.6+0.9+0.6=\mathbf{2.25}$. $E(X^2)=0.15+1.2+2.7+2.4=6.45$: $\mathrm{Var}=6.45-5.0625=\mathbf{1.39}$.

**🔍 Test.** $\sigma=1.18$: most values lie between $1$ and $3.4$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M4](./02-solved-numericals.md#m4) · [M7](./02-solved-numericals.md#m7) · [M12](./02-solved-numericals.md#m12) · [P9](./03-practice.md#p9) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P24](./03-practice.md#p24) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [JM9](./06-iit-jee.md#jm9) · [JM10](./06-iit-jee.md#jm10) · [JA3](./06-iit-jee.md#ja3) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** One distribution appears again and again.

---

<a id="binomial-distribution"></a>
## 🤿 6. The same throw, n times

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** independent, $\binom nr$.<br>
**The next question:** how likely are exactly $r$ successes in $n$ throws?

🎬 With $p$ the whole hill moves. Its top stays near $np$.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Ten throws, another p">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Binomial distribution">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $n$ **independent** throws, always the same chance $p$.

**Step 2.** $P(X=r)=\dbinom nrp^rq^{n-r}$.

**Step 3.** Mean $np$, variance $npq$: smaller than the mean.

**Step 4.** Given mean and variance: $q=\dfrac{\text{variance}}{\text{mean}}$, then $p$, then $n$.

**Step 5.** Most likely: whole part of $(n+1)p$; if it is whole: also one less.

**⭐ Result.** at least one: $1-q^n$

**📎 Also useful.**

- How many throws for "at least one with more than $99\%$"? $q^n\lt0.01$.
- "At least $7$": add the few terms, or $1-$ the others.
- Neighbours: $\dfrac{P(r+1)}{P(r)}=\dfrac{n-r}{r+1}\cdot\dfrac pq$.
- Without putting back it is **not** binomial: $\dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$.

</details>

> 🟡 **Key idea:** Chance of one order $\times$ number of orders.

> 🟢 **Tip:** $p=\frac12$: count with $2^n$.

> 🔴 **Careful:** Binomial only if $p$ stays the same and trials are independent.



### ✋ Your turn

Ten coins: exactly six heads?

<details><summary>💡 Hint</summary>

$\binom{10}6$ of $1024$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac{105}{512}}$.

</details>

### 🎓 Exam level

Binomial with mean $4$ and variance $\frac43$. (a) $n$ and $p$? (b) $P(X\ge1)$? (c) Most likely value?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$q$ first.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $q=\dfrac13$, $p=\mathbf{\dfrac23}$, $n=\mathbf6$. **(b)** $1-\dfrac1{729}=\mathbf{\dfrac{728}{729}}$.

**(c)** $(n+1)p=\dfrac{14}3$: $\mathbf4$.

**🔍 Test.** (c) $P(4)=\dfrac{240}{729}$, $P(5)=\dfrac{192}{729}$, $P(3)=\dfrac{160}{729}$. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M6](./02-solved-numericals.md#m6) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P30](./03-practice.md#p30) · [A4](./02-solved-numericals.md#a4) · [A9](./02-solved-numericals.md#a9) · [JM4](./06-iit-jee.md#jm4)

⬇️ **Why go deeper?** What if nobody knows how long the game lasts?

---

<a id="endless-rounds"></a>
## 🤿 7. Endless rounds

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** geometric series.<br>
**The next question:** how do you handle games that could go on for ever?

🎬 The ball starts with one child. After a few passes nobody can tell any more who began.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Round after round">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Recursion for probabilities">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **In turn**, chance $p$ each: the first wins with $\dfrac p{1-q^2}=\dfrac1{1+q}$.

**Step 2.** Shorter: $w=p+q\cdot(\text{chance to win as second})$.

**Step 3.** **Waiting** for a chance $p$: on average $\dfrac1p$ throws.

**Step 4.** **Recursion:** $p_n$ from $p_{n-1}$: write down only the last step.

**Step 5.** Long run: put $p_n=p_{n-1}=p$.

**⭐ Result.** describe one round, then solve an equation

**📎 Also useful.**

- Different chances $p_1,p_2$: $\dfrac{p_1}{1-q_1q_2}$.
- $p_n=a\thinspace p_{n-1}+b$: $p_n=c+(p_0-c)\thinspace a^n$ with $c=\dfrac b{1-a}$.
- "Six before seven": only the rounds that decide count: $\dfrac{P(6)}{P(6)+P(7)}$.
- No two heads in a row, $n$ throws: number of sequences $=$ Fibonacci.

</details>

> 🟡 **Key idea:** After a round without decision everything starts anew.

> 🟢 **Tip:** Name the unknown chance $w$ and write one equation with it.

> 🔴 **Careful:** Who starts? The first one always has the advantage.



### ✋ Your turn

$A$ and $B$ throw a die in turn, $A$ begins. Who first has a six wins. $A$?

<details><summary>💡 Hint</summary>

$\dfrac1{1+\frac56}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac6{11}}$.

</details>

### 🎓 Exam level

Three children throw a ball to one of the two others, each with $\frac12$. $A$ begins. (a) Chance that $A$ has it after $3$ throws? (b) After very many throws? (c) Average number of throws of a die until the first six?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$p_n=\frac{1-p_{n-1}}2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $1,\ 0,\ \frac12,\ \mathbf{\frac14}$. **(b)** $p=\dfrac{1-p}2$: $\mathbf{\dfrac13}$. **(c)** $\mathbf6$.

**🔍 Test.** (a) $8$ ways with three throws, $2$ of them end at $A$. Right.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P43](./03-practice.md#p43) · [P45](./03-practice.md#p45) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [JA1](./06-iit-jee.md#ja1) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** And if there are endless many possible results?

---

<a id="area-and-matching"></a>
## 🤿 8. Areas and mixed-up hats

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** area, factorials.<br>
**The next question:** how do you calculate a chance for times or lengths?

🎬 Each red dot is a pair of arrival times. Inside the green strip the two meet.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Good area : whole area">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Meeting problem">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $P=\dfrac{\text{good area}}{\text{whole area}}$.

**Step 2.** Two times $x,y$: a square. Meeting: $|x-y|\le w$: a strip.

**Step 3.** **Hats:** nobody gets his own ($n$ things): $1-1+\dfrac1{2!}-\dfrac1{3!}+\ldots$

**Step 4.** **Drawing:** $k$ good ones among the drawn: $\dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$.

**Step 5.** **Birthdays:** all different first, then $1-$.

**⭐ Result.** meeting: $1-(1-w)^2$ with $w=\dfrac{\text{wait}}{\text{whole time}}$

**📎 Also useful.**

- Broken stick: three pieces form a triangle with the chance $\frac14$ (each piece shorter than half).
- Real roots of $x^2+bx+c$ with $b,c$ from a square: the parabola $b^2=4c$ cuts the area.
- $23$ people: with more than $50\%$ two have the same birthday.
- Number of ways in which nobody gets his own: $0,1,2,9,44,\ldots$

</details>

> 🟡 **Key idea:** Draw the two numbers as a point in a square.

> 🟢 **Tip:** The rest (two triangles) is easier than the strip.

> 🔴 **Careful:** "Chosen at random" must mean: every point equally likely.



### ✋ Your turn

Two friends come between $5$ and $6$ o'clock, each waits $15$ min. Do they meet?

<details><summary>💡 Hint</summary>

$1-\left(\frac34\right)^2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac7{16}}$.

</details>

### 🎓 Exam level

(a) Four letters, four envelopes, mixed up: all wrong? (b) $10$ bulbs, $3$ of them bad, $4$ are drawn: exactly one bad?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $9$ of $24$. (b) Choose.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac1{2}-\dfrac16+\dfrac1{24}=\mathbf{\dfrac38}$.

**(b)** $\dfrac{3\cdot35}{210}=\mathbf{\dfrac12}$.

**🔍 Test.** (b) Mean number of bad ones: $4\cdot0.3=1.2$: one is the most likely. Right.

</details>

🎯 **More of this kind:** [P6](./03-practice.md#p6) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [P42](./03-practice.md#p42) · [P44](./03-practice.md#p44) · [A5](./02-solved-numericals.md#a5) · [A6](./02-solved-numericals.md#a6) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Astronomers see only what chance lets them see.

---

<a id="chance-in-the-sky"></a>
## 🤿 9. Chance in the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** area, binomial, Bayes.<br>
**The next question:** how many planets are there, if we can find only a few?

🎬 Only when the orbit is seen from its edge does the planet cross the star, and the light curve dips.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Only one orbit in 200 crosses the star">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Transit probability">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Transit:** seen only if the orbit lies (nearly) in our line of sight: $P\approx\dfrac{R_{\text{star}}}{a}$.

**Step 2.** Earth and Sun: $\dfrac{0.7}{150}=0.47\%$.

**Step 3.** So each planet found this way stands for about $200$ that we cannot see.

**Step 4.** **Radiation** flips bits in space computers: three computers vote, the majority wins.

**Step 5.** **Signal or noise?** Bayes: a rare event needs very strong evidence.

**⭐ Result.** seen number $=$ true number $\times$ chance to be seen

**📎 Also useful.**

- The Kepler space telescope watched about $150\thinspace000$ stars for four years and found more than $2600$ planets.
- Result: on average there is at least about one planet for each star of our galaxy.
- Majority of three, each wrong with $p$: $3p^2q+p^3\approx3p^2$.
- In particle physics a discovery counts only if chance alone would give the signal in about $1$ of $3.5$ million cases.

</details>

> 🟡 **Key idea:** What you do **not** see tells something, too: divide by the chance to see it.

> 🟢 **Tip:** Small $p$: $p^2$ is tiny. That is why voting helps.

> 🔴 **Careful:** Three transits in equal distances are needed before one believes in a planet.



### ✋ Your turn

Star radius $700\thinspace000$ km, orbit radius $150$ million km: chance of a transit?

<details><summary>💡 Hint</summary>

$\dfrac{0.7}{150}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.47\%}$.

</details>

### 🎓 Exam level

(a) $150\thinspace000$ stars, every tenth has an Earth twin. How many transits does one expect? (b) Three computers, each wrong with $1\%$: the majority wrong?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

(a) $np$. (b) Binomial.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $150\thinspace000\cdot0.1\cdot0.0047\approx\mathbf{70}$.

**(b)** $3\cdot0.01^2\cdot0.99+0.01^3=\mathbf{0.0003}$.

**🔍 Test.** (b) $33$ times better than one computer. Right.

</details>

🎯 **More of this kind:** [P35](./03-practice.md#p35) · [A15](./02-solved-numericals.md#a15)

⬇️ **Why go deeper?** You are at the bottom. Now put everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Knowledge changes chances | 1, 2, 3, 4 | New whole, tree forwards, tree backwards, or no change at all. |
| Numbers from chance | 5, 6 | Mean and spread; the same throw $n$ times. |
| Endless many cases | 7, 8, 9 | One equation for all rounds, an area for all times, and what we cannot see. |

### 🏁 The last dive

Bag 1 has $2$ red and $3$ blue balls, bag 2 has $4$ red and $1$ blue. A coin chooses the bag. (a) One ball is drawn: red? (b) It is red. Which chance has bag 2? (c) Two balls from the chosen bag without putting back: both red? (d) Bag 2, drawing **with** putting back, $5$ times: exactly $3$ red, mean and variance? (e) Ann and Ben draw in turn from bag 1 with putting back; who draws red first wins. Ann begins. Ann's chance? (f) Is "first ball red" independent of "bag 1"?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Tree (depth 2).
2. This branch over all (depth 4).
3. Numbers go down (depth 2).
4. Binomial, $p=\frac45$ (depth 6).
5. $\dfrac1{1+q}$ (depth 7).
6. Compare $P(R\mid B_1)$ with $P(R)$ (depth 3).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac12\cdot\dfrac25+\dfrac12\cdot\dfrac45=\mathbf{\dfrac35}$.

**(b)** $\dfrac{2/5}{3/5}=\mathbf{\dfrac23}$.

**(c)** $\dfrac12\cdot\dfrac1{10}+\dfrac12\cdot\dfrac35=\mathbf{\dfrac7{20}}$.

**(d)** $10\cdot\dfrac{64}{125}\cdot\dfrac1{25}=\mathbf{\dfrac{128}{625}}$; mean $\mathbf4$, variance $\mathbf{\dfrac45}$.

**(e)** $\dfrac1{1+\frac35}=\mathbf{\dfrac58}$.

**(f)** $\dfrac25\ne\dfrac35$: **no**.

**🔍 Does it make sense?** (b) Bag 2 has twice as many red balls: $2:1$ ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The theatre of the magicians](https://namansinghpatel.github.io/JEE-Forge/play/probability.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- $P(A\mid B)$ or $P(B\mid A)$?
- With or without **putting back**?
- At least one: $1-$ **none**?
- Branches add up to $1$?
- Result between $0$ and $1$, and possible?

</details>

> 🟢 **Tip:** Imagine $1000$ tries and count. Wrong formulas show themselves at once.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $P(A\mid B)$ or $P(B\mid A)$?
> - [ ] "Given" and "and" are different.
> - [ ] With or without putting back.
> - [ ] At least one: $1-$ none.
> - [ ] $\sigma=\sqrt{\mathrm{Var}}$: one die: $\sqrt{\frac{35}{12}}=1.71$.
> - [ ] $\mathrm{Var}(2X)=4\thinspace \mathrm{Var}X$.
> - [ ] $E(X^2)\ne(E(X))^2$.
> - [ ] Binomial only if $p$ stays the same and trials are independent.
> - [ ] $E(X+Y)=E(X)+E(Y)$ needs **no** independence.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
