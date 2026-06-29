import "./components/Common.css";

import { Common } from './components/Common';
import { Home } from './components/Home';
import { Office } from './components/Office';
import { Market } from './components/Market';
import { Multiplication } from "./components/Multiplication";

function App() {
  return (
    <div className="App">
      <Multiplication />
      <Common />
      <Home />
      <Office />
      <Market />
    </div>
  );
}

export default App;
