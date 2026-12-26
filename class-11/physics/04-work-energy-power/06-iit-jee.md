# Work, Energy and Power — IIT-JEE Zone

> **20 questions that were really asked**: 🟦 JEE Main (10) · 🟥 JEE Advanced (10), each with year and paper.
> The questions are told in our own words with the original numbers. The solutions are our own.
> **How to use:** (1) Read the question and try on paper. (2) Stuck? Open **Strategy**: it explains the story, the clue words and the idea, but not the answer. (3) Then open the **Solution** and compare step by step. (4) Read the **Postmortem**, even if you were right. **Print it in colour:** [iit-jee.pdf](./assets/iit-jee.pdf)

★ easy · ★★ medium · ★★★ hard. These stars are our own opinion. The best measure is your own time: write it down.

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Formula Sheet](./05-formula-recap.md) · [⭐ Exam Tips on one page](./07-exam-tips.md)

---

## 📑 Index

**🟦 JEE Main** — [JM1](#jm1) The tired worker · [JM2](#jm2) A ball drops into sand · [JM3](#jm3) Sand on the belt · [JM4](#jm4) One third of the speed is gone · [JM5](#jm5) An engine with steady power · [JM6](#jm6) Where two atoms feel at home · [JM7](#jm7) The force that turns away · [JM8](#jm8) Two joined vessels · [JM9](#jm9) Shot off the post · [JM10](#jm10) A shot for a full circle

**🟥 JEE Advanced** — [JA1](#ja1) One bob wakes the other · [JA2](#ja2) Energy that grows with time · [JA3](#ja3) Once round the corner shape · [JA4](#ja4) Meeting at the top · [JA5](#ja5) The bead on the bent wire · [JA6](#ja6) How far can it be turned aside? · [JA7](#ja7) Down the slide and up again · [JA8](#ja8) The string becomes tight · [JA9](#ja9) The block with the round cut · [JA10](#ja10) A piston hunts a particle

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

## 🔎 Main or Advanced?

![How the two exams ask](./assets/iit-jee/jguide.webp)

![Read the words, write the equations](./assets/iit-jee/jwalls.webp)

<details><summary>📝 Text version (copy / search)</summary>

| | JEE Main | JEE Advanced |
|---|---|---|
| Ideas in one question | one, at most two | two to four, one after the other |
| Typical start | "The ratio is ...", "The value is ..." | a situation: read it like a short story |
| Answer | one of four, or a number | one **or more** correct, a number, a paragraph, matching lists |
| Wrong options | made from one typical slip | every statement is a small question of its own |
| What decides | speed and formulas by heart | reading: what is constant, what is conserved, what is equal to what |
| Your time | 1 to 2 minutes | 3 to 6 minutes |

| The question says | You write |
|---|---|
| changing force | area under the line, or $\int F\thinspace dx$ |
| from rest to rest | work in $=$ work out, no speed needed |
| constant power | $\frac12mv^2=Pt$, then integrate |
| equilibrium, $U$ given | $\frac{dU}{dx}=0$ |
| hits, sticks, goes through | momentum. Energy only if "elastic" |
| full circle, string | $v^2=g\ell$ at the top, $5g\ell$ at the bottom |
| free block, smooth floor | momentum and energy together, centre of mass stays |
| string becomes tight | the part along the string is lost |

Cut the story into pieces: **slide, hit, fly**. Ask for each piece: is energy kept? Is momentum kept?

</details>

---

## 🟦 JEE Main

<a id="jm1"></a>
### JM1 · The tired worker

`JEE Main 2020 · 4 September, Shift 2` · single correct · ★☆☆

![JM1 The tired worker](./assets/iit-jee/jm1.webp)

<details><summary>📝 Question as text</summary>

A person pushes a box with $200$ N over the first $15$ m. Then he gets tired: his force falls **evenly** with the distance and is $100$ N when the box has moved $30$ m in all. The work done by the person is

- **(A)** $5690$ J
- **(B)** $5250$ J
- **(C)** $2780$ J
- **(D)** $3280$ J

**What it tests:** Work is an area.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM1 how to think](./assets/iit-jee/jm1-think.webp)

**1. What is happening?** First the force is steady, then it gets smaller and smaller. In a picture of force against distance we see a rectangle and then a sloping piece.

**2. What do the words tell me?**

- $200$ N over $15$ m → a rectangle
- falls evenly → a straight line: a trapezium, we may use the mean force
- $30$ m in all → the second part is $30-15=15$ m long

**3. What do I want, and what is equal to what?**

- I want: The work of the person.
- **My strategy:** **Work = area under the force line.** Cut the area into two simple pieces and add them.

**4. Which concept, and why?**

- $W=F\cdot s$ for a steady force: For a straight line take the mean of both ends.

📖 **Not clear yet? Read:** [Lesson 3: When the force changes: the area](./00-learn.md#3-when-the-force-changes-the-area)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM1 solution](./assets/iit-jee/jm1-solution.webp)

> **Strategy.** **Work = area under the force line.** Cut the area into two simple pieces and add them.

**Step 1.** Two areas:

$$W=\underbrace{200\cdot15}_{\text{steady part}}+\underbrace{\dfrac{200+100}2\cdot15}_{\text{mean force times way}}$$

**Step 2.** $=3000+2250=5250$ J.

**✅ Answer.** (B) $5250$ J

**🔍 Does it make sense?** With the full force all the way it would be $6000$ J. A little less is right. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $30$ m for the second part. Or subtracting the friction: only the work of the **person** is asked.
- **Remember:** Changing force: draw it, then take the area.

</details>

---

<a id="jm2"></a>
### JM2 · A ball drops into sand

`JEE Main 2026 · 2 April, Shift 2` · single correct · ★☆☆

![JM2 A ball drops into sand](./assets/iit-jee/jm2.webp)

<details><summary>📝 Question as text</summary>

A ball of $2$ kg falls from $10$ m onto sand and stops after going $10$ cm deep into it. The average force of the sand on the ball is ($g=10\ \mathrm{m/s^2}$)

- **(A)** $1980$ N
- **(B)** $2020$ N
- **(C)** $2000$ N
- **(D)** $1000$ N

**What it tests:** Start and end at rest.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM2 how to think](./assets/iit-jee/jm2-think.webp)

**1. What is happening?** The ball falls freely, then the sand brakes it. At the start it is at rest, at the end too. So all the work together is zero.

**2. What do the words tell me?**

- falls, then stops → $K=0$ at the start and at the end
- $10$ cm deep → gravity still pulls on this last piece: the whole fall is $10.1$ m
- average force → take it as steady over $0.1$ m

**3. What do I want, and what is equal to what?**

- I want: The force $F$ of the sand.
- **My strategy:** **Work of gravity over the whole way = work taken away by the sand.** No speed is needed.

**4. Which concept, and why?**

- work of all forces $=\Delta K$: What the forces do together is seen in the speed. Every force counts, also gravity.

📖 **Not clear yet? Read:** [Lesson 2: Work makes speed](./00-learn.md#2-work-makes-speed)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM2 solution](./assets/iit-jee/jm2-solution.webp)

> **Strategy.** **Work of gravity over the whole way = work taken away by the sand.** No speed is needed.

**Step 1.** From rest to rest:

$$\underbrace{20\cdot10.1}_{\text{gravity, whole way}}=\underbrace{F\cdot0.1}_{\text{sand}}$$

**Step 2.** $F=\dfrac{202}{0.1}=2020$ N.

**✅ Answer.** (B) $2020$ N

**🔍 Does it make sense?** The way in the sand is about $100$ times shorter than the fall, so the force is about $100$ times the weight. ✓

**🩺 Postmortem**

- **Where students slip:** Forgetting the last $10$ cm of the fall: this gives $2000$ N, option (C).
- **Remember:** From rest to rest: work in $=$ work out.

</details>

---

<a id="jm3"></a>
### JM3 · Sand on the belt

`JEE Main 2022 · 27 July, Shift 1` · single correct · ★★☆

![JM3 Sand on the belt](./assets/iit-jee/jm3.webp)

<details><summary>📝 Question as text</summary>

Sand falls straight down on a conveyor belt at the rate $0.5$ kg/s. The belt runs with $5$ m/s. Which **extra** power keeps the belt at this speed?

- **(A)** $1.25$ W
- **(B)** $2.5$ W
- **(C)** $6.25$ W
- **(D)** $12.5$ W

**What it tests:** Where does half of the energy go?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM3 how to think](./assets/iit-jee/jm3-think.webp)

**1. What is happening?** The sand comes with no speed along the belt. The belt must pull every grain up to $5$ m/s. Until then the grains slip on the belt.

**2. What do the words tell me?**

- falls straight down → no speed along the belt at first
- $0.5$ kg every second → momentum must be given again and again
- same speed → the motor only replaces what the sand takes

**3. What do I want, and what is equal to what?**

- I want: The power.
- **My strategy:** First the force: **force = momentum given per second.** Then power = force $\times$ speed of the belt.

**4. Which concept, and why?**

- $F=\dfrac{\Delta p}{\Delta t}$: Here: mass per second times speed.
- $P=Fv$: Power of a force on something that moves with $v$.

📖 **Not clear yet? Read:** [Lesson 7: How quickly? Power](./00-learn.md#7-how-quickly-power)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM3 solution](./assets/iit-jee/jm3-solution.webp)

> **Strategy.** First the force: **force = momentum given per second.** Then power = force $\times$ speed of the belt.

**Step 1.** Force:

$$F=\underbrace{0.5\ \mathrm{kg/s}}_{\text{sand per second}}\times\underbrace{5\ \mathrm{m/s}}_{\text{new speed}}=2.5\ \mathrm N$$

**Step 2.** $P=Fv=2.5\times5=12.5$ W.

**✅ Answer.** (D) $12.5$ W

**🔍 Does it make sense?** The sand gets only $\frac12\cdot0.5\cdot25=6.25$ J per second. The other half is heat from slipping. ✓

**🩺 Postmortem**

- **Where students slip:** Using only the kinetic energy: $6.25$ W, option (C). The rubbing also costs energy.
- **Remember:** Mass that is taken along: $P=\dfrac{\Delta m}{\Delta t}v^2$, without $\frac12$.

</details>

---

<a id="jm4"></a>
### JM4 · One third of the speed is gone

`JEE Main 2024 · 27 January, Shift 2` · single correct · ★★☆

![JM4 One third of the speed is gone](./assets/iit-jee/jm4.webp)

<details><summary>📝 Question as text</summary>

A bullet goes into a fixed target. After $4$ cm it has lost **one third** of its speed. It goes $D\times10^{-3}$ m farther before it stops. The resisting force is steady. $D$ is

- **(A)** $23$
- **(B)** $32$
- **(C)** $42$
- **(D)** $52$

**What it tests:** Speed and energy are not the same thing.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM4 how to think](./assets/iit-jee/jm4-think.webp)

**1. What is happening?** The target brakes the bullet with a steady force. On every centimetre it takes the same amount of **energy**, not the same amount of speed.

**2. What do the words tell me?**

- lost one third → $\frac23$ of the speed is left, so $\frac49$ of the energy is left
- first $4$ cm → these took $\frac59$ of the energy
- $10^{-3}$ m → the answer in millimetres

**3. What do I want, and what is equal to what?**

- I want: The rest of the way.
- **My strategy:** **Way is proportional to the energy taken.** So compare the energies of both pieces.

**4. Which concept, and why?**

- work of all forces $=\Delta K$: What the forces do together is seen in the speed. Every force counts, also gravity.

📖 **Not clear yet? Read:** [Lesson 2: Work makes speed](./00-learn.md#2-work-makes-speed)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM4 solution](./assets/iit-jee/jm4-solution.webp)

> **Strategy.** **Way is proportional to the energy taken.** So compare the energies of both pieces.

**Step 1.** Same force, so:

$$\dfrac{d}{4\ \mathrm{cm}}=\dfrac{\underbrace{4/9}_{\text{energy that is left}}}{\underbrace{5/9}_{\text{energy already taken}}}=\dfrac45$$

**Step 2.** $d=3.2$ cm $=32\times10^{-3}$ m.

**✅ Answer.** (B) $32$

**🔍 Does it make sense?** More than half of the energy is gone after $4$ cm, so the rest must be shorter than $4$ cm. ✓

**🩺 Postmortem**

- **Where students slip:** Reading "lost one third" as "one third is left". Then the rest would be only $0.5$ cm.
- **Remember:** Steady force: way $\propto v^2$.

</details>

---

<a id="jm5"></a>
### JM5 · An engine with steady power

`JEE Main 2020 · 5 September, Shift 2` · numerical value · ★★☆

![JM5 An engine with steady power](./assets/iit-jee/jm5.webp)

<details><summary>📝 Question as text</summary>

A body of $2$ kg starts from rest. An engine gives it the constant **power** $1$ J/s. How far (in m) has it moved after $9$ s?

**What it tests:** Constant power is not constant force.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM5 how to think](./assets/iit-jee/jm5-think.webp)

**1. What is happening?** Every second the body gets the same energy. As it gets faster, the same power gives a smaller force. So we may not use the formulas for steady acceleration.

**2. What do the words tell me?**

- constant power → energy after $t$ seconds: $Pt$
- from rest → all of this is kinetic energy
- how far → we need the speed at every moment, then add up the ways

**3. What do I want, and what is equal to what?**

- I want: The way $s$.
- **My strategy:** First **energy $\to$ speed**: $\frac12mv^2=Pt$. Then **speed $\to$ way** by integration.

**4. Which concept, and why?**

- $\frac12mv^2=Pt$: Work $=$ power $\times$ time.
- $s=\displaystyle\int v\thinspace dt$: Because $v$ changes all the time.

📖 **Not clear yet? Read:** [Lesson 7: How quickly? Power](./00-learn.md#7-how-quickly-power)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM5 solution](./assets/iit-jee/jm5-solution.webp)

> **Strategy.** First **energy $\to$ speed**: $\frac12mv^2=Pt$. Then **speed $\to$ way** by integration.

**Step 1.** Speed:

$$\underbrace{\tfrac12\cdot2\cdot v^2}_{\text{moving energy}}=\underbrace{1\cdot t}_{\text{energy from the engine}}\quad\Rightarrow\quad v=\sqrt t$$

**Step 2.** Way: $\ s=\displaystyle\int_0^9\sqrt t\thinspace dt=\dfrac23\cdot9^{3/2}=\dfrac23\cdot27=18$ m.

**✅ Answer.** $18$ m

**🔍 Does it make sense?** The final speed is $3$ m/s. With this speed all the time: $27$ m. Two thirds of it is $18$. ✓

**🩺 Postmortem**

- **Where students slip:** Using $s=\frac12at^2$.
- **Remember:** Constant power from rest: $v\propto t^{1/2}$, $s\propto t^{3/2}$, $s=\frac23v_{end}t$.

</details>

---

<a id="jm6"></a>
### JM6 · Where two atoms feel at home

`JEE Main 2022 · 24 June, Shift 2` · single correct · ★★☆

![JM6 Where two atoms feel at home](./assets/iit-jee/jm6.webp)

<details><summary>📝 Question as text</summary>

The potential energy of two atoms at the distance $r$ is $U=\dfrac A{r^{10}}-\dfrac B{r^5}$, with positive constants $A$, $B$. The equilibrium distance is

- **(A)** $\left(\dfrac AB\right)^{1/5}$
- **(B)** $\left(\dfrac BA\right)^{1/5}$
- **(C)** $\left(\dfrac{2A}B\right)^{1/5}$
- **(D)** $\left(\dfrac B{2A}\right)^{1/5}$

**What it tests:** The bottom of the valley.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM6 how to think](./assets/iit-jee/jm6-think.webp)

**1. What is happening?** When the atoms are very near, they push each other away. Farther out they pull each other. In between there is a distance where nothing pulls or pushes.

**2. What do the words tell me?**

- equilibrium → the force is zero
- $U$ given → the force is the slope of $U$
- powers $10$ and $5$ → after the derivative they become $11$ and $6$

**3. What do I want, and what is equal to what?**

- I want: The distance $r$ with no force.
- **My strategy:** **Force zero = slope of $U$ zero.** Differentiate and set equal to zero.

**4. Which concept, and why?**

- $F=-\dfrac{dU}{dr}$: Flat place in the energy picture: no force.

📖 **Not clear yet? Read:** [Lesson 8: The energy landscape](./00-learn.md#8-the-energy-landscape)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM6 solution](./assets/iit-jee/jm6-solution.webp)

> **Strategy.** **Force zero = slope of $U$ zero.** Differentiate and set equal to zero.

**Step 1.** Slope zero:

$$\underbrace{\dfrac{10A}{r^{11}}}_{\text{push}}=\underbrace{\dfrac{5B}{r^6}}_{\text{pull}}\quad\Rightarrow\quad r^5=\dfrac{2A}B$$

**Step 2.** $r=\left(\dfrac{2A}B\right)^{1/5}$.

**✅ Answer.** (C) $\left(\dfrac{2A}B\right)^{1/5}$

**🔍 Does it make sense?** A stronger push ($A$ larger) moves the atoms farther apart. ✓

**🩺 Postmortem**

- **Where students slip:** Setting $U=0$ instead of its slope: this gives $\left(\frac AB\right)^{1/5}$.
- **Remember:** Zero force: $\frac{dU}{dr}=0$, not $U=0$.

</details>

---

<a id="jm7"></a>
### JM7 · The force that turns away

`JEE Main 2023 · 25 January, Shift 1` · numerical value · ★★☆

![JM7 The force that turns away](./assets/iit-jee/jm7.webp)

<details><summary>📝 Question as text</summary>

A body starts from rest on a smooth plane. A force of $2$ N pulls it. The angle between the force and the horizontal grows with the way $x$: $\theta=kx$. The kinetic energy is $E=\dfrac nk\sin\theta$. Find $n$.

**What it tests:** Only the part along the way does work.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM7 how to think](./assets/iit-jee/jm7-think.webp)

**1. What is happening?** At first the force pulls straight ahead. The farther the body goes, the more the force points upwards, so less and less of it helps.

**2. What do the words tell me?**

- $2$ N → the size stays the same, only the direction changes
- $\theta=kx$ → the angle is different at every place: we must integrate
- from rest, smooth → all the work becomes kinetic energy

**3. What do I want, and what is equal to what?**

- I want: The work up to the place $x$.
- **My strategy:** **Kinetic energy = sum of (part along the way) $\times$ (small way).** The part along the way is $2\cos\theta$.

**4. Which concept, and why?**

- $W=\displaystyle\int F\cos\theta\thinspace dx$: Work of a force that is not steady.

📖 **Not clear yet? Read:** [Lesson 1: What is work?](./00-learn.md#1-what-is-work) · [Lesson 3: When the force changes: the area](./00-learn.md#3-when-the-force-changes-the-area)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM7 solution](./assets/iit-jee/jm7-solution.webp)

> **Strategy.** **Kinetic energy = sum of (part along the way) $\times$ (small way).** The part along the way is $2\cos\theta$.

**Step 1.** Add up:

$$E=\int_0^x\underbrace{2\cos(kx)}_{\text{part along the way}}\thinspace dx=\dfrac2k\sin(kx)=\dfrac2k\sin\theta$$

**Step 2.** Compare with $\dfrac nk\sin\theta$: $n=2$.

**✅ Answer.** $n=2$

**🔍 Does it make sense?** For very small angles $\sin\theta\approx kx$, so $E\approx2x$: just force $\times$ way. ✓

**🩺 Postmortem**

- **Where students slip:** Writing $2x\cos\theta$, as if the angle were steady.
- **Remember:** If something changes along the way, integrate.

</details>

---

<a id="jm8"></a>
### JM8 · Two joined vessels

`JEE Main 2022 · 27 July, Shift 1` · single correct · ★★★

![JM8 Two joined vessels](./assets/iit-jee/jm8.webp)

<details><summary>📝 Question as text</summary>

Two equal vessels with the cross-section $16\ \mathrm{cm^2}$ hold water up to $100$ cm and $150$ cm. They are joined, and the levels become equal. The work done by gravity is ($10^3\ \mathrm{kg/m^3}$, $g=10\ \mathrm{m/s^2}$)

- **(A)** $0.25$ J
- **(B)** $1$ J
- **(C)** $8$ J
- **(D)** $12$ J

**What it tests:** Which piece of water really moves down?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM8 how to think](./assets/iit-jee/jm8-think.webp)

**1. What is happening?** Water flows from the high vessel to the low one until both stand at $125$ cm. We need to look only at the piece that changed its place.

**2. What do the words tell me?**

- equal cross-sections → the new level is in the middle: $125$ cm
- levels become equal → the top $25$ cm of the one vessel are now the top $25$ cm of the other
- work of gravity → weight of the moved piece $\times$ how much lower it is

**3. What do I want, and what is equal to what?**

- I want: The work of gravity.
- **My strategy:** **Forget the water that stays.** Only a slab of $25$ cm moved from the top right to the top left. How far did its middle sink?

**4. Which concept, and why?**

- $W=mgh$: $h$ is the way of the centre of the piece, straight down.

📖 **Not clear yet? Read:** [Lesson 4: Energy that waits: potential energy](./00-learn.md#4-energy-that-waits-potential-energy)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM8 solution](./assets/iit-jee/jm8-solution.webp)

> **Strategy.** **Forget the water that stays.** Only a slab of $25$ cm moved from the top right to the top left. How far did its middle sink?

**Step 1.** Mass of the slab: $\ 10^3\times16\times10^{-4}\times0.25=0.4$ kg.

**Step 2.** Its middle sank from $137.5$ cm to $112.5$ cm:

$$W=\underbrace{0.4\times10}_{\text{weight of the slab}}\times\underbrace{0.25}_{\text{it sank by 25 cm}}=1\ \mathrm J$$

**✅ Answer.** (B) $1$ J

**🔍 Does it make sense?** Formula way: $\frac14\rho gA(h_2-h_1)^2=\frac14\cdot10^3\cdot10\cdot16\times10^{-4}\cdot0.25=1$ J. ✓

**🩺 Postmortem**

- **Where students slip:** Letting the slab sink by $50$ cm, the difference of the levels at the start.
- **Remember:** Joined vessels: move one slab in your mind.

</details>

---

<a id="jm9"></a>
### JM9 · Shot off the post

`JEE Main 2023 · 30 January, Shift 1` · single correct · ★★★

![JM9 Shot off the post](./assets/iit-jee/jm9.webp)

<details><summary>📝 Question as text</summary>

A ball of $200$ g rests on a post of $20$ m. A bullet of $10$ g flies horizontally and hits it in the centre. Then both fly on alone: the ball lands $30$ m from the foot of the post, the bullet $120$ m. The speed of the bullet before the hit was ($g=10\ \mathrm{m/s^2}$)

- **(A)** $120$ m/s
- **(B)** $360$ m/s
- **(C)** $400$ m/s
- **(D)** $60$ m/s

**What it tests:** Two stories: the flight and the hit.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM9 how to think](./assets/iit-jee/jm9-think.webp)

**1. What is happening?** The hit is short. After it, two horizontal throws start at the same height. From the landing places we find the speeds just after the hit.

**2. What do the words tell me?**

- $20$ m high → the falling time, the same for both
- $30$ m and $120$ m → the horizontal speeds after the hit
- hit → momentum is kept, energy is not (the bullet went through)

**3. What do I want, and what is equal to what?**

- I want: The speed $v$ of the bullet before.
- **My strategy:** Go **backwards**: landing places $\to$ speeds after the hit $\to$ momentum $\to$ speed before.

**4. Which concept, and why?**

- momentum before $=$ momentum after: In a short hit the outside forces have no time. The momentum is kept even when energy is lost.
- $h=\frac12gt^2$: Falling time. Horizontal motion does not change it.

📖 **Not clear yet? Read:** [Lesson 10: Crash and stick together](./00-learn.md#10-crash-and-stick-together) · [Lesson 13: Which tool? Force, energy or momentum](./00-learn.md#13-which-tool-force-energy-or-momentum)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM9 solution](./assets/iit-jee/jm9-solution.webp)

> **Strategy.** Go **backwards**: landing places $\to$ speeds after the hit $\to$ momentum $\to$ speed before.

**Step 1.** Falling time: $\ t=\sqrt{\dfrac{2\cdot20}{10}}=2$ s. Speeds: ball $15$ m/s, bullet $60$ m/s.

**Step 2.** Momentum (masses in g):

$$\underbrace{10\cdot v}_{\text{bullet before}}=\underbrace{10\cdot60}_{\text{bullet after}}+\underbrace{200\cdot15}_{\text{ball after}}=3600$$

**Step 3.** $v=360$ m/s.

**✅ Answer.** (B) $360$ m/s

**🔍 Does it make sense?** Energy before: $648$ J, after: $18+22.5=40.5$ J. Most of it became heat: possible. ✓

**🩺 Postmortem**

- **Where students slip:** Setting the kinetic energies equal. Nobody said that the hit is elastic.
- **Remember:** Unknown hit: momentum always, energy only if "elastic" is written.

</details>

---

<a id="jm10"></a>
### JM10 · A shot for a full circle

`JEE Main 2021 · 27 August, Shift 2` · numerical value · ★★★

![JM10 A shot for a full circle](./assets/iit-jee/jm10.webp)

<details><summary>📝 Question as text</summary>

A bullet of $10$ g with the speed $v$ hits the resting bob ($1$ kg) of a pendulum and **bounces back** with $100$ m/s. The string is $0.5$ m long. Find the smallest $v$ (in m/s) so that the bob makes a full circle. ($g=10\ \mathrm{m/s^2}$)

**What it tests:** First the circle, then the hit.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JM10 how to think](./assets/iit-jee/jm10-think.webp)

**1. What is happening?** The bullet gives the bob a kick. The bob must be fast enough to come over the top with a tight string.

**2. What do the words tell me?**

- full circle, string → speed at the lowest point at least $\sqrt{5g\ell}$
- bounces back → the bullet has now the momentum in the other direction: minus sign
- smallest $v$ → the bob just makes it

**3. What do I want, and what is equal to what?**

- I want: $v$ before the hit.
- **My strategy:** Start from the end: **which speed does the bob need?** Then momentum in the hit gives $v$.

**4. Which concept, and why?**

- $v_{bob}=\sqrt{5g\ell}$: At the top gravity alone makes the turn ($v^2=g\ell$); add the energy $2mg\ell$ of the climb.
- momentum before $=$ momentum after: In a short hit the outside forces have no time. The momentum is kept even when energy is lost.

📖 **Not clear yet? Read:** [Lesson 9: The loop: energy and circle together](./00-learn.md#9-the-loop-energy-and-circle-together) · [Lesson 10: Crash and stick together](./00-learn.md#10-crash-and-stick-together)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JM10 solution](./assets/iit-jee/jm10-solution.webp)

> **Strategy.** Start from the end: **which speed does the bob need?** Then momentum in the hit gives $v$.

**Step 1.** Bob: $\ \sqrt{5\cdot10\cdot0.5}=5$ m/s.

**Step 2.** Momentum:

$$\underbrace{0.01\thinspace v}_{\text{bullet before}}=\underbrace{1\cdot5}_{\text{bob after}}-\underbrace{0.01\cdot100}_{\text{bullet, going back}}=4$$

**Step 3.** $v=400$ m/s.

**✅ Answer.** $400$ m/s

**🔍 Does it make sense?** If the bullet stopped in the hit, it would need $500$ m/s. Bouncing back gives a stronger kick. ✓

**🩺 Postmortem**

- **Where students slip:** Adding the momentum of the bullet with a plus sign: $600$ m/s.
- **Remember:** String: $\sqrt{5g\ell}$ at the bottom. Light rod: $\sqrt{4g\ell}$.

</details>

---

## 🟥 JEE Advanced

<a id="ja1"></a>
### JA1 · One bob wakes the other

`JEE Advanced 2013 · Paper 1` · integer answer · ★☆☆

![JA1 One bob wakes the other](./assets/iit-jee/ja1.webp)

<details><summary>📝 Question as text</summary>

A bob of mass $m$ on a string $\ell_1$ gets just enough speed for a full circle. At its **highest** point it hits elastically a second bob of the same mass, at rest on a string $\ell_2$. After the hit the second bob has just enough speed for its own full circle. Find $\dfrac{\ell_1}{\ell_2}$.

**What it tests:** Highest point of the one, lowest point of the other.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA1 how to think](./assets/iit-jee/ja1-think.webp)

**1. What is happening?** The first bob comes to its top as slowly as possible. There it hands over its whole speed to the second bob, which starts its circle from its lowest point.

**2. What do the words tell me?**

- just enough, highest point → $v^2=g\ell_1$ there
- elastically, equal masses → they swap velocities
- second bob starts at its lowest point → needs $v^2=5g\ell_2$

**3. What do I want, and what is equal to what?**

- I want: $\ell_1:\ell_2$.
- **My strategy:** **Speed of bob 1 at the top = speed of bob 2 at the bottom.**

**4. Which concept, and why?**

- top: $v^2=g\ell$, bottom: $v^2=5g\ell$: Smallest speeds for a full circle on a string.

📖 **Not clear yet? Read:** [Lesson 9: The loop: energy and circle together](./00-learn.md#9-the-loop-energy-and-circle-together) · [Lesson 11: Bounce: ride with the centre of mass](./00-learn.md#11-bounce-ride-with-the-centre-of-mass)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA1 solution](./assets/iit-jee/ja1-solution.webp)

> **Strategy.** **Speed of bob 1 at the top = speed of bob 2 at the bottom.**

**Step 1.** The swap:

$$\underbrace{g\ell_1}_{\text{bob 1 at its top}}=\underbrace{5g\ell_2}_{\text{bob 2 at its bottom}}$$

**Step 2.** $\dfrac{\ell_1}{\ell_2}=5$.

**✅ Answer.** $5$

**🔍 Does it make sense?** The slow speed at the top is enough only for a much smaller circle. ✓

**🩺 Postmortem**

- **Where students slip:** Using $\sqrt{5g\ell_1}$ also for the first bob. The hit is at the **top**.
- **Remember:** Equal masses, elastic, head-on: the velocities are swapped.

</details>

---

<a id="ja2"></a>
### JA2 · Energy that grows with time

`JEE Advanced 2018 · Paper 2` · one or more correct · ★★☆

![JA2 Energy that grows with time](./assets/iit-jee/ja2.webp)

<details><summary>📝 Question as text</summary>

A particle of mass $m$ rests at the origin. A force makes it move along the $x$ axis. Its kinetic energy changes with time as $\dfrac{dK}{dt}=\gamma t$, with a positive constant $\gamma$. Which are correct?

- **(A)** The force on the particle is constant.
- **(B)** The speed is proportional to time.
- **(C)** The distance from the origin grows linearly with time.
- **(D)** The force is conservative.

**What it tests:** From energy to speed to force.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA2 how to think](./assets/iit-jee/ja2-think.webp)

**1. What is happening?** The energy does not grow evenly: each second brings more than the second before. What does this say about the speed?

**2. What do the words tell me?**

- $\frac{dK}{dt}=\gamma t$ → this is the power, it grows with $t$
- rests at the start → $K=0$ at $t=0$
- along the $x$ axis → motion on a line

**3. What do I want, and what is equal to what?**

- I want: Speed, way and force as functions of time.
- **My strategy:** **Energy $\to$ speed $\to$ acceleration $\to$ force**, one after the other.

**4. Which concept, and why?**

- $K=\frac12mv^2$: So $v\propto\sqrt K$.

📖 **Not clear yet? Read:** [Lesson 2: Work makes speed](./00-learn.md#2-work-makes-speed) · [Lesson 7: How quickly? Power](./00-learn.md#7-how-quickly-power) · [Lesson 8: The energy landscape](./00-learn.md#8-the-energy-landscape)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA2 solution](./assets/iit-jee/ja2-solution.webp)

> **Strategy.** **Energy $\to$ speed $\to$ acceleration $\to$ force**, one after the other.

**Step 1.** Energy:

$$K=\int\gamma t\thinspace dt=\underbrace{\tfrac12\gamma t^2}_{\text{grows like t squared}}=\underbrace{\tfrac12mv^2}_{\text{so v grows like t}}$$

**Step 2.** $v=t\sqrt{\dfrac\gamma m}$: proportional to time. **(B) true.**

**Step 3.** Speed grows evenly, so acceleration and force are constant: $F=\sqrt{\gamma m}$. **(A) true.**

**Step 4.** Way $\propto t^2$, not $\propto t$. **(C) false.**

**Step 5.** A constant force has a potential energy ($-Fx$), so it is conservative. **(D) true.**

**✅ Answer.** (A), (B), (D)

**🔍 Does it make sense?** A stone in free fall behaves just like this: $K=\frac12mg^2t^2$. ✓

**🩺 Postmortem**

- **Where students slip:** Thinking that growing power means growing force. $P=Fv$: here only $v$ grows.
- **Remember:** $K\propto t^2$ means constant force.

</details>

---

<a id="ja3"></a>
### JA3 · Once round the corner shape

`JEE Advanced 2019 · Paper 1` · numerical value · ★★☆

![JA3 Once round the corner shape](./assets/iit-jee/ja3.webp)

<details><summary>📝 Question as text</summary>

A particle is moved once round the path $A\to B\to C\to D\to E\to F\to A$ in the picture. The force is $\vec F=(\alpha y\thinspace \hat i+2\alpha x\thinspace \hat j)$ N with $\alpha=-1$ N/m ($x$, $y$ in m). Find the work of this force (in J).

**What it tests:** On each piece only one part of the force works.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA3 how to think](./assets/iit-jee/ja3-think.webp)

**1. What is happening?** The path has only horizontal and vertical pieces. On a horizontal piece only the $x$ part of the force works, on a vertical piece only the $y$ part.

**2. What do the words tell me?**

- horizontal piece → $y$ is fixed: $W=\alpha y\thinspace \Delta x$
- vertical piece → $x$ is fixed: $W=2\alpha x\thinspace \Delta y$
- back to $A$ → if the work is not zero, the force is not conservative

**3. What do I want, and what is equal to what?**

- I want: The sum of six works.
- **My strategy:** **On every piece the working part of the force is constant.** So multiply six times and add. Mind the signs of $\Delta x$ and $\Delta y$.

**4. Which concept, and why?**

- $W=F_x\thinspace \Delta x+F_y\thinspace \Delta y$: Only the part along the way counts.

📖 **Not clear yet? Read:** [Lesson 1: What is work?](./00-learn.md#1-what-is-work) · [Lesson 4: Energy that waits: potential energy](./00-learn.md#4-energy-that-waits-potential-energy)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA3 solution](./assets/iit-jee/ja3-solution.webp)

> **Strategy.** **On every piece the working part of the force is constant.** So multiply six times and add. Mind the signs of $\Delta x$ and $\Delta y$.

**Step 1.** $AB$ ($y=1$, $\Delta x=+1$): $\alpha$. $\quad BC$ ($x=1$, $\Delta y=-\frac12$): $-\alpha$.

**Step 2.** $CD$ ($y=\frac12$, $\Delta x=-\frac12$): $-\frac\alpha4$. $\quad DE$ ($x=\frac12$, $\Delta y=-\frac12$): $-\frac\alpha2$.

**Step 3.** $EF$ ($y=0$) and $FA$ ($x=0$): zero.

**Step 4.** Sum:

$$W=\underbrace{\alpha-\alpha}_{\text{AB, BC}}-\underbrace{\left(\tfrac\alpha4+\tfrac\alpha2\right)}_{\text{CD, DE}}=-\tfrac34\alpha=0.75$$

**✅ Answer.** $0.75$ J

**🔍 Does it make sense?** The size is the enclosed area, $\frac34\ \mathrm{m^2}$, times $1$ N/m. ✓

**🩺 Postmortem**

- **Where students slip:** Saying "back at the start, so zero". This is true only for conservative forces.
- **Remember:** Closed path and work not zero: the force has no potential energy.

</details>

---

<a id="ja4"></a>
### JA4 · Meeting at the top

`JEE Advanced 2013 · Paper 1` · single correct · ★★☆

![JA4 Meeting at the top](./assets/iit-jee/ja4.webp)

<details><summary>📝 Question as text</summary>

A particle is thrown with the speed $u_0$ at the angle $\alpha$ to the horizontal. At its highest point it hits a second, identical particle that was thrown **straight up** from the ground with the same speed $u_0$. They stick together. Just after the hit they move at an angle to the horizontal of

- **(A)** $\dfrac\pi4$
- **(B)** $\dfrac\pi4+\alpha$
- **(C)** $\dfrac\pi4-\dfrac\alpha2$
- **(D)** $\dfrac\pi2$

**What it tests:** One flies level, the other flies up.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA4 how to think](./assets/iit-jee/ja4-think.webp)

**1. What is happening?** At its highest point the first particle flies exactly horizontally. The second one still flies straight up. They stick and fly on somewhere in between.

**2. What do the words tell me?**

- highest point → only the horizontal speed $u_0\cos\alpha$ is left
- straight up with $u_0$ → at this height it is slower. Energy tells how much
- stick together → momentum is kept in both directions

**3. What do I want, and what is equal to what?**

- I want: The direction just after the hit.
- **My strategy:** Find both speeds just before the hit. **Equal masses: the direction depends only on (up speed) : (level speed).**

**4. Which concept, and why?**

- $v^2=u_0^2-2gH$: Speed of the second particle at the height $H$.
- $H=\dfrac{u_0^2\sin^2\alpha}{2g}$: Highest point of the first.

📖 **Not clear yet? Read:** [Lesson 5: Energy only changes its clothes](./00-learn.md#5-energy-only-changes-its-clothes) · [Lesson 10: Crash and stick together](./00-learn.md#10-crash-and-stick-together)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA4 solution](./assets/iit-jee/ja4-solution.webp)

> **Strategy.** Find both speeds just before the hit. **Equal masses: the direction depends only on (up speed) : (level speed).**

**Step 1.** Second particle at the height $H$:

$$v^2=\underbrace{u_0^2}_{\text{at the start}}-\underbrace{u_0^2\sin^2\alpha}_{\text{lost by climbing}}=u_0^2\cos^2\alpha$$

**Step 2.** So it has the speed $u_0\cos\alpha$, the same as the first particle.

**Step 3.** $\tan\varphi=\dfrac{m\thinspace u_0\cos\alpha}{m\thinspace u_0\cos\alpha}=1$, so $\varphi=\dfrac\pi4$.

**✅ Answer.** (A) $\dfrac\pi4$

**🔍 Does it make sense?** Both have the same energy at the start and the same height now, so the same speed. ✓

**🩺 Postmortem**

- **Where students slip:** Using $u_0$ for the speed of the second one at the hit. It has already climbed.
- **Remember:** Same start speed and same height give the same speed, whatever the path.

</details>

---

<a id="ja5"></a>
### JA5 · The bead on the bent wire

`JEE Advanced 2014 · Paper 2` · single correct · ★★☆

![JA5 The bead on the bent wire](./assets/iit-jee/ja5.webp)

<details><summary>📝 Question as text</summary>

A smooth wire is bent to a quarter circle and stands upright. A bead with a hole slides on it from near the top $A$ down to the ground $B$. The force of the **bead on the wire** is

- **(A)** always outwards
- **(B)** always inwards
- **(C)** first outwards, then inwards
- **(D)** first inwards, then outwards

**What it tests:** When does the push change its side?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA5 how to think](./assets/iit-jee/ja5-think.webp)

**1. What is happening?** At the top the bead sits heavily on the wire. The faster it gets, the more it wants to fly off outwards. Then the wire must hold it from the other side.

**2. What do the words tell me?**

- hole in the bead → the wire can push the bead outwards **or** inwards
- smooth → energy is kept: the speed follows from the height
- bead on the wire → opposite to the force of the wire on the bead

**3. What do I want, and what is equal to what?**

- I want: The direction of the force at the start and later.
- **My strategy:** Write Newton along the radius. **Needed force to the centre $=$ (gravity part to the centre) $-N$**, with $N$ = push of the wire outwards. Then watch the sign of $N$.

**4. Which concept, and why?**

- $\dfrac{mv^2}R=mg\cos\theta-N$: $\theta$ is the angle from the vertical. $N$ is the push of the wire on the bead, outwards.
- $v^2=2gR(1-\cos\theta)$: Energy from the top.

📖 **Not clear yet? Read:** [Lesson 9: The loop: energy and circle together](./00-learn.md#9-the-loop-energy-and-circle-together)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA5 solution](./assets/iit-jee/ja5-solution.webp)

> **Strategy.** Write Newton along the radius. **Needed force to the centre $=$ (gravity part to the centre) $-N$**, with $N$ = push of the wire outwards. Then watch the sign of $N$.

**Step 1.** Push of the wire:

$$N=\underbrace{mg\cos\theta}_{\text{weight part}}-\underbrace{2mg(1-\cos\theta)}_{\text{needed for the circle}}=mg(3\cos\theta-2)$$

**Step 2.** Start ($\theta\approx0$): $N\gt0$. The wire pushes outwards, so the bead pushes the wire **inwards**.

**Step 3.** After $\cos\theta=\frac23$: $N\lt0$. Then the bead pushes the wire **outwards**.

**✅ Answer.** (D) first inwards, then outwards

**🔍 Does it make sense?** $\cos\theta=\frac23$ is the place where a body leaves a smooth ball. A bead cannot leave, so the force changes its side. ✓

**🩺 Postmortem**

- **Where students slip:** Giving the force of the wire on the bead. The question asks for the opposite one.
- **Remember:** Leaving point on a smooth ball: $\cos\theta=\frac23$.

</details>

---

<a id="ja6"></a>
### JA6 · How far can it be turned aside?

`JEE Advanced 2025 · Paper 1` · single correct · ★★☆

![JA6 How far can it be turned aside?](./assets/iit-jee/ja6.webp)

<details><summary>📝 Question as text</summary>

A particle of mass $2m$ hits a particle of mass $m$ at rest. The collision is perfectly elastic. By which largest angle can the **heavy** particle be turned aside?

- **(A)** $\pi$
- **(B)** $\tan^{-1}\frac12$
- **(C)** $\dfrac\pi3$
- **(D)** $\dfrac\pi6$

**What it tests:** Ride with the centre of mass.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA6 how to think](./assets/iit-jee/ja6-think.webp)

**1. What is happening?** A heavy ball hits a light one. The light one can never throw the heavy one back. It can only push it a little to the side.

**2. What do the words tell me?**

- elastic → seen from the centre of mass, each speed stays the same and only turns
- $2m$ on $m$ → the centre of mass has $\frac23$ of the speed
- largest angle → a tangent to a circle

**3. What do I want, and what is equal to what?**

- I want: The largest angle $\theta$.
- **My strategy:** New velocity of the heavy one = **velocity of the centre of mass + an arrow of fixed length in any direction.** The end points form a circle. The largest angle is the tangent.

**4. Which concept, and why?**

- $v_{cm}=\frac23v$: $\frac{2m\thinspace v}{3m}$.
- speed of the heavy one seen from there: $v-\frac23v=\frac13v$: It stays this long, only its direction changes.

📖 **Not clear yet? Read:** [Lesson 11: Bounce: ride with the centre of mass](./00-learn.md#11-bounce-ride-with-the-centre-of-mass)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA6 solution](./assets/iit-jee/ja6-solution.webp)

> **Strategy.** New velocity of the heavy one = **velocity of the centre of mass + an arrow of fixed length in any direction.** The end points form a circle. The largest angle is the tangent.

**Step 1.** Tangent from the start point to the circle:

$$\sin\theta=\dfrac{\underbrace{v/3}_{\text{radius of the circle}}}{\underbrace{2v/3}_{\text{distance to its centre}}}=\dfrac12$$

**Step 2.** $\theta=30^\circ=\dfrac\pi6$.

**✅ Answer.** (D) $\dfrac\pi6$

**🔍 Does it make sense?** For equal masses the same formula gives $\sin\theta=1$, $90^\circ$. The heavier the ball, the smaller the angle. ✓

**🩺 Postmortem**

- **Where students slip:** Trying to solve momentum and energy with two unknown angles. The circle does it in one line.
- **Remember:** Heavy on light: $\sin\theta_{max}=\dfrac{m_{light}}{m_{heavy}}$.

</details>

---

<a id="ja7"></a>
### JA7 · Down the slide and up again

`JEE Advanced 2023 · Paper 1` · one or more correct · ★★☆

![JA7 Down the slide and up again](./assets/iit-jee/ja7.webp)

<details><summary>📝 Question as text</summary>

A smooth slide stands on a terrace $3h$ above the ground. Its lower end is horizontal. A ball is released on it at the height $h$ above the terrace. It leaves with $\vec u_0=u_0\hat x$, falls to the ground at the distance $d$ under the angle $\theta$ to the horizontal, bounces with $\vec v$ and rises to the height $h_1$. The coefficient of restitution is $\frac1{\sqrt3}$. Which are correct? ($\hat z$ points up)

- **(A)** $\vec u_0=\sqrt{2gh}\thinspace \hat x$
- **(B)** $\vec v=\sqrt{2gh}\thinspace (\hat x-\hat z)$
- **(C)** $\theta=60^\circ$
- **(D)** $\dfrac d{h_1}=2\sqrt3$

**What it tests:** A chain: energy, throw, bounce.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA7 how to think](./assets/iit-jee/ja7-think.webp)

**1. What is happening?** The ball slides, flies and bounces. For each piece there is one simple tool. We walk through them in order.

**2. What do the words tell me?**

- smooth slide, height $h$ → energy gives $u_0$
- lower end horizontal → a horizontal throw from $3h$
- coefficient of restitution → only the speed **at right angles** to the ground gets the factor $\frac1{\sqrt3}$
- $\hat z$ up → after the bounce the $z$ part is positive

**3. What do I want, and what is equal to what?**

- I want: $u_0$, $\vec v$, $\theta$ and $\dfrac d{h_1}$.
- **My strategy:** Measure all speeds in units of $w=\sqrt{2gh}$. **The horizontal part never changes. The vertical part: fall, then bounce.**

**4. Which concept, and why?**

- $v_z^2=2g\cdot$ height: Falling from $3h$: $v_z=\sqrt{6gh}=\sqrt3\thinspace w$.
- bounce: $v_z\to e\thinspace v_z$: And $h_1=\dfrac{v_z^2}{2g}$.

📖 **Not clear yet? Read:** [Lesson 5: Energy only changes its clothes](./00-learn.md#5-energy-only-changes-its-clothes) · [Lesson 13: Which tool? Force, energy or momentum](./00-learn.md#13-which-tool-force-energy-or-momentum)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA7 solution](./assets/iit-jee/ja7-solution.webp)

> **Strategy.** Measure all speeds in units of $w=\sqrt{2gh}$. **The horizontal part never changes. The vertical part: fall, then bounce.**

**Step 1.** Slide: $u_0=\sqrt{2gh}=w$. **(A) true.**

**Step 2.** Landing:

$$\tan\theta=\dfrac{\underbrace{\sqrt3\thinspace w}_{\text{down}}}{\underbrace{w}_{\text{forward}}}=\sqrt3\quad\Rightarrow\quad\theta=60^\circ$$

**(C) true.**

**Step 3.** After the bounce: up $\frac1{\sqrt3}\cdot\sqrt3w=w$, forward $w$. So $\vec v=w(\hat x+\hat z)$. **(B) false.**

**Step 4.** $h_1=\frac{w^2}{2g}=h$. Flight time $\sqrt{\frac{6h}g}$, so $d=\sqrt{2gh}\sqrt{\frac{6h}g}=2\sqrt3\thinspace h$. **(D) true.**

**✅ Answer.** (A), (C), (D)

**🔍 Does it make sense?** It fell from $3h$; with $e^2=\frac13$ it comes back to $\frac13\cdot3h=h$. ✓

**🩺 Postmortem**

- **Where students slip:** Multiplying the horizontal speed by $e$ too. Smooth ground does not touch it.
- **Remember:** Bounce: height $\to e^2\times$ height.

</details>

---

<a id="ja8"></a>
### JA8 · The string becomes tight

`JEE Advanced 2021 · Paper 2 (question stem)` · stem, two questions · ★★★

![JA8 The string becomes tight](./assets/iit-jee/ja8.webp)

<details><summary>📝 Question as text</summary>

A bob of $0.1$ kg lies on a smooth floor straight below the point $O$, which is $H=0.9$ m above the floor. The string from $O$ to the bob is $L=1.0$ m long. The bob gets the horizontal impulse $0.2$ kg m/s and slides until the string becomes tight. Then it lifts off. **(i)** Find the angular momentum $J$ about $O$ just before the lift-off. **(ii)** Find the kinetic energy $K$ just after it.

**What it tests:** What does a jerk of the string take away?

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA8 how to think](./assets/iit-jee/ja8-think.webp)

**1. What is happening?** The string is longer than the height, so the bob first slides freely. Then the string is suddenly tight. It cannot get longer, so it stops the part of the velocity along the string.

**2. What do the words tell me?**

- impulse $0.2$ → speed $\frac{0.2}{0.1}=2$ m/s
- smooth floor → it slides with steady speed
- string becomes tight → a jerk along the string. It has no torque about $O$
- just after → only the speed at right angles to the string is left

**3. What do I want, and what is equal to what?**

- I want: (i) $J$, (ii) $K$.
- **My strategy:** The jerk points to $O$, so **the angular momentum about $O$ is kept.** The energy is not kept.

**4. Which concept, and why?**

- $J=mv\times$ distance of the line of motion from $O$: The line is the floor, its distance is $H$.
- $J=mv'L$ after the jerk: Now the bob moves at right angles to the string.

📖 **Not clear yet? Read:** [Lesson 13: Which tool? Force, energy or momentum](./00-learn.md#13-which-tool-force-energy-or-momentum) · [Rotation, Lesson 12: The thing that stays: angular momentum](../05-rotational-motion/00-learn.md#12-the-thing-that-stays-angular-momentum)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA8 solution](./assets/iit-jee/ja8-solution.webp)

> **Strategy.** The jerk points to $O$, so **the angular momentum about $O$ is kept.** The energy is not kept.

**Step 1.** (i) Just before:

$$J=\underbrace{0.1\cdot2}_{\text{momentum}}\times\underbrace{0.9}_{\text{height of O}}=0.18\ \mathrm{kg\thinspace m^2/s}$$

**Step 2.** (ii) Kept in the jerk: $0.1\cdot v'\cdot1.0=0.18$, so $v'=1.8$ m/s.

**Step 3.** $K=\frac12\cdot0.1\cdot1.8^2=0.162\approx0.16$ J.

**✅ Answer.** (i) $0.18$; (ii) $0.16$

**🔍 Does it make sense?** Before the jerk the energy was $0.20$ J. A part was lost in the jerk. ✓

**🩺 Postmortem**

- **Where students slip:** Keeping the energy when a string becomes tight. Jerks cost energy.
- **Remember:** Jerk of a string: cut the part along the string, keep the part at right angles.

</details>

---

<a id="ja9"></a>
### JA9 · The block with the round cut

`JEE Advanced 2017 · Paper 1` · one or more correct · ★★★

![JA9 The block with the round cut](./assets/iit-jee/ja9.webp)

<details><summary>📝 Question as text</summary>

A block of mass $M$ with a smooth quarter-circle cut (radius $R$) stands free on a smooth table, its right edge at $x=0$. A point mass $m$ is released from the top of the cut, slides down and leaves the block at the right edge. At this moment its position is $x$ and its speed $v$. Which are correct?

- **(A)** The block has moved by $-\dfrac{mR}{M+m}$.
- **(B)** $v=\sqrt{\dfrac{2gR}{1+\frac mM}}$
- **(C)** $x=-\sqrt2\thinspace \dfrac{mR}{M+m}$
- **(D)** The velocity of the block is $-\dfrac mM\sqrt{2gR}$.

**What it tests:** Both move, but one point does not.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA9 how to think](./assets/iit-jee/ja9-think.webp)

**1. What is happening?** The mass slides down to the right and pushes the block to the left. Nobody pushes the system sideways from outside.

**2. What do the words tell me?**

- smooth table → no outside force sideways: momentum stays zero, the centre of mass stays in its place
- leaves at the right edge → the mass went $R$ to the right **relative to the block**
- smooth cut → energy is kept, shared by both

**3. What do I want, and what is equal to what?**

- I want: The way of the block, the position and the speeds.
- **My strategy:** Two tools: **centre of mass stays** gives the ways. **Momentum and energy** give the speeds.

**4. Which concept, and why?**

- $m\thinspace x_m+M\thinspace x_M=0$: Ways of both in the horizontal direction.
- $mv=MV$ and $mgR=\frac12mv^2+\frac12MV^2$: At the lowest point both move horizontally.

📖 **Not clear yet? Read:** [Lesson 13: Which tool? Force, energy or momentum](./00-learn.md#13-which-tool-force-energy-or-momentum) · [Rotation, Lesson 2: Only outside forces can move it](../05-rotational-motion/00-learn.md#2-only-outside-forces-can-move-it)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA9 solution](./assets/iit-jee/ja9-solution.webp)

> **Strategy.** Two tools: **centre of mass stays** gives the ways. **Momentum and energy** give the speeds.

**Step 1.** Ways, with $X$ for the block to the left:

$$\underbrace{m(R-X)}_{\text{mass, to the right}}=\underbrace{MX}_{\text{block, to the left}}\quad\Rightarrow\quad X=\dfrac{mR}{M+m}$$

**(A) true.**

**Step 2.** The mass leaves at the right edge, which is now at $x=-\dfrac{mR}{M+m}$, without $\sqrt2$. **(C) false.**

**Step 3.** Energy with $V=\frac mMv$: $\ mgR=\frac12mv^2\left(1+\frac mM\right)$, so $v=\sqrt{\dfrac{2gR}{1+\frac mM}}$. **(B) true.**

**Step 4.** Block: $V=\frac mMv$ to the left, with this smaller $v$. **(D) false.**

**✅ Answer.** (A), (B)

**🔍 Does it make sense?** Very heavy block: $X=0$ and $v=\sqrt{2gR}$, like a fixed slide. ✓

**🩺 Postmortem**

- **Where students slip:** Taking $v=\sqrt{2gR}$. The block takes a part of the energy.
- **Remember:** Free block: always write momentum **and** energy.

</details>

---

<a id="ja10"></a>
### JA10 · A piston hunts a particle

`JEE Advanced 2019 · Paper 2` · one or more correct · ★★★

![JA10 A piston hunts a particle](./assets/iit-jee/ja10.webp)

<details><summary>📝 Question as text</summary>

A particle of mass $m$ flies to and fro in a smooth tube, elastically, between a fixed wall and a heavy piston. At the piston distance $L_0$ its speed is $v_0$. The piston is pushed inwards **very slowly** with the speed $V$. Which are correct?

- **(A)** The particle hits the piston $\dfrac vL$ times per second.
- **(B)** After each hit on the piston its speed is $2V$ larger.
- **(C)** Its kinetic energy is $4$ times as large when the piston has moved from $L_0$ to $\frac12L_0$.
- **(D)** When the piston moves in by $dL$, the speed grows by $2v\thinspace \dfrac{dL}L$.

**What it tests:** Many small gains.

</details>

<details><summary>🧭 <b>Strategy: how to think</b> (open this first, the answer is not inside)</summary>

![JA10 how to think](./assets/iit-jee/ja10-think.webp)

**1. What is happening?** Each time the particle hits the approaching piston, it comes back a little faster. The way gets shorter too, so it hits more and more often.

**2. What do the words tell me?**

- heavy piston, elastic → seen from the piston the particle comes back with the same speed
- very slowly → $V$ is tiny against $v$: many hits before $L$ changes noticeably
- to and fro → one round is $2L$ long

**3. What do I want, and what is equal to what?**

- I want: Gain per hit, hits per second, the energy at $\frac{L_0}2$.
- **My strategy:** **Gain per second = gain per hit $\times$ hits per second.** Then connect the small change $dv$ with the small change $dL$.

**4. Which concept, and why?**

- approaching a moving wall: $v\to v+2V$: Comes with $v+V$ seen from the piston, goes back with $v+V$. For us: $v+2V$.
- hits per second: $\dfrac v{2L}$: Out **and** back.

📖 **Not clear yet? Read:** [Lesson 11: Bounce: ride with the centre of mass](./00-learn.md#11-bounce-ride-with-the-centre-of-mass) · [Lesson 3: When the force changes: the area](./00-learn.md#3-when-the-force-changes-the-area)

</details>

<details><summary>✅ <b>Solution</b> (try it first)</summary>

![JA10 solution](./assets/iit-jee/ja10-solution.webp)

> **Strategy.** **Gain per second = gain per hit $\times$ hits per second.** Then connect the small change $dv$ with the small change $dL$.

**Step 1.** Hits per second $\frac v{2L}$, not $\frac vL$. **(A) false.** Gain per hit $2V$. **(B) true.**

**Step 2.** In the short time $dt$:

$$dv=\underbrace{2V}_{\text{gain per hit}}\cdot\underbrace{\dfrac v{2L}}_{\text{hits per second}}dt=v\thinspace \dfrac{V\thinspace dt}L=v\thinspace \dfrac{dL}L$$

**Step 3.** So the gain is $v\frac{dL}L$, without the $2$. **(D) false.**

**Step 4.** This means $v\cdot L$ stays constant. Half the length: twice the speed, four times the energy. **(C) true.**

**✅ Answer.** (B), (C)

**🔍 Does it make sense?** The same happens to a gas that is pressed quickly: it gets hot. The piston does work. ✓

**🩺 Postmortem**

- **Where students slip:** Counting one hit per length $L$.
- **Remember:** Slow piston: $vL=$ constant in one dimension.

</details>

---

## 📚 Where the questions come from

- **JEE Main:** chapters Work Energy and Power, and Collision, papers 2020 to 2026. Year and shift stand at each question. Our solutions were compared with the final answer keys of the NTA as printed in a chapter-wise collection.
- **JEE Advanced:** 2013 Paper 1, 2014 Paper 2, 2017 Paper 1, 2018 Paper 2, 2019 Paper 1 and 2, 2021 Paper 2, 2023 Paper 1, 2025 Paper 1. The official papers are at [jeeadv.ac.in](https://jeeadv.ac.in) (Archive).
- **How they were checked:** every question was solved here, and the numbers were recalculated with a small program. JA6 also agrees with the official key of 2025. For the years before 2025 the official papers print no answers; there we rely on our own calculation. The questions of 2013 to 2019 are retold from public collections, not from the paper itself, so the order of the options can differ.

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **How to use this section.** Paste your own problems here (from coaching sheets, PYQs, test
> series). I'll add a full **🧭 Strategy + step-by-step solution** in the same style, and tag each
> with its difficulty and sub-topic (work / energy / power / collisions).

> [!NOTE]
> _No questions added yet._ Drop a problem in `notes/my-pages/` (photo) or paste the text, and it will
> be solved and logged here with the date.

---

**Back:** [Solved Numericals](./02-solved-numericals.md) · **Next:** [Formula Sheet →](./05-formula-recap.md)
