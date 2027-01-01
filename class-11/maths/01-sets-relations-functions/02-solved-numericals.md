# Sets, Relations and Functions — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Each problem has three parts: the **question**, the **🧭 Strategy** and the **✅ Solution**. Try 5 minutes alone (10 for Advanced). Stuck? Open the Strategy. The answer is not inside.
> **The help gets smaller on purpose:** Basic shows which idea and why, Medium gives a short strategy, Advanced A1 to A10 the full strategy. In **A11 to A15 you get one hint** and build the strategy yourself, as in the exam.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $[x]$ is the greatest integer $\le x$, and $\lbrace x\rbrace=x-[x]$ its fractional part where the question says so. $\mathbb N=1,2,3,\dots$

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Writing a set · [B2](#b2) Element or subset? · [B3](#b3) Four operations · [B4](#b4) Two sports · [B5](#b5) Intervals · [B6](#b6) Counting relations · [B7](#b7) Equal pairs · [B8](#b8) Checking a relation · [B9](#b9) Function or not? · [B10](#b10) Using a formula · [B11](#b11) Two domains · [B12](#b12) Two ranges · [B13](#b13) Greatest integer · [B14](#b14) Which comes first? · [B15](#b15) Even or odd

**🟡 Medium** — [M1](#m1) Three subjects · [M2](#m2) Smallest and largest overlap · [M3](#m3) Two power sets · [M4](#m4) Root and fraction together · [M5](#m5) Logarithm and root · [M6](#m6) Range by the discriminant · [M7](#m7) Quadratic over quadratic · [M8](#m8) Cosine in the denominator · [M9](#m9) Remainders · [M10](#m10) A relation with no luck · [M11](#m11) One-one and onto · [M12](#m12) A function that undoes itself · [M13](#m13) Counting functions · [M14](#m14) Brackets that are not brackets · [M15](#m15) Periods

**🔴 Advanced** — [A1](#a1) Numbers that escape · [A2](#a2) How many equivalence relations? · [A3](#a3) Onto functions · [A4](#a4) Base below one · [A5](#a5) Fractional parts · [A6](#a6) A function hidden in an equation · [A7](#a7) Statements about one function · [A8](#a8) Matching: ranges · [A9](#a9) A hundred times · [A10](#a10) Integer and fraction in one equation · [A11](#a11) Pairs that add to one · [A12](#a12) Two disjoint subsets · [A13](#a13) Counting special relations · [A14](#a14) Every real value · [A15](#a15) Folding twice

**🎓 Real exam questions** — [IIT-JEE Zone: JEE Main and JEE Advanced](./06-iit-jee.md)

**⭐ My own** — [JEE Questions by Me](./06-iit-jee.md#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Writing a set

![B1 Writing a set](./assets/cards/b1.webp)

<details><summary>📝 Question as text</summary>

Write $\lbrace x\in\mathbb Z: x^2-x-6<0\rbrace $ as a list.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B1 how to think](./assets/cards/b1-think.webp)

**1. What do the words tell me?**

- "$x\in\mathbb Z$" → only whole numbers
- $\lt0$ → between the zeros

**2. Which idea, and why?** **Solve the inequality, then pick** the integers.

📖 **Not clear yet? Read:** [Lesson 1: A bag of things](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B1 solution](./assets/cards/b1-solution.webp)

**Step 1.** $(x-3)(x+2)<0$, so $-2<x<3$.

**Step 2.** Take only the integers. $-2$ and $3$ do not belong.

**✅ Answer.** $\lbrace -1,0,1,2\rbrace $

**🔍 Does it make sense?** $x=0$: $-6\lt0$ ✓, $x=3$: $0$, not below $0$. ✓

</details>

---

<a id="b2"></a>
### B2 · Element or subset?

![B2 Element or subset?](./assets/cards/b2.webp)

<details><summary>📝 Question as text</summary>

Let $A=\lbrace 1,2,\lbrace 3,4\rbrace \rbrace $. How many subsets has $A$? Is $\lbrace 3,4\rbrace \in A$? Is $\lbrace 3,4\rbrace \subset A$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B2 how to think](./assets/cards/b2-think.webp)

**1. What do the words tell me?**

- $\lbrace3,4\rbrace$ inside the braces → it is one element

**2. Which idea, and why?** **$\in$ asks for an element, $\subset$ for a set of elements.**

📖 **Not clear yet? Read:** [Lesson 1: A bag of things](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B2 solution](./assets/cards/b2-solution.webp)

**Step 1.** $A$ has $3$ elements: $1$, $2$ and the **set** $\lbrace 3,4\rbrace $.

**Step 2.** For $\lbrace 3,4\rbrace \subset A$ the numbers $3$ and $4$ would have to be elements. They are not.

**✅ Answer.** $2^3=8$; yes; no

**🔍 Does it make sense?** But $\lbrace\lbrace3,4\rbrace\rbrace\subset A$ is true. ✓

**🩺 Where students slip.** Counting $4$ elements.

</details>

---

<a id="b3"></a>
### B3 · Four operations

![B3 Four operations](./assets/cards/b3.webp)

<details><summary>📝 Question as text</summary>

$U=\lbrace 1,\dots,6\rbrace $, $A=\lbrace 1,2,3,4\rbrace $, $B=\lbrace 3,4,5\rbrace $. Find $A\cup B$, $A\cap B$, $A-B$ and $(A\cup B)'$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B3 how to think](./assets/cards/b3-think.webp)

**1. What do the words tell me?**

- signs $\cup,\cap,-,'$ → translate into words

**2. Which idea, and why?** **Or, and, without, not.**

📖 **Not clear yet? Read:** [Lesson 2: Together, common, without](./00-learn.md#l2)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B3 solution](./assets/cards/b3-solution.webp)

**Step 1.** $A\cup B=\lbrace1,2,3,4,5\rbrace$.

**Step 2.** $A\cap B=\lbrace3,4\rbrace$.

**Step 3.** $A-B=\lbrace1,2\rbrace$.

**Step 4.** Outside: $\lbrace6\rbrace$.

**✅ Answer.** $\lbrace 1,2,3,4,5\rbrace $, $\lbrace 3,4\rbrace $, $\lbrace 1,2\rbrace $, $\lbrace 6\rbrace $

**🔍 Does it make sense?** $4+3-2=5$ elements in the union. ✓

</details>

---

<a id="b4"></a>
### B4 · Two sports

![B4 Two sports](./assets/cards/b4.webp)

<details><summary>📝 Question as text</summary>

In a class of $40$, $25$ play cricket, $20$ play football and $10$ play both. How many play neither?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B4 how to think](./assets/cards/b4-think.webp)

**1. What do the words tell me?**

- "both" → they were counted twice
- "neither" → total − union

**2. Which idea, and why?** **Inclusion–exclusion.**

📖 **Not clear yet? Read:** [Lesson 3: Counting without counting twice](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B4 solution](./assets/cards/b4-solution.webp)

**Step 1.** $n(C\cup F)=25+20-10=35$.

**Step 2.** $40-35$.

**✅ Answer.** $5$

**🔍 Does it make sense?** $15+10+10+5=40$. ✓

</details>

---

<a id="b5"></a>
### B5 · Intervals

![B5 Intervals](./assets/cards/b5.webp)

<details><summary>📝 Question as text</summary>

$A=[-1,4)$ and $B=(2,6]$. Find $A\cap B$, $A\cup B$ and $A-B$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B5 how to think](./assets/cards/b5-think.webp)

**1. What do the words tell me?**

- round and square brackets → check each end

**2. Which idea, and why?** **Number line:** lay both on top of each other.

📖 **Not clear yet? Read:** [Lesson 1: A bag of things](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B5 solution](./assets/cards/b5-solution.webp)

**Step 1.** Draw both on a number line. Look at each end: open or closed?

**Step 2.** $2$ is not in $B$, so $2$ stays in $A-B$.

**✅ Answer.** $(2,4)$, $[-1,6]$, $[-1,2]$

**🔍 Does it make sense?** $2\in A$, $2\notin B$. ✓

</details>

---

<a id="b6"></a>
### B6 · Counting relations

![B6 Counting relations](./assets/cards/b6.webp)

<details><summary>📝 Question as text</summary>

$n(A)=3$ and $n(B)=4$. Find $n(A\times B)$ and the number of relations from $A$ to $B$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B6 how to think](./assets/cards/b6-think.webp)

**1. What do the words tell me?**

- "relations" → subsets of the pairs

**2. Which idea, and why?** **Each pair** is in or out: factor $2$.

📖 **Not clear yet? Read:** [Lesson 4: Pairs and relations](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B6 solution](./assets/cards/b6-solution.webp)

**Step 1.** $3\times4=12$ pairs. A relation is any subset of these pairs.

**✅ Answer.** $12$; $2^{12}=4096$

**🔍 Does it make sense?** The empty relation is counted too. ✓

</details>

---

<a id="b7"></a>
### B7 · Equal pairs

![B7 Equal pairs](./assets/cards/b7.webp)

<details><summary>📝 Question as text</summary>

$(x+2,\thinspace y-1)=(5,3)$. Find $x$ and $y$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B7 how to think](./assets/cards/b7-think.webp)

**1. What do the words tell me?**

- two equal pairs → compare place by place

**2. Which idea, and why?** **Order matters** in a pair.

📖 **Not clear yet? Read:** [Lesson 4: Pairs and relations](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B7 solution](./assets/cards/b7-solution.webp)

**Step 1.** First $=$ first, second $=$ second.

**✅ Answer.** $x=3$, $y=4$

**🔍 Does it make sense?** $(5,3)$. ✓

</details>

---

<a id="b8"></a>
### B8 · Checking a relation

![B8 Checking a relation](./assets/cards/b8.webp)

<details><summary>📝 Question as text</summary>

On $\lbrace 1,2,3\rbrace $ let $R=\lbrace (1,1),(2,2),(3,3),(1,2)\rbrace $. Is $R$ reflexive, symmetric, transitive?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B8 how to think](./assets/cards/b8-think.webp)

**1. What do the words tell me?**

- three words → three checks

**2. Which idea, and why?** **Go through the pairs** of $R$.

📖 **Not clear yet? Read:** [Lesson 5: Sorting into drawers](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B8 solution](./assets/cards/b8-solution.webp)

**Step 1.** All $(a,a)$ are there: reflexive.

**Step 2.** $(1,2)$ is there, $(2,1)$ is not: not symmetric.

**Step 3.** $(1,1),(1,2)\to(1,2)$ and $(1,2),(2,2)\to(1,2)$: both are there.

**✅ Answer.** Reflexive and transitive, not symmetric

**🔍 Does it make sense?** Add $(2,1)$ and it would be an equivalence relation. ✓

</details>

---

<a id="b9"></a>
### B9 · Function or not?

![B9 Function or not?](./assets/cards/b9.webp)

<details><summary>📝 Question as text</summary>

Which are functions from $\lbrace 1,2,3\rbrace $ to $\lbrace a,b\rbrace $? (i) $\lbrace (1,a),(2,b)\rbrace $ (ii) $\lbrace (1,a),(2,a),(3,a)\rbrace $ (iii) $\lbrace (1,a),(1,b),(2,a),(3,b)\rbrace $

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B9 how to think](./assets/cards/b9-think.webp)

**1. What do the words tell me?**

- "function from" → every input, one output

**2. Which idea, and why?** **A machine** gives one answer to each input.

📖 **Not clear yet? Read:** [Lesson 6: A function is a machine](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B9 solution](./assets/cards/b9-solution.webp)

**Step 1.** Every input must appear **exactly once**.

**Step 2.** (i) $3$ has no output. (iii) $1$ has two.

**✅ Answer.** Only (ii)

**🔍 Does it make sense?** Equal outputs in (ii) are allowed. ✓

</details>

---

<a id="b10"></a>
### B10 · Using a formula

![B10 Using a formula](./assets/cards/b10.webp)

<details><summary>📝 Question as text</summary>

$f(x)=x^2-3x+2$. Find $f(0)$, $f(-1)$ and $f(a+1)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B10 how to think](./assets/cards/b10-think.webp)

**1. What do the words tell me?**

- $f(a+1)$ → put the whole bracket for $x$

**2. Which idea, and why?** **$x$ is only a place** for the input.

📖 **Not clear yet? Read:** [Lesson 6: A function is a machine](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B10 solution](./assets/cards/b10-solution.webp)

**Step 1.** $f(-1)=1+3+2$.

**Step 2.** $f(a+1)=(a+1)^2-3(a+1)+2$.

**✅ Answer.** $2$, $6$, $a^2-a$

**🔍 Does it make sense?** $a=-2$: $f(-1)=6$ and $4+2=6$. ✓

**🩺 Where students slip.** Writing $f(a+1)=f(a)+1$.

</details>

---

<a id="b11"></a>
### B11 · Two domains

![B11 Two domains](./assets/cards/b11.webp)

<details><summary>📝 Question as text</summary>

Find the domain of (i) $\dfrac1{x^2-4}$ (ii) $\sqrt{5-x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B11 how to think](./assets/cards/b11-think.webp)

**1. What do the words tell me?**

- fraction → $\ne0$
- root → $\ge0$

**2. Which idea, and why?** **Domain** = inputs that cause no trouble.

📖 **Not clear yet? Read:** [Lesson 8: Domain: which inputs are allowed?](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B11 solution](./assets/cards/b11-solution.webp)

**Step 1.** (i) The denominator must not be zero.

**Step 2.** (ii) $5-x\ge0$.

**✅ Answer.** $\mathbb R-\lbrace -2,2\rbrace $; $(-\infty,5]$

**🔍 Does it make sense?** $x=5$: $\sqrt0=0$: allowed. ✓

</details>

---

<a id="b12"></a>
### B12 · Two ranges

![B12 Two ranges](./assets/cards/b12.webp)

<details><summary>📝 Question as text</summary>

Find the range of (i) $x^2+3$ (ii) $|x|-2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B12 how to think](./assets/cards/b12-think.webp)

**1. What do the words tell me?**

- $x^2$, $|x|$ → never negative

**2. Which idea, and why?** **Start from $0$** and shift.

📖 **Not clear yet? Read:** [Lesson 9: Range: which outputs really come?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B12 solution](./assets/cards/b12-solution.webp)

**Step 1.** $x^2\ge0$ and $|x|\ge0$, and every larger value is reached.

**✅ Answer.** $[3,\infty)$; $[-2,\infty)$

**🔍 Does it make sense?** Both smallest values are reached at $x=0$. ✓

</details>

---

<a id="b13"></a>
### B13 · Greatest integer

![B13 Greatest integer](./assets/cards/b13.webp)

<details><summary>📝 Question as text</summary>

Find $[2.7]$, $[-1.3]$, $[-4]$ and the fractional part $\lbrace -1.3\rbrace $.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B13 how to think](./assets/cards/b13-think.webp)

**1. What do the words tell me?**

- $[x]$ → go left on the number line

**2. Which idea, and why?** **Never above $x$.**

📖 **Not clear yet? Read:** [Lesson 7: Four faces to know](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B13 solution](./assets/cards/b13-solution.webp)

**Step 1.** $[x]$ is the greatest integer **not above** $x$. On the number line go left.

**Step 2.** $\lbrace x\rbrace =x-[x]=-1.3+2$.

**✅ Answer.** $2$, $-2$, $-4$, $0.7$

**🔍 Does it make sense?** The fractional part lies in $[0,1)$. ✓

**🩺 Where students slip.** $[-1.3]=-1$.

</details>

---

<a id="b14"></a>
### B14 · Which comes first?

![B14 Which comes first?](./assets/cards/b14.webp)

<details><summary>📝 Question as text</summary>

$f(x)=2x+1$, $g(x)=x^2$. Find $(g\circ f)(x)$ and $(f\circ g)(x)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B14 how to think](./assets/cards/b14-think.webp)

**1. What do the words tell me?**

- $g\circ f$ → $f$ is next to $x$: first

**2. Which idea, and why?** **Inside first.**

📖 **Not clear yet? Read:** [Lesson 11: One after the other, and back again](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B14 solution](./assets/cards/b14-solution.webp)

**Step 1.** $g(f(x))$: first $f$, then square.

**Step 2.** $f(g(x))$: first square, then $f$.

**✅ Answer.** $(2x+1)^2$; $2x^2+1$

**🔍 Does it make sense?** $x=1$: $9$ and $3$: different. ✓

</details>

---

<a id="b15"></a>
### B15 · Even or odd

![B15 Even or odd](./assets/cards/b15.webp)

<details><summary>📝 Question as text</summary>

Even, odd or neither? (i) $x^3-x$ (ii) $x^2+|x|$ (iii) $x+1$

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![B15 how to think](./assets/cards/b15-think.webp)

**1. What do the words tell me?**

- "even or odd" → put $-x$

**2. Which idea, and why?** **Compare** $f(-x)$ with $f(x)$ and $-f(x)$.

📖 **Not clear yet? Read:** [Lesson 12: Mirrors, waves and rules with f](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![B15 solution](./assets/cards/b15-solution.webp)

**Step 1.** (i) $-x^3+x=-f(x)$: odd.

**Step 2.** (ii) $x^2+|x|=f(x)$: even.

**Step 3.** (iii) $-x+1$: neither.

**✅ Answer.** odd; even; neither

**🔍 Does it make sense?** (iii): $f(1)=2$, $f(-1)=0$. ✓

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Three subjects

![M1 Three subjects](./assets/cards/m1.webp)

<details><summary>📝 Question as text</summary>

Of $100$ students $60$ like Maths, $50$ Physics, $40$ Chemistry; $30$ like M and P, $20$ P and C, $25$ M and C; $15$ like all three. How many like none? How many like exactly one?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M1 how to think](./assets/cards/m1-think.webp)

**1. What do the words tell me?**

- three sets → Venn diagram with three circles
- "like M and P" → includes the middle

**2. Which idea, and why?** **Inclusion–exclusion:** plus, minus, plus.

**3. My strategy.** Middle first, then the parts with two, then with one.

📖 **Not clear yet? Read:** [Lesson 3: Counting without counting twice](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M1 solution](./assets/cards/m1-solution.webp)

> **Key idea.** Fill the Venn diagram from the **middle** outward. '$30$ like M and P' includes those who like all three.

**Step 1.** $n(M\cup P\cup C)=150-75+15=90$.

**Step 2.** Exactly two: $(30-15)+(20-15)+(25-15)=30$.

**Step 3.** Exactly one: $90-30-15$.

**✅ Answer.** $10$; $45$

**🔍 Does it make sense?** Only M: $60-15-10-15=20$, only P $15$, only C $10$: $45$. ✓

**🩺 Where students slip.** Taking $30$ as 'only M and P'.

</details>

---

<a id="m2"></a>
### M2 · Smallest and largest overlap

![M2 Smallest and largest overlap](./assets/cards/m2.webp)

<details><summary>📝 Question as text</summary>

Of $100$ people $70$ drink tea and $60$ drink coffee. What are the smallest and the largest possible numbers of people who drink both?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M2 how to think](./assets/cards/m2-think.webp)

**1. What do the words tell me?**

- "smallest and largest" → push the union to its limits

**2. Which idea, and why?** **Overlap = sum − union.**

**3. My strategy.** Largest union → smallest overlap; smallest union → largest overlap.

📖 **Not clear yet? Read:** [Lesson 3: Counting without counting twice](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M2 solution](./assets/cards/m2-solution.webp)

> **Key idea.** $n(T\cap C)=130-n(T\cup C)$. How large and how small can the union be?

**Step 1.** Union at most $100$: overlap at least $30$.

**Step 2.** Union at least $70$: overlap at most $60$.

**✅ Answer.** $30$ and $60$

**🔍 Does it make sense?** At most all $60$ coffee drinkers can drink tea. ✓

**🩺 Where students slip.** Saying that the smallest overlap is $0$.

</details>

---

<a id="m3"></a>
### M3 · Two power sets

![M3 Two power sets](./assets/cards/m3.webp)

<details><summary>📝 Question as text</summary>

Two sets have $m$ and $n$ elements. The first has $56$ more subsets than the second. Find $m$ and $n$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M3 how to think](./assets/cards/m3-think.webp)

**1. What do the words tell me?**

- "subsets" → $2^m$, $2^n$
- $56=8\cdot7$ → power of two × odd number

**2. Which idea, and why?** **Take out the smaller power.** The bracket is odd.

**3. My strategy.** Split $56$ into (power of $2$) × (odd).

📖 **Not clear yet? Read:** [Lesson 1: A bag of things](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M3 solution](./assets/cards/m3-solution.webp)

> **Key idea.** $2^m-2^n=56$. Take out $2^n$.

**Step 1.** $2^n(2^{m-n}-1)=56=8\times7$.

**Step 2.** $2^n=8$ and $2^{m-n}=8$.

**✅ Answer.** $m=6$, $n=3$

**🔍 Does it make sense?** $64-8=56$. ✓

**🩺 Where students slip.** Splitting $56$ in a way that the second factor is even.

</details>

---

<a id="m4"></a>
### M4 · Root and fraction together

![M4 Root and fraction together](./assets/cards/m4.webp)

<details><summary>📝 Question as text</summary>

Find the domain of $f(x)=\dfrac{\sqrt{x^2-5x+6}}{x-4}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M4 how to think](./assets/cards/m4-think.webp)

**1. What do the words tell me?**

- root and denominator → two conditions

**2. Which idea, and why?** **Domain** = intersection.

**3. My strategy.** Solve each, draw both, take out the forbidden point.

📖 **Not clear yet? Read:** [Lesson 8: Domain: which inputs are allowed?](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M4 solution](./assets/cards/m4-solution.webp)

> **Key idea.** Two conditions. Both must hold.

**Step 1.** $(x-2)(x-3)\ge0$: outside the zeros.

**Step 2.** $x\ne4$.

**Step 3.** $(-\infty,2]\cup[3,4)\cup(4,\infty)$.

**✅ Answer.** $(-\infty,2]\cup[3,4)\cup(4,\infty)$

**🔍 Does it make sense?** $x=2.5$: $-0.25$ under the root: forbidden. ✓

**🩺 Where students slip.** Forgetting to take $4$ out.

</details>

---

<a id="m5"></a>
### M5 · Logarithm and root

![M5 Logarithm and root](./assets/cards/m5.webp)

<details><summary>📝 Question as text</summary>

Find the domain of $\log_{10}(1-x)+\sqrt{x+2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M5 how to think](./assets/cards/m5-think.webp)

**1. What do the words tell me?**

- log → $\gt0$
- root → $\ge0$

**2. Which idea, and why?** **Both must hold** at the same time.

**3. My strategy.** Two inequalities, intersect.

📖 **Not clear yet? Read:** [Lesson 8: Domain: which inputs are allowed?](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M5 solution](./assets/cards/m5-solution.webp)

> **Key idea.** The logarithm needs a **positive** number, the root a number that is not negative.

**Step 1.** $1-x>0$: $x<1$.

**Step 2.** $x+2\ge0$: $x\ge-2$.

**✅ Answer.** $[-2,1)$

**🔍 Does it make sense?** $x=-2$: $\log3+0$: fine. ✓

**🩺 Where students slip.** Closing the interval at $1$: $\log0$ does not exist.

</details>

---

<a id="m6"></a>
### M6 · Range by the discriminant

![M6 Range by the discriminant](./assets/cards/m6.webp)

<details><summary>📝 Question as text</summary>

Find the range of $f(x)=\dfrac x{1+x^2}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M6 how to think](./assets/cards/m6-think.webp)

**1. What do the words tell me?**

- "range" of a fraction with $x^2$ → quadratic in $x$

**2. Which idea, and why?** **$y$ is reached** if the equation has a real $x$.

**3. My strategy.** $y=f(x)$ → quadratic → $D\ge0$ → check $y=0$.

📖 **Not clear yet? Read:** [Lesson 9: Range: which outputs really come?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M6 solution](./assets/cards/m6-solution.webp)

> **Key idea.** Set $y=f(x)$ and ask: for which $y$ is there a real $x$?

**Step 1.** $yx^2-x+y=0$.

**Step 2.** $y=0$ works ($x=0$). For $y\ne0$: $1-4y^2\ge0$.

**✅ Answer.** $\left[-\tfrac12,\tfrac12\right]$

**🔍 Does it make sense?** $f(1)=\tfrac12$, $f(-1)=-\tfrac12$. ✓

**🩺 Where students slip.** Forgetting to check $y=0$ on its own.

</details>

---

<a id="m7"></a>
### M7 · Quadratic over quadratic

![M7 Quadratic over quadratic](./assets/cards/m7.webp)

<details><summary>📝 Question as text</summary>

Find the range of $\dfrac{x^2-x+1}{x^2+x+1}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M7 how to think](./assets/cards/m7-think.webp)

**1. What do the words tell me?**

- quadratic over quadratic → same method

**2. Which idea, and why?** **$D\ge0$**, and $y=1$ by itself.

**3. My strategy.** Collect powers of $x$, discriminant, factor as a difference of squares.

📖 **Not clear yet? Read:** [Lesson 9: Range: which outputs really come?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M7 solution](./assets/cards/m7-solution.webp)

> **Key idea.** The denominator is never zero. Use the discriminant.

**Step 1.** $(y-1)x^2+(y+1)x+(y-1)=0$.

**Step 2.** $y\ne1$: $(y+1)^2-4(y-1)^2\ge0\Rightarrow(3y-1)(3-y)\ge0$.

**Step 3.** $y=1$ is reached at $x=0$.

**✅ Answer.** $\left[\tfrac13,3\right]$

**🔍 Does it make sense?** $x=1$: $\tfrac13$; $x=-1$: $3$. ✓

**🩺 Where students slip.** Leaving out $y=1$ because the equation is no longer quadratic there.

</details>

---

<a id="m8"></a>
### M8 · Cosine in the denominator

![M8 Cosine in the denominator](./assets/cards/m8.webp)

<details><summary>📝 Question as text</summary>

Find the range of $\dfrac1{2-\cos3x}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M8 how to think](./assets/cards/m8-think.webp)

**1. What do the words tell me?**

- $\cos3x$ → between $-1$ and $1$

**2. Which idea, and why?** **Step by step** from the inside out.

**3. My strategy.** $\cos$ → denominator → reciprocal (order turns).

📖 **Not clear yet? Read:** [Lesson 9: Range: which outputs really come?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M8 solution](./assets/cards/m8-solution.webp)

> **Key idea.** $-1\le\cos3x\le1$. What does the denominator do?

**Step 1.** $1\le2-\cos3x\le3$.

**Step 2.** Turn round: the order changes.

**✅ Answer.** $\left[\tfrac13,1\right]$

**🔍 Does it make sense?** $x=0$: $\cos0=1$: $f=1$. ✓

**🩺 Where students slip.** Letting the $3$ in $3x$ change the range. It only changes the period.

</details>

---

<a id="m9"></a>
### M9 · Remainders

![M9 Remainders](./assets/cards/m9.webp)

<details><summary>📝 Question as text</summary>

On $\mathbb Z$ let $a\thinspace R\thinspace b$ mean '$a-b$ is divisible by $5$'. Show that it is an equivalence relation. How many classes are there? Write the class of $3$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M9 how to think](./assets/cards/m9-think.webp)

**1. What do the words tell me?**

- "divisible by $5$" → equal remainders

**2. Which idea, and why?** **Equivalence** cuts the set into classes.

**3. My strategy.** Three checks with letters, then count the remainders.

📖 **Not clear yet? Read:** [Lesson 5: Sorting into drawers](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M9 solution](./assets/cards/m9-solution.webp)

> **Key idea.** Check reflexive, symmetric, transitive one by one.

**Step 1.** $a-a=0$. If $5\mid a-b$ then $5\mid b-a$.

**Step 2.** $a-c=(a-b)+(b-c)$: both parts divisible.

**Step 3.** A class contains all integers with the same remainder: $0,1,2,3,4$.

**✅ Answer.** $5$ classes; $\lbrace \dots,-7,-2,3,8,13,\dots\rbrace $

**🔍 Does it make sense?** $-2=5(-1)+3$: belongs to it. ✓

**🩺 Where students slip.** Writing only positive numbers in the class.

</details>

---

<a id="m10"></a>
### M10 · A relation with no luck

![M10 A relation with no luck](./assets/cards/m10.webp)

<details><summary>📝 Question as text</summary>

On $\mathbb R$ let $R=\lbrace (a,b): a\le b^2\rbrace $. Is it reflexive, symmetric, transitive?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M10 how to think](./assets/cards/m10-think.webp)

**1. What do the words tell me?**

- "reflexive, symmetric, transitive" with a square → try fractions and negatives

**2. Which idea, and why?** **One counterexample** is enough.

**3. My strategy.** For each property look for numbers that break it.

📖 **Not clear yet? Read:** [Lesson 4: Pairs and relations](./00-learn.md#l4)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M10 solution](./assets/cards/m10-solution.webp)

> **Key idea.** To disprove a property **one** counterexample is enough. Try fractions.

**Step 1.** Reflexive? $\frac12\le\frac14$ is false.

**Step 2.** Symmetric? $1\le4^2$ is true, $4\le1^2$ is false.

**Step 3.** Transitive? $3\le(-2)^2$ and $-2\le1^2$, but $3\le1^2$ is false.

**✅ Answer.** None of the three

**🔍 Does it make sense?** $3\le4$ and $-2\le1$ are true. ✓

**🩺 Where students slip.** Testing only with whole numbers. Then it looks reflexive.

</details>

---

<a id="m11"></a>
### M11 · One-one and onto

![M11 One-one and onto](./assets/cards/m11.webp)

<details><summary>📝 Question as text</summary>

Test $f,g:\mathbb R\to\mathbb R$: (i) $f(x)=3-4x$ (ii) $g(x)=1+x^2$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M11 how to think](./assets/cards/m11-think.webp)

**1. What do the words tell me?**

- $\mathbb R\to\mathbb R$ → every real $y$ must be reached for onto

**2. Which idea, and why?** **One-one:** different inputs, different outputs.

**3. My strategy.** Solve $f(p)=f(q)$, then solve $y=f(x)$ for $x$.

📖 **Not clear yet? Read:** [Lesson 10: One-one, onto, and how many functions](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M11 solution](./assets/cards/m11-solution.webp)

> **Key idea.** One-one: does $f(p)=f(q)$ force $p=q$? Onto: can every $y$ be reached?

**Step 1.** (i) $3-4p=3-4q\Rightarrow p=q$. For any $y$ take $x=\dfrac{3-y}4$.

**Step 2.** (ii) $g(1)=g(-1)$. And $0$ is never reached.

**✅ Answer.** (i) one-one and onto (ii) neither

**🔍 Does it make sense?** A line that is not horizontal is always both. ✓

**🩺 Where students slip.** Judging 'onto' without looking at the given codomain.

</details>

---

<a id="m12"></a>
### M12 · A function that undoes itself

![M12 A function that undoes itself](./assets/cards/m12.webp)

<details><summary>📝 Question as text</summary>

$f(x)=\dfrac{4x+3}{6x-4}$, $x\ne\frac23$. Find $f^{-1}$. What do you notice?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M12 how to think](./assets/cards/m12-think.webp)

**1. What do the words tell me?**

- "find $f^{-1}$" → solve for $x$

**2. Which idea, and why?** **The inverse** runs the machine backwards.

**3. My strategy.** Multiply out, collect $x$, divide.

📖 **Not clear yet? Read:** [Lesson 11: One after the other, and back again](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M12 solution](./assets/cards/m12-solution.webp)

> **Key idea.** Write $y=f(x)$ and solve for $x$.

**Step 1.** $6xy-4y=4x+3$.

**Step 2.** $x(6y-4)=4y+3$, so $x=\dfrac{4y+3}{6y-4}$.

**✅ Answer.** $f^{-1}=f$, so $f(f(x))=x$

**🔍 Does it make sense?** $f(0)=-\tfrac34$, $f\!\left(-\tfrac34\right)=\dfrac{0}{-8.5}=0$. ✓

**🩺 Where students slip.** Writing $f^{-1}$ as $\dfrac1f$.

</details>

---

<a id="m13"></a>
### M13 · Counting functions

![M13 Counting functions](./assets/cards/m13.webp)

<details><summary>📝 Question as text</summary>

$n(A)=3$, $n(B)=4$. How many functions $A\to B$ are there? How many are one-one, many-one, onto?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M13 how to think](./assets/cards/m13-think.webp)

**1. What do the words tell me?**

- "how many functions" → each element of $A$ chooses

**2. Which idea, and why?** **Multiply the choices.**

**3. My strategy.** All, one-one; rest = many-one; compare sizes for onto.

📖 **Not clear yet? Read:** [Lesson 10: One-one, onto, and how many functions](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M13 solution](./assets/cards/m13-solution.webp)

> **Key idea.** Each element of $A$ chooses one of $4$ images.

**Step 1.** All: $4^3$. One-one: $4\times3\times2$.

**Step 2.** Many-one: the rest. Onto: three inputs cannot cover four outputs.

**✅ Answer.** $64$, $24$, $40$, $0$

**🔍 Does it make sense?** $24+40=64$. ✓

**🩺 Where students slip.** Writing $3^4$ in place of $4^3$.

</details>

---

<a id="m14"></a>
### M14 · Brackets that are not brackets

![M14 Brackets that are not brackets](./assets/cards/m14.webp)

<details><summary>📝 Question as text</summary>

Solve $[x]^2-5[x]+6=0$, where $[x]$ is the greatest integer function.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M14 how to think](./assets/cards/m14-think.webp)

**1. What do the words tell me?**

- $[x]$ everywhere → put $t=[x]$

**2. Which idea, and why?** **One integer value** stands for a whole interval.

**3. My strategy.** Quadratic in $t$, then back to $x$.

📖 **Not clear yet? Read:** [Lesson 12: Mirrors, waves and rules with f](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M14 solution](./assets/cards/m14-solution.webp)

> **Key idea.** Put $t=[x]$. Then go back to $x$: each integer value of $[x]$ stands for a whole interval.

**Step 1.** $(t-2)(t-3)=0$.

**Step 2.** $[x]=2$: $2\le x<3$. $[x]=3$: $3\le x<4$.

**✅ Answer.** $[2,4)$

**🔍 Does it make sense?** $x=2.5$: $4-10+6=0$. ✓

**🩺 Where students slip.** Answering $x=2,3$.

</details>

---

<a id="m15"></a>
### M15 · Periods

![M15 Periods](./assets/cards/m15.webp)

<details><summary>📝 Question as text</summary>

Find the period of (i) $\sin3x$ (ii) $|\sin x|$ (iii) $\sin2x+\cos3x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![M15 how to think](./assets/cards/m15-think.webp)

**1. What do the words tell me?**

- "period" → smallest $T$ with $f(x+T)=f(x)$

**2. Which idea, and why?** $\sin kx$: $\dfrac{2\pi}k$; a sum needs a common multiple.

**3. My strategy.** Each part by itself, then LCM.

📖 **Not clear yet? Read:** [Lesson 12: Mirrors, waves and rules with f](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![M15 solution](./assets/cards/m15-solution.webp)

> **Key idea.** $\sin(kx)$ has the period $\dfrac{2\pi}k$. For a sum take the least common multiple.

**Step 1.** (ii) The lower half is folded up: it repeats after $\pi$.

**Step 2.** (iii) $\pi$ and $\dfrac{2\pi}3$: LCM $2\pi$.

**✅ Answer.** $\dfrac{2\pi}3$, $\pi$, $2\pi$

**🔍 Does it make sense?** After $2\pi$: two and three full waves. ✓

**🩺 Where students slip.** Taking the product of the periods.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Numbers that escape

![A1 Numbers that escape](./assets/cards/a1.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* How many of the numbers $1$ to $1000$ are divisible by none of $2$, $3$, $5$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A1 how to think](./assets/cards/a1-think.webp)

**1. What is happening?** We strike out multiples of $2$, $3$ and $5$ and count what is left.

**2. What do the words tell me?**

- "none of" → total − "at least one"

**3. What do I want, and what is my plan?**

- I want: How many escape.
- **My strategy:** Count each, subtract pairs, add all three.

**4. Which idea, and why?** **Inclusion–exclusion.** Multiples of $2$ and $3$ are multiples of $6$.

📖 **Not clear yet? Read:** [Lesson 3: Counting without counting twice](./00-learn.md#l3)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A1 solution](./assets/cards/a1-solution.webp)

> **Key idea.** Count those divisible by at least one, with inclusion–exclusion.

**Step 1.** $500+333+200=1033$.

**Step 2.** Pairs: $166+100+66=332$. All three: $33$.

**Step 3.** Union: $1033-332+33=734$.

**✅ Answer.** $266$

**🔍 Does it make sense?** $1000\cdot\tfrac12\cdot\tfrac23\cdot\tfrac45=266.7$. ✓

**🩺 Where students slip.** Rounding the quotients up.

</details>

---

<a id="a2"></a>
### A2 · How many equivalence relations?

![A2 How many equivalence relations?](./assets/cards/a2.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* How many equivalence relations are there on a set with $4$ elements?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A2 how to think](./assets/cards/a2-think.webp)

**1. What is happening?** Four people sit in groups. How many ways to form the groups?

**2. What do the words tell me?**

- "equivalence relations" → partitions

**3. What do I want, and what is my plan?**

- I want: Number of ways to cut the set.
- **My strategy:** Go through the group sizes.

**4. Which idea, and why?** **Classes do not overlap** and cover everything.

📖 **Not clear yet? Read:** [Lesson 5: Sorting into drawers](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A2 solution](./assets/cards/a2-solution.webp)

> **Key idea.** An equivalence relation is the same thing as a way to cut the set into groups.

**Step 1.** Group sizes $4$: $1$ way. $3+1$: $4$. $2+2$: $3$. $2+1+1$: $6$. $1+1+1+1$: $1$.

**✅ Answer.** $15$

**🔍 Does it make sense?** $2+2$: $\dfrac62=3$, since the groups have no names. ✓

**🩺 Where students slip.** Trying to count sets of ordered pairs.

</details>

---

<a id="a3"></a>
### A3 · Onto functions

![A3 Onto functions](./assets/cards/a3.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* How many onto functions are there from a set of $5$ elements to a set of $3$?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A3 how to think](./assets/cards/a3-think.webp)

**1. What is happening?** Five balls go into three boxes, and no box may stay empty.

**2. What do the words tell me?**

- "onto" → no element is missed

**3. What do I want, and what is my plan?**

- I want: The number.
- **My strategy:** All − (one missed) + (two missed).

**4. Which idea, and why?** **Inclusion–exclusion** on the missed elements.

📖 **Not clear yet? Read:** [Lesson 10: One-one, onto, and how many functions](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A3 solution](./assets/cards/a3-solution.webp)

> **Key idea.** All functions, minus those that miss at least one element (inclusion–exclusion).

**Step 1.** All: $3^5=243$. Missing a given one: $2^5=32$, three choices.

**Step 2.** Missing two given ones: $1$, three choices.

**Step 3.** $243-3(32)+3(1)$.

**✅ Answer.** $150$

**🔍 Does it make sense?** Sizes $3,1,1$: $60$; $2,2,1$: $90$; sum $150$. ✓

**🩺 Where students slip.** Stopping at $243-96=147$. Functions that miss two were subtracted twice.

</details>

---

<a id="a4"></a>
### A4 · Base below one

![A4 Base below one](./assets/cards/a4.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the domain of $\sqrt{\log_{0.3}\dfrac{x-1}{x+5}}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A4 how to think](./assets/cards/a4-think.webp)

**1. What is happening?** A root over a logarithm with a base below $1$.

**2. What do the words tell me?**

- root → $\log\ge0$
- base $0.3\lt1$ → the order turns

**3. What do I want, and what is my plan?**

- I want: The domain.
- **My strategy:** Turn it into $0\lt$ fraction $\le1$, solve both parts.

**4. Which idea, and why?** **For base below $1$** the curve falls: $\log\ge0$ for numbers up to $1$.

📖 **Not clear yet? Read:** [Lesson 8: Domain: which inputs are allowed?](./00-learn.md#l8)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A4 solution](./assets/cards/a4-solution.webp)

> **Key idea.** For a base below $1$ the logarithm is **not negative** when the number lies between $0$ and $1$.

**Step 1.** Need $0<\dfrac{x-1}{x+5}\le1$.

**Step 2.** $>0$: $x<-5$ or $x>1$.

**Step 3.** $\le1$: $\dfrac{-6}{x+5}\le0$, so $x>-5$.

**✅ Answer.** $(1,\infty)$

**🔍 Does it make sense?** $x=2$: $\tfrac17$: $\log_{0.3}\tfrac17\gt0$. ✓

**🩺 Where students slip.** Using $\dfrac{x-1}{x+5}\ge1$ as for a base above $1$.

</details>

---

<a id="a5"></a>
### A5 · Fractional parts

![A5 Fractional parts](./assets/cards/a5.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Find the range of $f(x)=\dfrac{x-[x]}{1+x-[x]}$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A5 how to think](./assets/cards/a5-think.webp)

**1. What is happening?** The function sees only the part behind the comma.

**2. What do the words tell me?**

- $x-[x]$ twice → $t=\lbrace x\rbrace$

**3. What do I want, and what is my plan?**

- I want: The range.
- **My strategy:** Write with $t$, see how it runs for $0\le t\lt1$.

**4. Which idea, and why?** **Substitute**, then watch the ends.

📖 **Not clear yet? Read:** [Lesson 7: Four faces to know](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A5 solution](./assets/cards/a5-solution.webp)

> **Key idea.** Only $t=\lbrace x\rbrace $ appears, and $0\le t<1$.

**Step 1.** $f=\dfrac t{1+t}=1-\dfrac1{1+t}$: grows with $t$.

**Step 2.** $t=0$ gives $0$; $t\to1$ gives $\frac12$, not reached.

**✅ Answer.** $\left[0,\tfrac12\right)$

**🔍 Does it make sense?** $t=0.5$: $\tfrac13$, inside. ✓

**🩺 Where students slip.** Closing the interval at $\frac12$.

</details>

---

<a id="a6"></a>
### A6 · A function hidden in an equation

![A6 A function hidden in an equation](./assets/cards/a6.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)+2f\!\left(\dfrac1x\right)=3x$ for all $x\ne0$. Find $f(x)$ and solve $f(x)=f(-x)$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A6 how to think](./assets/cards/a6-think.webp)

**1. What is happening?** One equation ties $f(x)$ and $f\!\left(\frac1x\right)$ together. We need a second one.

**2. What do the words tell me?**

- $x$ and $\frac1x$ → change places

**3. What do I want, and what is my plan?**

- I want: $f$, then the equation.
- **My strategy:** Put $\frac1x$ for $x$; solve two linear equations.

**4. Which idea, and why?** **The rule holds for every $x\ne0$**, also for $\frac1x$.

📖 **Not clear yet? Read:** [Lesson 6: A function is a machine](./00-learn.md#l6)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A6 solution](./assets/cards/a6-solution.webp)

> **Key idea.** Replace $x$ by $\dfrac1x$. You get a second equation with the same two unknowns.

**Step 1.** $f\!\left(\frac1x\right)+2f(x)=\dfrac3x$.

**Step 2.** Eliminate $f\!\left(\frac1x\right)$: $3f(x)=\dfrac6x-3x$.

**Step 3.** $f$ is odd, so $f(x)=f(-x)$ means $f(x)=0$: $x^2=2$.

**✅ Answer.** $f(x)=\dfrac2x-x$; $x=\pm\sqrt2$

**🔍 Does it make sense?** $f(1)=1$: $1+2(1)=3$. ✓

**🩺 Where students slip.** Guessing a linear function.

</details>

---

<a id="a7"></a>
### A7 · Statements about one function

![A7 Statements about one function](./assets/cards/a7.webp)

<details><summary>📝 Question as text</summary>

*(One or more correct)* $f:\mathbb R\to\mathbb R$, $f(x)=x|x|$.<br>(A) $f$ is one-one.<br>(B) $f$ is onto.<br>(C) $f$ is odd.<br>(D) $f(x)\ge0$ for all $x$.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A7 how to think](./assets/cards/a7-think.webp)

**1. What is happening?** A parabola whose left half is folded down.

**2. What do the words tell me?**

- $|x|$ → two pieces

**3. What do I want, and what is my plan?**

- I want: True or false.
- **My strategy:** Write the pieces, draw, test.

**4. Which idea, and why?** **Growing** everywhere: one-one. Reaches all: onto.

📖 **Not clear yet? Read:** [Lesson 10: One-one, onto, and how many functions](./00-learn.md#l10)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A7 solution](./assets/cards/a7-solution.webp)

> **Key idea.** Write it in two pieces: $x^2$ for $x\ge0$ and $-x^2$ for $x<0$.

**Step 1.** Both pieces grow: **(A) true.**

**Step 2.** They cover $[0,\infty)$ and $(-\infty,0)$: **(B) true.**

**Step 3.** $f(-x)=-x|x|$: **(C) true.**

**Step 4.** $f(-1)=-1$: **(D) false.**

**✅ Answer.** A, B, C

**🔍 Does it make sense?** $y=-9$ is reached at $x=-3$. ✓

**🩺 Where students slip.** Treating $x|x|$ as $x^2$.

</details>

---

<a id="a8"></a>
### A8 · Matching: ranges

![A8 Matching: ranges](./assets/cards/a8.webp)

<details><summary>📝 Question as text</summary>

*(Matching)* Match each function with its range ($\lbrace x\rbrace $ is the fractional part).

| Function | Range |
|---|---|
| (P) $\dfrac1{1+x^2}$ | (1) $[0,1)$ |
| (Q) $\dfrac{\lvert x\rvert}x$ | (2) $[0,2]$ |
| (R) $\lbrace x\rbrace $ | (3) $(0,1]$ |
| (S) $\sqrt{4-x^2}$ | (4) $\lbrace -1,1\rbrace $ |

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A8 how to think](./assets/cards/a8-think.webp)

**1. What is happening?** Four functions with small ranges. The ends make the difference.

**2. What do the words tell me?**

- fraction with $x^2$, sign, fractional part, half circle → four types

**3. What do I want, and what is my plan?**

- I want: Pairs.
- **My strategy:** Greatest and smallest value: reached or not?

**4. Which idea, and why?** **Look at the ends.**

📖 **Not clear yet? Read:** [Lesson 9: Range: which outputs really come?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A8 solution](./assets/cards/a8-solution.webp)

> **Key idea.** Which end values are reached?

**Step 1.** P: greatest $1$ at $x=0$, never $0$ → 3. Q: only two values → 4.

**Step 2.** R: $0$ is reached, $1$ is not → 1. S: upper half circle → 2.

**✅ Answer.** P→3, Q→4, R→1, S→2

**🔍 Does it make sense?** Each range is used once. ✓

**🩺 Where students slip.** Mixing up $[0,1)$ and $(0,1]$.

</details>

---

<a id="a9"></a>
### A9 · A hundred times

![A9 A hundred times](./assets/cards/a9.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=\dfrac1{1-x}$. Apply $f$ one hundred times to the number $3$. What do you get?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A9 how to think](./assets/cards/a9-think.webp)

**1. What is happening?** A machine is run a hundred times. After a few runs the old number comes back.

**2. What do the words tell me?**

- "one hundred times" → look for a cycle

**3. What do I want, and what is my plan?**

- I want: The last number.
- **My strategy:** Compute until the start returns. Then the remainder.

**4. Which idea, and why?** **A cycle** makes big numbers small.

📖 **Not clear yet? Read:** [Lesson 11: One after the other, and back again](./00-learn.md#l11)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A9 solution](./assets/cards/a9-solution.webp)

> **Key idea.** Do not calculate a hundred times. Look for a cycle.

**Step 1.** $f(3)=-\frac12$, $f\!\left(-\frac12\right)=\frac23$, $f\!\left(\frac23\right)=3$: a cycle of $3$.

**Step 2.** $100=3\times33+1$.

**✅ Answer.** $-\dfrac12$

**🔍 Does it make sense?** $f\!\left(\tfrac23\right)=\dfrac1{1/3}=3$. ✓

**🩺 Where students slip.** Taking the remainder $1$ as 'back at the start'.

</details>

---

<a id="a10"></a>
### A10 · Integer and fraction in one equation

![A10 Integer and fraction in one equation](./assets/cards/a10.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* Solve $2[x]=x+\lbrace x\rbrace $.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![A10 how to think](./assets/cards/a10-think.webp)

**1. What is happening?** Whole part and fraction stand in one equation.

**2. What do the words tell me?**

- $[x]$ and $\lbrace x\rbrace$ → $x=I+t$

**3. What do I want, and what is my plan?**

- I want: All $x$.
- **My strategy:** Solve for $t$, then use $0\le t\lt1$.

**4. Which idea, and why?** **$I$ is an integer**, $t$ lies in a small interval.

📖 **Not clear yet? Read:** [Lesson 7: Four faces to know](./00-learn.md#l7)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A10 solution](./assets/cards/a10-solution.webp)

> **Key idea.** Write $x=I+t$ with an integer $I$ and $0\le t<1$.

**Step 1.** $2I=I+2t$: $t=\dfrac I2$.

**Step 2.** $0\le I\lt2$: $I=0,1$.

**Step 3.** $x=0$; $x=1+\tfrac12=\tfrac32$.

**✅ Answer.** $x=0$ and $x=\dfrac32$

**🔍 Does it make sense?** $2(1)=\tfrac32+\tfrac12$. ✓

**🩺 Where students slip.** Forgetting the condition $0\le t<1$.

</details>

---

<a id="a11"></a>
### A11 · Pairs that add to one

![A11 Pairs that add to one](./assets/cards/a11.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=\dfrac{4^x}{4^x+2}$. Find $f\!\left(\frac1{97}\right)+f\!\left(\frac2{97}\right)+\dots+f\!\left(\frac{96}{97}\right)$.

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A11 hint](./assets/cards/a11-think.webp)

Look at the first and the last number: $\frac1{97}$ and $\frac{96}{97}$. What is their sum?

📖 **Not clear yet? Read:** [Lesson 12: Mirrors, waves and rules with f](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A11 solution](./assets/cards/a11-solution.webp)

> **Compare with your strategy.** Show $f(x)+f(1-x)=1$, then count the pairs.

> **Key idea.** The numbers $\frac1{97}$ and $\frac{96}{97}$ add to $1$. What is $f(x)+f(1-x)$?

**Step 1.** $f(1-x)=\dfrac{4}{4+2\cdot4^x}=\dfrac2{2+4^x}$.

**Step 2.** $f(x)+f(1-x)=1$. There are $48$ pairs.

**✅ Answer.** $48$

**🔍 Does it make sense?** The mean value is $f\!\left(\tfrac12\right)=\tfrac12$: $96\cdot\tfrac12=48$. ✓

**🩺 Where students slip.** Trying to add the fractions one by one.

</details>

---

<a id="a12"></a>
### A12 · Two disjoint subsets

![A12 Two disjoint subsets](./assets/cards/a12.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $X$ has $5$ elements. How many ordered pairs $(A,B)$ of subsets of $X$ have $A\cap B=\varnothing$?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A12 hint](./assets/cards/a12-think.webp)

Do not look at the sets. Take one element and ask where it may go.

📖 **Not clear yet? Read:** [Lesson 1: A bag of things](./00-learn.md#l1)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A12 solution](./assets/cards/a12-solution.webp)

> **Compare with your strategy.** Three places for each element.

> **Key idea.** Ask each **element** where it can go.

**Step 1.** Three choices for each element: in $A$, in $B$, in neither.

**Step 2.** $3^5$.

**✅ Answer.** $243$

**🔍 Does it make sense?** One element: $(\varnothing,\varnothing)$, $(X,\varnothing)$, $(\varnothing,X)$: $3$. ✓

**🩺 Where students slip.** Counting $2^5\times2^5$ pairs and trying to remove the bad ones.

</details>

---

<a id="a13"></a>
### A13 · Counting special relations

![A13 Counting special relations](./assets/cards/a13.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* On a set of $4$ elements, how many relations are (i) reflexive (ii) symmetric (iii) both?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A13 hint](./assets/cards/a13-think.webp)

Write the $16$ pairs as a $4\times4$ table. Which places are free in each case?

📖 **Not clear yet? Read:** [Lesson 5: Sorting into drawers](./00-learn.md#l5)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A13 solution](./assets/cards/a13-solution.webp)

> **Compare with your strategy.** Diagonal $4$, mirror pairs $6$. Count the free choices.

> **Key idea.** There are $16$ pairs: $4$ on the diagonal and $12$ others, which form $6$ mirror pairs.

**Step 1.** (i) The diagonal is fixed: $2^{12}$ choices.

**Step 2.** (ii) $4$ diagonal pairs free, $6$ mirror pairs free: $2^{10}$.

**Step 3.** (iii) only the $6$ mirror pairs: $2^6$.

**✅ Answer.** $4096$, $1024$, $64$

**🔍 Does it make sense?** $4+2(6)=16$. ✓

**🩺 Where students slip.** Counting $(a,b)$ and $(b,a)$ as two free choices in (ii).

</details>

---

<a id="a14"></a>
### A14 · Every real value

![A14 Every real value](./assets/cards/a14.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* For which $a$ does $\dfrac{ax^2+3x-4}{a+3x-4x^2}$ take **every** real value?

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A14 hint](./assets/cards/a14-think.webp)

For every $y$ there must be a real $x$. What does this say about the discriminant? And what can go wrong if top and bottom share a factor?

📖 **Not clear yet? Read:** [Lesson 9: Range: which outputs really come?](./00-learn.md#l9)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A14 solution](./assets/cards/a14-solution.webp)

> **Compare with your strategy.** $D(y)\ge0$ for **all** $y$: quadratic in $y$ that never goes below zero. Test the ends.

> **Key idea.** Set it equal to $y$. The discriminant must be $\ge0$ for all $y$. Then check the end values of $a$ separately.

**Step 1.** $(a+4y)x^2+3(1-y)x-(4+ay)=0$.

**Step 2.** $D=(9+16a)y^2+(4a^2+46)y+(9+16a)\ge0$ for all $y$.

**Step 3.** So $(4a^2+46)^2\le4(9+16a)^2$ with $9+16a>0$: $1\le a\le7$.

**Step 4.** $a=1$: $x-1$ cancels, one value is lost. $a=7$: $x+1$ cancels.

**✅ Answer.** $1<a<7$

**🔍 Does it make sense?** $a=7$: $7x^2+3x-4=(x+1)(7x-4)$, $7+3x-4x^2=(x+1)(7-4x)$. ✓

**🩺 Where students slip.** Answering $[1,7]$, as many books do. At both ends numerator and denominator share a factor.

</details>

---

<a id="a15"></a>
### A15 · Folding twice

![A15 Folding twice](./assets/cards/a15.webp)

<details><summary>📝 Question as text</summary>

*(Numerical)* $f(x)=|x-1|$. How many solutions has $f(f(x))=\frac12$? The figure shows $y=f(f(x))$. *(See the figure on the card.)*

</details>

<details><summary>🧭 <b>One hint</b> (build the strategy yourself)</summary>

![A15 hint](./assets/cards/a15-think.webp)

Open the **outer** bars first. How many equations do you get, and how many after the inner bars?

📖 **Not clear yet? Read:** [Lesson 12: Mirrors, waves and rules with f](./00-learn.md#l12)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![A15 solution](./assets/cards/a15-solution.webp)

> **Compare with your strategy.** $|u|=\tfrac12$ with $u=|x-1|-1$, then $|x-1|=$ two values.

> **Key idea.** $f(f(x))=\bigl||x-1|-1\bigr|$. Open the outer bars first.

**Step 1.** $|x-1|-1=\pm\frac12$, so $|x-1|=\frac32$ or $\frac12$.

**Step 2.** $x=\frac52,-\frac12,\frac32,\frac12$.

**✅ Answer.** $4$

**🔍 Does it make sense?** The graph has the shape of a W: height $\tfrac12$ cuts it four times. ✓

**🩺 Where students slip.** Opening only one pair of bars: $2$ solutions.

</details>

---

**Next:** [Practice Range →](./03-practice.md) · [IIT-JEE Zone →](./06-iit-jee.md) · [Formula Sheet →](./05-formula-recap.md)
