"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./SeaSound.module.css";

// The audio device only opens on a button press. Both soundscapes are
// synthesized locally from different sections of one white noise buffer.
function createAmbience(context: AudioContext, mountain: boolean) {
  const output = context.createGain();
  output.gain.value = 0;
  output.connect(context.destination);

  const noise = context.createBuffer(1, context.sampleRate * 6, context.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  function modulate(param: AudioParam, rate: number, depth: number) {
    const oscillator = context.createOscillator();
    oscillator.frequency.value = rate;
    const range = context.createGain();
    range.gain.value = depth;
    oscillator.connect(range).connect(param);
    oscillator.start();
  }

  function layer(pan: number, offset: number) {
    const source = context.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const level = context.createGain();
    const stereo = context.createStereoPanner();
    stereo.pan.value = pan;
    level.connect(stereo).connect(output);
    source.start(0, offset);
    return { source, level, stereo };
  }

  function wash(pan: number, offset: number, period: number) {
    const { source, level } = layer(pan, offset);
    const high = context.createBiquadFilter();
    high.type = "highpass";
    high.frequency.value = pan ? 260 : 48;
    const low = context.createBiquadFilter();
    low.type = "lowpass";
    low.frequency.value = pan ? 1550 : 315;
    low.Q.value = -3;
    level.gain.value = pan ? 0.09 : 0.31;
    source.connect(high).connect(low).connect(level);
    // Brighter foam arrives with each crest. Slow variations keep the swells
    // from falling into a fixed rhythm.
    modulate(level.gain, 1 / period, pan ? 0.063 : 0.1);
    modulate(level.gain, 1 / (period * 2.71), pan ? 0.019 : 0.05);
    modulate(low.frequency, 1 / period, pan ? 980 : 115);
  }

  function wind(pan: number, offset: number, frequency: number, gain: number, rate: number) {
    const { source, level, stereo } = layer(pan, offset);
    const band = context.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = frequency;
    band.Q.value = pan ? 2.2 : 0.85;
    level.gain.value = gain;
    source.connect(band).connect(level);
    // Slowly shifting bands give each gust a soft pitch and lateral drift.
    modulate(band.frequency, rate, frequency * 0.21);
    modulate(band.frequency, rate * 3.34, frequency * 0.045);
    modulate(level.gain, rate * 1.4, gain * 0.38);
    modulate(level.gain, rate * 4.73, gain * 0.12);
    modulate(stereo.pan, rate * 0.81, 0.26);
  }

  if (mountain) {
    wind(0, 0, 230, 0.22, 0.068);
    wind(-0.48, 2.3, 620, 0.09, 0.097);
    wind(0.46, 4.1, 1330, 0.046, 0.043);
  } else {
    wash(0, 0, 9.1);
    wash(-0.58, 1.7, 7.8);
    wash(0.58, 3.6, 10.3);
  }
  output.gain.setTargetAtTime(0.52, context.currentTime, 0.48);
  return () => {
    output.gain.setTargetAtTime(0, context.currentTime, 0.055);
    window.setTimeout(() => void context.close(), 350);
  };
}

export function SeaSound({ dv, mountain = false }: { dv: boolean; mountain?: boolean }) {
  const stop = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    function silence() {
      stop.current?.();
      stop.current = null;
      setPlaying(false);
    }
    window.addEventListener("pagehide", silence);
    return () => {
      window.removeEventListener("pagehide", silence);
      stop.current?.();
      stop.current = null;
    };
  }, []);

  async function toggle() {
    if (stop.current) {
      stop.current();
      stop.current = null;
      setPlaying(false);
      return;
    }
    let context: AudioContext | undefined;
    try {
      context = new AudioContext();
      stop.current = createAmbience(context, mountain);
      setPlaying(true);
      await context.resume();
    } catch {
      if (context?.state === "closed") return;
      if (context) void context.close();
      stop.current = null;
      setPlaying(false);
      setUnavailable(true);
    }
  }

  const label = mountain
    ? (dv ? "ވައިގެ އަޑު" : "Mountain wind")
    : (dv ? "ކަނޑުގެ އަޑު" : "Ocean sound");
  const status = dv ? (playing ? "އަޑު އޮން" : "އަޑު އޮފް") : (playing ? "Sound on" : "Sound off");
  const text = unavailable ? (dv ? "އަޑު ނުލެވޭ" : "Sound unavailable") : status;
  return (
    <button
      type="button"
      className={styles.control}
      lang={dv ? "dv" : "en"}
      dir={dv ? "rtl" : "ltr"}
      onClick={toggle}
      aria-label={unavailable ? text : label}
      aria-pressed={playing}
      disabled={unavailable}
      title={text}
    >
      <svg width="24" height="22" viewBox="0 0 24 22" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
        {[4, 9, 16, 7, 12, 6, 3].map((h, i) => (
          <line key={i} x1={1.5 + i * 3.5} x2={1.5 + i * 3.5} y1={11 - h / 2} y2={11 + h / 2} style={{ animationDelay: `-${i * 0.25}s` }} />
        ))}
      </svg>
      <span>{text}</span>
    </button>
  );
}
