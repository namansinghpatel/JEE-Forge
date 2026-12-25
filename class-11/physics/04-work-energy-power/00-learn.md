# Work, Energy & Power — Learn It Step by Step

> **Start here if the chapter is new for you.** From "I carry a bag and do no work?" to loops, collisions and moving wedges.
> You need only: $F=ma$, $v^2=u^2+2as$, and how to split a force into two parts. We take $g=10\ \mathrm{m/s^2}$, and for the $37^\circ$ triangle $\sin=0.6$, $\cos=0.8$.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [What is work?](#l1) 🎬
2. [Work makes speed](#l2) 🎬
3. [When the force changes: the area](#l3) 🎬
4. [Energy that waits: potential energy](#l4) 🎬
5. [Energy only changes its clothes](#l5) 🎬
6. [Where does friction take it?](#l6) 🎬
7. [How quickly? Power](#l7)
8. [The energy landscape](#l8) 🎬
9. [The loop: energy and circle together](#l9) 🎬
10. [Crash and stick together](#l10) 🎬
11. [Bounce: ride with the centre of mass](#l11) 🎬
12. [Two bodies, one spring: split the energy](#l12) 🎬
13. [Which tool? Force, energy or momentum](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. What is work?

![1. What is work?](./assets/learn/l1.webp)

🎬 **Moving picture.** Lifting the box: the force points along the motion, work is done. Carrying it sideways: the force is at a right angle, no work.

![Moving picture: carry](./assets/anim/carry.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You lift a heavy bag onto your shoulder, then you carry it along a flat road. You get tired both times. But only **one** of the two gives energy to the bag. Which one?


**🤔 Think**

1. A force changes the energy of a body only if the body **moves along** the force.
2. Lifting: force up, motion up. The bag gets energy.
3. Carrying: force up, motion sideways. The force only holds. It neither pushes the bag forward nor back.
4. A slanted force: only its part **along** the motion counts: $F\cos\theta$.
5. Against the motion the force takes energy away: **negative** work.

**⭐ Result**

$$\boxed{W=F\cdot d\cdot\cos\theta}$$

Unit: $1$ J $=1$ N · $1$ m. Positive if it helps, negative if it holds back, zero at a right angle.

**🔍 Test it**

The normal force on a floor is at a right angle to the motion: $\cos90^\circ=0$. It never makes a sliding block faster. Correct.

**⚠️ A common wrong idea**

"I am tired, so I did work on the bag." Your muscles use energy inside **you**. The bag got nothing: a shelf holds it for years without food.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A stone on a string goes round in a circle. How much work does the string do?

*Answer:* None. The string pulls to the centre, the stone moves along the circle: always a right angle.

**Step 1 (easy).** A sledge is pulled $20$ m with $50$ N. The rope makes $60^\circ$ with the ground. Find the work.

*Answer:* $W=50\cdot20\cdot\frac12=\mathbf{500}$ **J**.

**Step 2 (medium).** You lift $10$ kg by $2$ m. Find your work (a) at constant speed, (b) with $a=2\ \mathrm{m/s^2}$. What does gravity do?

*Answer:* (a) $F=100$ N: $\mathbf{200}$ **J**. (b) $F=10\cdot12=120$ N: $\mathbf{240}$ **J**.

Gravity: $\mathbf{-200}$ **J** both times. In (b) the $40$ J more are now in the motion.

**Step 3 (hard).** A $5$ kg block slides $4$ m down a $37^\circ$ slope, $\mu_k=0.5$. Find the work of each force and the total.

*Answer:* Gravity: $mg\sin37^\circ=30$ N along the slope: $+120$ J. Friction: $0.5\cdot40=20$ N: $-80$ J. Normal force: $0$.

Total: $\mathbf{+40}$ **J**.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--work-from-vectors) · [P1](./03-practice.md#p1--dot-product) · [B2](./02-solved-numericals.md#b2--lifting-with-acceleration)

---

<a id="l2"></a>
## 2. Work makes speed

![2. Work makes speed](./assets/learn/l2.webp)

🎬 **Moving picture.** Two equal cars brake equally hard. The second one is twice as fast. It needs four times the distance.

![Moving picture: brake](./assets/anim/brake.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A car at $40$ km/h stops after $8$ m. At $80$ km/h it needs $32$ m, not $16$. Speed is more dangerous than it looks. Something grows with the **square**.


**🤔 Think**

1. A constant force pushes a body over the distance $d$. We know $v^2-u^2=2ad$.
2. Multiply by $\frac m2$: $\frac12mv^2-\frac12mu^2=ma\cdot d$.
3. The right side is $F\cdot d$: the **work**. So work changes the quantity $\frac12mv^2$. We call it **kinetic energy** $K$.
4. It works for every path and every force: cut the path into small pieces and add.

**⭐ Result**

$$\boxed{\text{work of all forces}=\Delta K=\tfrac12mv^2-\tfrac12mu^2}$$

Use it when you know the **distance** and nobody asks for the time.

**🔍 Test it**

The block of lesson 1: $40$ J from rest: $\frac12\cdot5\cdot v^2=40$, $v=4$ m/s. With $F=ma$: $a=2$, $v=\sqrt{2\cdot2\cdot4}=4$. Correct.

**⚠️ A common wrong idea**

"From $10$ to $20$ m/s needs the same energy as from $0$ to $10$." No: $20^2-10^2=300$ against $100$. **Three** times as much.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can the total work be zero although forces act?

*Answer:* Yes. A box pushed at constant speed: your work and the work of friction cancel. $K$ stays the same.

**Step 1 (easy).** A $1000$ kg car has $20$ m/s. Find $K$, and the stopping distance with a braking force of $5000$ N.

*Answer:* $K=\frac12\cdot1000\cdot400=\mathbf{200\thinspace000}$ **J**. $d=\frac{200\thinspace000}{5000}=\mathbf{40}$ **m**.

**Step 2 (medium).** A light and a heavy body have the same momentum. Which has more kinetic energy? The masses are $1$ kg and $4$ kg.

*Answer:* $K=\frac12mv^2=\frac{p^2}{2m}$. Same $p$: the **light** one has more, $\mathbf4$ times as much.

**Step 3 (hard).** A bullet loses $\frac1{10}$ of its speed in one plank. How many such planks stop it?

*Answer:* Speed is misleading, energy counts: the resistance does the same **work** in each plank.

After one: $0.9^2=0.81$ of $K$. So one plank takes $0.19$. $\frac1{0.19}=5.3$: it gets stuck in the **6th** plank (not the 10th).

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--same-ke-different-mass) · [B4](./02-solved-numericals.md#b4--percentage-change) · [B6](./02-solved-numericals.md#b6--stopping-distance) · [P2](./03-practice.md#p2--same-momentum) · [P3](./03-practice.md#p3--percentage) · [P5](./03-practice.md#p5--bullet-in-a-plank) · [P15](./03-practice.md#p15--same-ke-same-brakes)

---

<a id="l3"></a>
## 3. When the force changes: the area

![3. When the force changes: the area](./assets/learn/l3.webp)

🎬 **Moving picture.** The spring is pulled. The force grows, and the area under the line is the energy that is now in the spring.

![Moving picture: spring](./assets/anim/spring.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Pull a spring. The first centimetre is easy, the tenth is hard. Which force do you put into $W=F\cdot d$? The small one or the large one?


**🤔 Think**

1. Cut the path into tiny steps. In each step the force hardly changes: small work $F\cdot\Delta x$.
2. In the $F$–$x$ graph this is a thin strip. All strips together: the **area**.
3. Spring: $F=kx$, a straight line. The area is a triangle: $\frac12\cdot x\cdot kx$.
4. The spring gives this work back when you let go. So it was **stored**.

**⭐ Result**

$$\boxed{W=\text{area under the }F\text{–}x\text{ graph}\qquad E_{spring}=\tfrac12kx^2}$$

**🔍 Test it**

Double stretch: triangle twice as wide **and** twice as high: four times the energy. $\frac12k(2x)^2=4\cdot\frac12kx^2$. Correct.

**⚠️ A common wrong idea**

"The second centimetre costs the same as the first." The energies up to $1$, $2$, $3$ cm are as $1:4:9$. So the pieces cost $1:3:5$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where have you seen "area under a graph" before, and what did it mean there?

*Answer:* $v$–$t$ graph: distance. $F$–$t$ graph: momentum. It always means: add up many small products.

**Step 1 (easy).** A spring has $k=200$ N/m. Find the energy at $x=0.1$ m, and the extra work from $0.1$ to $0.2$ m.

*Answer:* $\frac12\cdot200\cdot0.01=\mathbf1$ **J**. At $0.2$ m: $4$ J. Extra: $\mathbf3$ **J**.

**Step 2 (medium).** A force is $10$ N for the first $4$ m, then falls evenly to $0$ at $x=10$ m. It acts on a $5$ kg body at rest. Find its final speed.

*Answer:* Rectangle $40$ + triangle $\frac12\cdot6\cdot10=30$: $70$ J.

$\frac12\cdot5\cdot v^2=70$: $v=\sqrt{28}=\mathbf{5.3}$ **m/s**.

**Step 3 (hard).** Two springs with $100$ and $300$ N/m hang one behind the other. You pull with $30$ N. Which one stores more energy?

*Answer:* Both feel the **same force** $30$ N. Stretches: $0.3$ m and $0.1$ m.

$E=\frac12Fx$: $4.5$ J and $1.5$ J. The **softer** one stores three times as much.

With equal **stretch** it would be the stiffer one. First ask: what is equal?

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--spring-not-from-zero) · [B7](./02-solved-numericals.md#b7--area-under-fx) · [P4](./03-practice.md#p4--next-2-cm) · [P6](./03-practice.md#p6--triangle-graph) · [P28](./03-practice.md#p28--force-that-fades) · [M15](./02-solved-numericals.md#m15--friction-that-grows-with-distance)

---

<a id="l4"></a>
## 4. Energy that waits: potential energy

![4. Energy that waits: potential energy](./assets/learn/l4.webp)

🎬 **Moving picture.** Three paths to the same height. Gravity takes the same energy on all of them.

![Moving picture: paths](./assets/anim/paths.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A stone on a roof does nothing. But if it falls, it breaks a car. Where was this energy before? In its **place**.


**🤔 Think**

1. You carried the stone up. Your work: $mg\cdot h$. It did not get faster. The energy is stored in the height.
2. Does the path matter? Sideways parts cost nothing (lesson 1). Only the **up** parts count. So every path to the same height costs the same.
3. Forces with this property are called **conservative**: gravity, spring. Only they have a potential energy.
4. Friction is different: longer path, more loss. Nothing waits to be given back.

**⭐ Result**

$$\boxed{U_{gravity}=mgh\qquad U_{spring}=\tfrac12kx^2}$$

You choose where $h=0$ is. Only **differences** matter.

**🔍 Test it**

Go up a hill and back to the start: gravity takes $mgh$ and gives $mgh$: together $0$. Friction takes on both ways. Correct.

**⚠️ A common wrong idea**

"A long gentle road needs less energy than a steep one." It needs less **force**, but over a longer distance. Without friction the energy is the same.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does friction have no potential energy?

*Answer:* Its work depends on the path. For the same two places there would be many different values. So no single number belongs to a place.

**Step 1 (easy).** A $50$ kg girl climbs $10$ m. How much potential energy does she gain?

*Answer:* $50\cdot10\cdot10=\mathbf{5000}$ **J**.

**Step 2 (medium).** $2$ kg are brought $3$ m higher: once straight up, once over a $5$ m long slope with $4$ N friction. Compare the work.

*Answer:* Straight: $\mathbf{60}$ **J**. Slope: $60+4\cdot5=\mathbf{80}$ **J**. The $20$ J more are heat.

**Step 3 (hard).** A $3$ m long chain of $6$ kg lies on a smooth table, one third hangs over the edge. How much work pulls it up?

*Answer:* Hanging: $2$ kg, $1$ m long. Its **centre** is $0.5$ m below the table.

$W=2\cdot10\cdot0.5=\mathbf{10}$ **J**. The trap is to take $1$ m.

</details>

🎯 **More of this kind:** [P18](./03-practice.md#p18--pulling-up-a-chain) · [P38](./03-practice.md#p38--lifting-a-chain-at-steady-speed) · [M5](./02-solved-numericals.md#m5--chain-on-a-table) · [A15](./02-solved-numericals.md#a15--is-the-force-conservative) · [P44](./03-practice.md#p44--two-paths-agree-yet)

---

<a id="l5"></a>
## 5. Energy only changes its clothes

![5. Energy only changes its clothes](./assets/learn/l5.webp)

🎬 **Moving picture.** A ball rolls through a valley. Height becomes speed and speed becomes height. The sum of both bars never changes.

![Moving picture: track](./assets/anim/track.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On a roller coaster you are slow at the top and fast at the bottom, then slow again at the next top. Nobody pushes. Height and speed exchange something.


**🤔 Think**

1. Only gravity (or a spring) works. What $U$ loses, $K$ gets.
2. So the sum $E=K+U$ stays the same at **every** point.
3. The shape of the track does not matter. The normal force does no work.
4. Compare just two points: a **start** where you know everything, and the point that is asked.

**⭐ Result**

$$\boxed{\tfrac12mv_1^2+mgh_1=\tfrac12mv_2^2+mgh_2}$$

From rest, down by $h$: $v=\sqrt{2gh}$, on every smooth path. With a spring add $\frac12kx^2$ on both sides.

**🔍 Test it**

Straight fall: $v=\sqrt{2gh}$ from kinematics. The same. But energy also works on a curved slide, where $a$ changes all the time. Correct.

**⚠️ A common wrong idea**

"The steeper slide makes you faster at the bottom." Same height, same **speed**. Only the time is shorter.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** From a tower three balls are thrown equally fast: up, sideways, down. Which hits the ground fastest?

*Answer:* All **equally** fast. Same $K$ at the start, same loss of $U$. Direction does not appear in the energy.

**Step 1 (easy).** A child slides from $5$ m height without friction. Find the speed at the bottom.

*Answer:* $v=\sqrt{2\cdot10\cdot5}=\mathbf{10}$ **m/s**.

**Step 2 (medium).** A $2$ m long pendulum is released at $60^\circ$ to the vertical. Find the speed at the lowest point.

*Answer:* Height: $2-2\cos60^\circ=1$ m. $v=\sqrt{20}=\mathbf{4.5}$ **m/s**.

**Step 3 (hard).** $2$ kg fall from $0.6$ m above the end of a standing spring ($k=400$ N/m). How far is it pressed? Where is the body fastest?

*Answer:* Start and lowest point: both at rest. The body falls $0.6+x$ in total: $20\cdot(0.6+x)=\frac12\cdot400\cdot x^2$.

$200x^2-20x-12=0$: $x=\mathbf{0.3}$ **m**.

Fastest where the forces are equal, $kx=mg$: $x=\mathbf{0.05}$ **m**. Not when it touches the spring!

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--pendulum-from-60) · [P10](./03-practice.md#p10--pendulum-from-horizontal) · [P14](./03-practice.md#p14--block-meets-spring) · [P19](./03-practice.md#p19--drop-on-a-spring) · [M6](./02-solved-numericals.md#m6--spring-at-the-foot-of-an-incline) · [A13](./02-solved-numericals.md#a13--spring-pulley-and-hanging-mass)

---

<a id="l6"></a>
## 6. Where does friction take it?

![6. Where does friction take it?](./assets/learn/l6.webp)

🎬 **Moving picture.** The walls are smooth, the floor is rough. Every trip over the floor costs the same energy, until the block stops.

![Moving picture: rough](./assets/anim/rough.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Rub your hands: they get warm. A swing left alone comes to rest. The energy has not vanished. It has become heat, and heat does not push the swing again.


**🤔 Think**

1. Friction works against the motion, all along the way: loss $=f\cdot$ **path**.
2. The path, not the displacement! Going back costs again.
3. Write energy like money: what I had = what I have + what I paid.
4. At the end nothing is left: $\text{all the energy}=f\cdot\text{total path}$.

**⭐ Result**

$$\boxed{K_1+U_1=K_2+U_2+f\cdot\text{path}}$$

**🔍 Test it**

Floor, start with $v$: $\frac12mv^2=\mu mg\cdot d$, $d=\frac{v^2}{2\mu g}$. The same as with $F=ma$. Correct.

**⚠️ A common wrong idea**

"It goes up and comes back to the start, so friction did no work." Friction took energy on **both** ways. It comes back slower.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** On a rough slope, which takes longer: up or down again?

*Answer:* Down. It comes back slower, so at every height it is slower on the way down. Same distance, less speed, more time.

**Step 1 (easy).** A $2$ kg block with $10$ m/s is stopped by $5$ N friction. How much heat, how far?

*Answer:* $\frac12\cdot2\cdot100=\mathbf{100}$ **J**. $d=\frac{100}5=\mathbf{20}$ **m**.

**Step 2 (medium).** A block is pushed up a $37^\circ$ slope with $8$ m/s, $\mu_k=0.25$. How far does it go, and with which speed does it come back?

*Answer:* Per kg: energy $32$. Per metre up: gravity $6$ + friction $0.25\cdot8=2$: $s=\frac{32}8=\mathbf4$ **m**.

Friction on both ways: $2\cdot8=16$. Left: $32-16=16=\frac12v^2$: $v=\mathbf{5.7}$ **m/s**.

**Step 3 (hard).** A track has two smooth curved sides and a rough flat part of $3$ m, $\mu=0.2$. A block starts at $1.5$ m height. Where does it stop?

*Answer:* All energy goes into the flat part: $mgh=\mu mg\cdot\text{path}$: path $=\frac{1.5}{0.2}=7.5$ m.

$7.5=3+3+1.5$: it crosses twice and stops in the **middle** of the flat part.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15--heat-by-friction) · [M7](./02-solved-numericals.md#m7--up-and-back-on-a-rough-incline) · [P20](./03-practice.md#p20--returns-with-half-the-speed) · [P31](./03-practice.md#p31--the-last-movement-is-different) · [A1](./02-solved-numericals.md#a1--spring-on-a-rough-floor-total-path)

---

<a id="l7"></a>
## 7. How quickly? Power

![7. How quickly? Power](./assets/learn/l7.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A child and a grandfather climb the same stairs. Both gain $mgh$. But the child runs up in $10$ seconds. And a small car reaches $100$ km/h like a sports car, only later. The energy is the same, the **time** is not.


**🤔 Think**

1. Power tells how much energy flows per second: $P=\frac Wt$. Unit: $1$ watt $=1$ J/s.
2. In a short time the body moves $v\cdot\Delta t$. The work is $F\cdot v\cdot\Delta t$. So $P=F\cdot v$.
3. A motor has a largest power. So at high speed only a **small force** is left: that is why cars accelerate badly when they are fast.
4. Top speed: the whole force is needed against the resistance.

**⭐ Result**

$$\boxed{P=\frac Wt=F\cdot v}$$

**🔍 Test it**

Going uphill in a low gear: small $v$, large $F$, same $P$. Correct.

**⚠️ A common wrong idea**

"Constant power means constant acceleration." No. $F=\frac Pv$ gets smaller when $v$ grows. $K$ grows evenly, so $v$ grows only like $\sqrt t$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Your electricity bill shows kWh. Is this power or energy?

*Answer:* Energy: power times time. $1$ kWh $=1000\ \mathrm W\cdot3600\ \mathrm s=3.6$ million J.

**Step 1 (easy).** A pump lifts $60$ kg of water per minute by $10$ m. Find its power.

*Answer:* $\frac{60\cdot10\cdot10}{60}=\mathbf{100}$ **W**.

**Step 2 (medium).** A $1000$ kg car has $40$ kW. The resistance is $800$ N. Find its top speed and its acceleration at $20$ m/s.

*Answer:* Top speed: $v=\frac{40\thinspace000}{800}=\mathbf{50}$ **m/s**.

At $20$ m/s: $F=\frac{40\thinspace000}{20}=2000$ N. $a=\frac{2000-800}{1000}=\mathbf{1.2}\ \mathrm{m/s^2}$.

**Step 3 (hard).** Without resistance the same car starts from rest with full power. Find $v$ and the distance after $5$ s.

*Answer:* $K=Pt$: $\frac12\cdot1000\cdot v^2=200\thinspace000$, $v=\mathbf{20}$ **m/s**.

$v=\sqrt{\frac{2P}mt}$ grows like $\sqrt t$. Integrate: $s=\frac23vt=\frac23\cdot20\cdot5=\mathbf{66.7}$ **m** (with constant $a$ it would be $50$).

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--pump-that-also-gives-speed) · [B10](./02-solved-numericals.md#b10--top-speed) · [P8](./03-practice.md#p8--lift-motor) · [P9](./03-practice.md#p9--water-jet) · [P16](./03-practice.md#p16--speed-against-distance-at-constant-power) · [P30](./03-practice.md#p30--same-engine-up-and-down) · [M1](./02-solved-numericals.md#m1--constant-power-against-drag) · [M3](./02-solved-numericals.md#m3--constant-power-from-rest) · [M4](./02-solved-numericals.md#m4--power-in-circular-motion) · [A9](./02-solved-numericals.md#a9--sand-on-a-moving-belt)

---

<a id="l8"></a>
## 8. The energy landscape

![8. The energy landscape](./assets/learn/l8.webp)

🎬 **Moving picture.** A body moves in an energy landscape. The blue line is its total energy. It turns back where the line meets the curve.

![Moving picture: land](./assets/anim/land.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Draw $U$ against $x$ as hills and valleys. Now imagine a ball in it. Without any calculation you know: it is fast in the valley, it turns at the slope, and it cannot cross a hill that is too high.


**🤔 Think**

1. A body wants to go **down** in $U$. So the force points downhill. Steeper, more force.
2. Flat places: no force, equilibrium. Bottom of a valley: pushed back, **stable**. Top of a hill: pushed away, **unstable**.
3. Draw the total energy $E$ as a level line. The gap between line and curve is $K$.
4. Where the line meets the curve, $K=0$: it turns back. Below the curve it can never be.

**⭐ Result**

$$\boxed{F=-\frac{dU}{dx}}$$

**🔍 Test it**

Spring: $U=\frac12kx^2$ gives $F=-kx$. Gravity: $U=mgh$ gives $F=-mg$ (down). Correct.

**⚠️ A common wrong idea**

"Where $U=0$, the force is zero." The **slope** counts, not the height. On a steep slope $U$ can be zero and the force large.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a marble at the bottom of a bowl come to rest there, and not halfway up?

*Answer:* Halfway the curve is slanted, so there is a force. Friction slowly takes $E$ away: the level line sinks to the lowest point.

**Step 1 (easy).** $U=5x^2$ (J, m). Find the force at $x=2$ m.

*Answer:* $F=-10x=\mathbf{-20}$ **N**: back to the middle.

**Step 2 (medium).** $U=x^2-4x$. Find the equilibrium. A $2$ kg body has $E=0$. Between which places does it move, and how fast is it at most?

*Answer:* $F=-(2x-4)=0$: $x=\mathbf2$, a valley: stable, $U=-4$ J.

$E=0$: turns where $U=0$: $x=\mathbf0$ and $\mathbf4$. In the valley $K=4$ J: $v=\mathbf2$ **m/s**.

**Step 3 (hard).** $U=x^3-3x$. Find both equilibria. A $2$ kg body rests in the stable one. Which speed must it get to escape?

*Answer:* $3x^2-3=0$: $x=\pm1$. $U(1)=-2$: valley, **stable**. $U(-1)=+2$: hill, **unstable**.

It must get over the hill: $2-(-2)=4$ J: $\frac12\cdot2\cdot v^2=4$, $v=\mathbf2$ **m/s** (to the left; to the right the curve rises for ever, it comes back).

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--force-from-ux) · [M2](./02-solved-numericals.md#m2--reading-a-potential-energy-curve) · [P7](./03-practice.md#p7--slope-of-u) · [P17](./03-practice.md#p17--double-well) · [P40](./03-practice.md#p40--potential-energy-in-a-plane) · [A10](./02-solved-numericals.md#a10--potential-well-with-escape)

---

<a id="l9"></a>
## 9. The loop: energy and circle together

![9. The loop: energy and circle together](./assets/learn/l9.webp)

🎬 **Moving picture.** Three balls on strings. The slow one swings back. The middle one falls out of the circle. Only the fast one gets round.

![Moving picture: loop](./assets/anim/loop.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Swing a bucket of water over your head. Fast enough: you stay dry. Too slow: wet. What is the smallest speed?


**🤔 Think**

Two tools, always the same two:

1. **Energy** gives the speed at every height: $v^2=v_0^2-2gh$.
2. **Circle** gives the force at every point: sum toward the centre $=\frac{mv^2}r$.

At the top, string and gravity both pull to the centre: $T+mg=\frac{mv^2}r$.

3. Slowest case: the string is just loose, $T=0$. So $v_{top}^2=gr$.
4. Energy back to the bottom, $2r$ lower: $v_{bottom}^2=gr+4gr$.

**⭐ Result**

$$\boxed{v_{top}=\sqrt{gr}\qquad v_{bottom}=\sqrt{5gr}}$$

For a stiff **rod**: it can also push. $v_{top}=0$ is enough, $v_{bottom}=\sqrt{4gr}$.

**🔍 Test it**

$v_{bottom}^2$ up to $2gr$: only swings, not above the height of the centre. Between $2gr$ and $5gr$: the string gets loose on the way. Above: full circle. Correct.

**⚠️ A common wrong idea**

"At the top it must just reach $v=0$." A string cannot push. With $v=0$ at the top the ball would have fallen down long before.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is the string tightest at the bottom?

*Answer:* Two reasons: the speed is largest there, and the string must also carry the weight: $T=mg+\frac{mv^2}r$.

**Step 1 (easy).** A string of $2$ m. Find the smallest speeds at the top and at the bottom.

*Answer:* $\sqrt{20}=\mathbf{4.5}$ **m/s**, $\sqrt{100}=\mathbf{10}$ **m/s**.

**Step 2 (medium).** Show that for a full circle $T_{bottom}-T_{top}=6mg$, for every speed.

*Answer:* Bottom: $T_b=mg+\frac{mv_b^2}r$. Top: $T_t=-mg+\frac{mv_t^2}r$.

Energy: $v_b^2-v_t^2=4gr$. So the difference is $2mg+4mg=\mathbf{6mg}$.

**Step 3 (hard).** On the $2$ m string the ball gets $v^2=70$ at the bottom. At which height does the string become loose?

*Answer:* $70$ lies between $40$ and $100$: it leaves the circle on the upper half. Let $y$ be the height above the **centre**.

Circle with $T=0$: $mg\frac yr=\frac{mv^2}r$, so $v^2=gy$. Energy: $v^2=70-20(2+y)=30-20y$.

$10y=30-20y$: $y=1$ m: $\mathbf3$ **m** above the lowest point. Then it flies on as a projectile.

</details>

🎯 **More of this kind:** [M13](./02-solved-numericals.md#m13--tension-ratio-in-a-vertical-circle) · [P24](./03-practice.md#p24--angle-changes-from-30-to-60) · [P25](./03-practice.md#p25--k-grows-with-distance-on-a-circle) · [P27](./03-practice.md#p27--tension-at-the-side) · [P33](./03-practice.md#p33--released-from-2r) · [P36](./03-practice.md#p36--peg-released-from-horizontal) · [A3](./02-solved-numericals.md#a3--leaves-the-loop-lands-at-the-lowest-point) · [A5](./02-solved-numericals.md#a5--pendulum-and-a-peg) · [A6](./02-solved-numericals.md#a6--slack-string-through-the-support) · [A11](./02-solved-numericals.md#a11--largest-deflection) · [A14](./02-solved-numericals.md#a14--matching-string-or-rod)

---

<a id="l10"></a>
## 10. Crash and stick together

![10. Crash and stick together](./assets/learn/l10.webp)

🎬 **Moving picture.** The first cart hits the second and they stick. The momentum bar stays the same, a part of the energy bar becomes heat.

![Moving picture: stick](./assets/anim/stick.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two lumps of clay hit each other and stick. A short bang, warm clay. Can we know the speed afterwards, without knowing the force? Yes!


**🤔 Think**

1. During the hit huge unknown forces act. But they are a **pair**: equal and opposite, equally long.
2. So what one loses in momentum, the other gets. The total $m_1v_1+m_2v_2$ stays.
3. Kinetic energy is **not** kept: bending, sound and heat take a part.
4. After sticking there is only one speed. One unknown, one equation.

**⭐ Result**

$$\boxed{V=\frac{m_1v_1+m_2v_2}{m_1+m_2}}$$

Velocities with signs. In a plane: write it for $x$ and for $y$.

**🔍 Test it**

Equal masses head-on with equal speeds: $V=0$. All stops, all $K$ becomes heat. Correct.

**⚠️ A common wrong idea**

"Energy is always kept, so I use $\frac12mv^2$ before and after." The **total** energy is kept, but not the kinetic part. In a collision start with **momentum**.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A bullet gets stuck in a block that hangs on a string. Why may you use energy **after** the hit but not **during** it?

*Answer:* During the hit much energy becomes heat. Afterwards only gravity works: $K$ becomes height. Two steps, two different laws.

**Step 1 (easy).** $2$ kg with $6$ m/s hits $1$ kg at rest. They stick. Find $V$ and the lost energy.

*Answer:* $V=\frac{12}3=\mathbf4$ **m/s**. Before: $36$ J, after: $\frac12\cdot3\cdot16=24$ J. Lost: $\mathbf{12}$ **J**.

**Step 2 (medium).** A $10$ g bullet with $400$ m/s gets stuck in a hanging block of $1.99$ kg. How high does it swing?

*Answer:* Momentum: $V=\frac4{2}=2$ m/s. Then energy: $h=\frac{V^2}{2g}=\mathbf{0.2}$ **m**.

With energy alone from the start you would get $40$ m. Of $800$ J only $4$ J are left.

**Step 3 (hard).** On a crossing a $1000$ kg car going east with $20$ m/s and a $1500$ kg car going north with $10$ m/s crash and stick. Find $V$, its direction and the lost energy.

*Answer:* $x$: $20\thinspace000$, $y$: $15\thinspace000$, together $25\thinspace000$: $V=\frac{25\thinspace000}{2500}=\mathbf{10}$ **m/s**, $\mathbf{37^\circ}$ north of east.

$K$: before $200+75=275$ kJ, after $125$ kJ. Lost: $\mathbf{150}$ **kJ**.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--they-stick) · [M8](./02-solved-numericals.md#m8--bullet-passes-through) · [P12](./03-practice.md#p12--sticking) · [P21](./03-practice.md#p21--ballistic-pendulum)

---

<a id="l11"></a>
## 11. Bounce: ride with the centre of mass

![11. Bounce: ride with the centre of mass](./assets/learn/l11.webp)

🎬 **Moving picture.** Three elastic hits. Equal masses exchange their speeds. A light one bounces back. A heavy one hardly notices.

![Moving picture: bounce](./assets/anim/bounce.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Hit a carrom coin with an equal one: the first stops, the second flies on. A ball against a lorry: it comes back, the lorry does not care. Must we learn a formula for each case?


**🤔 Think**

1. Find the velocity of the centre of mass: $V=\frac{m_1v_1+m_2v_2}{m_1+m_2}$. The hit does not change it.
2. **Ride with it.** Seen from there both bodies come in, hit, and go out again.
3. Nothing is lost: each goes out as fast as it came in. The velocities just **turn round**.
4. Something is lost: they go out slower by a factor $e$ (between $0$ and $1$).
5. Go back to the ground: add $V$ again.

**⭐ Result**

$$\boxed{v'=V-e\thinspace(v-V)}$$

for each body. $e=1$: elastic. $e=0$: they stick. Also: speed apart $=e\cdot$ speed together.

**🔍 Test it**

Equal masses, second at rest, $e=1$: $V=\frac v2$. First: $\frac v2-\frac v2=0$. Second: $\frac v2+\frac v2=v$. They exchange. Correct.

**⚠️ A common wrong idea**

"$e$ is the part of the energy that is left." It is the part of the **speed** seen from the centre of mass. Of that energy $e^2$ is left.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A ball falls on the floor and jumps back. Its momentum has changed. Where is the rest?

*Answer:* The Earth has it. Its mass is so huge that its speed cannot be measured. The energy it takes is nearly zero.

**Step 1 (easy).** A ball falls from $5$ m, $e=0.8$. How high does it jump?

*Answer:* Speed: $10\to8$ m/s. Height: $\frac{64}{20}=\mathbf{3.2}$ **m** ($=e^2\cdot5$).

**Step 2 (medium).** $2$ kg with $6$ m/s hits $4$ kg at rest, elastic. Find both velocities.

*Answer:* $V=\frac{12}6=2$. First: $2-(6-2)=\mathbf{-2}$ **m/s**. Second: $2-(0-2)=\mathbf{+4}$ **m/s**.

Check: $K$: $36=4+32$. Correct.

**Step 3 (hard).** The same with $e=0.5$. Find both velocities and the lost energy.

*Answer:* First: $2-0.5\cdot4=\mathbf0$. Second: $2+0.5\cdot2=\mathbf3$ **m/s**. Momentum: $12=4\cdot3$. Correct.

$K$ after: $18$ J. Lost: $\mathbf{18}$ **J**. (Seen from the centre of mass there were $24$ J. A quarter is left: $e^2$.)

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--two-bounces) · [B14](./02-solved-numericals.md#b14--light-hits-heavy) · [M9](./02-solved-numericals.md#m9--partly-elastic-collision) · [M10](./02-solved-numericals.md#m10--infinite-bounces) · [M11](./02-solved-numericals.md#m11--oblique-impact-on-a-floor) · [P11](./03-practice.md#p11--bounce) · [P13](./03-practice.md#p13--heavy-hits-light) · [P22](./03-practice.md#p22--head-on-with-restitution) · [P23](./03-practice.md#p23--until-it-stops-bouncing) · [P37](./03-practice.md#p37--slowing-neutrons) · [P43](./03-practice.md#p43--two-balls-dropped-together) · [A7](./02-solved-numericals.md#a7--best-middle-ball)

---

<a id="l12"></a>
## 12. Two bodies, one spring: split the energy

![12. Two bodies, one spring: split the energy](./assets/learn/l12.webp)

🎬 **Moving picture.** A block runs into a spring on a second block. When the spring is shortest, both have the same speed: that of the centre of mass.

![Moving picture: cm](./assets/anim/cm.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A block runs into a spring that is fixed to another block. The spring gets shorter, the second block starts. When is the spring shortest? When the first block stops? No!


**🤔 Think**

1. The spring gets shorter as long as the first is **faster** than the second. Shortest: **equal** speeds.
2. Equal speed is just "stuck together": $V$ of the centre of mass.
3. So the kinetic energy has two parts:
 - of the **whole**: $\frac12(m_1+m_2)V^2$. Inner forces can never take it.
 - of the motion **against each other**: this can go into the spring, or into heat.
4. The second part depends only on the relative speed.

**⭐ Result**

$$\boxed{K=\tfrac12(m_1+m_2)V^2+\tfrac12\mu v_{rel}^2\qquad\mu=\frac{m_1m_2}{m_1+m_2}}$$

$\mu$ is called the reduced mass (not friction!).

**🔍 Test it**

$2$ kg with $6$ m/s, $1$ kg at rest: $\frac12\cdot\frac23\cdot36=12$ J. This is exactly what was lost by sticking in lesson 10. Correct.

**⚠️ A common wrong idea**

"All the kinetic energy goes into the spring." Then both would stand still, and the momentum would have vanished. The first part must stay.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** In which case can **all** kinetic energy of two bodies become heat?

*Answer:* If the centre of mass is at rest: equal and opposite momenta. That is why particle machines let beams hit **head-on**.

**Step 1 (easy).** $1$ kg with $4$ m/s and $3$ kg at rest. Split the kinetic energy.

*Answer:* $K=8$ J. $V=1$ m/s: whole $\frac12\cdot4\cdot1=\mathbf2$ **J**. Against each other: $\frac12\cdot\frac34\cdot16=\mathbf6$ **J**.

**Step 2 (medium).** $3$ kg with $6$ m/s runs into a spring ($800$ N/m) on a $6$ kg block at rest. Smooth floor. Find the greatest shortening.

*Answer:* $\mu=\frac{18}9=2$ kg. $\frac12\cdot2\cdot36=36$ J $=\frac12\cdot800\cdot x^2$: $x=\mathbf{0.3}$ **m**.

**Step 3 (hard).** A $1$ kg block comes with $6$ m/s onto a $2$ kg plank that lies on a smooth floor. $\mu_k=0.4$ between them. How far does it slide on the plank, and what is the final speed?

*Answer:* End: together, $V=\frac63=\mathbf2$ **m/s**.

Heat = energy against each other: $\frac12\cdot\frac23\cdot36=12$ J. Friction $4$ N acts along the sliding path **on the plank**: $s=\frac{12}4=\mathbf3$ **m**.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12--spring-between-two-moving-blocks) · [M14](./02-solved-numericals.md#m14--work-depends-on-the-frame) · [P26](./03-practice.md#p26--spring-bumper) · [P32](./03-practice.md#p32--swap-the-blocks) · [P39](./03-practice.md#p39--shortest-plank) · [A2](./02-solved-numericals.md#a2--two-blocks-spring-and-a-wall) · [A12](./02-solved-numericals.md#a12--block-sliding-on-a-free-plank)

---

<a id="l13"></a>
## 13. Which tool? Force, energy or momentum

![13. Which tool? Force, energy or momentum](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A $2$ kg block slides down a smooth $5$ m high hill, hits a second $2$ kg block and sticks to it. Both slide on a rough floor, $\mu=0.25$. How far? One formula is not enough. Cut the story into **scenes**.


**🤔 Think**

1. **Scene 1, sliding down:** smooth, height given. Tool: **energy**. $v=\sqrt{2\cdot10\cdot5}=10$ m/s.
2. **Scene 2, the hit:** very short, unknown forces, sticks. Tool: **momentum**. $V=\frac{2\cdot10}4=5$ m/s.
3. **Scene 3, rough floor:** friction over a distance. Tool: **work and energy**. $\frac12V^2=\mu g\cdot d$: $d=\frac{12.5}{2.5}=5$ m.


**⭐ Result**


| The problem gives or wants | Tool |
|---|---|
| height, distance, speed, spring | energy |
| hit, explosion, sticking, recoil | momentum |
| time, acceleration, tension, "at this moment" | $F=ma$ |
| two unknown speeds after free motion | momentum **and** energy |

$$\boxed{\text{cut into scenes}\to\text{one tool for each scene}}$$

**🔍 Test it**

Energy from start to end in one step: $100$ J, friction $10$ N: $10$ m. Wrong: $50$ J were lost in the hit.

**⚠️ A common wrong idea**

"Momentum is always kept, so I use it on the hill." On the hill gravity and the ground push from **outside**.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which tool for: a skater throws a ball; a car brakes within $30$ m; the pull in a swing rope at the lowest point?

*Answer:* **Momentum**. **Work and energy**. The rope: first energy for the speed, then $F=ma$ with $a=\frac{v^2}r$.

**Step 1 (easy).** A $1.8$ m long pendulum with a $1$ kg bob is released from the horizontal. At the bottom it hits a $1$ kg block, elastic. The block slides on a floor with $\mu=0.3$. How far?

*Answer:* Energy: $v=\sqrt{36}=6$ m/s. Equal masses exchange speeds: block $6$ m/s. Friction: $d=\frac{36}{2\cdot3}=\mathbf6$ **m**.

**Step 2 (medium).** Two blocks of $1$ kg and $3$ kg press a spring between them ($k=600$ N/m, $0.2$ m shortened) on a smooth floor. They are released. Find both speeds.

*Answer:* Energy: $\frac12\cdot600\cdot0.04=12$ J. Momentum from rest: $1\cdot v=3\cdot V$.

$12=\frac12(3V)^2+\frac32V^2=6V^2$: $V=\mathbf{1.41}$ and $v=\mathbf{4.24}$ **m/s**. The light one gets three quarters of the energy.

**Step 3 (hard).** A $1$ kg block slides from $2.4$ m height down a smooth curved wedge of $3$ kg that can move freely on a smooth floor. It leaves the wedge horizontally. Find both speeds.

*Answer:* Both move, nothing is lost, no **horizontal** outer force: momentum **and** energy.

$1\cdot v=3V$. $24=\frac12v^2+\frac32V^2=4.5V^2+1.5V^2=6V^2$: $V=\mathbf2$ **m/s**, $v=\mathbf6$ **m/s**.

With a fixed wedge it would be $\sqrt{48}=6.9$ m/s. The wedge has taken a part.

</details>

🎯 **More of this kind:** [A4](./02-solved-numericals.md#a4--block-on-a-movable-wedge) · [A8](./02-solved-numericals.md#a8--chain-falling-on-a-scale) · [P29](./03-practice.md#p29--throw-inside-a-train) · [P34](./03-practice.md#p34--sphere-with-a-push) · [P35](./03-practice.md#p35--climbing-a-free-wedge) · [P41](./03-practice.md#p41--mass-ratio-from-the-largest-deflection) · [P42](./03-practice.md#p42--make-the-lower-block-jump) · [P45](./03-practice.md#p45--matching-how-k-grows)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
