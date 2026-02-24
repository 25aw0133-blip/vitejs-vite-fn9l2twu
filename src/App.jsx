import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import LikeButton from './LikeButton';

function App() {
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank" rel="noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
      </div>

      <div>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img src={viteLogo} className="logo" alt="React logo" />
        </a>
      </div>

      <LikeButton />
    </>
  );
}

export default App;
