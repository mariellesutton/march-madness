import TeamCard from "./TeamCard";

function TeamList({ teams }) {
  return (
    <section className="team-list">
      {teams.map((team) => (
        <TeamCard key={team.id} team={team} />
      ))}
    </section>
  );
}

export default TeamList;