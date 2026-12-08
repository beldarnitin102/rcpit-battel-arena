
import GameScene from "./GameScene";

function App() {
  return (
    <div className="w-screen h-screen relative">
      <GameScene />

      <div className="absolute top-5 left-5 z-10 rounded-lg bg-slate-900/90 px-5 py-3 text-white shadow-lg">
        <h1 className="text-xl font-bold text-blue-400">
          RCPIT BATTLE ARENA
        </h1>
        <p className="text-sm text-gray-300">
          WASD - Move Player
        </p>
      </div>
    </div>
  );
}

export default App;
