import { useState } from 'react'
import './App.css'

const MESSAGES = {
  tired: [
    "you've worked so hard! time to recharge those batteries. 🔋✨",
    "we all are human beings, take finally a break and try out the new coffee in the nearest starbucks! ☕️🏙️",
    "listen to your body. it's okay to do absolutely nothing for a while. 🛌☁️",
    "closing your eyes for 10 minutes isn't lazy, it's a strategic recharge! 😴⚡️",
    "you've earned a cozy blanket and your favorite show. go for it! 🍿🧣",
    "the world can wait. your peace of mind cannot. take a breather. 🧘‍♂️🍃",
    "one small nap for man, one giant leap for your productivity later! 🚀💤",
    "a tired mind needs a soft place to land. be kind to yourself today. 🧸💕",
    "exhale the stress, inhale the rest. you're doing great. 🌬️🌸",
    "put your feet up and let your thoughts drift away like clouds. ☁️👣"
  ],
  start: [
    "just pick one tiny thing. any thing. the momentum will follow! 🎯👣",
    "how do you eat an elephant? one bite at a time. start small! 🐘🍴",
    "write down three things, pick the easiest one, and crush it! 📝💪",
    "the first step is always the hardest, but you've already started by being here! 🌟🛤️",
    "don't look at the mountain, just look at your next step. 🏔️👀",
    "clear your desk, clear your mind, then pick the first task that smiles at you. 😊🧹",
    "starting is half the battle. you're already 50% there! 🏁✨",
    "flip a coin between two tasks. your heart will tell you which one you want more. 🪙❤️",
    "set a timer for 5 minutes and just do *something*. you can stop after! ⏰⏳",
    "a messy start is better than no start. let's get messy! 🎨🚀"
  ],
  sinking: [
    "stop. breathe. you are more important than your to-do list. 🛑🫁",
    "you're a human doing your best, not a machine. it's okay to drop a ball. 🤖❌",
    "delegate, delete, or delay. not everything is a priority. ✂️🗓️",
    "imagine your tasks are bubbles. pop the most annoying one first! 🫧🔨",
    "you've handled tough days before, and you'll handle this one too. 🛡️🔥",
    "take a 'strategic retreat' for 5 minutes. walk away and come back fresh. 🚶‍♂️🔄",
    "one task at a time, one breath at a time. you've got this. 🕯️🐢",
    "the list is long, but your spirit is strong. break it down! 🔨📋",
    "it's okay to ask for help. even superheroes have sidekicks! 🦸‍♂️🤝",
    "you are not your productivity. you are enough exactly as you are. 💖🌈"
  ]
};

type Category = keyof typeof MESSAGES;

function App() {
  const [message, setMessage] = useState<string | null>(null);

  const showSupport = (category: Category) => {
    const options = MESSAGES[category];
    const randomIndex = Math.floor(Math.random() * options.length);
    setMessage(options[randomIndex]);
  };

  return (
    <div className="container">
      <header>
        <h1>Your Supporter</h1>
        <p className="subtitle">we're here for you. how are you feeling right now?</p>
      </header>

      <main>
        <div className="button-group">
          <button className="support-btn" onClick={() => showSupport('tired')}>
            i am tired 🔋
          </button>
          <button className="support-btn" onClick={() => showSupport('start')}>
            idk where to start 🧭
          </button>
          <button className="support-btn" onClick={() => showSupport('sinking')}>
            i am sinking in tasks 🌊
          </button>
        </div>

        {message && (
          <div className="message-container animate-fade-in">
            <p className="support-message">{message}</p>
          </div>
        )}
      </main>

      <footer>
        <p>you are doing your best, and that is enough. ✨</p>
      </footer>
    </div>
  )
}

export default App
