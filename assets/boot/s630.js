
/* ===== CLOSE-OUT PASS 2026-12-12: aim/theory/bench audit fixes =====
   Experiment-by-experiment audit of all 120 (prep aim + theory + bench
   entry, screenshots in audits/close-1-120-2026-12-12/shots/expNNN-lab.png)
   found these aim gaps; everything else verified as-is:
   - 75 and 91 had no English aim (Arabic showed in English mode)
   - 91 had no English title
   - 31 English aim repeated its extraction sentence twice */
(function(){
  try{
    if(typeof EN_T!=="undefined"&&!EN_T[91])
      EN_T[91]="The Candle Experiment: Optical and Thermal Measurements";
    if(typeof EN_G!=="undefined"){
      if(!EN_G[75])EN_G[75]="Heat paraffin wax in a tube inside a water bath on a burner whose flame you choose yourself (gentle, medium or violent), and read the thermometer immersed in the wax yourself at every 30 s stopwatch mark while heating, recording your own rows: the temperature-time curve forms from your readings — a rise, then a plateau at melting, then a rise again. Extract the melting point from the mean of the plateau readings in the shown extraction step, then lift the tube from the bath and cool it in air so the freezing plateau confirms the same number, and compare your result with the accepted value 56.0 °C. Violent heating distorts the plateau by thermal overshoot, so the extraction is refused until you repeat the heating gently.";
      if(!EN_G[91])EN_G[91]="Measure the total radiant power of a burning candle from how it heats an absorbing disc, yourself: a blackened copper disc of stated mass 50 g and stated face area 20 cm², with copper's stated specific heat 385 J/(kg K), whose stand you move by hand along the bench ruler to a distance d you read with your own eye. The disc absorbs almost all the radiation falling on it, as stated, so its absorbed power is the radiation intensity at its distance times its area, the intensity is the total power over 4πd², and the absorbed power raises the disc temperature at the rate m·c times the slope of your temperature-time graph; each of the three candles' power is hidden until extraction, and experiment time runs at the stated ×10 scale. Light the candle, start the stopwatch and record the disc temperature from the thermometer with your own eye at times you choose over about two minutes, at least four readings in each run at at least four different distances, extract each run's absorbed power from its graph slope, then plot power against the inverse square of distance: a line through the origin whose slope is power times area over 4π, so you extract the total power from the slope times 4π over the area and compare it with the accepted value. Recording with the candle unlit is impossible because there is no radiation at all, a run whose stand moves during it is voided and the gate names its new distance, and a run whose readings all fall in the first seconds is excluded as an unsettled start because its rise has not settled to its constant rate.";
      if(EN_G[31])EN_G[31]=EN_G[31].replace(
        " At stepped angles around the minimum, locate the extinction angle precisely and extract the film thickness from the stated interference condition.","");
    }
  }catch(e){}
})();
