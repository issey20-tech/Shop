"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./SeaSound.module.css";

// A low, continuous swell and two independently breaking waves. All sound is
// generated in the browser, and the audio device only opens on a button press.
function createSea(context: AudioContext) {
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

  function wash(pan: number, offset: number, period: number) {
    const source = context.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const high = context.createBiquadFilter();
    high.type = "highpass";
    high.frequency.value = pan ? 260 : 48;
    const low = context.createBiquadFilter();
    low.type = "lowpass";
    low.frequency.value = pan ? 1550 : 315;
    low.Q.value = -3;
    const level = context.createGain();
    level.gain.value = pan ? 0.09 : 0.31;
    const stereo = context.createStereoPanner();
    stereo.pan.value = pan;
    source.connect(high).connect(low).connect(level).connect(stereo).connect(output);
    // Brighter foam arrives with each crest. Slow variations keep the swells
    // from falling into a fixed rhythm.
    modulate(level.gain, 1 / period, pan ? 0.063 : 0.1);
    modulate(level.gain, 1 / (period * 2.71), pan ? 0.019 : 0.05);
    modulate(low.frequency, 1 / period, pan ? 980 : 115);
    source.start(0, offset);
  }

  wash(0, 0, 9.1);
  wash(-0.58, 1.7, 7.8);
  wash(0.58, 3.6, 10.3);
  output.gain.setTargetAtTime(0.52, context.currentTime, 0.48);
  return () => {
    output.gain.setTargetAtTime(0, context.currentTime, 0.055);
    window.setTimeout(() => void context.close(), 350);
  };
}

export function SeaSound({ dv }: { dv: boolean }) {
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
      stop.current = createSea(context);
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

  const label = dv ? "ކަނޑުގެ އަޑު" : "Ocean sound";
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
