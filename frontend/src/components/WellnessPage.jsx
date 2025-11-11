import React, { useState } from "react";
import "./WellnessPage.css";

function WellnessPage() {
  // Affirmations
  const affirmations = [
    "You are capable of amazing things.",
    "You are stronger than you think.",
    "Your mind is calm, focused, and powerful.",
    "You are worthy of peace and happiness.",
    "You are becoming the best version of yourself."
  ];
  const [index, setIndex] = useState(0);
  const nextAffirmation = () => {
    setIndex((prev) => (prev + 1) % affirmations.length);
  };

  // Mood Tracker
  const [mood, setMood] = useState("");
  const [moodList, setMoodList] = useState([]);

  const handleMoodSubmit = (e) => {
    e.preventDefault();
    if (mood.trim()) {
      setMoodList([...moodList, mood]);
      setMood("");
    }
  };

  // Exercises
  const exercises = [
    {
      name: "Deep Breathing",
      img: "https://cdn-icons-png.flaticon.com/512/3064/3064197.png",
      desc: "Inhale deeply for 4 seconds, hold for 4, and exhale for 4."
    },
    {
      name: "Stretch Break",
      img: "https://cdn-icons-png.flaticon.com/512/921/921087.png",
      desc: "Gently stretch your arms, shoulders, and neck."
    },
    {
      name: "Mindful Walk",
      img: "https://cdn-icons-png.flaticon.com/512/3771/3771417.png",
      desc: "Take a short walk and focus on your surroundings."
    }
  ];

  // Resources
  const resources = [
    {
      name: "BetterHelp",
      link: "https://www.betterhelp.com/",
      img: "https://cdn-icons-png.flaticon.com/512/2966/2966481.png"
    },
    {
      name: "Calm App",
      link: "https://www.calm.com/",
      img: "https://cdn-icons-png.flaticon.com/512/4320/4320360.png"
    },
    {
      name: "Mindfulness Exercises",
      link: "https://mindfulnessexercises.com/",
      img: "https://cdn-icons-png.flaticon.com/512/2983/2983785.png"
    },
    {
      name: "WHO Mental Health",
      link: "https://www.who.int/health-topics/mental-health",
      img: "https://cdn-icons-png.flaticon.com/512/3064/3064198.png"
    }
  ];

  return (
    <div className="wellness-page">
      <h1>🌿 Wellness Dashboard 🌿</h1>

      <div className="sections">
        {/* Affirmation */}
        <div className="card affirmation">
          <h2>Daily Affirmation 💫</h2>
          <p>"{affirmations[index]}"</p>
          <button onClick={nextAffirmation}>Next</button>
        </div>

        {/* Exercises */}
        <div className="card exercises">
          <h2>Mindful Exercises 🧘‍♀</h2>
          <div className="exercise-list">
            {exercises.map((ex, i) => (
              <div key={i} className="exercise-item">
                <img src={ex.img} alt={ex.name} />
                <div>
                  <h3>{ex.name}</h3>
                  <p>{ex.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mood Tracker */}
        <div className="card mood-tracker">
          <h2>Mood Tracker 😊</h2>
          <form onSubmit={handleMoodSubmit}>
            <input
              type="text"
              placeholder="How are you feeling today?"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
            />
            <button type="submit">Add</button>
          </form>
          <ul>
            {moodList.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div className="card resources">
          <h2>Helpful Resources 🌱</h2>
          <div className="resource-list">
            {resources.map((r, i) => (
              <a
                key={i}
                href={r.link}
                target="_blank"
                rel="noreferrer"
                className="resource-item"
              >
                <img src={r.img} alt={r.name} />
                <span>{r.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WellnessPage;
