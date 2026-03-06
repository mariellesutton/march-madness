
import teamsData from "./CollegeBasketballTeams.json";
import Header from "./components/Header";
import TeamList from "./components/TeamList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <p className="team-count">{teamsData.teams.length} Teams</p>
        <TeamList teams={teamsData.teams} />
      </main>
    </div>
  );
}

export default App;