
"use strict";
const TH_PLUS_EN={
1:{x:"Example: a student is 5 feet 9 inches tall. Converting: 5×30.48 + 9×2.54 = 152.4 + 22.86 = 175.3 cm ≈ 1.75 m. And a mass of 154 lb = 154×0.454 ≈ 70 kg.",a:"In Physics 1 and 2 you will meet imperial units in American textbook problems and CGS units (erg, dyne) in older electricity problems; mastering conversion is a condition for not losing easy marks. The full conversion tables are below this section.",m:"The most common mistake: converting in the wrong direction (multiplying instead of dividing). The rule: write the units themselves in the equation and cancel them algebraically — if the final unit is wrong, the conversion is wrong."},
2:{x:"Example: a copper rod 0.5 m long with a 2 cm² cross-section and a 60 °C difference between its ends: the flux = kA(ΔT/L) = 400 × 2×10⁻⁴ × (60/0.5) ≈ 9.6 watts — a small lamp's worth, leaking through the metal alone.",a:"Thermal conduction underlies the design of heat exchangers and processor heat sinks, and appears in thermodynamics and properties-of-matter courses. Understanding the gradual distribution prepares you for the diffusion equation and its solutions.",m:"Confusing heat with temperature: heat is energy (joules) and temperature is a state (kelvin/°C). A large cold body can hold more heat than a small hot one."},
3:{x:"Example: 0.5 kg of iron and 0.5 kg of water each received 10,000 J. ΔT for iron = 10000/(0.5×450) ≈ 44 °C, and for water = 10000/(0.5×4186) ≈ 4.8 °C only — a 9-fold difference.",a:"Specific heat enters food-calorie calculations, cooling-system design, and climate models (ocean currents as heat carriers). In the university lab you will measure it with an electrical calorimeter.",m:"Forgetting the mass in the law: Q = mcΔT has three variables; comparing two materials without fixing mass and energy together is an invalid comparison."},
4:{x:"Example: with the same temperature difference, section and length, the ratio of copper's flux to iron's = the ratio of k: 400/80 = 5 times. Likewise copper's thermal diffusivity is about 5 times larger, so the heat's effect reaches farther.",a:"Choosing materials for cookware, heat sinks and insulators is an engineering decision built on the k table. In properties-of-matter courses you will measure k by the graded-bar method (Forbes' method).",m:"Thinking a higher-k material is 'hotter': k describes the speed of transfer, not the temperature; after a long time everything equalises at equilibrium."},
5:{x:"Example: a 3 m aluminium rod (α = 23×10⁻⁶) heated from 20° to 120 °C: ΔL = 23×10⁻⁶×3×100 = 6.9 mm — seemingly little, but enough to crack a building if the expansion is prevented.",a:"Expansion gaps in bridges and rails, and bimetallic thermostats working by the difference of α between two bonded metals — direct applications in engineering and properties of matter.",m:"Using ΔT in kelvin or Celsius makes no difference (a temperature difference is the same), but the common mistake is inserting the final length instead of the original, or forgetting that expansion occurs in all dimensions."},
6:{x:"Example: a cube of volume 200 cm³ and mass 156 g: ρ = 156/200 = 0.78 g/cm³ — lighter than water, so it floats with 78% of its volume submerged.",a:"Density measurement by displacement is a standard method in properties-of-matter labs for identifying unknown materials and metal alloys, and it is the basis of the industrial hydrometer.",m:"Confusing mass, weight and density: density is a property of the material that does not change with sample size; a small and a large cube of the same wood have the same density."},
7:{x:"Example: water's surface tension is 0.072 N/m. For a drop of radius 1 mm, the excess Laplace pressure inside it is ΔP = 2γ/r = 2×0.072/0.001 = 144 pascals — a real pressure pulling the drop into sphericity.",a:"Capillarity explains water rising in plants' fine tubes and in soil, and surface tension underlies lung function (the surfactant in the alveoli). It is measured in the lab by the capillary-rise method.",m:"Thinking of surface tension as a solid 'skin': it is a molecular pull at the surface only, and it collapses instantly with any contaminant (soap)."},
8:{x:"Example: a sphere of radius 1 mm in oil of viscosity 0.5 Pa·s, denser than the oil by 100 kg/m³: its terminal velocity from Stokes ≈ (2/9)×(100×9.8×10⁻⁶)/0.5 ≈ 0.43 mm/s — a slowness that explains why sedimentation takes time.",a:"Stokes' law underlies Millikan's experiment measuring the electron's charge (oil drops in an electric field), blood sedimentation analysis, and centrifuge design.",m:"Applying Stokes at high speeds: the law is linear and breaks down when the flow becomes turbulent (large Reynolds number) — the limits of application matter as much as the law itself."},
9:{x:"Example: a hole 0.8 m below a tank's surface: the jet speed = √(2×9.8×0.8) ≈ 4 m/s, and if the jet then falls 1 m it travels horizontally ≈ 4×√(2×1/9.8) ≈ 1.8 m.",a:"Torricelli's law governs fountain design, tank drainage and irrigation systems, and it is a special case of Bernoulli's equation, which you will study in fluid mechanics.",m:"Measuring the depth from the tank's bottom instead of from the surface: h in the law is always the hole's depth below the free surface."},
10:{x:"Example: a gas at 3 atm with volume 2 litres expanded at constant temperature to 6 litres: P₂ = P₁V₁/V₂ = 3×2/6 = 1 atm.",a:"Boyle's law underlies lung function and breathing, vacuum pumps, and diving calculations (nitrogen bubbles and decompression sickness). It is a special limit of the ideal-gas law PV = nRT.",m:"Applying Boyle while the temperature changes (fast compression heats the gas): then the general law must be used, with absolute temperature in kelvin."},
11:{x:"Example: a 9-volt battery, a 4-ohm resistor and a lamp of 5 ohms in series: the current = 9/(4+5) = exactly 1 ampere, and the lamp's voltage = 5 volts.",a:"Ohm's law is the first law of circuit analysis in the electricity course; you will measure the V–I curve experimentally and extract the resistance from its slope, discovering that some elements (lamps) are non-ohmic because their resistance changes with temperature.",m:"Reading a resistor's value from its colour bands by eye is a common error; the bigger one: thinking a battery supplies a fixed current — a battery supplies a fixed voltage, and the current follows the resistance."},
12:{x:"Example: two resistors, 12 Ω and 6 Ω: in series = 18 Ω, in parallel = (12×6)/(12+6) = 4 Ω — the same two components, completely different results depending on the connection.",a:"Connection analysis underlies home distribution networks and circuit design; in the lab you will verify both equivalent laws by real measurement and compare with theory.",m:"A golden rule that is forgotten: the parallel equivalent is always smaller than the smallest branch — if your result is larger, your calculation is inverted."},
13:{x:"Example: a wire carrying 10 amperes, at 2 cm from it: B = μ₀I/(2πr) = (2×10⁻⁷×10)/0.02 = 10⁻⁴ tesla — about twice Earth's field, enough to deflect a compass needle clearly.",a:"Oersted's experiment (1820) is the birth point of electromagnetism as a unified science; from it came the lab's Helmholtz coils for producing uniform fields and calibrating measuring instruments.",m:"The field around a wire is circular, not 'away from the wire': the common mistake is drawing field lines like sun rays — they are closed circles around the wire, governed by the right-hand rule."},
14:{x:"Example: a coil of 300 turns carrying 2 amperes: the magnetomotive force = N×I = 600 ampere-turns. Double the current to 4 A and you get the same effect as 600 turns at 2 A.",a:"Electromagnets lift scrap cars, work in door locks and electric bells, and at giant scale in accelerator magnets and magnetic ore separators.",m:"Neglecting magnetic saturation of the core: beyond a certain point, more current does not increase the field because the core is saturated — the linear proportionality has limits."},
15:{x:"Example: a coil of 200 turns and area 0.01 m² in a field changing at 0.5 tesla/s: ε = N×A×(dB/dt) = 200×0.01×0.5 = 1 volt — a real voltage from a moving magnet alone.",a:"Faraday's law is the principle of generators, power stations, transformers, induction hobs and wireless phone chargers — half of modern electrical engineering.",m:"Confusing flux with the change of flux: a strong steady field generates zero; slow motion generates little. The governing variable is dΦ/dt."},
16:{x:"Example: R = 1 kΩ and C = 1000 μF: τ = RC = 1 second. After one second the voltage is 63%, after 3 seconds 95%, after 5 seconds 99.3% of the battery voltage.",a:"RC circuits set the timings of electronic circuits (oscillators, filters, camera flashes); in the lab you will draw the charging curve on an oscilloscope and measure τ from the logarithmic slope.",m:"Believing the capacitor 'fills' linearly or at exactly one τ: charging is exponential and completes practically after 5τ — reaching 100% theoretically needs infinite time."},
17:{x:"Example: a node receiving 7 amperes, with two branches leaving at 2 and 3 amperes: the third branch = 7 − 2 − 3 = 2 amperes by the node law alone, with no measurement.",a:"Kirchhoff's two laws are the tool for analysing any complex network in the circuits course, and every circuit-simulation program (SPICE) solves their equations numerically.",m:"Sign errors in the loop law: cross a resistor with the current and the voltage drops; cross a battery from − to + and the voltage rises — consistency of direction is a condition of the solution."},
18:{x:"Example: charges +9 and +1, 40 cm apart: the zero point is at distance x from the smaller one where 9/(40−x)² = 1/x², giving x = 10 cm from the small charge — a quarter of the distance, at the square root of the charge ratio.",a:"Drawing field lines is a basic skill for understanding antennas, voltage distribution in insulators, and particle acceleration; in the lab you will map a dipole's field with an exploring galvanometer.",m:"A zero 'field' point does not mean zero 'potential': potential is a scalar and can be large where the field is zero."},
19:{x:"Example: a 1500-watt air conditioner running 6 hours a day for a month: 1.5×6×30 = 270 kilowatt-hours — the largest item on summer bills, from one appliance.",a:"Reading the meter and calculating loads is a life and professional skill; in electrical engineering it branches into AC power laws and the power factor.",m:"Confusing the watt (instantaneous power) with the watt-hour (accumulated energy): a 2000-watt device for a minute consumes less than a 100-watt device for a whole day."},
20:{x:"Example: a coil of 50 turns, area 0.004 m², in a 0.3-tesla field carrying 2 amperes: the maximum torque = NIBA = 50×2×0.3×0.004 = 0.12 N·m — enough to spin a light coil easily.",a:"The electric motor is in everything around you, from the washing machine to the electric car; in the lab you will build a simple motor and observe the commutator's role in sustaining rotation.",m:"Forgetting that the torque varies with the coil's angle (proportional to the sine of the angle between the field and the coil's normal): at full alignment the torque is zero despite the current."},
21:{x:"Example: a pendulum of length 0.25 m: T = 2π√(0.25/9.8) ≈ 1.0 s. And a 1 m pendulum: 2.0 s — four times the length only doubled the period once (the square-root law).",a:"The pendulum regulated humanity's clocks for 300 years, and is used in the lab to measure g with high accuracy from length and time alone — a classic measurement experiment in Physics 1.",m:"Using a large swing angle: the T formula is an approximation for small angles (below ~10°); at large angles the period genuinely exceeds the theoretical value."},
22:{x:"Example: a stone dropped from 45 m: t = √(2×45/9.8) ≈ 3.0 s, and its speed at the ground = 9.8×3 ≈ 29.7 m/s ≈ 107 km/h — a car on a highway.",a:"Free fall is the first model of motion equations with constant acceleration; it branches into projectile motion, airbag design, and lift-safety calculations.",m:"Inserting the mass into the fall-time calculation: with no air, the time does not depend on the mass at all — a feather and a coin are equal in an evacuated tube."},
23:{x:"Example: a 10 kg box on a surface with μ = 0.4 sliding at 5 m/s: deceleration = μg = 3.9 m/s², so it stops after a distance = v²/(2a) = 25/7.8 ≈ 3.2 m.",a:"Friction governs the design of brakes, tyres and sports shoes, and in the lab you will measure μ from the slip angle on an inclined plane (tan θ = μ).",m:"Thinking friction depends on the apparent contact area: in the standard model it depends on μ and the normal force only — a larger area spreads the pressure without changing the resultant."},
24:{x:"Example: a body of volume 0.002 m³ fully submerged in water: buoyancy = 1000×0.002×9.8 = 19.6 N — as if it lost exactly the weight of 2 kg (the weight of the displaced water).",a:"Archimedes' principle underlies the design of ships, submarines and hot-air balloons, and density measurement of liquids by hydrometer in the pharmaceutical and petroleum industries.",m:"Calculating buoyancy from the body's density instead of the liquid's: buoyancy always equals the weight of the displaced 'liquid' — an error repeated in every exam."},
25:{x:"Example: a string of length 0.65 m, tension 80 N and linear density 0.005 kg/m: f = (1/1.3)×√(80/0.005) = 0.77×126.5 ≈ 97 Hz — a low note, like a bass string.",a:"String physics underlies musical acoustics and instrument design, and appears in the lab in the study of resonance modes of vibrating strings (Melde's experiment).",m:"Forgetting that the fundamental is the lowest resonance mode: the harmonics (2f, 3f…) coexist with it in real sound and are the secret of instruments' differing timbres."},
26:{x:"Example: a 0.1-henry inductor at 50 Hz: XL = 2π×50×0.1 = 31.4 Ω; at 500 Hz: 314 Ω. A 10-microfarad capacitor does exactly the opposite: from 318 Ω down to 31.8 Ω.",a:"Frequency-selective reactances underlie filters in radio, audio and power networks (power-factor correction with capacitors).",m:"Adding reactances arithmetically like resistors: reactance is a phase quantity; the correct addition is Pythagorean (resistance and reactance are perpendicular in phase)."},
27:{x:"Example: L = 10 mH and C = 1 μF: f₀ = 1/(2π√(10⁻²×10⁻⁶)) = 1/(2π×10⁻⁴) ≈ 1592 Hz — an audio frequency, appearing as a sharp current peak if Q is large.",a:"Resonance is the principle of station selection in radio and television, and resonance circuits live inside every phone; in the lab you will draw the resonance curve and measure Q from the peak's width.",m:"Thinking the resonance voltage on each element equals the source voltage: at resonance, the inductor's or capacitor's voltage can exceed the source's many times over (voltage resonance) — a real hazard in power networks."},
28:{x:"Example: a 220-volt transformer for a charging point: primary 1000 turns, secondary 50 turns: the output = 220×(50/1000) = 11 volts. And if the load draws 2 amperes, the primary current is only ≈ 0.1 ampere.",a:"Transformers are the backbone of power-transmission networks: stepping voltage up for transmission reduces the current and hence the I²R loss in wires over long distances.",m:"Connecting a transformer to direct current: there is no induction after the first moment, and the current becomes a short-circuit current through the wire's small resistance, burning the coil — transformers are for AC only."},
29:{x:"Example: a silicon diode on a 5-volt source with a 100-ohm resistor: the current ≈ (5 − 0.7)/100 = 43 milliamperes — subtract the threshold voltage first, then apply Ohm.",a:"The diode underlies current rectifiers in every charger and power supply, and its family includes the LED, solar cells and laser diodes. In the lab you will draw the diode's V–I curve.",m:"Treating the diode as an ideal switch with no threshold voltage: in precise calculations, neglecting 0.7 volts ruins the results, especially in low-voltage circuits."},
30:{x:"Example: inputs A=1, B=1, C=0, gate 1: XOR(A,B) = 0 = X, gate 2: AND(X,C) = 0 = Y. The full truth table (8 rows) defines the circuit's behaviour for every possibility.",a:"Digital logic is the language of computers: from gates are built adders, memories and processors. The digital-electronics course starts exactly at this lab: gates, truth tables, Boolean simplification, then functional units.",m:"Confusing OR with XOR: in OR the output is 1 with both inputs 1, while XOR outputs 0 when the inputs are equal — an error that overturns binary addition results."},
31:{x:"Example: a soap film of refractive index 1.33 and thickness 285 nm: the constructive condition with one phase-flipped reflection is 2nt = (m+½)λ. For the first order: λ = (2×1.33×285) ÷ 1.5 ≈ 505 nm (green) — which is why green dominates a bubble of this thickness, while the zeroth order lies at ≈ 1516 nm (infrared).",a:"Measuring nanometre thicknesses by interference is a standard technique in the semiconductor and optical-coating industries, and appears in the lab with Newton's rings and thin films.",m:"Forgetting the phase flip on reflection from a higher-index medium (half a wavelength): neglecting it completely reverses the constructive and destructive conditions."},
32:{x:"Example: from Newton's rings: if r₅ = 3 mm and λ = 600 nm: R = r²/(mλ) = (9×10⁻⁶)/(5×6×10⁻⁷) = 3 metres — a lens's radius of curvature from measuring millimetres.",a:"Interferometry is humanity's most precise measuring tool: with it, the change in LIGO's arm length was measured to less than a proton's diameter to detect gravitational waves.",m:"Counting the rings wrongly from the centre: the centre itself is dark (order zero) at full contact — start counting from the first dark ring around it."},
33:{x:"Example: light of 500 nm has energy E = 1240/500 = 2.48 eV. On caesium (φ = 2.1): an electron is emitted with maximum energy 0.38 eV. On zinc (φ = 4.3): complete silence, however great the intensity.",a:"The photoelectric effect works in solar cells, phone cameras and night-vision devices, and it is the gateway to the modern-physics course and wave–particle duality.",m:"The greatest historical mistake: raising the intensity to compensate for a deficient frequency. Intensity raises the number of photons only; a single photon's energy is a prisoner of its frequency."},
34:{x:"Example: an electron at 10⁷ m/s in a 0.001-tesla field: r = mv/(eB) = (9.11×10⁻³¹×10⁷)/(1.6×10⁻¹⁹×0.001) ≈ 5.7 cm — an arc the eye can see in a discharge tube.",a:"Thomson's e/m measurement (1897) discovered the electron as the first subatomic particle; the same idea works in the mass spectrometer and accelerator magnets.",m:"The beam's curvature direction depends on the charge's sign: an electron curves opposite to a proton in the same field — the left-hand rule reverses for negative charges."},
35:{x:"Example: if the first drop is at 4.9 volts, the following drops are at 9.8, 14.7 and 19.6 volts — an arithmetic series whose constant difference is the first excitation level's energy in mercury (4.9 eV).",a:"The Franck–Hertz experiment (1914) is Nobel-grade evidence for energy quantization, and it remains a standard laboratory experiment in atomic-physics courses today.",m:"Interpreting the drop as 'burnout' or a fault: the current rises again after each drop because the electron regains its energy after the inelastic collision and continues."},
36:{x:"Example: if we fired 800,000 alpha particles at a gold foil, we would expect only ~100 particles to rebound at angles >90° (at a ratio of 1/8000) — a smallness signifying that the nucleus is a minuscule target.",a:"The Geiger–Marsden experiment under Rutherford (1909) founded nuclear physics; backscattering spectrometry (RBS) is used today to analyse the composition of surfaces and films.",m:"Imagining that most particles deflect slightly because of the nucleus: small deflections come from the light electrons and from accumulating many small deflections; a single large deflection is the nucleus's signature alone."},
37:{x:"Example: the H-alpha photon's energy: E = 1240/656 ≈ 1.89 eV — exactly the energy difference between levels 3 and 2 in hydrogen (13.6×(1/4 − 1/9) = 1.89 eV).",a:"Spectroscopy is astronomy's first tool: by it we know the composition, temperature and speed (Doppler shift) of stars without touching them.",m:"Confusing the emission spectrum (bright lines on darkness) with the absorption spectrum (dark lines on a continuous spectrum): the direction depends on the material's state and excitation method."},
38:{x:"Example: a base of 0.5 milliamperes and β = 200: the collector current = 100 milliamperes — control at a ratio of 200:1, yet still limited by the supply voltage and load resistance (saturation).",a:"The transistor is the building unit of all modern electronics; in the lab you will measure its characteristic curves and determine β from the output curve's slope.",m:"Treating β as a universal constant of the transistor: β varies with current, temperature, and from piece to piece (a wide range in datasheets) — good design does not depend on its exact value."},
39:{x:"Example: an LDR of 10 kΩ in a voltage divider with a fixed 10 kΩ resistor on 5 volts: the output voltage = 5×(10/(10+10)) = 2.5 V; in strong light it collapses to 1 kΩ and the output becomes ≈ 0.45 V — a clear signal for the controller.",a:"Light sensors appear in automatic lighting, photographic light meters and alarm devices; they are the entry to the sensors-and-instrumentation course.",m:"Connecting an LDR alone in a circuit and expecting it to 'output a voltage': it is only a variable resistance; it needs a voltage divider or a current source to turn its change into a signal."},
40:{x:"Example: polarized light of intensity 80 units on a filter at 30°: the output = 80×cos²30° = 80×0.75 = 60 units. And at 60°: 80×0.25 = 20 units only.",a:"Polarization works in LCD screens, 3D glasses, photography (removing reflections), and stress measurement in transparent materials.",m:"Applying Malus's law directly to natural unpolarized light: for natural light, what passes the first filter is always half; Malus begins from the second filter."},
41:{x:"Example: a sample averaging 300 counts in 10 seconds: the expected fluctuation (Poisson deviation) = √300 ≈ 17 counts — so a measurement of 283 or 318 is perfectly normal and does not mean the sample changed.",a:"Radioactive counting statistics underlie medical and environmental nuclear measurements; in the lab you will verify the Poisson distribution and the inverse-square law experimentally.",m:"Taking one short measurement as a final value: with few counts the relative error 1/√N is large; accuracy is bought with longer counting times."},
42:{x:"Example: an isotope of half-life 6 hours starting at 800 MBq: after 18 hours (3 half-lives) the activity = 800/8 = 100 MBq.",a:"Half-lives govern nuclear-medicine doses (technetium-99m has a 6-hour half-life), radioactive-waste storage, and archaeological dating.",m:"Confusing half-life with the sample's 'total lifetime': after one half-life half remains, not zero; decay continues theoretically forever, decreasing exponentially."},
43:{x:"Example: one uranium fission releases ~200 MeV. Converting: 1 g of uranium (~2.6×10²¹ nuclei) releases ≈ 8×10¹⁰ joules — the combustion energy of ~3 tons of coal, from one gram.",a:"The binding-energy curve explains the energy of the Sun, reactors and bombs together, and it is the heart of the nuclear-physics course.",m:"Thinking 'mass disappears': mass converts to energy according to E = mc², and the universe's total (mass + energy) is conserved — the mass difference is the fuel."},
44:{x:"Example: the half-value thickness of lead against 1 MeV gamma is about 1 cm: a 3 cm plate passes only (½)³ = 12.5% of the intensity — exponential weakening, not a complete stop.",a:"Radiation protection in hospitals and reactors is built on a trio: time (minimise it), distance (increase it), and shielding (thicken it) — in that practical order.",m:"The danger ranking reverses with position: alpha is the most dangerous internally and the weakest externally, and gamma the reverse — confusing the two cases is a serious protection error."},
45:{x:"Example: two slits 0.25 mm apart, a screen at 1 m, and light of 600 nm: the fringe width = λL/d = (6×10⁻⁷×1)/(2.5×10⁻⁴) = 2.4 mm — fringes the eye can see and a ruler can measure.",a:"Young's experiment (1801) proved light's wave nature; interference today measures lengths with nanometre precision in industrial and astronomical interferometers.",m:"Forgetting that the real double-slit pattern = interference × single-slit diffraction: the side fringes are weaker because they sit on the falling diffraction envelope."},
46:{x:"Example: a grating of 600 lines/mm and a spectral line appearing at θ = 23.6° in first order: λ = d sinθ = 1.67×10⁻⁶ × 0.4 ≈ 668 nm — deep red.",a:"The grating spectrometer is the tool of spectral analysis in chemistry, astronomy and lamp engineering; in the lab you will calibrate a spectrometer with the known hydrogen lines.",m:"Ignoring higher orders: at m=2 one colour's spectrum may overlap another colour's different order — the 'order overlap' phenomenon must be watched for in measurement."},
47:{x:"Example: a laser of 1 milliradian divergence: after 100 m the spot radius ≈ 0.1 m. A lamp of the same power spreads its energy over a whole hemisphere — a concentration difference of millions of times in intensity.",a:"The laser works in fibre communications, surgery, and distance measurement (even to the Moon, via Apollo's mirrors) and barcode readers — its coherence and monochromaticity are the secret.",m:"Thinking a laser is always 'stronger': a 1 mW laser pointer is weaker in power than a lamp, but concentrating its energy into one spot and direction makes its local intensity enormous."},
48:{x:"Example: a fibre with core n=1.48 and cladding n=1.46: the critical angle = arcsin(1.46/1.48) ≈ 80.7° from the normal — any ray narrower than 9.3° to the axis stays trapped (the numerical aperture).",a:"Optical fibres carry the world's internet between continents, and enter medicine (endoscopes) and industrial sensing.",m:"Measuring the incidence angle from the surface itself instead of from the normal: all laws of reflection, refraction and the critical angle are measured from the normal."},
49:{x:"Example: in Cairo (latitude ~30°) the dip angle ≈ +43°: the vertical component Bv = B sin43° ≈ 0.68B and the horizontal Bh = B cos43° ≈ 0.73B — comparable, and a free needle tilts 43° down at its north end.",a:"Geomagnetism underlies navigation and geological surveying (prospecting for minerals and antiquities) and the study of Earth's magnetic history preserved in rocks.",m:"Confusing dip with declination: the first is vertical (the needle's tilt from the horizontal) and the second horizontal (its deviation from geographic north) — two completely different angles."},
50:{x:"Example: a galvanometer of full scale 50 μA: a current of 30 μA moves the pointer to 30/50 = 60% of the full scale — a direct reading by linear proportion.",a:"The moving-coil galvanometer is the father of all analogue measuring instruments; understanding it opens the measurements-and-instrumentation course.",m:"Exceeding the galvanometer's maximum current even for a moment: its hair-thin coil burns or deforms — so shunts and protection are always used before connecting."},
51:{x:"Example: X-rays of wavelength 0.154 nm (a copper tube) and a first peak at 2θ = 44.5° for a plane in iron: d = λ/(2 sinθ) = 0.154/(2×0.383) ≈ 0.201 nm — an atomic spacing from a measured angle.",a:"XRD determined the structure of DNA (Rosalind Franklin's Photo 51) and is used in pharmacy, geology and materials science to identify crystal phases.",m:"Confusing θ with 2θ in diffraction instruments: the instrument measures 2θ (the detector angle) while Bragg's law uses θ (its half) — a factor-of-2 error that ruins the d calculation."},
52:{x:"Example: a wooden sample holding 40% of a living sample's carbon: the age = 5730 × log₂(100/40) = 5730 × 1.32 ≈ 7570 years.",a:"Carbon dating has dated the Dead Sea Scrolls, Egyptian mummies and cave paintings; its limits (~50,000 years) are complemented by other clocks such as potassium–argon for rocks.",m:"Using carbon on marine samples without correction: marine organisms appear ~400 years older (the reservoir effect) because ocean carbon is older than air carbon."},
53:{x:"Example: if we sent 10,000 individual photons: about 30% of them would land in the central peak alone, and almost none in the troughs — the accumulation draws probabilities, not definite paths.",a:"Single-photon interference is the heart of the quantum-mechanics course, and its modern extension: quantum computing and quantum cryptography work with the same superposition of states.",m:"Imagining the photon 'splits in half' at the two slits: the photon is always whole at detection; what superposes is the probability amplitude, not the photon itself."},
54:{x:"Example: 100-volt electrons (λ = 0.123 nm) on a crystal with plane spacing 0.2 nm: the first ring at sinθ = λ/(2d)… by Bragg: θ ≈ 17.9° — an angle measurable on a phosphor screen.",a:"Electron diffraction underlies the transmission electron microscope (TEM), which images atoms, and the LEED technique for studying material surfaces.",m:"Using de Broglie's formula at relativistic speeds without correction: at high voltages (hundreds of kilovolts) the relativistic momentum must be used, or λ errs by a noticeable percentage."},
55:{x:"Example: an X-ray photon of wavelength 0.05 nm scattered at 90°: the new wavelength = 0.05 + 0.00243 = 0.0524 nm — an increase of only 4.9%, yet it was measured in 1923 and overturned physics.",a:"Compton scattering works in medical imaging, radiation cancer therapy, and gamma-ray astronomy detectors.",m:"Applying the Compton shift to tightly bound electrons: the formula assumes a nearly free electron; for inner electrons an unshifted line also appears in the spectrum."},
56:{x:"Example: a YBCO superconductor has a critical temperature of 92 K: liquid nitrogen (77 K) suffices to cool it — which is why the famous magnetic-levitation demonstrations are possible with a cheap liquid.",a:"Superconductors work in medical MRI magnets, accelerators, and Japan's Maglev trains (505 km/h by magnetic levitation).",m:"Confusing superconductivity with high conductivity: excellent copper has a small but non-zero resistance, and its internal field is not expelled — the Meissner effect is a qualitatively different collective quantum phenomenon."},
57:{x:"Example: if the tunnelling current suddenly jumps from 0.1 to 1 nanoampere during a scan, the tip has come about 1 angstrom closer to the surface (a factor of 10 per angstrom) — the feedback system raises it at once by the same amount and records a 'height'.",a:"The invention of the STM (1981, Nobel 1986) opened the nanotechnology era: seeing atoms and moving them one by one (IBM's famous logo from 35 xenon atoms).",m:"Thinking the STM 'photographs' atoms as balls: the image is a map of the electronic density of states at the surface, not a photograph — interpreting it needs tunnelling theory."},
58:{x:"Example: a gold particle of diameter 5 nm: about 20% of its atoms are on the surface; at 50 nm this falls to only ~2% — which is why properties change dramatically at the smallest sizes.",a:"Nanotechnology in drug delivery to cancer cells, thin solar cells, and smaller, faster processors; a full course in modern materials science.",m:"Attributing any nanoscale property to the whole particle: at the nanoscale 'the surface is the material' — thinking in bulk properties leads to completely wrong predictions."},
59:{x:"Example: an LHC proton at 7 TeV in an 8.3-tesla field: R = p/(qB) ≈ 2800 m — the actual bending radius inside the dipole magnets (the collider ring's circumference is 27 km).",a:"Accelerators discovered the Higgs particle (2012) and work in proton cancer therapy, medical-device sterilisation, and isotope production.",m:"Using the classical p = mv at TeV energies: the proton there is fully relativistic (γ ≈ 7500) and the correct formula is approximately p = E/c for ultra-relativistic particles."},
60:{x:"Example: in a Bell test at the optimal measurement angle, local hidden-variable theories predict a correlation ≤ 2 (the CHSH bound), while quantum mechanics predicts 2.83 — and the actual measurements came out ~2.8 in favour of the quantum.",a:"Entanglement is today a technical resource: quantum key distribution, quantum computing, and future quantum networks — the quantum-information course.",m:"The most famous misunderstanding: 'entanglement transmits information instantly'. The correlation is instant but uncontrollable; no message exceeds c — and relativity is safe."}
};
/* ---- Experiment 1: the complete unit-conversion reference (tables + worked examples) -- */
const CONV_HTML={
ar:`<div class="thlaw">المرجع الدراسي الكامل — الوحدات والقياس والتحويلات:</div>
<p class="thsum">هذا القسم مرجع مذاكرة متكامل لموضوع الوحدات والأبعاد: اقرأه قبل الامتحان وستجد فيه كل ما تحتاجه — الأنظمة الثلاثة، والتحليل البعدي، والأرقام المعنوية، وجداول التحويل لكل كمية بأمثلة محلولة خطوة بخطوة.</p>
<h3 style="margin-top:12px">أولًا: الوحدات الأساسية السبع في النظام الدولي SI</h3>
<p class="thsum">سبع كميات «أساسية» فقط اختارها العلماء أساسًا، وكل كمية فيزيائية أخرى تُبنى منها. ومنذ 2019 تُعرّف الوحدات السبع بثوابت طبيعية ثابتة لا تتغير أبدًا، فالوحدة لم تعد قطعة معدن محفوظة في خزنة بل قانونًا من قوانين الكون نفسه.</p>
<table class="tt"><tr><th>الكمية</th><th>الوحدة</th><th>الرمز</th><th>ماذا تقيس؟</th></tr>
<tr><td>الطول</td><td>المتر</td><td>m</td><td>المسافة بين نقطتين — معرّف بسرعة الضوء: الضوء يقطع المتر في 1/299,792,458 من الثانية</td></tr>
<tr><td>الكتلة</td><td>الكيلوجرام</td><td>kg</td><td>كمية المادة وقصورها الذاتي — معرّف بثابت بلانك</td></tr>
<tr><td>الزمن</td><td>الثانية</td><td>s</td><td>مدة الأحداث — 9,192,631,770 اهتزازة من ذرة السيزيوم-133</td></tr>
<tr><td>التيار الكهربي</td><td>الأمبير</td><td>A</td><td>معدل تدفق الشحنة — معرّف بالشحنة الأولية للإلكترون</td></tr>
<tr><td>درجة الحرارة</td><td>الكلفن</td><td>K</td><td>متوسط طاقة حركة الجسيمات — معرّف بثابت بولتزمان، والصفر المطلق = 0 K</td></tr>
<tr><td>كمية المادة</td><td>المول</td><td>mol</td><td>عدد الجسيمات — المول الواحد = 6.022×10²³ جسيمًا (عدد أفوجادرو)</td></tr>
<tr><td>شدة الإضاءة</td><td>الكانديلا</td><td>cd</td><td>سطوع مصدر ضوئي في اتجاه معيّن كما تراه العين</td></tr></table>
<h3 style="margin-top:12px">ثانيًا: الوحدات المشتقة — مبنية من الأساسيات</h3>
<p class="thsum">ماذا تعني «مشتقة»؟ أن وحدتها تُكتب جبريًا بدلالة الوحدات الأساسية وحدها. فالسرعة مشتقة (متر/ثانية)، والقوة مشتقة (كيلوجرام·متر/ثانية²) وقد أُعطيت اسمًا خاصًا هو النيوتن لكثرتها. حفظ جدول المشتقات بدلالة الأساسيات هو أسرع طريقة للتحقق من أي قانون بالتحليل البعدي.</p>
<table class="tt"><tr><th>الكمية</th><th>الوحدة</th><th>الرمز</th><th>بدلالة الوحدات الأساسية</th></tr>
<tr><td>القوة</td><td>نيوتن</td><td>N</td><td>kg·m/s²</td></tr>
<tr><td>الطاقة والشغل</td><td>جول</td><td>J</td><td>kg·m²/s²</td></tr>
<tr><td>القدرة</td><td>واط</td><td>W</td><td>kg·m²/s³</td></tr>
<tr><td>الضغط</td><td>باسكال</td><td>Pa</td><td>kg/(m·s²)</td></tr>
<tr><td>التردد</td><td>هرتز</td><td>Hz</td><td>1/s</td></tr>
<tr><td>الشحنة الكهربية</td><td>كولوم</td><td>C</td><td>A·s</td></tr>
<tr><td>الجهد الكهربي</td><td>فولت</td><td>V</td><td>kg·m²/(A·s³)</td></tr>
<tr><td>المقاومة الكهربية</td><td>أوم</td><td>Ω</td><td>kg·m²/(A²·s³)</td></tr>
<tr><td>المجال المغناطيسي</td><td>تسلا</td><td>T</td><td>kg/(A·s²)</td></tr>
<tr><td>السعة الكهربية</td><td>فاراد</td><td>F</td><td>A²·s⁴/(kg·m²)</td></tr></table>
<h3 style="margin-top:12px">ثالثًا: بادئات SI — سلّم القوى العشرية</h3>
<p class="thsum">البادئة اختصار لقوة عشرية تُضرب فيها الوحدة: كيلو تعني ×1000 ومللي تعني ×0.001. كل ثلاث درجات على السلّم (×1000) لها اسم مشهور، وبينها درجات فرعية (هكتو/ديكا/ديسي/سنتي) تُستخدم في الحياة اليومية أكثر من المختبر. مثال سريع: 0.025 m = 2.5 cm = 25 mm — نفس الطول، والبادئة الأقرب لحجم الشيء هي الأوضح دائمًا.</p>
<figure class="thfig"><svg viewBox="0 0 650 118" role="img" aria-label="سلّم بادئات SI"><rect x="2" y="78" width="46" height="14" fill="var(--amber)" opacity=".8"/><text x="25" y="72" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">p</text><text x="25" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻¹²</text><rect x="52" y="70" width="46" height="22" fill="var(--amber)" opacity=".8"/><text x="75" y="64" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">n</text><text x="75" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻⁹</text><rect x="102" y="62" width="46" height="30" fill="var(--amber)" opacity=".8"/><text x="125" y="56" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">µ</text><text x="125" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻⁶</text><rect x="152" y="55" width="46" height="37" fill="var(--amber)" opacity=".8"/><text x="175" y="49" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">m</text><text x="175" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻³</text><rect x="202" y="52" width="46" height="40" fill="var(--amber)" opacity=".8"/><text x="225" y="46" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">c</text><text x="225" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻²</text><rect x="252" y="49" width="46" height="43" fill="var(--amber)" opacity=".8"/><text x="275" y="43" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">d</text><text x="275" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻¹</text><rect x="302" y="46" width="46" height="46" fill="var(--ink)" opacity=".55"/><text x="325" y="40" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">1</text><text x="325" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁰</text><rect x="352" y="44" width="46" height="48" fill="var(--teal)" opacity=".8"/><text x="375" y="38" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">da</text><text x="375" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10¹</text><rect x="402" y="41" width="46" height="51" fill="var(--teal)" opacity=".8"/><text x="425" y="35" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">h</text><text x="425" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10²</text><rect x="452" y="38" width="46" height="54" fill="var(--teal)" opacity=".8"/><text x="475" y="32" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">k</text><text x="475" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10³</text><rect x="502" y="31" width="46" height="61" fill="var(--teal)" opacity=".8"/><text x="525" y="25" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">M</text><text x="525" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁶</text><rect x="552" y="23" width="46" height="69" fill="var(--teal)" opacity=".8"/><text x="575" y="17" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">G</text><text x="575" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁹</text><rect x="602" y="16" width="46" height="76" fill="var(--teal)" opacity=".8"/><text x="625" y="10" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">T</text><text x="625" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10¹²</text></svg><figcaption>سلّم البادئات: كل درجة لأعلى ×10، والدرجات المشهورة (k، M، G، T وm، µ، n، p) تقفز ×1000 كل مرة — والوحدة الأساسية في المنتصف.</figcaption></figure>
<table class="tt"><tr><th>البادئة</th><th>الرمز</th><th>القيمة</th><th>مثال حي</th></tr>
<tr><td>تيرا</td><td>T</td><td>10¹²</td><td>سعة أقراص التخزين الحديثة</td></tr>
<tr><td>جيجا</td><td>G</td><td>10⁹</td><td>ترددات المعالجات (GHz)</td></tr>
<tr><td>ميجا</td><td>M</td><td>10⁶</td><td>ضغط بالميجاباسكال في الهندسة</td></tr>
<tr><td>كيلو</td><td>k</td><td>10³</td><td>الكيلوجرام والكيلومتر</td></tr>
<tr><td>هكتو</td><td>h</td><td>10²</td><td>الهكتار = 10000 م²</td></tr>
<tr><td>ديكا</td><td>da</td><td>10¹</td><td>نادرًا ما تُستخدم</td></tr>
<tr><td>ديسي</td><td>d</td><td>10⁻¹</td><td>الديسيلتر في الوصفات</td></tr>
<tr><td>سنتي</td><td>c</td><td>10⁻²</td><td>السنتيمتر — وحدة طول CGS</td></tr>
<tr><td>مللي</td><td>m</td><td>10⁻³</td><td>الملليمتر والملليجرام</td></tr>
<tr><td>ميكرو</td><td>µ</td><td>10⁻⁶</td><td>الميكرومتر — حجم الخلايا</td></tr>
<tr><td>نانو</td><td>n</td><td>10⁻⁹</td><td>النانومتر — أطوال موجات الضوء بمئاته</td></tr>
<tr><td>بيكو</td><td>p</td><td>10⁻¹²</td><td>البيكوفاراد في الإلكترونيات</td></tr></table>
<h3 style="margin-top:12px">رابعًا: نظام CGS — النظام الأصغر الأقدم</h3>
<p class="thsum">نظام CGS يأخذ أساسياته من السنتيمتر (C) والجرام (G) والثانية (S) — نفس الثانية تمامًا، لكن المتر يُستبدل بسنتيمتر والكيلوجرام بجرام، فيتغير حجم كل وحدة مشتقة بعده. كان نظام العلماء حتى منتصف القرن العشرين، ولسه عايش في الفلك (المسافات بالسنتيمتر أحيانًا) وكتب الكهرومغناطيسية القديمة وفي وحدتين شهيرتين: الداين والإرج. الفرق الجوهري عن SI: الوحدات أصغر فالأعداد أكبر، والعلاقات العشرية بين النظامين قوى عشرية نظيفة (100 و1000 و10⁵ و10⁷) لأن النظامين متريان معًا.</p>
<table class="tt"><tr><th>الكمية</th><th>SI</th><th>CGS</th><th>العلاقة</th></tr>
<tr><td>الطول</td><td>متر m</td><td>سنتيمتر cm</td><td>1 m = 100 cm</td></tr>
<tr><td>الكتلة</td><td>كيلوجرام kg</td><td>جرام g</td><td>1 kg = 1000 g</td></tr>
<tr><td>الزمن</td><td>ثانية s</td><td>ثانية s</td><td>وحدة واحدة مشتركة</td></tr>
<tr><td>القوة</td><td>نيوتن N</td><td>داين dyn</td><td>1 N = 10⁵ dyn</td></tr>
<tr><td>الطاقة</td><td>جول J</td><td>إرج erg</td><td>1 J = 10⁷ erg</td></tr>
<tr><td>الضغط</td><td>باسكال Pa</td><td>داين/سم² (باري)</td><td>1 Pa = 10 dyn/cm²</td></tr></table>
<h3 style="margin-top:12px">خامسًا: النظام الإنجليزي — الإمبراطوري والأمريكي</h3>
<p class="thsum">نظام تاريخي وحداته من جسم الإنسان والحياة اليومية (البوصة من الإبهام، والقدم من القدم)، ولسه رسميًا في أمريكا وشائعًا في بريطانيا. منذ 1959 اتفق العالم على تعريف البوصة = 2.54 سم بالضبط فأصبحت التحويلات دقيقة لا تقريبية. تنبيه حقيقي: الجالون الأمريكي (3.785 لتر) أصغر من الجالون الإمبراطوري البريطاني (4.546 لتر) — نفس الاسم ووحدتان مختلفتان فعلًا.</p>
<table class="tt"><tr><th>الكمية</th><th>الوحدة</th><th>تساوي</th></tr>
<tr><td>الطول</td><td>بوصة in</td><td>2.54 سم (بالضبط)</td></tr>
<tr><td>الطول</td><td>قدم ft = 12 بوصة</td><td>30.48 سم</td></tr>
<tr><td>الطول</td><td>ياردة yd = 3 أقدام</td><td>0.9144 م</td></tr>
<tr><td>الطول</td><td>ميل = 1760 ياردة</td><td>1.609 كم</td></tr>
<tr><td>الكتلة</td><td>أونصة oz</td><td>28.35 جم</td></tr>
<tr><td>الكتلة</td><td>رطل lb = 16 أونصة</td><td>0.454 كجم</td></tr>
<tr><td>الحجم</td><td>جالون أمريكي</td><td>3.785 لتر</td></tr>
<tr><td>الحجم</td><td>جالون إمبراطوري</td><td>4.546 لتر</td></tr>
<tr><td>الحرارة</td><td>فهرنهايت °F</td><td>الماء يتجمد عند 32° ويغلي عند 212°</td></tr></table>
<h3 style="margin-top:12px">سادسًا: التحليل البعدي — اختبار صحة القوانين واشتقاقها</h3>
<p class="thsum">لكل كمية فيزيائية «بُعد» يصف طبيعتها لا وحدتها: الطول بعده <span class="fxl" data-tex="L"></span> والكتلة <span class="fxl" data-tex="M"></span> والزمن <span class="fxl" data-tex="T"></span>، ومنها تُبنى أبعاد كل شيء: السرعة <span class="fxl" data-tex="v: LT^{-1}"></span>، والعجلة <span class="fxl" data-tex="LT^{-2}"></span>، والقوة <span class="fxl" data-tex="MLT^{-2}"></span>، والطاقة <span class="fxl" data-tex="ML^{2}T^{-2}"></span>. القاعدة الذهبية — التجانس البعدي: لا يجوز جمع كميتين مختلفتي البعد أبدًا، وأي معادلة فيزيائية صحيحة يجب أن يتطابق بُعد طرفيها تمامًا. للأداة دي ثلاث قوى: (1) كشف الأخطاء في أي قانون أو حساب، (2) التحقق من تحويلة وحدات، (3) اشتقاق صورة علاقة مجهولة من الكميات اللي تعتمد عليها.</p>
<p class="thsum"><b>مثال محلول 1 — التحقق من قانون:</b> هل قانون البندول <span class="fxl" data-tex="T = 2\\pi\\sqrt{L/g}"></span> ممكن بعديًا؟ الخطوة 1: بُعد g هو <span class="fxl" data-tex="LT^{-2}"></span>. الخطوة 2: بُعد النسبة L/g هو <span class="fxl" data-tex="L / (LT^{-2}) = T^{2}"></span>. الخطوة 3: الجذر التربيعي يعطي <span class="fxl" data-tex="T"></span> — وهو بُعد الزمن بالضبط، والثابت 2π عديم البعد. القانون نجا من الاختبار. ولو كان القانون <span class="fxl" data-tex="T = 2\\pi\\sqrt{g/L}"></span> لكان البعد <span class="fxl" data-tex="T^{-1}"></span> — تردد لا زمن — فنرفضه فورًا من غير أي تجربة.</p>
<p class="thsum"><b>مثال محلول 2 — اشتقاق صورة علاقة:</b> افترض أن زمن البندول يعتمد على الطول L والعجلة g وكتلة الكرة m بصورة <span class="fxl" data-tex="T \\propto L^{a} g^{b} m^{c}"></span>. بمساواة الأبعاد: <span class="fxl" data-tex="T = (L)^{a} (LT^{-2})^{b} (M)^{c}"></span> فنقارن الأسس: للكتلة c = 0 (الكتلة لا تدخل أصلًا!)، وللزمن: ‎−2b = 1 فيعطي b = −1/2، وللطول: a + b = 0 فيعطي a = 1/2. النتيجة: <span class="fxl" data-tex="T \\propto \\sqrt{L/g}"></span> — اشتقينا صورة القانون وكشفنا استقلال الزمن عن الكتلة من الأبعاد وحدها، ولم يتبقَّ سوى الثابت 2π الذي تحدده التجربة أو الاشتقاق الكامل.</p>
<p class="thsum"><b>مثال محلول 3 — صيد خطأ:</b> طالب كتب مسافة السقوط <span class="fxl" data-tex="s = v t^{2}"></span>. بُعد الطرف الأيمن <span class="fxl" data-tex="(LT^{-1})(T^{2}) = LT"></span> وهو ليس طولًا — المعادلة خاطئة قطعًا. الصور الصحيحة بعديًا: <span class="fxl" data-tex="s = vt"></span> أو <span class="fxl" data-tex="s = \\tfrac{1}{2} a t^{2}"></span> لأن <span class="fxl" data-tex="(LT^{-2})(T^{2}) = L"></span>.</p>
<h3 style="margin-top:12px">سابعًا: القياس والأرقام المعنوية وعدم اليقين</h3>
<p class="thsum">أي قياس حقيقي ناقص بيقين: آخر رقم تكتبه دائمًا «تقديري». قواعد الأرقام المعنوية: (1) كل رقم غير صفري معنوي، (2) الأصفار بين أرقام معنوية معنوية (مثل 1005 فيها 4)، (3) الأصفار بعد الفاصلة في آخر العدد معنوية لأنها معلومة القياس (14.60 تعني دقة لأقرب 0.01)، (4) الأصفار الأولى قبل أول رقم معنوي ليست معنوية أبدًا (0.0042 فيها رقمَان معنويان فقط). وعدم اليقين له وجهان: مطلق (±0.1 سم) ونسبي يُقاس بـ <span class="fxl" data-tex="\\dfrac{\\Delta x}{x}"></span> ويُعبّر عنه غالبًا كنسبة مئوية — وهو الأهم لأنه يقارن الخطأ بحجم الكمية نفسها.</p>
<p class="thsum"><b>مثال محلول:</b> قست قلمًا بمسطرة مدرّجة بالملليمتر فوجدته 14.6 سم، وعدم اليقين المطلق = ±0.1 سم (نصف أصغر تدريج تقريبًا عند التقدير بين الخطوط). عدم اليقين النسبي = 0.1/14.6 ≈ 0.0068 أي حوالي 0.7٪ فقط — قياس جيد. ولاحظ: كتابة النتيجة 14.600 سم كذبة علمية، لأنها تدّعي دقة لا تملكها أداتك؛ وعدد الأرقام المعنوية في نتيجتك لا يجوز أن يتجاوز أرقام قياسك.</p>
<h3 style="margin-top:12px">ثامنًا: التقدير البصري ورتب المقدار — طريقة فيرمي</h3>
<p class="thsum">«رتبة المقدار» هي أقرب قوة عشرية للكمية: طول القلم رتبته 10⁻¹ م، وطول الإنسان 10⁰ م، وارتفاع برج 10² م. وطريقة فيرمي (نسبة لإنريكو فيرمي) لتقدير أي كمية مجهولة: فكّكها لعوامل تقدر تقدّر كل واحد منها، وقرّب كل عامل لأقرب قوة عشرية، واضرب — الأخطاء الفردية بتلغي بعضها غالبًا فتصل النتيجة لرتبة المقدار الصحيحة. دي بالضبط المهارة اللي معمل التجربة دي بيبنيها: عين مدرّبة على المقارنة بمرجع، ودماغ بيشتغل بالقوى العشرية.</p>
<p class="thsum"><b>مثال محلول — كتلة الهواء في قاعة محاضرات:</b> الخطوة 1: حجم القاعة ≈ 10 م × 8 م × 3 م = 240 م³ (رتبته 10²). الخطوة 2: كثافة الهواء ≈ 1.2 كجم/م³ (رتبتها 10⁰ — تعرفها من أن لتر الهواء حوالي جرام وربع). الخطوة 3: الكتلة = 240 × 1.2 ≈ 290 كجم ≈ 300 كجم — كتلة أربعة طلاب تقريبًا، تتنفسها القاعة كلها! من غير أي أداة، وبثلاثة تقديرات بسيطة، وصلت لرتبة المقدار الصحيحة.</p>
<h3 style="margin-top:12px">تاسعًا: جداول التحويل الكاملة — بأمثلة محلولة لكل كمية</h3>
<p class="thsum">قاعدة العمل في كل جدول: التحويل ضرب في «كسر قيمته 1» (مثل 100 سم/1 م) فتُلغى الوحدة القديمة وتبقى الجديدة. وتحت كل جدول: ماذا تعني التحويلة فيزيائيًا، ومثال محلول خطوة بخطوة يعبر بين الأنظمة.</p>
<h3 style="margin-top:12px">الطول</h3>
<p class="thsum">ماذا تعني؟ كل وحدات الطول تقيس الشيء نفسه — المسافة — وتختلف في حجم «المسطرة». البوصة هي الجسر بين العالمين لأنها معرّفة دوليًا بـ2.54 سم بالضبط، فكل تحويلات الطول الإنجليزية دقيقة لا تقريبية.</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>بوصة (in)</td><td>سم</td><td>× 2.54 (بالضبط)</td></tr>
<tr><td>قدم (ft)</td><td>سم / م</td><td>× 30.48 سم = 0.3048 م</td></tr>
<tr><td>ياردة (yd)</td><td>م</td><td>× 0.9144</td></tr>
<tr><td>ميل (mile)</td><td>كم</td><td>× 1.609</td></tr>
<tr><td>م (SI)</td><td>سم (CGS)</td><td>× 100</td></tr>
<tr><td>كم</td><td>ميل</td><td>× 0.6214</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: لاعب طوله 6 أقدام و1 بوصة. الخطوة 1: الأقدام للمتر: 6 × 0.3048 = 1.829 م. الخطوة 2: البوصة للسنتيمتر: 1 × 2.54 = 2.54 سم = 0.0254 م. الخطوة 3: المجموع = 1.829 + 0.025 ≈ 1.85 م — وهو 185 سم بوحدات CGS.</p>
<h3 style="margin-top:12px">المساحة</h3>
<p class="thsum">ماذا تعني؟ المساحة طول × طول، فمعامل تحويلها هو مربع معامل الطول: 1 م = 100 سم لكن 1 م² = 100² = 10,000 سم². نسيان التربيع أشهر خطأ في تحويلات المساحة كلها.</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>م² (SI)</td><td>سم² (CGS)</td><td>× 10⁴</td></tr>
<tr><td>سم²</td><td>مم²</td><td>× 100</td></tr>
<tr><td>كم²</td><td>م²</td><td>× 10⁶</td></tr>
<tr><td>هكتار (ha)</td><td>م²</td><td>× 10⁴</td></tr>
<tr><td>قدم² (ft²)</td><td>م²</td><td>× 0.0929</td></tr>
<tr><td>فدان (مصر)</td><td>م²</td><td>× 4200 تقريبًا</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: شقة مساحتها 120 م² — كم تساوي بالسنتيمتر المربع؟ الخطوة 1: معامل الطول من م لسم هو 100. الخطوة 2: ربّعه للمساحة: 100² = 10,000. الخطوة 3: 120 × 10,000 = 1,200,000 سم² = 1.2×10⁶ سم². وبالعكس قطعة أرض 2 فدان ≈ 8400 م².</p>
<h3 style="margin-top:12px">الحجم</h3>
<p class="thsum">ماذا تعني؟ الحجم طول × طول × طول، فمعامله مكعب معامل الطول: 1 م³ = 100³ = 10⁶ سم³. واللتر نفسه وحدة حجم مخفية: 1 لتر = 1000 سم³ بالضبط (مكعب ضلعه 10 سم).</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>لتر (L)</td><td>سم³ (CGS) / مل</td><td>× 1000</td></tr>
<tr><td>م³ (SI)</td><td>لتر</td><td>× 1000</td></tr>
<tr><td>م³</td><td>سم³</td><td>× 10⁶</td></tr>
<tr><td>جالون أمريكي</td><td>لتر</td><td>× 3.785</td></tr>
<tr><td>جالون إمبراطوري</td><td>لتر</td><td>× 4.546</td></tr>
<tr><td>كوب أمريكي</td><td>مل</td><td>× 237</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: خزان وقود سعته 40 لترًا — كم جالونًا أمريكيًا؟ الخطوة 1: الجالون أكبر من اللتر، فالنتيجة أصغر — العملية قسمة لا ضرب. الخطوة 2: 40 ÷ 3.785 ≈ 10.6 جالون. وبالعكس: دورق المعمل 2.5 لتر = 2500 سم³ بوحدات CGS.</p>
<h3 style="margin-top:12px">الكتلة</h3>
<p class="thsum">ماذا تعني؟ الكتلة كمية المادة نفسها، لا تتغير بمكانك في الكون — اللي يتغير وزنك (قوة الجاذبية عليها). الرطل وحدة كتلة إنجليزية تساوي 0.454 كجم تقريبًا: تذكّر «الرطل أقل من نصف كيلو بقليل».</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>رطل (lb)</td><td>كجم</td><td>× 0.454</td></tr>
<tr><td>أونصة (oz)</td><td>جم</td><td>× 28.35</td></tr>
<tr><td>كجم (SI)</td><td>جم (CGS)</td><td>× 1000</td></tr>
<tr><td>طن متري</td><td>كجم</td><td>× 1000</td></tr>
<tr><td>ستون (stone)</td><td>كجم</td><td>× 6.35</td></tr>
<tr><td>قيراط (ألماس)</td><td>جم</td><td>× 0.2</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: ملاكم وزنه 200 رطل. الخطوة 1: الرطل أصغر من الكيلوجرام فالنتيجة أصغر من 200 — ضرب في 0.454. الخطوة 2: 200 × 0.454 = 90.8 كجم. الخطوة 3: بوحدات CGS: 90.8 × 1000 = 90,800 جم.</p>
<h3 style="margin-top:12px">الزمن</h3>
<p class="thsum">ماذا تعني؟ الثانية هي الوحدة الوحيدة المشتركة حرفيًا بين SI وCGS والإنجليزي معًا — لا تحويل نظام فيها أبدًا. وكل التحويلات الزمنية من تقسيم اليوم الأرضي: 60 و60 و24.</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>دقيقة</td><td>ثانية</td><td>× 60</td></tr>
<tr><td>ساعة</td><td>ثانية</td><td>× 3600</td></tr>
<tr><td>يوم</td><td>ثانية</td><td>× 86,400</td></tr>
<tr><td>أسبوع</td><td>يوم</td><td>× 7</td></tr>
<tr><td>سنة</td><td>ثانية</td><td>× 3.156×10⁷ تقريبًا</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: فيلم مدته ساعتان ونصف. الخطوة 1: للساعات للدقائق: 2.5 × 60 = 150 دقيقة. الخطوة 2: للدقائق للثواني: 150 × 60 = 9000 ثانية. حيلة فيرمي الشهيرة: السنة ≈ π×10⁷ ثانية — تقريب يكفي لأغلب التقديرات.</p>
<h3 style="margin-top:12px">السرعة</h3>
<p class="thsum">ماذا تعني؟ السرعة طول ÷ زمن، فتحويلها تحويلتان معًا. الرقم السحري: اقسم كم/ساعة على 3.6 لتحصل على م/ث (لأن الساعة 3600 ثانية والكيلومتر 1000 متر: 1000/3600 = 1/3.6).</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>كم/ساعة</td><td>م/ث (SI)</td><td>÷ 3.6</td></tr>
<tr><td>م/ث</td><td>سم/ث (CGS)</td><td>× 100</td></tr>
<tr><td>ميل/ساعة (mph)</td><td>كم/ساعة</td><td>× 1.609</td></tr>
<tr><td>ميل/ساعة</td><td>م/ث</td><td>× 0.447</td></tr>
<tr><td>عقدة (knot)</td><td>كم/ساعة</td><td>× 1.852</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: سيارة سرعتها 90 كم/ساعة. الخطوة 1: لوحدات SI: 90 ÷ 3.6 = 25 م/ث. الخطوة 2: لوحدات CGS: 25 × 100 = 2500 سم/ث. وبالعكس سيارة أمريكية 60 mph: ‏60 × 1.609 ≈ 96.6 كم/ساعة.</p>
<h3 style="margin-top:12px">العجلة (التسارع)</h3>
<p class="thsum">ماذا تعني؟ العجلة تغيّر السرعة كل ثانية، ووحدتها طول/زمن². أشهر قيمتها: عجلة الجاذبية g = 9.8 م/ث² = 980 سم/ث² — لاحظ أن تحويلها من SI لـCGS ضربه في 100 (معامل الطول وحده، لأن الزمن مشترك).</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>م/ث² (SI)</td><td>سم/ث² (CGS)</td><td>× 100</td></tr>
<tr><td>g (جاذبية أرضية)</td><td>م/ث²</td><td>× 9.8</td></tr>
<tr><td>قدم/ث²</td><td>م/ث²</td><td>× 0.3048</td></tr>
<tr><td>كم/ساعة لكل ثانية</td><td>م/ث²</td><td>÷ 3.6</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: سيارة تصل من السكون لـ100 كم/ساعة في 8 ثوانٍ. الخطوة 1: حوّل السرعة النهائية: 100 ÷ 3.6 ≈ 27.8 م/ث. الخطوة 2: العجلة = Δv/Δt = 27.8 ÷ 8 ≈ 3.5 م/ث². الخطوة 3: بوحدات CGS: 3.5 × 100 = 350 سم/ث² — أي حوالي ثلث g.</p>
<h3 style="margin-top:12px">القوة</h3>
<p class="thsum">ماذا تعني؟ القوة في SI هي النيوتن: ما يعجّل كيلوجرامًا واحدًا بمقدار 1 م/ث². وفي CGS هي الداين: ما يعجّل جرامًا واحدًا بمقدار 1 سم/ث² — وبينهما 10⁵ بالضبط من حاصل (1000 جم/كجم) × (100 سم/م).</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>نيوتن (SI)</td><td>داين (CGS)</td><td>× 10⁵</td></tr>
<tr><td>كيلوجرام-قوة (kgf)</td><td>نيوتن</td><td>× 9.807</td></tr>
<tr><td>رطل-قوة (lbf)</td><td>نيوتن</td><td>× 4.448</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: وزن طالب كتلته 70 كجم. الخطوة 1: الوزن = الكتلة × g: ‏70 × 9.8 = 686 نيوتن. الخطوة 2: لوحدات CGS: 686 × 10⁵ = 6.86×10⁷ داين. لاحظ: الكتلة 70 كجم في النظامين، لكن «الوزن» كقوة يختلف عدده باختلاف وحدة القوة.</p>
<h3 style="margin-top:12px">الطاقة</h3>
<p class="thsum">ماذا تعني؟ الطاقة شغل مبذول: قوة × مسافة. الجول نيوتن·متر، والإرج داين·سنتيمتر — وبينهما 10⁷. والكالوري وحدة حرارية قديمة ما زالت على أغلفة الطعام (والكالوري الغذائية الواحدة = 1000 كالوري فيزيائية = 1 kcal).</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>جول (SI)</td><td>إرج (CGS)</td><td>× 10⁷</td></tr>
<tr><td>كالوري (cal)</td><td>جول</td><td>× 4.184</td></tr>
<tr><td>كيلوكالوري (kcal)</td><td>جول</td><td>× 4184</td></tr>
<tr><td>كيلوواط·ساعة</td><td>جول</td><td>× 3.6×10⁶</td></tr>
<tr><td>إلكترون فولت (eV)</td><td>جول</td><td>× 1.602×10⁻¹⁹</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: لمبة 100 واط أُضيئت ساعة كاملة. الخطوة 1: الطاقة = القدرة × الزمن = 100 × 3600 = 360,000 جول = 3.6×10⁵ J. الخطوة 2: هي نفسها 0.1 كيلوواط·ساعة (وحدة الفاتورة). الخطوة 3: بوحدات CGS: 3.6×10⁵ × 10⁷ = 3.6×10¹² إرج — رقم ضخم يوضح لماذا اختار SI الجول.</p>
<h3 style="margin-top:12px">القدرة</h3>
<p class="thsum">ماذا تعني؟ القدرة معدل بذل الطاقة: جول كل ثانية = واط. والحصان وحدة إنجليزية من عصر المحركات البخارية: حصان واحد ≈ 746 واط — أي أن محرك 100 حصان قدرته 74.6 كيلوواط.</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>واط (SI)</td><td>إرج/ثانية (CGS)</td><td>× 10⁷</td></tr>
<tr><td>كيلوواط</td><td>واط</td><td>× 1000</td></tr>
<tr><td>حصان (hp)</td><td>واط</td><td>× 746</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: محرك سيارة 150 حصانًا. الخطوة 1: 150 × 746 = 111,900 واط. الخطوة 2: بالكيلوواط: ≈ 112 kW. الخطوة 3: بوحدات CGS: 111,900 × 10⁷ ≈ 1.12×10¹² إرج/ثانية.</p>
<h3 style="margin-top:12px">الضغط</h3>
<p class="thsum">ماذا تعني؟ الضغط قوة موزعة على مساحة: باسكال واحد = نيوتن على متر مربع كامل — وحدة صغيرة جدًا، فالضغط الجوي مئة ألف منها. ووحدة CGS له هي الداين/سم² وتسمى «باري»، وبينها وبين الباسكال 10 فقط.</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>جو (atm)</td><td>باسكال (SI)</td><td>× 101,325</td></tr>
<tr><td>بار (bar)</td><td>باسكال</td><td>× 10⁵</td></tr>
<tr><td>مم زئبق (mmHg)</td><td>باسكال</td><td>× 133.3</td></tr>
<tr><td>باسكال</td><td>داين/سم² (CGS)</td><td>× 10</td></tr>
<tr><td>رطل/بوصة² (psi)</td><td>باسكال</td><td>× 6895</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: ضغط إطار سيارة 32 psi. الخطوة 1: 32 × 6895 ≈ 220,600 باسكال. الخطوة 2: بالأجواء: 220,600 ÷ 101,325 ≈ 2.18 جو. الخطوة 3: بوحدات CGS: 220,600 × 10 ≈ 2.2×10⁶ داين/سم².</p>
<h3 style="margin-top:12px">الكثافة</h3>
<p class="thsum">ماذا تعني؟ الكثافة كتلة وحدة الحجم، وتحويلها يجمع تحويلة كتلة وتحويلة حجم معًا: 1 جم/سم³ = 1000 كجم/م³ بالضبط. والماء هو المرجع الكوني: 1 جم/سم³ في CGS هي نفسها 1000 كجم/م³ في SI.</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>جم/سم³ (CGS)</td><td>كجم/م³ (SI)</td><td>× 1000</td></tr>
<tr><td>كجم/م³</td><td>جم/سم³</td><td>÷ 1000</td></tr>
<tr><td>الماء (المرجع)</td><td>—</td><td>1 جم/سم³ = 1000 كجم/م³</td></tr>
<tr><td>رطل/قدم³</td><td>كجم/م³</td><td>× 16.02</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: كثافة الحديد 7.87 جم/سم³. الخطوة 1: لاحظ أن جم/سم³ هي وحدة CGS والعدد فيها «صغير ولطيف». الخطوة 2: لوحدات SI: 7.87 × 1000 = 7870 كجم/م³. وكثافة الزيت 0.92 جم/سم³ = 920 كجم/م³ — أقل من الماء فيطفو عليه.</p>
<h3 style="margin-top:12px">درجة الحرارة</h3>
<p class="thsum">ماذا تعني؟ تحويلات الحرارة هي الوحيدة غير التناسبية: فيها «إزاحة» لأن أصفار المقاييس مختلفة. الكلفن والمئوي حجم الدرجة فيهما واحد والفرق إزاحة 273.15 فقط، أما الفهرنهايت فدرجته أصغر (9 درجات فهرنهايت = 5 درجات مئوية) وصفره مزاح 32 درجة. القوانين بصيغتها الرياضية: <span class="fxl" data-tex="T_{K} = T_{C} + 273.15"></span> و <span class="fxl" data-tex="T_{F} = \\tfrac{9}{5} T_{C} + 32"></span> و <span class="fxl" data-tex="T_{C} = \\tfrac{5}{9} (T_{F} - 32)"></span>.</p>
<table class="tt"><tr><th>من</th><th>إلى</th><th>العلاقة</th></tr>
<tr><td>°م (Celsius)</td><td>كلفن (SI)</td><td>+ 273.15</td></tr>
<tr><td>كلفن</td><td>°م</td><td>− 273.15</td></tr>
<tr><td>°م</td><td>°ف</td><td>× 9/5 ثم + 32</td></tr>
<tr><td>°ف (Fahrenheit)</td><td>°م</td><td>− 32 ثم × 5/9</td></tr></table>
<p class="thsum">مثال محلول خطوة بخطوة: فرن بيتزا على 200°م — كم بالفهرنهايت؟ الخطوة 1: اضرب في 9/5: 200 × 9/5 = 360. الخطوة 2: أضف الإزاحة: 360 + 32 = 392°F. وبالكلفن (وحدة SI): 200 + 273.15 = 473.15 K. وتذكّر: فرق درجة واحدة مئوية = فرق كلفن واحد بالضبط، ففروق الحرارة لا تُزاح أبدًا.</p>`,
en:`<div class="thlaw">The complete study reference — units, measurement and conversions:</div>
<p class="thsum">This section is a complete revision reference for the topic of units and dimensions: read it before an exam and you will find everything you need — the three systems, dimensional analysis, significant figures, and conversion tables for every quantity, each with a worked example.</p>
<h3 style="margin-top:12px">1. The seven SI base units</h3>
<p class="thsum">Only seven 'base' quantities were chosen as the foundation, and every other physical quantity is built from them. Since 2019 the seven units are defined by fixed constants of nature that never change, so a unit is no longer a metal artefact in a vault but a law of the universe itself.</p>
<table class="tt"><tr><th>Quantity</th><th>Unit</th><th>Symbol</th><th>What does it measure?</th></tr>
<tr><td>Length</td><td>metre</td><td>m</td><td>The distance between two points — defined by the speed of light: light travels one metre in 1/299,792,458 of a second</td></tr>
<tr><td>Mass</td><td>kilogram</td><td>kg</td><td>The amount of matter and its inertia — defined by Planck's constant</td></tr>
<tr><td>Time</td><td>second</td><td>s</td><td>The duration of events — 9,192,631,770 vibrations of the caesium-133 atom</td></tr>
<tr><td>Electric current</td><td>ampere</td><td>A</td><td>The rate of flow of charge — defined by the elementary charge</td></tr>
<tr><td>Temperature</td><td>kelvin</td><td>K</td><td>The average kinetic energy of particles — defined by Boltzmann's constant; absolute zero = 0 K</td></tr>
<tr><td>Amount of substance</td><td>mole</td><td>mol</td><td>The number of particles — one mole = 6.022×10²³ particles (Avogadro's number)</td></tr>
<tr><td>Luminous intensity</td><td>candela</td><td>cd</td><td>The brightness of a light source in a given direction, as the eye sees it</td></tr></table>
<h3 style="margin-top:12px">2. Derived units — built from the base units</h3>
<p class="thsum">What does 'derived' mean? That the unit can be written algebraically in terms of the base units alone. Speed is derived (metre/second), and force is derived (kilogram·metre/second²) and was given the special name newton because it is used so often. Memorising the derived-units table in base terms is the fastest way to check any law by dimensional analysis.</p>
<table class="tt"><tr><th>Quantity</th><th>Unit</th><th>Symbol</th><th>In base units</th></tr>
<tr><td>Force</td><td>newton</td><td>N</td><td>kg·m/s²</td></tr>
<tr><td>Energy and work</td><td>joule</td><td>J</td><td>kg·m²/s²</td></tr>
<tr><td>Power</td><td>watt</td><td>W</td><td>kg·m²/s³</td></tr>
<tr><td>Pressure</td><td>pascal</td><td>Pa</td><td>kg/(m·s²)</td></tr>
<tr><td>Frequency</td><td>hertz</td><td>Hz</td><td>1/s</td></tr>
<tr><td>Electric charge</td><td>coulomb</td><td>C</td><td>A·s</td></tr>
<tr><td>Electric potential</td><td>volt</td><td>V</td><td>kg·m²/(A·s³)</td></tr>
<tr><td>Electric resistance</td><td>ohm</td><td>Ω</td><td>kg·m²/(A²·s³)</td></tr>
<tr><td>Magnetic field</td><td>tesla</td><td>T</td><td>kg/(A·s²)</td></tr>
<tr><td>Capacitance</td><td>farad</td><td>F</td><td>A²·s⁴/(kg·m²)</td></tr></table>
<h3 style="margin-top:12px">3. SI prefixes — the powers-of-ten ladder</h3>
<p class="thsum">A prefix is a shorthand for a power of ten multiplying the unit: kilo means ×1000 and milli means ×0.001. Every three steps up the ladder (×1000) there is a famous name, with sub-steps in between (hecto/deca/deci/centi) used in daily life more than in the laboratory. Quick example: 0.025 m = 2.5 cm = 25 mm — the same length, and the prefix closest to the object's size is always the clearest.</p>
<figure class="thfig"><svg viewBox="0 0 650 118" role="img" aria-label="The SI prefixes ladder"><rect x="2" y="78" width="46" height="14" fill="var(--amber)" opacity=".8"/><text x="25" y="72" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">p</text><text x="25" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻¹²</text><rect x="52" y="70" width="46" height="22" fill="var(--amber)" opacity=".8"/><text x="75" y="64" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">n</text><text x="75" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻⁹</text><rect x="102" y="62" width="46" height="30" fill="var(--amber)" opacity=".8"/><text x="125" y="56" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">µ</text><text x="125" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻⁶</text><rect x="152" y="55" width="46" height="37" fill="var(--amber)" opacity=".8"/><text x="175" y="49" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">m</text><text x="175" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻³</text><rect x="202" y="52" width="46" height="40" fill="var(--amber)" opacity=".8"/><text x="225" y="46" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">c</text><text x="225" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻²</text><rect x="252" y="49" width="46" height="43" fill="var(--amber)" opacity=".8"/><text x="275" y="43" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">d</text><text x="275" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁻¹</text><rect x="302" y="46" width="46" height="46" fill="var(--ink)" opacity=".55"/><text x="325" y="40" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">1</text><text x="325" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁰</text><rect x="352" y="44" width="46" height="48" fill="var(--teal)" opacity=".8"/><text x="375" y="38" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">da</text><text x="375" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10¹</text><rect x="402" y="41" width="46" height="51" fill="var(--teal)" opacity=".8"/><text x="425" y="35" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">h</text><text x="425" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10²</text><rect x="452" y="38" width="46" height="54" fill="var(--teal)" opacity=".8"/><text x="475" y="32" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">k</text><text x="475" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10³</text><rect x="502" y="31" width="46" height="61" fill="var(--teal)" opacity=".8"/><text x="525" y="25" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">M</text><text x="525" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁶</text><rect x="552" y="23" width="46" height="69" fill="var(--teal)" opacity=".8"/><text x="575" y="17" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">G</text><text x="575" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10⁹</text><rect x="602" y="16" width="46" height="76" fill="var(--teal)" opacity=".8"/><text x="625" y="10" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">T</text><text x="625" y="108" font-size="10" fill="var(--muted)" text-anchor="middle">10¹²</text></svg><figcaption>The prefixes ladder: each step up is ×10, and the famous steps (k, M, G, T and m, µ, n, p) jump ×1000 at a time — with the base unit in the middle.</figcaption></figure>
<table class="tt"><tr><th>Prefix</th><th>Symbol</th><th>Value</th><th>A living example</th></tr>
<tr><td>tera</td><td>T</td><td>10¹²</td><td>Modern storage-drive capacities</td></tr>
<tr><td>giga</td><td>G</td><td>10⁹</td><td>Processor frequencies (GHz)</td></tr>
<tr><td>mega</td><td>M</td><td>10⁶</td><td>Pressure in megapascals in engineering</td></tr>
<tr><td>kilo</td><td>k</td><td>10³</td><td>The kilogram and the kilometre</td></tr>
<tr><td>hecto</td><td>h</td><td>10²</td><td>The hectare = 10,000 m²</td></tr>
<tr><td>deca</td><td>da</td><td>10¹</td><td>Rarely used</td></tr>
<tr><td>deci</td><td>d</td><td>10⁻¹</td><td>The decilitre in recipes</td></tr>
<tr><td>centi</td><td>c</td><td>10⁻²</td><td>The centimetre — the CGS length unit</td></tr>
<tr><td>milli</td><td>m</td><td>10⁻³</td><td>The millimetre and the milligram</td></tr>
<tr><td>micro</td><td>µ</td><td>10⁻⁶</td><td>The micrometre — the size of cells</td></tr>
<tr><td>nano</td><td>n</td><td>10⁻⁹</td><td>The nanometre — wavelengths of light are hundreds of it</td></tr>
<tr><td>pico</td><td>p</td><td>10⁻¹²</td><td>The picofarad in electronics</td></tr></table>
<h3 style="margin-top:12px">4. The CGS system — the older, smaller system</h3>
<p class="thsum">The CGS system takes its base units from the centimetre (C), the gram (G) and the second (S) — exactly the same second, but the metre is replaced by the centimetre and the kilogram by the gram, so the size of every derived unit changes with them. It was the scientists' system until the mid-twentieth century, and it still lives in astronomy, in older electromagnetism books, and in two famous units: the dyne and the erg. The essential difference from SI: smaller units, so larger numbers — and the relations between the two systems are clean powers of ten (100, 1000, 10⁵, 10⁷) because both systems are metric.</p>
<table class="tt"><tr><th>Quantity</th><th>SI</th><th>CGS</th><th>Relation</th></tr>
<tr><td>Length</td><td>metre m</td><td>centimetre cm</td><td>1 m = 100 cm</td></tr>
<tr><td>Mass</td><td>kilogram kg</td><td>gram g</td><td>1 kg = 1000 g</td></tr>
<tr><td>Time</td><td>second s</td><td>second s</td><td>One shared unit</td></tr>
<tr><td>Force</td><td>newton N</td><td>dyne dyn</td><td>1 N = 10⁵ dyn</td></tr>
<tr><td>Energy</td><td>joule J</td><td>erg</td><td>1 J = 10⁷ erg</td></tr>
<tr><td>Pressure</td><td>pascal Pa</td><td>dyne/cm² (barye)</td><td>1 Pa = 10 dyn/cm²</td></tr></table>
<h3 style="margin-top:12px">5. The imperial and US customary system</h3>
<p class="thsum">A historical system whose units come from the human body and daily life (the inch from the thumb, the foot from the foot), still official in the United States and common in Britain. Since 1959 the world has agreed that the inch is exactly 2.54 cm, so imperial conversions are now exact, not approximate. A real warning: the US gallon (3.785 litres) is smaller than the British imperial gallon (4.546 litres) — the same name, two genuinely different units.</p>
<table class="tt"><tr><th>Quantity</th><th>Unit</th><th>Equals</th></tr>
<tr><td>Length</td><td>inch in</td><td>2.54 cm (exact)</td></tr>
<tr><td>Length</td><td>foot ft = 12 inches</td><td>30.48 cm</td></tr>
<tr><td>Length</td><td>yard yd = 3 feet</td><td>0.9144 m</td></tr>
<tr><td>Length</td><td>mile = 1760 yards</td><td>1.609 km</td></tr>
<tr><td>Mass</td><td>ounce oz</td><td>28.35 g</td></tr>
<tr><td>Mass</td><td>pound lb = 16 ounces</td><td>0.454 kg</td></tr>
<tr><td>Volume</td><td>US gallon</td><td>3.785 litres</td></tr>
<tr><td>Volume</td><td>imperial gallon</td><td>4.546 litres</td></tr>
<tr><td>Temperature</td><td>Fahrenheit °F</td><td>Water freezes at 32° and boils at 212°</td></tr></table>
<h3 style="margin-top:12px">6. Dimensional analysis — testing laws and deriving them</h3>
<p class="thsum">Every physical quantity has a 'dimension' describing its nature, not its unit: length has dimension <span class="fxl" data-tex="L"></span>, mass <span class="fxl" data-tex="M"></span>, time <span class="fxl" data-tex="T"></span>, and the dimensions of everything else are built from them: speed <span class="fxl" data-tex="v: LT^{-1}"></span>, acceleration <span class="fxl" data-tex="LT^{-2}"></span>, force <span class="fxl" data-tex="MLT^{-2}"></span>, energy <span class="fxl" data-tex="ML^{2}T^{-2}"></span>. The golden rule — dimensional homogeneity: two quantities of different dimensions can never be added, and in any correct physical equation the dimensions of the two sides must match exactly. This tool has three powers: (1) catching errors in any law or calculation, (2) verifying a unit conversion, and (3) deriving the form of an unknown relation from the quantities it depends on.</p>
<p class="thsum"><b>Worked example 1 — checking a law:</b> is the pendulum law <span class="fxl" data-tex="T = 2\\pi\\sqrt{L/g}"></span> dimensionally possible? Step 1: the dimension of g is <span class="fxl" data-tex="LT^{-2}"></span>. Step 2: the dimension of the ratio L/g is <span class="fxl" data-tex="L / (LT^{-2}) = T^{2}"></span>. Step 3: the square root gives <span class="fxl" data-tex="T"></span> — exactly the dimension of time, and the constant 2π is dimensionless. The law passes the test. Had the law been <span class="fxl" data-tex="T = 2\\pi\\sqrt{g/L}"></span>, its dimension would be <span class="fxl" data-tex="T^{-1}"></span> — a frequency, not a time — and we would reject it at once, with no experiment at all.</p>
<p class="thsum"><b>Worked example 2 — deriving the form of a relation:</b> suppose the pendulum's period depends on the length L, the acceleration g, and the bob's mass m in the form <span class="fxl" data-tex="T \\propto L^{a} g^{b} m^{c}"></span>. Matching dimensions: <span class="fxl" data-tex="T = (L)^{a} (LT^{-2})^{b} (M)^{c}"></span>, so compare exponents: for mass, c = 0 (the mass does not enter at all!); for time: −2b = 1, giving b = −1/2; for length: a + b = 0, giving a = 1/2. The result: <span class="fxl" data-tex="T \\propto \\sqrt{L/g}"></span> — we derived the law's form and exposed the period's independence of mass from dimensions alone; only the constant 2π remains, set by experiment or the full derivation.</p>
<p class="thsum"><b>Worked example 3 — catching an error:</b> a student wrote the falling distance as <span class="fxl" data-tex="s = v t^{2}"></span>. The dimension of the right side is <span class="fxl" data-tex="(LT^{-1})(T^{2}) = LT"></span>, which is not a length — the equation is certainly wrong. Dimensionally correct forms: <span class="fxl" data-tex="s = vt"></span>, or <span class="fxl" data-tex="s = \\tfrac{1}{2} a t^{2}"></span> because <span class="fxl" data-tex="(LT^{-2})(T^{2}) = L"></span>.</p>
<h3 style="margin-top:12px">7. Measurement, significant figures and uncertainty</h3>
<p class="thsum">Every real measurement falls short of certainty: the last digit you write is always an estimate. The rules of significant figures: (1) every non-zero digit is significant; (2) zeros between significant digits are significant (1005 has four); (3) trailing zeros after a decimal point are significant because they carry measurement information (14.60 claims precision to 0.01); (4) leading zeros before the first significant digit are never significant (0.0042 has only two). Uncertainty has two faces: absolute (±0.1 cm) and relative, measured by <span class="fxl" data-tex="\\dfrac{\\Delta x}{x}"></span> and usually expressed as a percentage — the more important one, because it compares the error with the size of the quantity itself.</p>
<p class="thsum"><b>Worked example:</b> you measured a pencil with a millimetre ruler and found 14.6 cm, with an absolute uncertainty of ±0.1 cm (about half the smallest division, when estimating between marks). The relative uncertainty = 0.1/14.6 ≈ 0.0068, i.e. about 0.7% only — a good measurement. And note: writing the result as 14.600 cm would be a scientific lie, because it claims a precision your instrument does not have; the significant figures in your result may never exceed those of your measurement.</p>
<h3 style="margin-top:12px">8. Visual estimation and orders of magnitude — the Fermi method</h3>
<p class="thsum">An 'order of magnitude' is the nearest power of ten to a quantity: a pencil's length is of order 10⁻¹ m, a human's height 10⁰ m, a tower's height 10² m. The Fermi method (after Enrico Fermi) for estimating any unknown quantity: break it into factors you can estimate one by one, round each factor to the nearest power of ten, and multiply — the individual errors tend to cancel, so the result lands on the correct order of magnitude. This is exactly the skill this experiment's lab builds: an eye trained to compare against a reference, and a brain that works in powers of ten.</p>
<p class="thsum"><b>Worked example — the mass of the air in a lecture hall:</b> Step 1: the hall's volume ≈ 10 m × 8 m × 3 m = 240 m³ (of order 10²). Step 2: the density of air ≈ 1.2 kg/m³ (of order 10⁰ — you know it from the fact that a litre of air is about a gram and a quarter). Step 3: the mass = 240 × 1.2 ≈ 290 kg ≈ 300 kg — about the mass of four students, breathed by the whole hall! With no instrument at all, and three simple estimates, you reached the correct order of magnitude.</p>
<h3 style="margin-top:12px">9. The complete conversion tables — with a worked example for every quantity</h3>
<p class="thsum">The working rule in every table: a conversion is a multiplication by a 'fraction equal to 1' (such as 100 cm/1 m), so the old unit cancels and the new one remains. Under each table: what the conversion means physically, and a worked example, step by step, crossing between the systems.</p>
<h3 style="margin-top:12px">Length</h3>
<p class="thsum">What it means: all length units measure the same thing — distance — and differ only in the size of the 'ruler'. The inch is the bridge between the two worlds because it is defined internationally as exactly 2.54 cm, so every imperial length conversion is exact, not approximate.</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>Inch (in)</td><td>cm</td><td>× 2.54 (exact)</td></tr>
<tr><td>Foot (ft)</td><td>cm / m</td><td>× 30.48 cm = 0.3048 m</td></tr>
<tr><td>Yard (yd)</td><td>m</td><td>× 0.9144</td></tr>
<tr><td>Mile</td><td>km</td><td>× 1.609</td></tr>
<tr><td>m (SI)</td><td>cm (CGS)</td><td>× 100</td></tr>
<tr><td>km</td><td>mile</td><td>× 0.6214</td></tr></table>
<p class="thsum">Worked example, step by step: a player is 6 feet 1 inch tall. Step 1: feet to metres: 6 × 0.3048 = 1.829 m. Step 2: the inch to centimetres: 1 × 2.54 = 2.54 cm = 0.0254 m. Step 3: the total = 1.829 + 0.025 ≈ 1.85 m — which is 185 cm in CGS units.</p>
<h3 style="margin-top:12px">Area</h3>
<p class="thsum">What it means: area is length × length, so its conversion factor is the square of the length factor: 1 m = 100 cm, but 1 m² = 100² = 10,000 cm². Forgetting to square is the most common mistake in all area conversions.</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>m² (SI)</td><td>cm² (CGS)</td><td>× 10⁴</td></tr>
<tr><td>cm²</td><td>mm²</td><td>× 100</td></tr>
<tr><td>km²</td><td>m²</td><td>× 10⁶</td></tr>
<tr><td>Hectare (ha)</td><td>m²</td><td>× 10⁴</td></tr>
<tr><td>Square foot (ft²)</td><td>m²</td><td>× 0.0929</td></tr>
<tr><td>Feddan (Egypt)</td><td>m²</td><td>× about 4200</td></tr></table>
<p class="thsum">Worked example, step by step: a flat of 120 m² — how many square centimetres? Step 1: the length factor from m to cm is 100. Step 2: square it for area: 100² = 10,000. Step 3: 120 × 10,000 = 1,200,000 cm² = 1.2×10⁶ cm². Conversely, a plot of 2 feddans ≈ 8400 m².</p>
<h3 style="margin-top:12px">Volume</h3>
<p class="thsum">What it means: volume is length × length × length, so its factor is the cube of the length factor: 1 m³ = 100³ = 10⁶ cm³. And the litre itself is a hidden volume unit: 1 litre = exactly 1000 cm³ (a cube of side 10 cm).</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>Litre (L)</td><td>cm³ (CGS) / ml</td><td>× 1000</td></tr>
<tr><td>m³ (SI)</td><td>Litre</td><td>× 1000</td></tr>
<tr><td>m³</td><td>cm³</td><td>× 10⁶</td></tr>
<tr><td>US gallon</td><td>Litre</td><td>× 3.785</td></tr>
<tr><td>Imperial gallon</td><td>Litre</td><td>× 4.546</td></tr>
<tr><td>US cup</td><td>ml</td><td>× 237</td></tr></table>
<p class="thsum">Worked example, step by step: a fuel tank holds 40 litres — how many US gallons? Step 1: the gallon is bigger than the litre, so the answer is smaller — the operation is division, not multiplication. Step 2: 40 ÷ 3.785 ≈ 10.6 gallons. Conversely: a laboratory flask of 2.5 litres = 2500 cm³ in CGS units.</p>
<h3 style="margin-top:12px">Mass</h3>
<p class="thsum">What it means: mass is the amount of matter itself; it does not change with your place in the universe — what changes is your weight (gravity's force on it). The pound is an imperial mass unit equal to about 0.454 kg: remember 'a pound is a little less than half a kilogram'.</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>Pound (lb)</td><td>kg</td><td>× 0.454</td></tr>
<tr><td>Ounce (oz)</td><td>g</td><td>× 28.35</td></tr>
<tr><td>kg (SI)</td><td>g (CGS)</td><td>× 1000</td></tr>
<tr><td>Metric ton</td><td>kg</td><td>× 1000</td></tr>
<tr><td>Stone</td><td>kg</td><td>× 6.35</td></tr>
<tr><td>Carat (diamonds)</td><td>g</td><td>× 0.2</td></tr></table>
<p class="thsum">Worked example, step by step: a boxer weighs 200 lb. Step 1: the pound is smaller than the kilogram, so the answer is less than 200 — multiply by 0.454. Step 2: 200 × 0.454 = 90.8 kg. Step 3: in CGS units: 90.8 × 1000 = 90,800 g.</p>
<h3 style="margin-top:12px">Time</h3>
<p class="thsum">What it means: the second is the one unit shared literally by SI, CGS and imperial alike — there is never a system conversion for it. All time conversions come from dividing the Earthly day: 60 and 60 and 24.</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>Minute</td><td>Second</td><td>× 60</td></tr>
<tr><td>Hour</td><td>Second</td><td>× 3600</td></tr>
<tr><td>Day</td><td>Second</td><td>× 86,400</td></tr>
<tr><td>Week</td><td>Day</td><td>× 7</td></tr>
<tr><td>Year</td><td>Second</td><td>× about 3.156×10⁷</td></tr></table>
<p class="thsum">Worked example, step by step: a film runs for two and a half hours. Step 1: hours to minutes: 2.5 × 60 = 150 minutes. Step 2: minutes to seconds: 150 × 60 = 9000 seconds. Fermi's famous trick: a year ≈ π×10⁷ seconds — an approximation that serves most estimations.</p>
<h3 style="margin-top:12px">Speed</h3>
<p class="thsum">What it means: speed is length ÷ time, so converting it is two conversions at once. The magic number: divide km/h by 3.6 to get m/s (because the hour is 3600 seconds and the kilometre is 1000 metres: 1000/3600 = 1/3.6).</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>km/h</td><td>m/s (SI)</td><td>÷ 3.6</td></tr>
<tr><td>m/s</td><td>cm/s (CGS)</td><td>× 100</td></tr>
<tr><td>Miles per hour (mph)</td><td>km/h</td><td>× 1.609</td></tr>
<tr><td>mph</td><td>m/s</td><td>× 0.447</td></tr>
<tr><td>Knot</td><td>km/h</td><td>× 1.852</td></tr></table>
<p class="thsum">Worked example, step by step: a car travels at 90 km/h. Step 1: to SI units: 90 ÷ 3.6 = 25 m/s. Step 2: to CGS units: 25 × 100 = 2500 cm/s. Conversely, an American car at 60 mph: 60 × 1.609 ≈ 96.6 km/h.</p>
<h3 style="margin-top:12px">Acceleration</h3>
<p class="thsum">What it means: acceleration is the change of speed every second, and its unit is length/time². Its most famous value: the acceleration of gravity, g = 9.8 m/s² = 980 cm/s² — note that converting it from SI to CGS multiplies by 100 (the length factor alone, because time is shared).</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>m/s² (SI)</td><td>cm/s² (CGS)</td><td>× 100</td></tr>
<tr><td>g (Earth's gravity)</td><td>m/s²</td><td>× 9.8</td></tr>
<tr><td>ft/s²</td><td>m/s²</td><td>× 0.3048</td></tr>
<tr><td>km/h per second</td><td>m/s²</td><td>÷ 3.6</td></tr></table>
<p class="thsum">Worked example, step by step: a car reaches 100 km/h from rest in 8 seconds. Step 1: convert the final speed: 100 ÷ 3.6 ≈ 27.8 m/s. Step 2: the acceleration = Δv/Δt = 27.8 ÷ 8 ≈ 3.5 m/s². Step 3: in CGS units: 3.5 × 100 = 350 cm/s² — about a third of g.</p>
<h3 style="margin-top:12px">Force</h3>
<p class="thsum">What it means: the SI force is the newton: what accelerates one kilogram by 1 m/s². In CGS it is the dyne: what accelerates one gram by 1 cm/s² — and between them lie exactly 10⁵, from the product (1000 g/kg) × (100 cm/m).</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>Newton (SI)</td><td>Dyne (CGS)</td><td>× 10⁵</td></tr>
<tr><td>Kilogram-force (kgf)</td><td>Newton</td><td>× 9.807</td></tr>
<tr><td>Pound-force (lbf)</td><td>Newton</td><td>× 4.448</td></tr></table>
<p class="thsum">Worked example, step by step: the weight of a student of mass 70 kg. Step 1: weight = mass × g: 70 × 9.8 = 686 newtons. Step 2: to CGS units: 686 × 10⁵ = 6.86×10⁷ dynes. Note: the mass is 70 kg in both systems, but the 'weight' as a force carries a different number in each force unit.</p>
<h3 style="margin-top:12px">Energy</h3>
<p class="thsum">What it means: energy is work done: force × distance. The joule is a newton·metre, and the erg is a dyne·centimetre — with 10⁷ between them. The calorie is an old thermal unit still living on food packaging (and one food Calorie = 1000 physical calories = 1 kcal).</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>Joule (SI)</td><td>Erg (CGS)</td><td>× 10⁷</td></tr>
<tr><td>Calorie (cal)</td><td>Joule</td><td>× 4.184</td></tr>
<tr><td>Kilocalorie (kcal)</td><td>Joule</td><td>× 4184</td></tr>
<tr><td>Kilowatt-hour</td><td>Joule</td><td>× 3.6×10⁶</td></tr>
<tr><td>Electron-volt (eV)</td><td>Joule</td><td>× 1.602×10⁻¹⁹</td></tr></table>
<p class="thsum">Worked example, step by step: a 100-watt lamp lit for one full hour. Step 1: energy = power × time = 100 × 3600 = 360,000 joules = 3.6×10⁵ J. Step 2: that is exactly 0.1 kilowatt-hour (the billing unit). Step 3: in CGS units: 3.6×10⁵ × 10⁷ = 3.6×10¹² ergs — a huge number that shows why SI chose the joule.</p>
<h3 style="margin-top:12px">Power</h3>
<p class="thsum">What it means: power is the rate of spending energy: one joule per second = one watt. The horsepower is an imperial unit from the age of steam engines: one horsepower ≈ 746 watts — so a 100 hp engine has a power of 74.6 kilowatts.</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>Watt (SI)</td><td>Erg/second (CGS)</td><td>× 10⁷</td></tr>
<tr><td>Kilowatt</td><td>Watt</td><td>× 1000</td></tr>
<tr><td>Horsepower (hp)</td><td>Watt</td><td>× 746</td></tr></table>
<p class="thsum">Worked example, step by step: a car engine of 150 hp. Step 1: 150 × 746 = 111,900 watts. Step 2: in kilowatts: ≈ 112 kW. Step 3: in CGS units: 111,900 × 10⁷ ≈ 1.12×10¹² erg/s.</p>
<h3 style="margin-top:12px">Pressure</h3>
<p class="thsum">What it means: pressure is force spread over area: one pascal = one newton over a whole square metre — a very small unit, so atmospheric pressure is a hundred thousand of them. Its CGS unit is the dyne/cm², called the barye, and only 10 of them make a pascal.</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>Atmosphere (atm)</td><td>Pascal (SI)</td><td>× 101,325</td></tr>
<tr><td>Bar</td><td>Pascal</td><td>× 10⁵</td></tr>
<tr><td>mmHg</td><td>Pascal</td><td>× 133.3</td></tr>
<tr><td>Pascal</td><td>Dyne/cm² (CGS)</td><td>× 10</td></tr>
<tr><td>psi (lb/in²)</td><td>Pascal</td><td>× 6895</td></tr></table>
<p class="thsum">Worked example, step by step: a car tyre at 32 psi. Step 1: 32 × 6895 ≈ 220,600 pascals. Step 2: in atmospheres: 220,600 ÷ 101,325 ≈ 2.18 atm. Step 3: in CGS units: 220,600 × 10 ≈ 2.2×10⁶ dyne/cm².</p>
<h3 style="margin-top:12px">Density</h3>
<p class="thsum">What it means: density is the mass of a unit volume, and converting it combines a mass conversion and a volume conversion together: 1 g/cm³ = exactly 1000 kg/m³. Water is the universal reference: 1 g/cm³ in CGS is the same as 1000 kg/m³ in SI.</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>g/cm³ (CGS)</td><td>kg/m³ (SI)</td><td>× 1000</td></tr>
<tr><td>kg/m³</td><td>g/cm³</td><td>÷ 1000</td></tr>
<tr><td>Water (the reference)</td><td>—</td><td>1 g/cm³ = 1000 kg/m³</td></tr>
<tr><td>lb/ft³</td><td>kg/m³</td><td>× 16.02</td></tr></table>
<p class="thsum">Worked example, step by step: the density of iron is 7.87 g/cm³. Step 1: notice that g/cm³ is the CGS unit, and its number is 'small and friendly'. Step 2: to SI units: 7.87 × 1000 = 7870 kg/m³. And the density of oil, 0.92 g/cm³ = 920 kg/m³ — less than water, so it floats on it.</p>
<h3 style="margin-top:12px">Temperature</h3>
<p class="thsum">What it means: temperature conversions are the only non-proportional ones: they carry an 'offset', because the zeros of the scales differ. Kelvin and Celsius have the same degree size and differ only by the 273.15 offset, while the Fahrenheit degree is smaller (9 Fahrenheit degrees = 5 Celsius degrees) and its zero is shifted by 32. The laws in mathematical form: <span class="fxl" data-tex="T_{K} = T_{C} + 273.15"></span>, <span class="fxl" data-tex="T_{F} = \\tfrac{9}{5} T_{C} + 32"></span>, and <span class="fxl" data-tex="T_{C} = \\tfrac{5}{9} (T_{F} - 32)"></span>.</p>
<table class="tt"><tr><th>From</th><th>To</th><th>Relation</th></tr>
<tr><td>°C (Celsius)</td><td>Kelvin (SI)</td><td>+ 273.15</td></tr>
<tr><td>Kelvin</td><td>°C</td><td>− 273.15</td></tr>
<tr><td>°C</td><td>°F</td><td>× 9/5 then + 32</td></tr>
<tr><td>°F (Fahrenheit)</td><td>°C</td><td>− 32 then × 5/9</td></tr></table>
<p class="thsum">Worked example, step by step: a pizza oven at 200 °C — how many Fahrenheit? Step 1: multiply by 9/5: 200 × 9/5 = 360. Step 2: add the offset: 360 + 32 = 392 °F. And in kelvin (the SI unit): 200 + 273.15 = 473.15 K. Remember: a difference of one Celsius degree is exactly a difference of one kelvin, so temperature differences are never offset.</p>`};
/* ---- attach the expansion + conversion reference to every theory rendering ---- */
const _theoryBlockPlus=theoryBlock;
theoryBlock=function(e,forPrint){
  let h=_theoryBlockPlus(e,forPrint);
  const en=LANG==="en";const tp=(en?TH_PLUS_EN:TH_PLUS)[e.n];
  if(tp){
    if(forPrint)h+=`<h3>${T("تمرين محلول سريع:","Quick worked drill:")}</h3><p>${fmtP(tp.x)}</p><h3>${T("تطبيقات وربط جامعي:","Applications and university links:")}</h3><p>${fmtP(tp.a)}</p><h3>${T("أخطاء شائعة يجب تجنبها:","Common mistakes to avoid:")}</h3><p>${fmtP(tp.m)}</p>`;
    else h+=`<div class="thlaw">${T("تمرين محلول سريع:","Quick worked drill:")}</div><p class="thsum">${fmtP(tp.x)}</p><div class="thlaw">${T("تطبيقات وربط جامعي:","Applications and university links:")}</div><p class="thsum">${fmtP(tp.a)}</p><div class="thlaw">${T("أخطاء شائعة يجب تجنبها:","Common mistakes to avoid:")}</div><p class="thsum">${fmtP(tp.m)}</p>`;
  }
  if(e.n===1)h+=en?fmtHTML(CONV_HTML.en):fmtHTML(CONV_HTML.ar);
  return h;
};
if(curExp){const tb=document.getElementById("theoryBody");if(tb)tb.innerHTML=theoryBlock(curExp,false);}
renderTheory(document.getElementById("thSearch")?document.getElementById("thSearch").value.trim():"");
