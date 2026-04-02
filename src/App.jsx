import Counter from  "./Counter";
import UserForm from "./UserForm";
import FetchData from "./FetchData";
import Parent from "./Parent";
import Toggle from "./Toggle";

function App() {
  return (
    <div>
      <h1>React 상태 관리 과제</h1>
      <Counter />
      <hr />
      <UserForm />
      <hr />
      <Parent />
    </div>
  );
}

export default App;