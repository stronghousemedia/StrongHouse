'use client';
import { useEffect, useState } from 'react';
const tabs = [['upcoming', 'Upcoming'], ['weekly', 'Weekly services'], ['year', 'Programs and conferences']];
export default function ScheduleTabs({ upcoming, weekly, year }) {
  const [tab, setTab] = useState('upcoming');
  useEffect(() => { if (window.location.hash === '#programs') setTab('year'); }, []);
  const panels = { upcoming, weekly, year };
  return (<>
    <div className="stabs" role="tablist" aria-label="Schedule sections">
      {tabs.map(([k, l]) => (
        <button key={k} type="button" role="tab" id={'tab-' + k} aria-selected={tab === k} aria-controls={'panel-' + k} className={'stab' + (tab === k ? ' on' : '')} onClick={() => setTab(k)}>{l}</button>
      ))}
    </div>
    {tabs.map(([k]) => (
      <div key={k} role="tabpanel" id={'panel-' + k} aria-labelledby={'tab-' + k} hidden={tab !== k}>{panels[k]}</div>
    ))}
  </>);
}