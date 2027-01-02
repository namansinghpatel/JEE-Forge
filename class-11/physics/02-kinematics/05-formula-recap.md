# Kinematics — Formula Sheet

> One page for the night before a test. **Print it:** [formula-sheet.pdf](./assets/formula-sheet.pdf)
> ⚡ **Flash sheet** (opens in the browser, on laptop and phone): [open](https://namansinghpatel.github.io/JEE-Forge/flash/p02-kinematics.html)
> Not sure where a formula comes from? Go to [Concepts](./01-concepts.md).

![Kinematics formula sheet](./assets/formula-sheet.png)

---

# Same formulas as text (for copy and search)

## Definitions and constant acceleration

$$v = \frac{dx}{dt}, \qquad a = \frac{dv}{dt} = v\frac{dv}{dx}, \qquad \frac{d|\vec v|}{dt} = \frac{\vec v\cdot\vec a}{|\vec v|}$$

$$v = u+at, \qquad s = ut+\tfrac12at^2, \qquad v^2 = u^2+2as, \qquad s_n = u+\tfrac a2(2n-1)$$

- $s$ and $s_n$ are displacements. Average velocity $= \dfrac{u+v}{2}$ only for constant $a$.
- Average speed: equal distances $\dfrac{2v_1v_2}{v_1+v_2}$, equal times $\dfrac{v_1+v_2}{2}$.
- Graphs: slope of $x$–$t$ is $v$, slope of $v$–$t$ is $a$, area of $v$–$t$ is displacement, area of $a$–$t$ is $\Delta v$.

## Gravity

- Thrown up: time to top $u/g$, height $u^2/2g$. Dropped: $t = \sqrt{2h/g}$, $v = \sqrt{2gh}$.
- From a tower: $-h = ut-\tfrac12gt^2$ with up positive.

## Projectile

| Quantity | Formula |
|---|---|
| Time, height, range (same level) | $\dfrac{2u\sin\theta}{g}$, $\dfrac{u^2\sin^2\theta}{2g}$, $\dfrac{u^2\sin2\theta}{g}$ |
| Path | $y = x\tan\theta-\dfrac{gx^2}{2u^2\cos^2\theta} = x\tan\theta\left(1-\dfrac xR\right)$ |
| Angles $\theta$ and $90°-\theta$ | same $R$, $T_1T_2 = 2R/g$ |
| Height at times $t_1$, $t_2$ | $h = \tfrac12gt_1t_2$ |
| From height $h$ | $T = \dfrac{u\sin\theta+\sqrt{u^2\sin^2\theta+2gh}}{g}$ |
| Up a slope $\alpha$, $\theta$ from the horizontal | $R = \dfrac{2u^2\cos\theta\sin(\theta-\alpha)}{g\cos^2\alpha}$ |
| Greatest range on a slope | up $\dfrac{u^2}{g(1+\sin\alpha)}$, down $\dfrac{u^2}{g(1-\sin\alpha)}$ |
| Least speed to reach $(x, y)$ | $u^2 = g\left(y+\sqrt{x^2+y^2}\right)$ |
| Radius of curvature | $r = \dfrac{v^2}{g\cos\phi}$ |

## Relative motion

$$\vec v_{AB} = \vec v_A-\vec v_B$$

| Situation | Result |
|---|---|
| River, least time | head across, $t = d/v_b$, drift $v_rd/v_b$ |
| River, no drift ($v_b > v_r$) | $\sin\theta = v_r/v_b$, $t = d/\sqrt{v_b^2-v_r^2}$ |
| River, least drift ($v_b < v_r$) | $\sin\theta = v_b/v_r$, drift $d\sqrt{v_r^2-v_b^2}/v_b$ |
| Vertical rain, man walking | $\tan\alpha = v_m/v_{rain}$ from the vertical, tilt forward |
| Closest approach | $d_{min} = \lvert\vec r_0\times\vec v_{AB}\rvert/\lvert\vec v_{AB}\rvert$ |
| Catch a bus that starts $d$ ahead | $u^2 \ge 2ad$ |
| Polygon chase, side $s$ | triangle $2s/3v$, square $s/v$, hexagon $2s/v$ |
| Boat pulled by a rope | $v = u/\cos\theta$ |

## Varying acceleration and curves

- $a = -kv$: $v = ue^{-kt} = u-kx$. $a = -kv^2$: $v = ue^{-kx}$, $\dfrac1v = \dfrac1u+kt$.
- $a_t = dv/dt$, $a_n = v^2/r$, $a = \sqrt{a_t^2+a_n^2}$.

---

📎 Original coaching notes, and a list of mistakes found in them: see [notes/README.md](./notes/README.md).

**Back to:** [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Practice](./03-practice.md) · [Deep Dive](./04-deep-dive.md)
