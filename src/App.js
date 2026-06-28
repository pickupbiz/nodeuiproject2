import logo from './logo.svg';
import "./components/Common.css";

import { Common } from './components/Common';
import { Home } from './components/Home';

function App() {
  return (
    <div className="App">
      <Common />
      <Home />
    </div>
  );
}

export default App;
