'use client';
export default function Error({ reset }) {
  return (
    <div className="wrap"><h2>Something went wrong</h2>
      <p>Please try again. If it keeps happening, call us or come back a little later.</p>
      <button type="button" className="btn b" style={{ cursor: 'pointer' }} onClick={() => reset()}>Try again</button></div>
  );
}