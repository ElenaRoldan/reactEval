import './App.css';
import { Home } from './Components/Home/Home';
import { ListeRecettes } from './Components/ListeRecettes/liste';
import { Jeu } from './Components/Jeu/jeu';
const titre = 'Application test '

function App() {
  return (
    <div className="App">
      {/* <p>
        Hello world  {titre}
      </p>
      <Home title='Test Home title' /> */}
      <Jeu />

      {
      }
    </div>
  );
}

export default App;
