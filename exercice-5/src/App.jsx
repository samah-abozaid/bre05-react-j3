import "./App.css";
import User from "./User.jsx";
import users from "./UserList.jsx";

function App() {
  return (
    <section>
      <h1>Liste des utilisateurs</h1>

      <ul>
        {users.map((user, i) => (
          <li key={i}>
            <User data={user} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default App;
