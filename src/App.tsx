import { useGameStore } from './store/gameStore';
import GameMenu from './components/GameMenu';
import GameArena from './components/GameArena';
import GameOver from './components/GameOver';

function App() {
  const { gameStatus } = useGameStore();

  return (
    <>
      {gameStatus === 'menu' && <GameMenu />}
      {(gameStatus === 'playing' || gameStatus === 'paused') && <GameArena />}
      {gameStatus === 'gameover' && (
        <>
          <GameArena />
          <GameOver />
        </>
      )}
    </>
  );
}

export default App;
