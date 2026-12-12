# CalcShelf user guide

This guide covers every part of CalcShelf: the CAS, the TI-36X Pro recreation, the libraries, and each emulated calculator, including how to load its operating system.

- [The basics: tabs, menus, saving](#the-basics)
- [The CAS tab](#the-cas-tab)
  - [Keypad](#keypad) · [Entering math](#entering-math) · [Results and history](#results-and-history) · [Uncertainty](#uncertainty-propagation) · [Units](#units) · [Menus and catalog](#menus-and-catalog) · [Settings](#settings)
- [Other tabs: Graphs, Lists & Spreadsheet, Notes, Program Editor, Variable Solver, Differential Equations, Unit Converter](#other-tabs)
- [Constants, formulas, trig and conversions](#constants-formulas-trig-and-conversions)
- [Modules: Optics, Machinist and your own](#modules)
- [TI-36X Pro](#ti-36x-pro)
- [Emulated calculators](#emulated-calculators)
  - [Adding, switching, several at once](#adding-and-switching) · [What every emulator page has](#what-every-emulator-page-has)
  - [TI-Nspire CX II CAS](#ti-nspire-cx-ii-cas) · [TI-89 Titanium](#ti-89-titanium) · [TI-92, TI-92 Plus, Voyage 200](#ti-92-ti-92-plus-voyage-200) · [TI-84 Plus family and other Z80 models](#ti-84-plus-family-and-other-z80-models) · [HP 48 and HP 49](#hp-48gx-hp-48sx-hp-49g-hp-49g)
- [Web version: computers, iPhone and iPad](#web-version)
- [Backup, restore and moving to a new phone](#backup-and-restore)
- [Troubleshooting](#troubleshooting)

---

## The basics

**Tabs.** Everything lives in one document made of tabs along the top. The first tab is always **CAS**.

- **Tap a tab** to go to it.
- **Tap the open tab** to get its menu: rename, move, close, export history, and so on.
- **Long-press a tab** to rename it.
- **Tap +** to add a tab: an emulated calculator (this includes the TI-36X Pro), Graphs, Lists & Spreadsheet, Notes, Program Editor, the Unit Converter, Differential Equations, the Variable Solver, **Guide & manuals**, or a module such as **Optics**, **Machinist**, **Periodic Table** or **Computer Science**.
- **More tabs than fit?** Swipe the tab bar sideways. Its ends fade when there are more tabs past the edge.
- **Guide & manuals** (also in the main menu ☰) holds this whole guide, and links to the official manuals of every calculator CalcShelf runs. Those open in your browser.
- **Screen rotation:** the CAS and the TI-36X Pro stay upright, and the TI-92, TI-92 Plus and Voyage 200 always run in landscape. The other tabs turn with the phone.

**Main menu (☰, top left).**

- **Settings**
- **Constants & formulas** (with the triangle solver and trig identities)
- **Conversion tool**
- **Modules:** install, open and remove modules
- **Add an emulated calculator** (or **Replace OS or change calculator**)
- **Rename tabs**
- **Back up** and **Restore from backup**

**The angle badge** (RAD or DEG, top right) shows the CAS angle mode. Change it in **Settings → Angle**.

**Saving is automatic.** Every tab, the CAS history and variables, and each emulated calculator's memory are saved on the phone as you go. Calculators also save when you leave the app. Nothing is sent anywhere.

**Dark mode** follows the phone. To choose yourself, go to **Settings → Theme**.

---

## The CAS tab

<img src="img/cas.png" width="260" align="right" alt="CAS tab">

The CAS tab is a full computer-algebra calculator: exact arithmetic, algebra, calculus, linear algebra, statistics, units and more. It is powered by **Giac**, the engine behind Xcas.

You type into the entry line at the bottom. Results stack up above it, the newest at the bottom.

### Keypad

The toolbar above the keypad has full-size keys (**esc** and **tab** are the wider ones):

| Key | Does |
|---|---|
| **esc** | Closes a menu, or clears the entry line. |
| **tab** | Jumps to the next box (placeholder) in a template. |
| **menu** | Opens the CAS menu. |
| **▤** | Opens the catalog. |
| **const** | Opens Constants & formulas. |
| **‹ ›** | Moves the cursor. |
| **⌫** | Deletes. Hold it to keep deleting. |

The top row of the **123** page has **√** (long-press for ⁿ√), **π** (long-press for e), **x²** (long-press for x³), **eˣ** (long-press for x⁻¹ or 1/x) and **units**, which opens the unit list (long-press for |x| or n!). **(−)** types the negation sign ⁻, raised and set tight against its number (3ᴇ⁻2), so it looks different from the **−** (minus) key.

**Keypad pages.** The strip below the keypad switches between them:

- **123:** numbers and operators, laid out like the TI-89's.
- **f(x):** functions.
- **∫Σ:** calculus and sums.
- **abc:** letters.

**≈** (beside **enter**) gives a decimal instead of an exact answer. **enter** evaluates exactly. **entry** (bottom right of the 123 page) brings back the last line you entered.

**More on each key.** Many keys have one or two small legends, blue on the left and green on the right. **Long-press a key** to choose the key itself or one of them. Nothing is in two places: a legend never repeats another key or the toolbar, and the f(x) and ∫Σ pages hold only what the 123 page doesn't.

- **On the 123 page:** ⁿ√ (√), e (π), x³ (x²), 10ˣ and log base □ (eˣ), |x| and n! (units), ln and log (x), sin, cos, tan and their inverses (y, z, t), θ (^), ′ and ≠ (=), the brackets { } [ ] (( ) , ÷), ° (|), ∫ (7), d/d□ (8), ; (9), Π product (×), ∠ (EE), := (4), nCr and nPr (5), clear a–z (6), Var-Link (−), Rcl (sto▸), "text" (1), x⁻¹ (2), mod (3), Σ sum (+), i and ∞ (ans), < ≤ (0), > ≥ (.), ± ((−)).
- **f(x):** hyperbolic functions and their inverses, sec, csc, cot, floor, ceil, round, sign, iPart, fPart, gcd, lcm, isPrime, the real and imaginary parts, conjugate and argument, max, min, mean, median, stdDev, rand and randInt.
- **∫Σ:** the second derivative, the indefinite integral, limits, solve, factor, expand, zeros, nSolve, cSolve, deSolve, taylor, simplify, matrices (+row, +col, det, transpose, rref, eigenvalues, dot and cross products, norm), piecewise cases, subscripts, Define, approx, exact, propFrac and comDenom.

**Hardware keyboards** work: type normally, and Enter evaluates.

### Entering math

- The entry line is a 2D math editor. Fractions stack, exponents rise, and √, ∫ and matrices have boxes to fill in. **tab** moves to the next box.
- **Division is always a fraction.** ÷ (and typing `/`) makes a stacked fraction from the term before the cursor.
- **Parentheses come in pairs.**
  - **(** at the end of the line, on an empty line, or with only the ends of pairs, fractions or powers after the cursor inserts **( )** with the cursor inside, so brackets nest as you type them. Anywhere else it inserts just the **(**, so you can go back and bracket part of what you typed.
  - **)** anywhere closes the last **(** before the cursor that has no **)**, as one matching pair that grows with what it holds. It closes at that **(**'s own level: at the cursor when both are in the same part of the line, and after the whole fraction or power when the cursor is inside one. If you deleted a **)**, this puts it back.
  - **)** with no open **(** before it inserts just the **)**. At the end of a **( )** pair's contents, **)** steps out of the pair, so typing `2*(3+4)+1` straight through works.
  - A **)** with no **(** before it, or a **(** that is never closed, is reported when you press enter.
- **A new line starts from ans.** On an empty line, pressing + − × ÷ ^ x² ! % or sto▸ inserts **ans** first, as on a TI calculator. (−) still starts a negative number. Turn this off with **Settings → New line starts from ans**.
- **Variables and functions:**
  - **Store a value:** `3 sto▸ a`.
  - **Define a function:** use `f(x):=x^2+1`, or **menu → Actions → Define**.
  - **See what's defined:** use **menu → Actions → Variables**.
- **ans** recalls the last answer. **Long-press ≈** (on the 123 page) to choose **Entry**, which recalls the last entry for editing, or **enter**.
- **In the history, ans shows its value.** `ans×2` after 5 is saved as `5×2`.
- **EE works as on a TI calculator.** It types a small capital **ᴇ**, and the exponent goes on the same line: `6.02ᴇ23`, `1.5ᴇ−3` (use **(−)** for the minus). The number and its exponent count as one number, so `1/2ᴇ3` is 1/2000. Answers in scientific notation use the same ᴇ (`1.2044ᴇ24`).

### Results and history

Each result row shows the input on the left and the answer on the right.

- **Exact and decimal together.** An exact answer such as √2 also shows its decimal (≈ 1.414 21) underneath. Turn this off with **Settings → Decimal under exact answers**.
- **Digit grouping.** Long numbers show thin spaces: 1 099 511 627 776. This setting never affects values you insert.
- **Tap a result** to open its menu:
  - **Insert** the answer or the input.
  - **Copy text** or **Copy LaTeX**.
  - **Pin** it to the top of the page.
  - **Convert units**, for a result with units.
  - **Uncertainty budget**, for a result with ±.
  - **Delete**.
- **Swipe a row left** to delete it. Tap **Undo** to bring it back.
- **Pins** stay at the top, and **Clear history** keeps them.
- **Export history (CSV):** tap the open CAS tab. The file has the inputs, results, decimals, uncertainties, units and times.

### Uncertainty propagation

Type values as **value ± σ**. The ± key is the long-press option on (−), and it is also on the f(x) page. For example:

`(5.03 ± 0.02) × (2.1 ± 0.1)` → **10.56 ± 0.50** (relative ± 4.8 %)

- **With units:** put the unit (from the **units** key) after the uncertainty, and it applies to both numbers: `10 ± 0.001 mm × 1550.1 ± 0.001 nm` → **(15501.0 ± 1.6) mm·nm**. You can also give the value and the uncertainty their own units, and the uncertainty is converted to the value's unit: `10 mm ± 1 nm`. Adding values whose units don't match is reported.

- **How it's calculated:** first order, for independent inputs, using numeric partial derivatives. Any function and either angle mode works: `sin(0.5 ± 0.01)`, `(12.0 ± 0.3)/(4.00 ± 0.05)²`, and so on.
- **The uncertainty budget:** tap the result for a table of each input's sensitivity, contribution and share of the total.

<p><img src="img/uncertainty.png" width="240" alt="Uncertainty budget"></p>

### Units

Units are written with an underscore, as on the TI-89: `_m`, `_kg`, `_s`, `_ft`, `_N`, `_J`, `_eV` and so on. Pick them from **menu → Units**, or type them.

- **The Units sheet** lists about 300 units in 130 quantities, from length and pressure to GVD (fs²/mm), D* and noise densities (V/√Hz). Search it by name (*debye*, *torr*). Type any combination in its box, such as `W/(m·K)` or `mW/(cm²·nm)`, and tap **Insert**.
- **Every unit computes correctly.** Giac, the CAS engine, misreads some names (it takes `_Da` as deca-are). CalcShelf hands those to it in SI form, so `3_Da→_kg`, `1_kn→_m/_s` or `2_furlong→_m` come out right.
- **Temperatures:** `20_°C→_°F` gives 68 °F. In other calculations a temperature counts as a difference.
- **Combined units are tidied:**
  - The same unit above and below cancels: `5_W/(_m·_K)·2_m` gives **10 W/K**.
  - Units of one kind mixed together go to SI: `3_ft·2_m` gives **1.8288 m²**, and `5_mm·2_km` gives **10 m²**.
  - Several units that make a common named unit become it: `100_J/4_s` gives **25 W**, and `3_V·2_A` gives **6 W**. N·m stays N·m, because it is usually a torque.
  - A unit you ask for with **→** is kept as written, for example `25_W→_J/_s`.
- **Your own units and constants:** open **const → Mine**.
  - A unit has a symbol and a definition, for example `_thou = 25.4 µm`. It then works in the CAS, the conversion tool and its lists.
  - A constant has a name and a value, for example `lref = 1550.12 nm`. It becomes a CAS variable in every document.

- **Clean results.** Results come out with tidy unit names: `9.81_m/_s²·2_kg` → **19.62 kg·m/s²**.
- **Convert chips.** The newest answer has one-tap chips, such as **→ N**, **→ kN** and **More…**. **More…** takes any compatible unit.
- **Older answers** convert from their tap menu.

### Menus and catalog

**menu** opens the CAS menu, grouped like a TI calculator's:

- **Actions:** Define, Recall definition, Delete variable, Clear a–z, Clear history, Variables, and the library.
- **Number:** decimal and fraction conversion, factor, lcm and gcd, remainders, rounding, complex-number tools, primes and divisors, number bases.
- **Algebra:** solve, factor, expand, zeros, numerical solve, systems, polynomial tools, fraction tools, expression conversion, trigonometry.
- **Calculus:** derivatives, integrals, limits, sums and products, series, differential equations.
- **Probability, Statistics and distributions, Matrix & Vector** (including eigenvalues and LU/QR decompositions), **Finance**, **Functions & Programs**, and **Units**.

Most items insert a template; fill in its boxes and press enter. The **catalog (▤)** is a searchable list of every command, with its syntax and a short description.

### Settings

| Setting | Choices |
|---|---|
| Angle | Radian, Degree |
| Calculation mode | Auto, Exact, Approximate |
| Display digits | Float 6, 8, 10, 12 |
| Number format | Normal, Sci, Eng (exponents in multiples of 3) |
| Decimal under exact answers | On, Off |
| Digit grouping | On, Off |
| New line starts from ans | On, Off |
| Complex results | a+bi, Real only |
| Emulated calculators | One tab, or several running at once ([see below](#adding-and-switching)) |
| Theme | System, Light, Dark |

---

## Other tabs

Add these from **+**.

- **Basic Calculator.**
  - A phone-style calculator with large round keys: **AC ( ) % ÷** on top, the digits, **+ − ×** down the right and **0 . ⌫ =** along the bottom.
  - × and ÷ are worked before + and −. A live answer shows under the entry as you type.
  - **( )** is one key: it opens a bracket, or closes one once there is something to close. Unclosed brackets close themselves at **=**. A number next to a bracket multiplies: 2(3+4) = 14.
  - **%** divides by 100, except after + or −, where it is a percent of what comes before: 50 + 10% = 55, 50 − 10% = 45.
  - **⌫** deletes one character; hold it to clear. **AC** clears the entry. The last results stay above the display.
  - After **=**, an operator carries on from the answer and a digit starts fresh.
- **Graphs.**
  - Plot functions; pan with one finger and pinch to zoom.
  - **Trace:** tap a curve.
  - **Zoom** and **Window** presets.
  - **Plot types:** function, parametric, polar and scatter.
  - **Analysis:** zero, minimum, maximum, intersection, dy/dx and integral.
  - **Table of values.**
- **Lists & Spreadsheet.**
  - Named columns, column formulas, and cells that hold math.
  - **Statistics:** one- and two-variable statistics; linear, quadratic, exponential and power regressions.
  - Pick one of these from the menu to plot it.
- **Notes.** Text blocks with live math boxes that evaluate, as on the TI-Nspire.
- **Program Editor.**
  - Write TI-Basic functions and programs (`Func…EndFunc`, `Prgm…EndPrgm`).
  - A program can then be called from the CAS tab like any built-in function. The editor starts with a Fibonacci example.
- **Variable Solver.** Every formula in CalcShelf, from the library and from each module, in one list, solved from the values you know.
  - **The variables:** each formula's variables are matched to named quantities (vacuum wavelength λ₀, refractive index n, temperature T, donor density N_d …), so a value you enter feeds every formula that uses it. Each variable has a short description, and other names it goes by (N_a is also p₀ in p-type material).
  - **Enter what you know** in any unit (pick it from the menu, or type `1550 nm`). Every formula left with one unknown is solved, and its result feeds more formulas, until nothing more follows. **Your values** stay at the top, then **Calculated**.
  - **Unit menus on results:** each calculated value and constant has a unit menu, so a transfer time can show in s, min or h, or a density in cm⁻³ or m⁻³. **auto** picks a prefix that keeps the number readable. The choice is kept, and it is also the unit you type in if that value later becomes one you enter.
  - **How** on a calculated value shows the formula it came from, rearranged for that value, and the same with your numbers in it. **In terms of your values** follows the chain back to one formula in what you entered.
  - **One more value calculates more** lists the variables that would solve the most further formulas.
  - **⚠** marks a value two formulas disagree on: usually an input is off, or a formula doesn't apply here.
  - **⋯ → Ignore this variable** leaves out a variable you don't need, with the formulas that use it; **Ignore this formula** (under How) leaves out one formula; **Which formulas** turns whole sections on or off. **Reset values** clears what you entered.
  - Physical constants (c, h, k_B, e …) are filled in; tap **Change** to use another value. Approximations such as n₀ ≈ N_d are formulas too, used only in the direction that makes sense, and after the exact formulas.
  - **Formulas** lists the master list: each formula, where it comes from, and what it still needs. A module's formulas join it when you install the module.

<p><img src="img/vsolve.png" width="240" alt="Variable Solver: N_d and n_i give n₀, p₀ and E_F − E_Fi, with the mass-action law rearranged and filled in"></p>

- **Differential Equations.** Solves ordinary differential equations of any order, and systems of them.
  - **Equations:** type derivatives with primes (y′, y″: the **′** key under the equation, or 2nd **=** on the keypad), or as dy/dt, d²y/dt², d/dt(y) or diff(y,t). For a system, tap **+ equation** and give one equation per unknown, like x′ = y and y′ = −x. `xy` means x·y here.
  - **Conditions** (optional): y(0) = 1, y′(0) = 0. All at one point is an initial value problem. At two points (y(0) = 1, y(π/2) = 2) it is a boundary value problem, solved exactly.
  - **Variable:** *auto* takes it from dy/dt, else t if the equation has t, else x. **From** and **To** set the range of the numeric solution and its plot (from the initial point to 10 more by default). **Table step** sets the table's spacing.
  - **Solve** (or enter) gives:
    - **Exact solution** from Giac, with c₀, c₁ … for the constants when conditions are missing. Linear systems with constant coefficients use the Laplace transform (conditions at 0). Decimals are read as fractions. **Insert** puts it in the CAS tab, **Define y(t)** stores it as a function there, and **Graph** opens it in Graphs.
    - **Numeric solution** (adaptive Runge–Kutta, Dormand–Prince 5(4)) whenever every initial value is given: works for nonlinear equations too. The plot shows the unknowns (and y′ dashed for one equation) against the variable, or, for two or more components, a **Phase plane** of any two. One first-order equation also gets its slope field; without a condition you see the slope field with several solution curves. Below: **Values at t =** any point, and a **Table** you can copy as CSV.
  - **Examples** loads 14 worked equations, from exponential decay to the Lorenz system. Angles are radians in this tab.

<p><img src="img/diffeq.png" width="240" alt="Differential Equations tab: logistic growth with its slope field"></p>

- **Unit Converter.** It has four parts:
  - **Units:** choose a quantity, then pick the From and To units from the dropdowns. For a unit that isn't listed, choose *Other unit…* and type it, for example W/(m·K).
  - **Fractions and units in the value:** type `3/8`, `1 3/8`, `1-3/8` or `⅜`, and add a unit if you like: `3/8in`, `1-1/2"`, `12.7 mm`. A unit typed after the value becomes the From unit. `"` means inches and `'` feet.
  - **Value fields use the CAS keypad**, here and in the formula solver, module calculators, the triangle solver and tool settings. A row above the toolbar adds **/** and a space for fractions, units (**in**, **"**, **ft**, **mm**) where a value can carry one, **⌨** to use the phone keyboard for that field instead, and **done**. **enter** and **done** move to the next field, or run the form (Calculate, Solve) after the last one. Tap anywhere else to put the keypad away.
  - **Optics** has five calculators:
    - **Δν ↔ Δλ:** enter a centre wavelength or frequency and a width Δλ or Δν, then pick the unit to show the width in. For example, an OSA resolution of 0.02 nm at 1550 nm is 2495.7 MHz. It also gives the coherence length, Q and the photon equivalents of the centre.
    - **Beam:** a Gaussian beam (wavelength, waist, M²) through free space, thin lenses, mirrors, glass slabs or any ABCD matrix. It plots w(z) and gives the new waist and its position. Add a target waist to see the coupling efficiency (mode matching).
    - **Dispersion:** pick a glass or crystal (or enter Sellmeier coefficients) and a wavelength. You get n, the group index, β₂, D, β₃, the zero-dispersion wavelength, and the delay, GDD and TOD of a thickness, with a plot against λ.
    - **Etalon:** a Fabry–Pérot from its length, index and mirror reflectances. You get the FSR, finesse, linewidth, Q, photon lifetime and contrast, with the transmission curve.
    - **Thin film:** reflectance of a layer stack (transfer matrices) against wavelength, at any angle and polarisation. Thicknesses are in nm or quarter waves, and indices can be complex (n+ki). There are presets for an MgF₂ AR coat and quarter-wave mirrors.
  - **Number base** and **Decibels.**

---

## Constants, formulas, trig and conversions

Open this from **const** on the toolbar, or from the main menu. It has four tabs: Constants, Formulas, Convert and Mine. The tabs, the search box and the category chips stay at the top while the list scrolls.

- **Constants:**
  - The CODATA physical constants, plus material and optical data (refractive indices, dn/dT, and so on).
  - Each one can be shown in several units.
  - Search by name, for example *Planck*, *BK7* or *dn/dT*.
  - Tap a constant to insert it, or to open it in the conversion tool.
- **Formulas:** solvable formulas by category, with every formula from your installed modules (a chip for each: Optics, Machinist, Computer Science, Periodic Table; a module formula that repeats a built-in one appears once). Pick the unknown, fill in the other variables, and tap **Solve**.
  - Each variable with a unit has a unit menu. It starts on **units**, which uses your numbers as you type them, so keep them consistent (all SI, for example).
  - Pick a unit, such as **mm** or **in**, and CalcShelf converts that value. Pick one for the unknown to get the answer in that unit.
  - Angles start in the calculator's angle mode; pick **°** or **rad** to override it.
  - **Trigonometry** (a chip in Formulas) starts with:
    - **Triangle solver:** SSS, SAS, ASA, AAS, and the ambiguous SSA case, which shows both triangles. It gives the area, perimeter, heights and the circumradius and inradius, with a scaled drawing.
    - **Trig identities:** about 40 identities and an exact-value table. Insert any one, or have the CAS verify it.
- **Convert:** the same tool as the Unit Converter tab.

<p><img src="img/trig.png" width="240" alt="Triangle solver"></p>

---

## Modules

A module is a tab for one subject: formulas, calculators, tables, constants and reference text. Everything works inside the module's tab, using the CAS, so you don't go back to the CAS tab. Every module's formulas also join the Variable Solver. CalcShelf comes with four:

- **Optics:** light and photons, geometric optics, diffraction, Gaussian beams, cavities and thin films, fibers, frequency combs, detection, materials and data. It holds every optics formula and constant from the library, the optics tools (Δν ↔ Δλ, Gaussian beam, dispersion, etalon, thin film), and calculators such as wavelength ↔ frequency ↔ photon energy, a Gaussian beam with its plot, a cavity, a step-index fiber and a comb beat note. It also has about 225 formulas that follow the topics of Saleh & Teich, *Fundamentals of Photonics*, and Neamen, *Semiconductor Physics and Devices*: rays and Fourier optics, resonators, polarization and thin films, waveguides, photons and atoms, lasers, semiconductor photonics and detectors, acousto-, electro- and nonlinear optics, communications, carrier physics, junctions and transistors. Each one names the chapter it follows. Five more sections follow Svelto, *Principles of Lasers* (**Laser design**), Hecht, *Optics* (**Classical optics**), Agrawal, *Fiber-Optic Communication Systems* (**Fiber links & receivers**) and *Nonlinear Fiber Optics* (**Nonlinear fiber optics**), and Rullière, *Femtosecond Laser Pulses* (**Ultrafast pulses**). Their variables are in SI units, so pick cm⁻³, eV, µm, ps or fs² in the unit menus.
- **Machinist:**
  - **Speeds & feeds:** spindle speed, surface speed, feed rate, chip load, removal rate and cutting time, with a cutting-speed table.
  - **Threads:** unified, metric and NPT tap drills, pitch ↔ TPI, tap drills for a thread percentage, thread dimensions and three-wire measurement.
  - **Drills:** every number, letter, fractional and metric drill with its inch and mm size, the threads it is the tap drill for and the screws it is a clearance hole for (search *1/4-20* or *M6* to find them), plus clearance-hole tables, drill point length and countersink depth.
  - **Shop math:** decimal to fraction, inch ↔ mm, bolt circles, sine bar, taper, chord and sagitta, bar stock weight and surface finish.
  - **G & M codes:** G codes, M codes, address letters and canned-cycle formats.
  - **Stiffness & flexures** and **Contact & dynamics** (following Soemers, *Design Principles for Precision Mechanisms*): stiffness through a transmission, series and parallel springs, bars, cantilevers, shafts and tubes in torsion, leaf-spring parallel guides (stiffness, shortening, stress, buckling, reinforced springs), cross and folded sheet flexures, notch hinges, Hertz contact of spheres and cylinders with the contact stiffness, natural frequency, impact force, dynamic position errors, inertia match, gravity balance with a zero-length spring, Abbe and cosine errors and thermal expansion.
  - **Formulas:** spindle speed (inch and metric), feed rate, removal rate, spindle power, cutting time, pitch and TPI, surface finish, tap drill for a thread percentage (inch and metric), pitch and minor diameters, thread height, three-wire measurement and best wire, drill point length, countersink depth, bolt-circle hole spacing, sine bar, taper per foot and taper angle, sagitta and arc length, and round, hex and square bar weight. They are in Formulas (const) and the Variable Solver: enter a surface speed, tool diameter, flutes and chip load, and it gives the rpm, feed rate and removal rate.
- **Periodic Table:** opens on the periodic table, in landscape.
  - **Colour by** category, block, state, electronegativity, atomic radius, ionization energy, electron affinity, melting or boiling point, density, atomic mass or heat capacity (with a scale).
  - **Tap an element** for its mass, electron configuration and shells, oxidation states, electronegativity, radii, all its ionization energies, electron affinity, state, melting and boiling points, density, heat capacity, discovery, and its isotopes with their masses and natural abundances. **Insert molar mass** puts it in the CAS tab.
  - **Molar mass** works out a formula's molar mass and mass percentages: `H2SO4`, `Ca(OH)2`, `CuSO4·5H2O`, `K4[Fe(CN)6]`.
  - The **Elements** and **Isotopes** chips are the data as searchable tables, and **Formulas** has moles, concentration, the ideal gas law and dilution for the Variable Solver.

<p><img src="img/periodic.png" width="560" alt="Periodic Table module"></p>

- **Computer Science** (tab **CompSci**):
  - **Subnetting:** the **IPv4 subnet calculator** takes an address with a prefix (`192.168.10.37/26`), a netmask (`10.20.30.40 255.255.240.0`) or a wildcard, and gives the network, broadcast, netmask, wildcard, host range, host count, class, type (private, CGNAT, loopback…) and the address bits. It splits the network by number of subnets, new prefix or hosts in each, does VLSM for a list of host counts, and summarizes a list of networks into one prefix. The **IPv6 subnet calculator** expands and compresses addresses and gives a prefix's network, first and last address, size, number of /64s, reverse DNS name and smaller prefixes inside it. Tables of every CIDR prefix /0–/32 and the special address ranges.
  - **Bits & bytes:** storage size in bits, bytes, kB/KiB, MB/MiB, GB/GiB, TB/TiB and PB/PiB; a drive's advertised size as the computer shows it (2 TB = 1.82 TiB); bits and bytes; bits needed for N values; SI and IEC prefixes; powers of 2.
  - **Data rates:** bit/s ↔ B/s, transfer time from size and line rate (with link efficiency), and the bandwidth–delay product.
  - **RAID & ZFS:** pick a layout (RAID 0, 1, 5, 6, 10, 50, 60, ZFS stripe, mirrors, RAIDZ1/2/3 or Unraid), the number of disks, groups (spans or RAIDZ vdevs) and disk size, and see the usable capacity (also after ZFS's 1/32 slop space), space efficiency, failures it survives, and sequential and random speed relative to one disk. A table compares every layout, including dRAID, and a calculator gives the rebuild time and the chance of an unreadable sector during a rebuild. **ZFS notes** cover slop space, vdev speed, growing pools, SLOG, L2ARC and special vdevs.
  - **Numbers:** the number base converter, bitwise AND/OR/XOR/NOT and shifts, two's complement, integer types, IEEE 754 formats and an ASCII table.
  - **Reference:** common ports, algorithm complexity and HTTP status codes.
  - **Formulas** for the Variable Solver: transfer time, bandwidth–delay product, Amdahl's law, CPU time, Little's law, availability, parity array capacity and efficiency, password entropy, the birthday bound and the Nyquist bit rate.


<p><img src="img/optics-module.png" width="240" alt="Optics module"> <img src="img/machinist-module.png" width="240" alt="Machinist module: nearest drills"></p>

**Using a module.**

- **Open it:** tap **+** and pick it under **Modules**.
- **Find things:** the chips at the top are its sections. The search box searches the whole module.
- **All formulas** (the first chip) lists every formula and calculator in the module, grouped by section or sorted A–Z.
- **Values** can be fractions (`3/8`, `1 3/8`, `1-3/8`, `⅜`) and can carry their own unit, for example `3/8 in` or `9.525 mm` in a field that is in inches. The same works in the formula solver.
- **Calculators** compute as they open. Change a value, menu or unit and the results update by themselves (**Calculate** and **enter** also work). Each result has a unit menu where it makes sense, and **Copy**.
- **Formulas** solve for any variable, with unit menus as in the library.
- **Tables:** type to filter. In size tables such as the drill charts, type a number to see the 12 nearest sizes. Chips choose inches or mm.
- **Constants** can be shown in other units and stored in a CAS variable.

**Adding modules.** CalcShelf asks Android for no permissions, so your browser downloads modules and CalcShelf imports them.

1. Tap **+** → **Manage modules…** → **Browse modules ↗**. The module repository opens in your browser.
2. Download the module's `.json` file.
3. Back in CalcShelf, tap **Import a module file…** and pick it.
4. Check its name and contents, and tap **Install**.

**Managing modules.** **Manage modules…** (also **Modules** in the main menu) lists the installed modules. From there you can:

- **Open** a module.
- **Save file:** save a copy of a module.
- **Remove** a module you imported.
- **Change the repository address:** any `https://` address works.

A module you import with the same name as a built-in one replaces it; removing it brings the built-in one back.

**Safety.** Modules are data only. CalcShelf checks each file, draws every screen itself, and only lets a module's expressions compute: they can't change your variables or settings, read files or reach the internet. A module's numbers are only as good as its author's data, so install modules from people you trust.

**Making your own.** See [docs/MODULES.md](MODULES.md) for the format, and start from the example module in the repository's `modules` folder.

---

## TI-36X Pro

<img src="img/ti36.png" width="240" align="right" alt="TI-36X Pro"> <img src="img/ti36-night.png" width="240" align="right" alt="TI-36X Pro night display">

This is a recreation of the current TI-36X Pro's keypad, MultiView display and menus. It runs on the CAS engine, so it is not an emulation and needs no firmware.

Open it from **+ → Emulated calculator → TI-36X Pro** (under *TI scientific*). With one emulator tab, switching that tab to another calculator keeps the TI-36X Pro's memory for when you switch back.

- **Keys** are where they are on the real calculator, with their 2nd legends above them. Press **2nd** for the second function.
- **Multi-tap keys** work as on the real calculator: tap again within 1.6 s for the next legend. These keys are:
  - ln / log
  - e□ / 10□
  - π / e / i
  - sin, cos and tan, with their inverses
  - ! / nCr / nPr
  - x / y / z / t / a / b / c / d
- **Menus:**
  - **math:** MATH, NUM, DMS, R◂▸P and HYP.
  - **random:** RAND and PRB.
  - **base n:** conversions, number types and logic.
  - Also: data and statistics with regressions and distributions; table of f(x); num-solv, poly-solv and sys-solv; matrix and vector editors; constants; convert; expr-eval; op and set op.
- **Answers:** exact or decimal, fractions and mixed numbers, DEG/RAD/GRAD with DMS, and complex numbers in a+bi or r∠θ form.
- **Contrast** is 2nd − and 2nd +, as on the real calculator.
- **Night or Paper display:** tap the open TI-36X Pro tab and choose **Screen style**, or use **Settings → Calculator screens**. The style is shared with the emulated calculators.
- **Export history (CSV)** and **Reset** are in the same tab menu.

<br clear="right">

---

## Emulated calculators

These run the calculators' own operating systems on emulator cores. The calculator behaves exactly like the real one, including its menus, apps, programs and quirks.

### Adding and switching

- **Add one:** tap **+ → Emulated calculator**, pick a model, and then load its OS (TI) or just open it (HP). The tab is named after the model (TI-89, V200, HP 48GX …); rename it if you like.
- **Change model or OS:** tap the open emulator tab and choose **Replace OS or change calculator**.
  - **Each model keeps its own OS and memory**, so you can switch back and forth.
  - Choosing an OS file that belongs to another model switches to that model automatically.
  - **Installed** marks each model whose OS, ROM or system files are on the phone, with the file's name, size and date. Models without it show what to load. A model's own page says **Installed** or **Not installed**.
- **Several at once:** turn on **Settings → Emulated calculators → Several, running at once**.
  - Each emulator tab is then a different model. Picking a model that is already open takes you to its tab.
  - Background tabs keep running at their own speed, so a long program keeps going while you use another tab.
  - This uses more battery and memory; the TI-Nspire alone needs about 330 MB.

<p><img src="img/tabs.png" width="240" alt="Several emulator tabs"></p>

### What every emulator page has

- **☰ menu:** files (send programs or documents, screenshots), snapshots or save, restart, replace OS, screen style, and speed.
- **Screen style is one setting for every calculator:** **Standard** (each calculator's own colour), **Paper** or **Night**. Change it in **Settings → Calculator screens**, from an emulator tab's menu (tap the open tab, **Screen style**), or in any calculator's own ☰ menu; every calculator and the TI-36X Pro follow. On the TI-Nspire's colour screen, Night darkens the screen.
- **Any window shape:** the screen is as wide as the window. When the window is wider than tall (landscape, split screen, a tablet), the screen is on the left and the keys on the right.
- **The clock follows the phone** on every calculator that has one:
  - **TI-89 Titanium, TI-92 Plus, Voyage 200** (AMS 2.07 or later): set when the calculator starts, when you come back to the app, and every 10 minutes. **Clock follows the phone** in the ☰ menu turns this off. The original TI-92 has no clock.
  - **TI-84 Plus and TI-84 Plus Silver Edition:** set when the calculator starts and when you come back to it; it then runs on the phone's clock.
  - **HP 48 and 49:** set from the phone when the calculator starts, when you come back to the app, and every 10 minutes.
  - **TI-Nspire CX II:** its clock runs on the phone's clock (the OS doesn't show it; it dates your files).
- **⌨ type:** type text with the phone keyboard. CalcShelf presses the right keys for you.
- **Long-press a key** to choose its 2nd, ◆, shift or alpha function. Arrows and ⌫ repeat while held.
- **Hardware keyboards:** letters, digits, arrows, Enter, Backspace and Escape all work.
- **Speed:** real speed by default. Faster settings help with long programs and graphs.
- **Saving:** state is saved automatically, and the calculator resumes exactly where you left it.

### TI-Nspire CX II CAS

<img src="img/nspire.png" width="240" align="right" alt="TI-Nspire CX II CAS">

This runs the real TI-Nspire OS on **Firebird**, the community TI-Nspire emulator.

**What you need.** The CX II can't be emulated with TI's OS file alone. Firebird also needs the calculator's own boot and system files, dumped from a calculator you own:

| File | Typical name | Needed |
|---|---|---|
| Boot ROM **with its keys** | `injected_btrom.img` | Yes |
| Manufacturing data | `manuf.img` | Yes |
| Boot loader | `btldr.img` | Yes |
| Installer | `instl.img` | Yes |
| Diagnostics | `diags.img` | Optional |
| The OS | `TI-NspireCXIICAS-6.x.x.tcc2` from education.ti.com | Yes |

The OS loader (`osldr.img`) isn't needed. A boot ROM *without* keys (plain `btrom.img`) won't work; you need the one with keys injected.

**Getting the files.** The dumps are made on the calculator with community tools:

1. Install **Ndless** (ndless.me) on a CX II whose OS version it supports.
2. Run a dumper such as **PolyDumper** to save the system files.
3. Add the keys to the boot ROM with **eMMUlate**.

The Firebird project and the TI-Planet community document the current steps. Follow them for your OS version, because the supported versions change over time.

**Setting it up:**

1. Add an emulator tab, choose **TI-Nspire CX II CAS → Choose system files and OS…**, and select all the files at once. Names don't matter; CalcShelf recognises each file by its contents and tells you if one is wrong or missing.
2. Press **Install the OS**. CalcShelf builds the flash from your files and runs TI's own installer. This takes about two minutes, once: about 30 s to send the OS, then about 70 s for the first start.
3. Choose your language on the calculator. After that, the calculator resumes in about a second.

**Using it:**

- **The clickpad:**
  - Tap its edge to move like the arrows; tap its centre to click.
  - Hold it to grab.
  - The keypad is the CX II's.
- **⌨** types into the calculator. Exponents go into the raised box and are left with →.
- **Menu:**
  - **Send documents:** `.tns` files go to My Documents.
  - **Save screenshot**, **Save state now**, **Restart**.
  - **Replace OS:** send a newer OS file.
  - **Erase this calculator:** removes its flash, state and system files from the phone.
- **Speed:** busy work runs at about half the real calculator's speed; idle screens are instant. The status line shows the current speed.

<br clear="right">

### TI-89 Titanium

<img src="img/ti89.png" width="240" align="right" alt="TI-89 Titanium">

This runs **TI AMS** on the **TiEmu** core (from Graph89).

- **What you need:** a TI-89 Titanium or TI-89 OS upgrade (`.89u`), free from education.ti.com, or a ROM dump (`.rom`) of your calculator.
- **Setting it up:** add an emulator tab, choose **TI-89 Titanium → Choose OS file or ROM…**, and pick the file.
- **Keys:** the keypad is the 89's, with 2nd (blue), ◆ (green) and alpha (purple) legends.
  - Tap 2nd, ◆, shift or alpha to latch it; the keys then show their alternate functions.
  - Long-press a key to choose its function directly.
- **Typing (⌨):** text is converted to TI characters as it's typed, for example `->` becomes →, `<=` becomes ≤, and `sqrt(` becomes √(. The chips give π, √, ∫, ∞, θ and more, and recent entries are kept.
- **Command finder (🔍):** a searchable reference of more than 360 TI-89 commands, with syntax, a description and where the command is found on the calculator. **Insert** types it for you.
- **Menu:**
  - **Send programs or variables:** `.89p`, `.89e`, `.89f`, `.89g`, `.89k` and more.
  - **Received files:** what you send from Var-Link appears here to save.
  - **Save screenshot**, **Save snapshot** and **Restore snapshot**.
  - **Clock follows the phone** (on by default), **Set clock to phone time now**, **Restart**, **Replace OS**.
- **Settings:** screen style (Standard, Paper, Night, shared by every calculator), grayscale for games and pictures, pixel grid, and speed (Real, 2×, 4×, or full speed while busy).

<br clear="right">

### TI-92, TI-92 Plus, Voyage 200

<img src="img/v200.png" width="560" alt="Voyage 200, Graph89 layout">

These use the same TiEmu core, with Graph89's landscape layout: every key is where it is on the real calculator.

- **Voyage 200:** the F1–F8 keys run under the screen.
- **TI-92 and TI-92 Plus:** F1–F8 sit in two columns to the left of the screen.
- **All three:** the cursor pad and number block are on the right, and the QWERTY keyboard is below. Each key shows its 2nd and ◆ legends.

**Landscape only.** On the phone, CalcShelf turns the screen to landscape while one of these is open. In a window taller than wide (split screen, a tablet held upright, or rotation locked), the page turns itself so that you can just rotate the device.

**What you need:**

- **TI-92 Plus:** a `.9xu` OS upgrade or a ROM dump.
- **Voyage 200:** a `.v2u` OS upgrade or a ROM dump.
- **Original TI-92:** a ROM dump; it has no OS upgrade files.

<p><img src="img/ti92plus.png" width="560" alt="TI-92 Plus, Graph89 layout"></p>

### TI-84 Plus family and other Z80 models

<img src="img/ti84.png" width="240" align="right" alt="TI-84 Plus Silver Edition">

These run the **TI-OS** on the **TilEm** core.

| Model | Load |
|---|---|
| TI-84 Plus Silver Edition, TI-84 Plus, TI-83 Plus SE, TI-83 Plus | an OS file (`.8xu`) or a ROM dump |
| TI-73 Explorer | an OS file (`.73u`) or a ROM dump |
| TI-83 / TI-82 STATS, TI-82, TI-85, TI-86, TI-81 | a ROM dump |

**Using them:**

- Each model has its own keypad, with its 2nd and alpha legends in that model's colours.
- **Send programs, variables or apps:** `.8xp`, `.8xg`, `.8xk` and so on.
- **Auto-contrast** evens out the dark contrast that a real OS often sets; it's in the menu.
- **Snapshots**, **Restart** and **Replace ROM or OS** are in the menu too.

<br clear="right">

### HP 48GX, HP 48SX, HP 49g+, HP 49G

<img src="img/hp48gx.png" width="240" align="right" alt="HP 48GX"> <img src="img/hp49gplus.png" width="240" align="right" alt="HP 49g+">

These run **HP's own ROMs** on the **Emu48** core. The ROMs are included, so the calculators are ready to use with no setup:

- **48GX:** revision R.
- **48SX:** revision E.
- **49g+ and 49G:** ROM 2.10.

**First start.** A new calculator asks *Try To Recover Memory?*, and CalcShelf answers NO for you. Then you'll see *Memory Clear*, as on a real calculator. The 49 models start in algebraic mode; use **MODE** to switch to RPN.

**Keys:**

- The keypads match the real calculators. Left-shift and right-shift legends are in each model's colours: orange and blue on the 48SX, purple and teal on the 48GX, blue and red on the 49s. Alpha letters are on each key.
- **◀ and ▶** shift the next key, and the keys then show their shifted functions. **α** is alpha; **α α** locks it.
- **Long-press** a key to pick its left-shift, right-shift or alpha function.
- **The HP 48's A–F keys** show the labels of the menu on screen (VECTR, MATR, LIST …), and change as the menu changes.
- **Arrows and ⌫** repeat while held. Holding a menu key shows its full name, as on the real calculator.

**Typing (⌨).** Characters are pressed as keys: letters use alpha lock, and ( [ { " « use the shift keys. You can also choose **Put it on the stack as text** to get a string object.

**Menu:**

- **Load an object:** `.hp` or `.lib` binaries, or a text file, go on stack level 1.
- **Save screenshot**, **Save now**.
- **Restart:** like ON+C; memory is kept.
- **Memory clear.**
- **Speed:** Real, 2×, 4× or Max (about 30× a real 48GX).
- **Screen style:** Standard, Paper or Night (the same for every calculator).

**Memory** is saved every 20 seconds and when you leave the app. On the 49 models this includes the flash memory (port 2).

<br clear="right">

---

## Web version

The same app runs in a browser at **[netadmindave.github.io/CalcShelf](https://netadmindave.github.io/CalcShelf/)**: on a computer, an iPhone or an iPad. It is tested in Chrome; Edge is the same engine, and Firefox and Safari (including on iPhone and iPad) should work, but are less tested.

- **Offline:** after the first visit the app works without a connection. Each emulator is kept for offline use the first time you open it. A new version loads by itself the next time you open the page online.
- **Install it:** in Safari on an iPhone or iPad, **Share → Add to Home Screen**; in Chrome or Edge, the install icon in the address bar. It then opens in its own window, without the browser's bars.
- **Your data stays in that browser:** tabs, variables and the firmware you load are kept in the browser's storage for this site, on that device only. Clearing the site's data removes them, so use **Back up**. A backup made in the Android app restores in the web version, and the other way round.
- **Saved files** (backups, exports, screenshots) go wherever the browser puts downloads; on an iPhone, Safari asks, and they go to the Files app.
- **Screen orientation:** the TI-92, TI-92 Plus and Voyage 200 ask for landscape, but most browsers (all on an iPhone) can't lock it, so turn the device yourself.
- **Firmware:** the web version, like the app, contains no TI code. Load your own OS or ROM as on the phone.
- **iPhone and iPad:** the TI-Nspire is the heaviest emulator; if iOS runs short of memory it may reload the page in the background.

## Backup and restore

- **Back up** (main menu) saves all tabs, CAS variables and history as a `.tns.json` file, **with the firmware** of your emulated calculators.
  - CalcShelf keeps a copy of every OS file, ROM dump and TI-Nspire system file you choose for a calculator. Choosing another for the same calculator replaces its copy.
  - A backup with firmware can be large (about 25 MB with the TI-Nspire OS). It holds your own ROM dumps, so keep it to yourself.
- **Where files go:** backups, CSV exports, screenshots and saved calculator files go to **Downloads/CalcShelf** on the phone (on Android 7–9, to Android/data/com.calcshelf/files/Download).
- **Back up without firmware** saves the small backup: tabs, variables and history only.
- **Restore from backup** replaces the current tabs with a backup. If it has firmware, the copies are restored and each calculator installs its firmware the first time you open its tab. The TI-Nspire's files are put in its setup screen: tap **Install**.
- **Moving from 2.7.5 or older:** 2.7.6 has a new app ID (com.calcshelf) and installs beside the old app. Back up in the old app (it saves to Downloads/TI-89), restore that file in 2.7.6, and choose each calculator's OS or ROM again, because backups from 2.7.5 don't hold firmware.
- **Emulated calculators** keep their memory (programs, variables) separately on the phone:
  - **TI calculators:** use each one's snapshots, or send their files to the computer through Var-Link and keep those.
  - **HP calculators:** use **Load an object** to bring programs back.

---

## Troubleshooting

| Problem | Try |
|---|---|
| A TI calculator says the OS file didn't work | Make sure it's the OS for that model: `.89u` for the TI-89, `.9xu` for the 92 Plus, `.v2u` for the V200, `.8xu` for the 84/83 Plus. For other models use a ROM dump. |
| The TI-Nspire says a boot ROM has no keys | Use the `injected_btrom` file from eMMUlate, not the plain `btrom`. |
| The TI-Nspire says the WebView is too old | Update **Android System WebView** (or Chrome) from the Play Store. |
| The TI-Nspire is slow | It runs at about half real speed while busy. Set **Speed → As fast as possible**, and close other emulator tabs. |
| An HP 49 gives *Invalid Syntax* for RPN input | It's in algebraic mode. Use **MODE → Operating mode → RPN**. |
| A calculator's keys seem to do nothing | It may be off or asleep: press **ON**. On the TI-Nspire, wait for the first start to finish. |
| The screen is too dark or too light | TI: use the calculator's own contrast keys (◆ + / ◆ − on the 89; 2nd ▲ / ▼ on the 84), or turn on auto-contrast for the Z80 models. TI-36X Pro: 2nd − / 2nd +. |
| A calculator got into a strange state | **☰ → Restart** keeps memory. **Replace OS** or **Memory clear** starts fresh. |
| The phone gets warm with several calculators | Turn off **Settings → Emulated calculators → Several**, or close tabs you aren't using. |

Problems and ideas are welcome as GitHub issues.
