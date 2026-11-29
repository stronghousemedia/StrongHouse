export default function Pastors({ leaders }) {
  const names = leaders.map(l => l.name).join(' and ');
  return (
    <div className="card pcouple">
      <div className="pphoto"><img src="/images/leaders/pastors.jpg" alt={names} /></div>
      <div className="pnames">
        {leaders.map(l => (
          <div key={l.name}>
            {l.role ? <div className="meta">{l.role}</div> : null}
            <h3>{l.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}