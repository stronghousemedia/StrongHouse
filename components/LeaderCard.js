const skip = ['Pastor', 'Rev.', 'Dr.', 'Apostle', 'Prophet', 'Mr.', 'Mrs.'];
const initials = n => n.split(' ').filter(w => w && !skip.includes(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();
export default function LeaderCard({ l }) {
  return (
    <div className="card leader">
      <div className="lphoto">{l.photo ? <img src={l.photo} alt={l.name} /> : initials(l.name)}</div>
      {l.role ? <div className="meta">{l.role}</div> : null}
      <h3>{l.name}</h3>
      {l.bio ? <p>{l.bio}</p> : null}
    </div>
  );
}