import React, { useState } from 'react';
import './FitronautArt.css';

const assetPath = '/portfolio-assets/fitronaut/';
const screens = [
  {
    name: 'Today',
    alt: 'Today dashboard showing an upper-body session and the remaining calories, protein, carbs and fat.',
    caption: 'Check the next workout and see what’s left of the day’s nutrition targets.'
  },
  {
    name: 'Train',
    alt: 'Upper A workout showing the weekly schedule, check-in and bench press sets, reps and weight.',
    caption: 'Open a planned session to see the exercises, starting weights and rep targets.'
  },
  {
    name: 'Coach',
    alt: 'Conversation with Aurelia offering to swap an exercise or adjust training after poor sleep.',
    caption: 'Ask the coach to swap an exercise or talk through a change of plan.'
  }
];

export function FitronautCover() {
  return (
    <div className="feature-art fitronaut-cover">
      <img src={assetPath + 'welcome.webp'} alt="Fitronaut welcome screen with a photographed meal and its nutrition estimate." width="585" height="1266" loading="lazy" />
      <img src={assetPath + 'today.webp'} alt={screens[0].alt} width="600" height="1298" loading="lazy" />
    </div>
  );
}

export function FitronautScreens() {
  const [screen, setScreen] = useState(screens[0]);
  return (
    <figure className="fitronaut-gallery">
      <div className="fitronaut-screen">
        <img src={assetPath + screen.name.toLowerCase() + '.webp'} alt={screen.alt} width="600" height="1298" />
      </div>
      <figcaption>
        <h3>Inside Fitronaut</h3>
        <div className="fitronaut-picker" role="group" aria-label="Choose an app screen">
          {screens.map(option => (
            <button key={option.name} type="button" aria-pressed={screen === option} onClick={() => setScreen(option)}>
              {option.name}
            </button>
          ))}
        </div>
        <p aria-live="polite">{screen.caption}</p>
      </figcaption>
    </figure>
  );
}
