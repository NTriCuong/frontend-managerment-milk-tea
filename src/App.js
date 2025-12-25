import './App.css';
import ComponentLayout from './components/layout/ComponentLayout';
import { Provider } from "react-redux";
import store from './components/reducers/store';
function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <ComponentLayout children='auth'/>
      </Provider>
    </div>
  );
}

export default App;
