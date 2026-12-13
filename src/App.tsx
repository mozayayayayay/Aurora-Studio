import {useEffect,useState} from 'react';
import {Capacitor} from '@capacitor/core';
import {Directory,Filesystem} from '@capacitor/filesystem';
import {FileOpener} from '@capacitor-community/file-opener';
import {Activity,ArrowDownToLine,ArrowUpRight,Bot,Boxes,Check,ChevronRight,Cloud,Code2,Compass,Gamepad2,Gauge,Github,LayoutDashboard,LoaderCircle,Menu,Plus,RefreshCw,Rocket,Search,Settings,ShieldCheck,Sparkles,X,Zap} from 'lucide-react';
type Page='home'|'projects'|'agents'|'connections'|'updates'|'settings';
type Project={id:number;name:string;description:string;updated:string};
type Release={tag_name:string;name:string;body:string;html_url:string;published_at:string;draft?:boolean;assets:{name:string;browser_download_url:string;size:number}[]};
const VERSION='0.1.4-preview.1',REPO='mozayayayayay/Aurora-Studio';
const nav:{id:Page;label:string;icon:any}[]=[{id:'home',label:'Overview',icon:LayoutDashboard},{id:'projects',label:'Projects',icon:Boxes},{id:'agents',label:'Agents',icon:Bot},{id:'connections',label:'AI connections',icon:Cloud},{id:'updates',label:'Updates',icon:ArrowDownToLine},{id:'settings',label:'Settings',icon:Settings}];
function newer(a:string,b:string){
 const parse=(s:string)=>{const m=s.replace(/^v/i,'').match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?/);return m?{n:[+m[1],+m[2],+m[3]],pre:m[4]||''}:null};
 const x=parse(a),y=parse(b);if(!x||!y)return false;
 for(let i=0;i<3;i++)if(x.n[i]!==y.n[i])return x.n[i]>y.n[i];
 if(!x.pre&&!y.pre)return false;if(!x.pre)return true;if(!y.pre)return false;
 return x.pre.localeCompare(y.pre,undefined,{numeric:true})>0;
}
function toBase64(buffer:ArrayBuffer){const bytes=new Uint8Array(buffer);let binary='';for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));return btoa(binary)}
async function checksumFor(release:Release,assetName:string){
 const direct=release.assets.find(x=>x.name===assetName+'.sha256');
 const manifest=release.assets.find(x=>x.name.toLowerCase()==='checksums.txt'||x.name.toLowerCase()==='sha256sums.txt');
 const asset=direct||manifest;if(!asset)throw new Error('This release has no SHA-256 checksum. Installation was stopped for safety.');
 const response=await fetch(asset.browser_download_url,{cache:'no-store'});if(!response.ok)throw new Error('Could not download the checksum manifest.');
 const body=await response.text();
 if(direct){const match=body.trim().match(/^([a-f0-9]{64})/i);if(match)return match[1].toLowerCase();}
 const line=body.split(/\r?\n/).find(x=>x.includes(assetName));
 const match=line?.match(/([a-f0-9]{64})/i);if(match)return match[1].toLowerCase();
 throw new Error('The APK checksum is missing or invalid in this release.');
}
function ago(s:string){const d=Math.floor((Date.now()-new Date(s).getTime())/86400000);return d<=0?'Today':d===1?'Yesterday':d+' days ago'}
export function App(){
 const [page,setPage]=useState<Page>('home'),[projects,setProjects]=useState<Project[]>(()=>{try{return JSON.parse(localStorage.getItem('aurora.projects')||'[]')}catch{return []}});
 const [create,setCreate]=useState(false),[name,setName]=useState(''),[description,setDescription]=useState(''),[release,setRelease]=useState<Release|null>(null),[checking,setChecking]=useState(false),[error,setError]=useState(''),[progress,setProgress]=useState(0),[downloading,setDownloading]=useState(false),[menu,setMenu]=useState(false),[toast,setToast]=useState(''),[query,setQuery]=useState('');
 useEffect(()=>{localStorage.setItem('aurora.projects',JSON.stringify(projects))},[projects]);useEffect(()=>{void check()},[]);
 const hasUpdate=!!release&&newer(release.tag_name,VERSION),current=nav.find(n=>n.id===page)?.label||'Overview';
 function message(s:string){setToast(s);window.setTimeout(()=>setToast(''),3000)}
 async function check(){setChecking(true);setError('');try{const r=await fetch('https://api.github.com/repos/'+REPO+'/releases?per_page=20',{headers:{Accept:'application/vnd.github+json'},cache:'no-store'});if(!r.ok)throw new Error('GitHub returned '+r.status);const releases=await r.json() as Release[];const latest=releases.filter(x=>!x.draft).sort((x,y)=>newer(x.tag_name,y.tag_name)?-1:newer(y.tag_name,x.tag_name)?1:0)[0];if(!latest){setRelease(null);setError('No release has been published yet.');return}setRelease(latest)}catch(e){setError(e instanceof Error?e.message:'Could not check for updates.')}finally{setChecking(false)}}
 async function download(){
  const asset=release?.assets.find(x=>x.name.toLowerCase().endsWith('.apk'));
  if(!asset){message('No Android APK is attached to this release yet.');return}
  setDownloading(true);setProgress(0);setError('');
  try{
   const expected=await checksumFor(release!,asset.name);
   const response=await fetch(asset.browser_download_url,{cache:'no-store'});
   if(!response.ok||!response.body)throw new Error('APK download failed.');
   const total=Number(response.headers.get('content-length'))||asset.size,reader=response.body.getReader(),chunks:Uint8Array[]=[];let received=0;
   while(true){const part=await reader.read();if(part.done)break;if(part.value){chunks.push(part.value);received+=part.value.length;setProgress(Math.min(95,Math.round(received/total*95)))}}
   const bytes=new Uint8Array(received);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}
   const digest=await crypto.subtle.digest('SHA-256',bytes);
   const actual=Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,'0')).join('');
   if(actual!==expected)throw new Error('APK checksum verification failed. The file was not opened.');
   setProgress(100);
   if(Capacitor.getPlatform()==='android'&&Capacitor.isNativePlatform()){
    const saved=await Filesystem.writeFile({path:'aurora-updates/'+asset.name,data:toBase64(bytes.buffer as ArrayBuffer),directory:Directory.Cache,recursive:true});
    if(!saved.uri)throw new Error('The verified APK could not be saved for installation.');
    await FileOpener.open({filePath:saved.uri,contentType:'application/vnd.android.package-archive',openWithDefault:true});
    message('Verified update ready. Confirm installation in Android to finish.');
   }else{
    const url=URL.createObjectURL(new Blob([bytes.buffer as ArrayBuffer],{type:'application/vnd.android.package-archive'}));
    const link=document.createElement('a');link.href=url;link.download=asset.name;document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);
    message('APK verified and downloaded. Open it to install.');
   }
  }catch(e){const reason=e instanceof Error?e.message:'Could not install the update.';setError(reason);message(reason)}
  finally{setDownloading(false)}
 }
 function addProject(){if(!name.trim())return;setProjects(p=>[{id:Date.now(),name:name.trim(),description:description.trim()||'A new Roblox experience',updated:new Date().toISOString()},...p]);setName('');setDescription('');setCreate(false);setPage('projects');message('Draft saved on this device. Cloud sync is not connected yet.')}
 function go(p:Page){setPage(p);setMenu(false)}
 const visible=projects.filter(p=>p.name.toLowerCase().includes(query.toLowerCase()));
 return <div className="shell">
 <aside className={'sidebar '+(menu?'open':'')}><div className="brand"><span className="brand-icon"><Sparkles size={18}/></span><b>AURORA</b><small>STUDIO</small><button className="close-menu" onClick={()=>setMenu(false)}><X size={18}/></button></div><div className="side-label">WORKSPACE</div><div className="workspace"><span className="avatar">A</span><div><b>My workspace</b><small>Personal</small></div><ChevronRight size={15}/></div><div className="side-label">STUDIO</div><nav className="side-nav">{nav.map(n=><button key={n.id} className={page===n.id?'active':''} onClick={()=>go(n.id)}><n.icon size={18}/>{n.label}{n.id==='updates'&&hasUpdate&&<i/>}</button>)}</nav><div className="side-bottom"><span className="cloud-note"><span className="dot"/> Cloud services not connected</span><div className="profile"><span className="avatar">M</span><div><b>My account</b><small>Free workspace</small></div></div></div></aside>
 {menu&&<button className="scrim" onClick={()=>setMenu(false)} aria-label="Close menu"/>}
 <main className="main"><header className="topbar"><div className="crumb"><button className="menu-button" onClick={()=>setMenu(true)}><Menu size={19}/></button>Aurora Studio <ChevronRight size={14}/><b>{current}</b></div><div className="top-actions"><span><i className="dot"/> Offline workspace</span><button onClick={()=>go('updates')} aria-label="Updates"><ArrowDownToLine size={17}/></button><span className="mini-avatar">M</span></div></header>
 <div className="content">
 {page==='home'&&<section className="enter"><div className="welcome"><div><div className="eyebrow">— YOUR CREATIVE WORKSPACE</div><h1>Build something <em>great.</em></h1><p>Your Roblox development studio, powered by a team of AI agents.</p></div><button className="primary" onClick={()=>setCreate(true)}><Plus size={16}/> New project</button></div>
 <div className="hero"><div className="hero-copy"><span><Sparkles size={13}/> INTRODUCING AURORA</span><h2>Your next game<br/>starts with an idea.</h2><p>Describe what you want to build. Aurora's agents will plan, create, test, and refine it with you in control.</p><button onClick={()=>setCreate(true)}>Create a project <ArrowUpRight size={15}/></button></div><div className="hero-orbit"><div className="orb"><Sparkles size={30}/></div><i className="chip chip-a"><Bot size={14}/> Agent team</i><i className="chip chip-b"><ShieldCheck size={14}/> You approve</i><i className="chip chip-c"><Zap size={14}/> Always in sync</i></div></div>
 <div className="section-head"><div><b>Workspace overview</b><small>A quick look at your studio.</small></div><span className="tag">EARLY ACCESS</span></div><div className="stats"><Stat icon={Gamepad2} label="Projects" value={String(projects.length).padStart(2,'0')} note="Your game ideas"/><Stat icon={Bot} label="AI agents" value="—" note="Backend not connected"/><Stat icon={Activity} label="Tasks running" value="—" note="Waiting for cloud setup"/><Stat icon={Gauge} label="Game analytics" value="—" note="Connect a Roblox game"/></div>
 <div className="section-head recent"><div><b>Recent projects</b><small>Pick up where you left off.</small></div><button className="link-button" onClick={()=>go('projects')}>View all <ChevronRight size={14}/></button></div>
 {projects.length?<div className="project-grid">{projects.slice(0,3).map(p=><ProjectCard key={p.id} project={p} onOpen={()=>message('Project editor is coming in a later build.')}/>)}</div>:<Empty title="No projects yet" copy="Your games will show up here once you create your first project." action={()=>setCreate(true)}/>}</section>}
 {page==='projects'&&<section className="enter"><PageTitle eyebrow="YOUR WORK" title="Projects" copy="All your Roblox experiences in one place." action={<button className="primary" onClick={()=>setCreate(true)}><Plus size={16}/> New project</button>}/><div className="search"><Search size={16}/><input placeholder="Search projects..." value={query} onChange={e=>setQuery(e.target.value)}/></div>{visible.length?<div className="project-grid">{visible.map(p=><ProjectCard key={p.id} project={p} onOpen={()=>message('Project editor is coming in a later build.')}/>)}</div>:<Empty title={query?'No matching projects':'Your workspace is empty'} copy={query?'Try another search.':'Create a project to get started.'} action={()=>setCreate(true)}/>}</section>}
 {page==='agents'&&<section className="enter"><PageTitle eyebrow="THE TEAM" title="AI agents" copy="A coordinated team for every part of game development."/><Notice title="Cloud orchestration isn't connected yet" copy="The agent workspace is being prepared. Your specialists will become active when the cloud backend and an AI provider are connected."/><div className="agent-grid">{[['Project Director','Plans work and coordinates the team',Compass],['Luau Developer','Builds gameplay systems and scripts',Code2],['World Builder','Creates environments and levels',Boxes],['UI Designer','Designs polished game interfaces',Sparkles],['3D Modeler','Creates Roblox-ready 3D assets',Activity],['QA Tester','Tests, finds bugs, and verifies fixes',ShieldCheck]].map(([n,d,I])=><div className="agent-card" key={String(n)}><span><Bot size={18}/></span><div><b>{String(n)}</b><small>{String(d)}</small></div><i>Planned</i></div>)}</div></section>}
 {page==='connections'&&<section className="enter"><PageTitle eyebrow="PROVIDER HUB" title="AI connections" copy="Connect cloud AI providers and choose which models power your agents."/><Notice title="Free-only usage policy" copy="Aurora will never silently switch to a paid provider. When free capacity runs out, tasks pause instead of creating charges."/><div className="provider-list">{[['Google Gemini','Gemini models','Potential free API tier'],['Groq','Fast inference','Potential free API tier'],['Cerebras','Cloud inference','Potential free API tier'],['OpenRouter','Multiple model providers','Free models vary']].map(p=><div className="provider" key={p[0]}><span><Cloud size={18}/></span><div><b>{p[0]}</b><small>{p[1]}</small></div><small className="provider-status">{p[2]}</small><button onClick={()=>message('Provider setup will be enabled with the cloud backend.')}>Connect</button></div>)}</div><p className="footnote">Provider availability and free quotas can change. API access is separate from consumer chat subscriptions.</p></section>}
 {page==='updates'&&<section className="enter"><PageTitle eyebrow="STAY CURRENT" title="Updates" copy="Keep Aurora Studio secure and up to date."/><div className="update-card"><div className="update-brand"><span className="brand-icon big"><Sparkles size={22}/></span><div><b>Aurora Studio</b><small>Android app · Current version {VERSION}</small></div></div><div className="update-state">{checking?<><LoaderCircle className="spin" size={15}/> Checking for updates</>:hasUpdate?<><i className="dot available"/> Update available</>:<><Check size={15}/> {release?'You are up to date':'Ready for updates'}</>}</div><div className="update-buttons"><button className="secondary" onClick={()=>void check()} disabled={checking}><RefreshCw size={14}/> Check again</button>{hasUpdate&&<button className="primary" onClick={()=>void download()} disabled={downloading}><ArrowDownToLine size={15}/>{downloading?'Downloading...':'Download update'}</button>}</div>{downloading&&<div className="progress"><div><span>Downloading update</span><b>{progress}%</b></div><i><span style={{width:progress+'%'}}/></i></div>}{error&&<p className="error">{error}</p>}</div>
 {release&&<div className="release-card"><div className="release-head"><div><span className="tag">LATEST RELEASE</span><h3>{release.name||release.tag_name}</h3><small>{release.tag_name} · Published {ago(release.published_at)}</small></div><a href={release.html_url} target="_blank" rel="noreferrer"><Github size={18}/></a></div><div className="release-notes">{release.body||'No release notes were provided.'}</div>{!release.assets.some(a=>a.name.toLowerCase().endsWith('.apk'))&&<p className="footnote">No Android APK is attached to this release yet.</p>}</div>}
 <Notice title="Safe updates" copy="Updates are distributed through GitHub Releases. Android asks you to confirm installation. Local project drafts stay on this device."/></section>}
 {page==='settings'&&<section className="enter"><PageTitle eyebrow="PREFERENCES" title="Settings" copy="Manage your Aurora Studio experience."/><div className="settings-card"><Setting label="Installed version" value={VERSION}/><Setting label="Workspace storage" value="On device"/><Setting label="Cloud sync" value="Not connected"/><Setting label="Automatic update checks" value="Enabled"/><div className="setting"><div><b>Source code</b><small>Open the Aurora Studio repository</small></div><a href="https://github.com/mozayayayayay/Aurora-Studio" target="_blank" rel="noreferrer"><Github size={17}/></a></div></div><p className="footnote">Aurora is in early development. Some screens are previews while cloud services are being built.</p></section>}
 </div><footer className="footer"><span>AURORA STUDIO · v{VERSION}</span><span>Built for creators <Sparkles size={12}/></span></footer></main>
 {create&&<div className="modal-backdrop" onClick={()=>setCreate(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-x" onClick={()=>setCreate(false)}><X size={18}/></button><span className="brand-icon big"><Rocket size={20}/></span><div className="eyebrow">NEW EXPERIENCE</div><h2>Start a new project</h2><p>Give your Roblox game a name. You can add the full idea next.</p><label>Project name<input autoFocus value={name} onChange={e=>setName(e.target.value)} placeholder="My awesome game"/></label><label>Short description <small>OPTIONAL</small><textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="What are you thinking of building?"/></label><button className="primary full" onClick={addProject} disabled={!name.trim()}>Create project <ArrowUpRight size={15}/></button><small className="local-note">This prototype saves drafts locally on this device.</small></div></div>}
 {toast&&<div className="toast"><Check size={15}/>{toast}</div>}
 <nav className="mobile-nav">{nav.filter(n=>n.id!=='connections').map(n=><button key={n.id} className={page===n.id?'selected':''} onClick={()=>go(n.id)}><n.icon size={18}/><span>{n.id==='connections'?'AI':n.id==='home'?'Home':n.label}</span></button>)}</nav>
 </div>
}
function Stat({icon:Icon,label,value,note}:any){return <div className="stat"><span><Icon size={17}/></span><small>{label}</small><b>{value}</b><i>{note}</i></div>}
function PageTitle({eyebrow,title,copy,action}:any){return <div className="page-title"><div><div className="eyebrow">— {eyebrow}</div><h1>{title}</h1><p>{copy}</p></div>{action}</div>}
function Empty({title,copy,action}:any){return <div className="empty"><span><Boxes size={21}/></span><b>{title}</b><p>{copy}</p><button className="secondary" onClick={action}><Plus size={15}/> New project</button></div>}
function ProjectCard({project,onOpen}:{project:Project;onOpen:()=>void}){return <button className="project-card" onClick={onOpen}><div className="project-art"><Gamepad2 size={25}/><small>ROBLOX</small></div><div><b>{project.name}</b><p>{project.description}</p><small>Created {ago(project.updated)}</small></div><ChevronRight size={16}/></button>}
function Notice({title,copy}:any){return <div className="notice"><span><Cloud size={18}/></span><div><b>{title}</b><p>{copy}</p></div></div>}
function Setting({label,value}:any){return <div className="setting"><div><b>{label}</b></div><strong>{value}</strong></div>}
