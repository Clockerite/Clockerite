/*
  ============================================================
  CLOCKERITE — INTERACTION SOUNDS
  ============================================================

  Reusable UI interaction sound system.

  Usage:

    <button data-sound="click">
    <a data-sound="click">

  Nothing plays unless an element explicitly
  has a data-sound attribute.
*/


type SoundType =
  | "click"
  | "soft"
  | "toggle";


let audioContext: AudioContext | null = null;


/*
  ============================================================
  AUDIO CONTEXT
  ============================================================
*/

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }

  return audioContext;
}


/*
  ============================================================
  SOUND SETTINGS
  ============================================================
*/

const SOUND_VOLUME = 0.032;


/*
  ============================================================
  SATISFYING UI THOCK
  ============================================================
*/

function playThock() {
  const context = getAudioContext();

  if (context.state === "suspended") {
    void context.resume();
  }

  const now = context.currentTime;


  /*
    ----------------------------------------------------------
    MAIN TACTILE BODY
    ----------------------------------------------------------
  */

  const body =
    context.createOscillator();

  const bodyGain =
    context.createGain();

  body.type = "sine";

  body.frequency.setValueAtTime(
    190,
    now
  );

  body.frequency.exponentialRampToValueAtTime(
    125,
    now + 0.045
  );

  bodyGain.gain.setValueAtTime(
    0.0001,
    now
  );

  bodyGain.gain.exponentialRampToValueAtTime(
    SOUND_VOLUME * 0.72,
    now + 0.002
  );

  bodyGain.gain.exponentialRampToValueAtTime(
    0.0001,
    now + 0.060
  );

  body.connect(bodyGain);
  bodyGain.connect(context.destination);

  body.start(now);
  body.stop(now + 0.065);


  /*
    ----------------------------------------------------------
    CRISP MECHANICAL ATTACK
    ----------------------------------------------------------
  */

  const attack =
    context.createOscillator();

  const attackGain =
    context.createGain();

  attack.type = "triangle";

  attack.frequency.setValueAtTime(
    720,
    now
  );

  attack.frequency.exponentialRampToValueAtTime(
    390,
    now + 0.018
  );

  attackGain.gain.setValueAtTime(
    0.0001,
    now
  );

  attackGain.gain.exponentialRampToValueAtTime(
    SOUND_VOLUME * 0.48,
    now + 0.001
  );

  attackGain.gain.exponentialRampToValueAtTime(
    0.0001,
    now + 0.024
  );

  attack.connect(attackGain);
  attackGain.connect(context.destination);

  attack.start(now);
  attack.stop(now + 0.028);


  /*
    ----------------------------------------------------------
    TINY HIGH-FREQUENCY CLICK
    ----------------------------------------------------------
  */

  const click =
    context.createOscillator();

  const clickGain =
    context.createGain();

  click.type = "square";

  click.frequency.setValueAtTime(
    1850,
    now
  );

  click.frequency.exponentialRampToValueAtTime(
    950,
    now + 0.008
  );

  clickGain.gain.setValueAtTime(
    0.0001,
    now
  );

  clickGain.gain.exponentialRampToValueAtTime(
    SOUND_VOLUME * 0.10,
    now + 0.0005
  );

  clickGain.gain.exponentialRampToValueAtTime(
    0.0001,
    now + 0.010
  );

  click.connect(clickGain);
  clickGain.connect(context.destination);

  click.start(now);
  click.stop(now + 0.012);
}


/*
  ============================================================
  SOFT
  ============================================================
*/

function playSoft() {
  const context = getAudioContext();

  if (context.state === "suspended") {
    void context.resume();
  }

  const now = context.currentTime;

  const oscillator =
    context.createOscillator();

  const gain =
    context.createGain();

  oscillator.type = "sine";

  oscillator.frequency.setValueAtTime(
    440,
    now
  );

  gain.gain.setValueAtTime(
    0.0001,
    now
  );

  gain.gain.exponentialRampToValueAtTime(
    SOUND_VOLUME * 0.6,
    now + 0.004
  );

  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    now + 0.055
  );

  oscillator.connect(gain);
  gain.connect(context.destination);

  oscillator.start(now);
  oscillator.stop(now + 0.06);
}


/*
  ============================================================
  TOGGLE
  ============================================================
*/

function playToggle() {
  const context = getAudioContext();

  if (context.state === "suspended") {
    void context.resume();
  }

  const now = context.currentTime;

  const oscillator =
    context.createOscillator();

  const gain =
    context.createGain();

  oscillator.type = "triangle";

  oscillator.frequency.setValueAtTime(
    600,
    now
  );

  oscillator.frequency.exponentialRampToValueAtTime(
    720,
    now + 0.04
  );

  gain.gain.setValueAtTime(
    0.0001,
    now
  );

  gain.gain.exponentialRampToValueAtTime(
    SOUND_VOLUME * 0.65,
    now + 0.004
  );

  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    now + 0.065
  );

  oscillator.connect(gain);
  gain.connect(context.destination);

  oscillator.start(now);
  oscillator.stop(now + 0.07);
}


/*
  ============================================================
  PLAY SOUND
  ============================================================
*/

function playSound(type: SoundType) {
  switch (type) {
    case "click":
      playThock();
      break;

    case "soft":
      playSoft();
      break;

    case "toggle":
      playToggle();
      break;
  }
}


/*
  ============================================================
  INTERACTION LISTENER
  ============================================================
*/

document.addEventListener(
  "click",
  (event) => {
    const target =
      event.target as HTMLElement;

    const element =
      target.closest<HTMLElement>(
        "[data-sound]"
      );

    if (!element) {
      return;
    }

    const type =
      element.dataset.sound as SoundType;

    if (
      type !== "click" &&
      type !== "soft" &&
      type !== "toggle"
    ) {
      return;
    }

    playSound(type);
  }
);