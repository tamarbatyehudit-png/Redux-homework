import "./App.css";
import Counter from "./counter";
import UserLogin from "./userLogin";
import TodoList from "./todoList";
import { Provider } from "react-redux";
import store from "./store";

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <section>
          <h2>Counter App</h2>
          <Counter />
        </section>
        
        <hr />

        <section>
          <h2>User Login Exercise</h2>
          <UserLogin />
        </section>

        <hr />

        <section>
          <h2>Todo List Exercise</h2>
          <TodoList />
        </section>
      </div>
    </Provider>
  );
}

export default App;