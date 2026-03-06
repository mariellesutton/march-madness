
function TeamCard({ team }) {
    return (
      <div className="team-card">
        <h2 className="team-school">{team.school}</h2>
        <p className="team-mascot">
          <span className="label">Mascot:</span> {team.name}
        </p>
        <p className="team-location">
          <span className="label">Location:</span> {team.city}, {team.state}
        </p>
      </div>
    );
  }
  
  export default TeamCard;