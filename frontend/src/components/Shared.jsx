import { Search, ArrowUpRight, BriefcaseBusiness, Users, FileText, CheckCircle2 } from 'lucide-react';
export function PageHeading({eyebrow,title,description,action}){return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action}</div>}
export function StatCard({label,value,change,icon:Icon,tone='purple'}){return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20}/></div><div className="stat-meta"><span>{label}</span><strong>{value ?? '—'}</strong><small>{change||'Updated just now'}</small></div><ArrowUpRight className="stat-arrow" size={17}/></div>}
export function Empty({title='Nothing here yet',text='Your activity will appear here.'}){return <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness/></div><b>{title}</b><p>{text}</p></div>}
export function Status({value}){const cls=(value||'Applied').toLowerCase().replaceAll(' ','-');return <span className={`status status-${cls}`}>{value||'Applied'}</span>}
export function Field({label,children,...props}){return <label className="field"><span>{label}</span>{children||<input {...props}/>}</label>}
