const pics = { 'About':'about','Missions':'missions','Sermons':'sermons','Programs':'programs','Schedule':'schedule','Give':'give','Contact':'contact','Articles':'articles','Resources':'resources','Watch live':'watch','Welcome':'new','Prayer':'prayer','Portal':'portal' };
export default function PageHero({ tag, title, children }) {
  const pic = pics[tag];
  const style = pic ? { backgroundImage: `linear-gradient(rgba(21,26,84,.80),rgba(21,26,84,.90)), url(/images/pages/${pic}.jpg), linear-gradient(135deg,#151A54,#0040C1)` } : undefined;
  return (<section className="hero" style={style}><div><div className="tag">{tag}</div><h1>{title}</h1>{children && <p>{children}</p>}</div></section>);
}