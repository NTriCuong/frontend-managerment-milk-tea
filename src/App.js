import './App.css';
import ComponentLayout from './components/layout/ComponentLayout';

function App() {
  return (
    <div className="App">
      {/* <ComponentLogin/> */}
      {/* <ComponentContainer/> */}
      {/* <ComponentSideBar/> */}
      <ComponentLayout children='dashboard'/>
    </div>
  );
}

export default App;
