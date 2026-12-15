---
title: "Bioprocess modeling"
description: "Modeling the environment that a bioreactor creates during scale-up and the response of the cells to it, with the aim of coupling the two."
organization: "Independent project"
publishedDate: "2026-09-27"
period: "September 2026–present"
tags: ["Bioreactors", "Scale-up", "Heat transfer", "Gas transfer", "Cell culture"]
order: -1
draft: false
---

<p class="project-lede">I use models to examine how a cell culture changes with bioreactor scale. One group of studies describes the environment that the vessel creates and a second describes how the cells respond to it, while the planned next step is to couple the two.</p>

## The reactor environment

Matching a setpoint at two scales does not mean the cultures experience the same conditions. A larger vessel has different heating and cooling requirements, mixing depends on the impeller and vessel geometry, and the liquid surface contributes more gas transfer per unit volume in smaller vessels.

I built these studies around those differences. I compare model predictions with published measurements where the necessary inputs are available, then use the calculations to examine changes in scale and operating conditions. Each study includes its assumptions, methods, and validation limits.

<div class="paper-list">
  <article class="paper-card" id="temperature-control">
    <a class="paper-card-figure" href="/projects/bioreactor-temperature-control/" aria-label="Read the temperature-control study"><img src="/xdr2000/xdr2000_mesh_3d.png" alt="Cutaway of the modeled XDR-2000 showing the jacket, steel wall, culture medium, and headspace." width="2400" height="1839" loading="lazy" decoding="async" /></a>
    <div class="paper-card-body">
      <p class="eyebrow">Heat transfer · Temperature control</p>
      <h3><a href="/projects/bioreactor-temperature-control/">Bioreactor temperature control: from bench to 2,000 L</a></h3>
      <p>I modeled media warm-up, controller response, metabolic heat, and cold feed additions in ambr 250, a 3 L glass vessel, and the XDR-2000. The calculations show how cooling demand and temperature recovery change with scale, even when the cultures follow the same cell-density profile.</p>
      <p class="paper-card-links"><a href="/projects/bioreactor-temperature-control/">Read study →</a></p>
    </div>
  </article>
  <article class="paper-card" id="agitation-and-mixing">
    <a class="paper-card-figure" href="/projects/bioreactor-agitation-and-mixing/" aria-label="Read the agitation and mixing study"><img src="/mixing/vessel_specific_circulation_factor_parity.svg?v=39fbecf5be47" alt="Literature and predicted mixing times across 11 vessels with separate circulation factors." width="1872" height="2112" loading="lazy" decoding="async" /></a>
    <div class="paper-card-body">
      <p class="eyebrow">Agitation · Mixing · Spatial heat transfer</p>
      <h3><a href="/projects/bioreactor-agitation-and-mixing/">Bioreactor agitation and mixing</a></h3>
      <p>I compared power per volume, tip speed, and mixing time across cell-culture vessels, then calibrated a mixing-time correlation against literature measurements. I used bulk mixing time in a separate model of spatial liquid temperatures to examine heating, temperature control, and feed additions.</p>
      <p class="paper-card-links"><a href="/projects/bioreactor-agitation-and-mixing/">Read study →</a></p>
    </div>
  </article>
  <article class="paper-card" id="headspace-gas-transfer">
    <a class="paper-card-figure" href="/projects/bioreactor-surface-gas-transfer/" aria-label="Read the headspace gas-transfer study"><img src="/gas-transfer/surface_kla_scale.svg?v=08c512813e6f" alt="Published surface oxygen-transfer measurements from 13 mL to 2,000 L, with a dotted guide showing the overall decrease with volume." width="2023" height="1276" loading="lazy" decoding="async" /></a>
    <div class="paper-card-body">
      <p class="eyebrow">Surface oxygen transfer · Literature calibration</p>
      <h3><a href="/projects/bioreactor-surface-gas-transfer/">Headspace gas transfer</a></h3>
      <p>I compared published surface oxygen-transfer measurements from ambr 15 to 2,000 L and fitted a correlation to 24 conditions from four studies. The comparison examines the contribution of surface area per liquid volume and the growing importance of headspace gas exchange at small scale.</p>
      <p class="paper-card-links"><a href="/projects/bioreactor-surface-gas-transfer/">Read study →</a></p>
    </div>
  </article>
  <article class="paper-card no-figure" id="co2-bicarbonate-ph">
    <div class="paper-card-body">
      <p class="eyebrow">CO₂ transfer · Bicarbonate · Scale-up</p>
      <h3><a href="/projects/bioreactor-ph-simulation/">How CO₂ and bicarbonate affect pH in a bioreactor</a></h3>
      <p>I compared a model of CO₂ and bicarbonate chemistry with published pH measurements in cell-free medium. I then simulated CO₂ sparging with and without an air overlay in the ambr 250, 8 L and 2,000 L vessels at matched power per volume and gas flow per liter. With the overlay on, liquid pCO₂ rose by 9.80 mmHg in the ambr 250 in the first hour after the sparger switched to 10% CO₂, compared to 26.63 mmHg at 8 L and 27.55 mmHg at 2,000 L.</p>
      <p class="paper-card-links"><a href="/projects/bioreactor-ph-simulation/">Read study →</a></p>
    </div>
  </article>
  <article class="paper-card" id="shake-flask-mixing">
    <a class="paper-card-figure" href="/projects/shake-flask-baffles-and-mixing/" aria-label="Read the shake-flask baffles and mixing study"><img src="/flask-mixing/duran_poster.jpg" alt="Paired surface tracer-concentration views of the pressed-baffle geometry and its plain control during startup mixing." width="1920" height="1080" loading="lazy" decoding="async" /></a>
    <div class="paper-card-body">
      <p class="eyebrow">Shake flasks · CFD · Tracer mixing</p>
      <h3><a href="/projects/shake-flask-baffles-and-mixing/">Shake-flask baffles and mixing</a></h3>
      <p>I compared plain and four-baffle 250 mL flask models at matched shaking conditions. Paired concentration videos show startup mixing, alongside preliminary whole-volume mixing times and the current validation limits.</p>
      <p class="paper-card-links"><a href="/projects/shake-flask-baffles-and-mixing/">Read study →</a></p>
    </div>
  </article>
</div>

## The culture response

The reactor models describe the conditions around the cells, but not how the cells respond to them. A cell culture model describes that response through the rates at which cells grow, consume nutrients, and produce byproducts such as lactate. I calibrate the model on a designated set of published cultures and then test it on cultures that it has not seen.

<div class="paper-list">
  <article class="paper-card" id="nistcho-cell-culture-model">
    <a class="paper-card-figure" href="/projects/nistcho-cell-culture-model/" aria-label="Read the NISTCHO cell-culture study"><img src="/cho-model/ambr_combined_parity.svg" alt="Parity plots comparing predicted and measured NISTCHO culture variables in ambr reactors and spin tubes." width="3036" height="1548" loading="lazy" decoding="async" /></a>
    <div class="paper-card-body">
      <p class="eyebrow">CHO culture · Fed-batch kinetics · Model validation</p>
      <h3><a href="/projects/nistcho-cell-culture-model/">Mechanistic model of NISTCHO fed-batch culture</a></h3>
      <p>I fitted a reduced reaction-network model to published NISTCHO data from spin tubes and ambr reactors. A shared calibration predicted day-5 lactate within 0.18 g/L at both ambr sites. I plan to use the model to test how CFD-derived concentration gradients affect growth and metabolism.</p>
      <p class="paper-card-links"><a href="/projects/nistcho-cell-culture-model/">Read study →</a></p>
    </div>
  </article>
</div>

## Coupling the two

The reactor and cell culture models are not yet connected. I plan to use computational fluid dynamics (CFD) to estimate how liquid moves between regions of a bioreactor, and to use those exchange rates in a compartment model for multi-day fed-batch runs. In each compartment, the NISTCHO model will then respond to local glucose, lactate, and dissolved oxygen, which will show when spatial gradients change the predicted growth and metabolism. The plan is described in the [NISTCHO study](/projects/nistcho-cell-culture-model/#coupling-the-nistcho-model-to-cfd).
