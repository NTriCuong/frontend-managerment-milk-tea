import './App.css';
import ComponentLayout from './components/layout/ComponentLayout';
import { Provider } from "react-redux";
import store from './components/reducers/store';
import AppRouter from './components/routers/AppRouter';
import { BrowserRouter } from 'react-router-dom';
function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <BrowserRouter>
          <AppRouter/>
        </BrowserRouter>
      </Provider>
    </div>
  );
}

export default App;
