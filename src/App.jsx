import { useState } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const C = {
  navy:"#0C1D47", navyL:"#172F6E", navyLL:"#1E3A8A",
  gold:"#E9A020", goldL:"#FBB240", goldD:"#C47E0A",
  bg:"#EEF2FF", white:"#FFFFFF",
  text:"#0C1D47", muted:"#64748B", light:"#94A3B8",
  border:"#CBD5E1", borderL:"#E2E8F0",
  success:"#059669", warning:"#D97706", danger:"#DC2626", info:"#2563EB",
  successBg:"#D1FAE5", warningBg:"#FEF3C7", dangerBg:"#FEE2E2", infoBg:"#DBEAFE",
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=DM+Sans:wght@400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body,html,#root{font-family:'DM Sans',sans-serif;background:${C.bg};color:${C.text};height:100%;overflow:hidden;}
.app{display:flex;height:100vh;overflow:hidden;}
.sidebar{width:240px;min-width:240px;background:${C.navy};display:flex;flex-direction:column;transition:width 0.3s;overflow:hidden;}
.sidebar.collapsed{width:60px;min-width:60px;}
.sidebar-logo{padding:20px 16px;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;gap:10px;}
.logo-icon{width:34px;height:34px;background:${C.gold};border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:'Outfit',sans-serif;font-weight:700;font-size:16px;color:${C.navy};flex-shrink:0;}
.logo-text{font-family:'Outfit',sans-serif;font-weight:700;font-size:18px;color:#fff;white-space:nowrap;}
.logo-sub{font-size:9px;color:rgba(255,255,255,0.4);letter-spacing:0.8px;text-transform:uppercase;}
.nav{flex:1;padding:12px 8px;overflow-y:auto;}
.nav-sec{font-size:9px;font-weight:600;color:rgba(255,255,255,0.3);letter-spacing:1.2px;text-transform:uppercase;padding:12px 8px 4px;white-space:nowrap;}
.nav-item{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:8px;cursor:pointer;color:rgba(255,255,255,0.6);font-size:13.5px;font-weight:500;transition:all 0.15s;margin-bottom:1px;white-space:nowrap;}
.nav-item:hover{background:rgba(255,255,255,0.07);color:#fff;}
.nav-item.active{background:rgba(233,160,32,0.18);color:${C.goldL};}
.role-switcher{margin:8px;padding:8px;background:rgba(255,255,255,0.05);border-radius:8px;}
.role-sw-title{font-size:10px;color:rgba(255,255,255,0.3);margin-bottom:6px;letter-spacing:0.8px;text-transform:uppercase;font-weight:600;}
.role-sw-btn{padding:5px 8px;border-radius:5px;cursor:pointer;font-size:12px;transition:all 0.15s;margin-bottom:2px;}
.sidebar-bottom{padding:12px 8px;border-top:1px solid rgba(255,255,255,0.08);}
.user-card{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;cursor:pointer;}
.avatar{width:32px;height:32px;border-radius:50%;background:${C.gold};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;color:${C.navy};flex-shrink:0;}
.user-name{font-size:13px;font-weight:600;color:#fff;}
.user-role{font-size:11px;color:rgba(255,255,255,0.45);}
.main{flex:1;display:flex;flex-direction:column;overflow:hidden;}
.topbar{height:56px;background:#fff;border-bottom:1px solid ${C.borderL};display:flex;align-items:center;padding:0 24px;gap:12px;flex-shrink:0;}
.topbar-title{font-family:'Outfit',sans-serif;font-size:16px;font-weight:600;flex:1;}
.topbar-badge{background:${C.warningBg};color:${C.warning};font-size:11px;font-weight:600;padding:3px 10px;border-radius:20px;}
.content{flex:1;overflow-y:auto;padding:24px;}
.page-title{font-family:'Outfit',sans-serif;font-size:22px;font-weight:700;margin-bottom:4px;}
.page-sub{font-size:13px;color:${C.muted};margin-bottom:24px;}
.stats-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;margin-bottom:24px;}
.stat-card{background:#fff;border:1px solid ${C.borderL};border-radius:12px;padding:18px;position:relative;overflow:hidden;}
.stat-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;}
.stat-card.gold::before{background:${C.gold};}
.stat-card.blue::before{background:${C.info};}
.stat-card.green::before{background:${C.success};}
.stat-card.red::before{background:${C.danger};}
.stat-label{font-size:11px;font-weight:600;color:${C.muted};text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;}
.stat-value{font-family:'Outfit',sans-serif;font-size:28px;font-weight:700;}
.stat-sub{font-size:11px;color:${C.muted};margin-top:4px;}
.card{background:#fff;border:1px solid ${C.borderL};border-radius:12px;padding:20px;}
.card-title{font-family:'Outfit',sans-serif;font-size:15px;font-weight:600;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;}
.table{width:100%;border-collapse:collapse;font-size:13px;}
.table th{text-align:left;padding:8px 12px;font-size:11px;font-weight:600;color:${C.muted};text-transform:uppercase;letter-spacing:0.5px;border-bottom:1px solid ${C.borderL};}
.table td{padding:11px 12px;border-bottom:1px solid ${C.borderL};}
.table tr:last-child td{border-bottom:none;}
.table tr:hover td{background:#F8FAFF;}
.badge{display:inline-flex;align-items:center;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:600;}
.badge.green{background:${C.successBg};color:${C.success};}
.badge.red{background:${C.dangerBg};color:${C.danger};}
.badge.amber{background:${C.warningBg};color:${C.warning};}
.badge.blue{background:${C.infoBg};color:${C.info};}
.badge.gray{background:#F1F5F9;color:${C.muted};}
.btn{display:inline-flex;align-items:center;gap:6px;padding:9px 16px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;border:none;transition:all 0.15s;font-family:inherit;}
.btn-primary{background:${C.gold};color:${C.navy};}
.btn-primary:hover{background:${C.goldD};}
.btn-secondary{background:transparent;color:${C.text};border:1px solid ${C.border};}
.btn-secondary:hover{background:${C.bg};}
.btn-navy{background:${C.navy};color:#fff;}
.btn-navy:hover{background:${C.navyL};}
.btn-sm{padding:5px 11px;font-size:12px;}
.btn-danger{background:${C.dangerBg};color:${C.danger};border:1px solid #FECACA;}
.btn-icon{background:none;border:1px solid ${C.borderL};padding:5px 8px;border-radius:6px;cursor:pointer;font-size:13px;transition:all 0.15s;}
.btn-icon:hover{background:${C.bg};}
.two-col{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
.three-col{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;}
.sector-card{background:#fff;border:1px solid ${C.borderL};border-radius:12px;padding:16px;cursor:pointer;transition:all 0.15s;}
.sector-card:hover{border-color:${C.gold};transform:translateY(-2px);box-shadow:0 4px 12px rgba(233,160,32,0.1);}
.sector-card.active-s{border-color:${C.gold};border-width:2px;}
.q-card{background:#fff;border:1px solid ${C.borderL};border-radius:10px;padding:16px;margin-bottom:10px;}
.q-text{font-size:14px;font-weight:500;margin-bottom:12px;line-height:1.5;}
.q-btn{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:6px;font-size:11px;font-weight:500;cursor:pointer;border:1px solid ${C.borderL};background:${C.bg};color:${C.muted};transition:all 0.15s;}
.q-btn:hover{border-color:${C.navy};color:${C.navy};}
.q-btn.active{background:${C.infoBg};border-color:${C.info};color:${C.info};}
.q-btn.complaint{background:${C.dangerBg};border-color:#FECACA;color:${C.danger};}
.yesno-group{display:flex;gap:8px;margin-bottom:10px;}
.yesno-btn{flex:1;padding:10px;border-radius:8px;border:1.5px solid ${C.borderL};background:transparent;font-size:13px;font-weight:600;cursor:pointer;transition:all 0.15s;color:${C.muted};font-family:inherit;}
.yesno-btn.yes.sel{background:${C.successBg};border-color:${C.success};color:${C.success};}
.yesno-btn.no.sel{background:${C.dangerBg};border-color:${C.danger};color:${C.danger};}
.scale-group{display:flex;gap:6px;margin-bottom:10px;}
.scale-btn{width:44px;height:44px;border-radius:8px;border:1.5px solid ${C.borderL};background:transparent;font-size:14px;font-weight:700;cursor:pointer;transition:all 0.15s;color:${C.muted};font-family:inherit;}
.scale-btn.sel{background:${C.navy};border-color:${C.navy};color:#fff;}
.progress-bar{height:5px;background:${C.borderL};border-radius:3px;overflow:hidden;margin-bottom:24px;}
.progress-fill{height:100%;background:linear-gradient(90deg,${C.navyLL},${C.gold});border-radius:3px;transition:width 0.3s;}
.ai-sug{display:flex;align-items:center;justify-content:space-between;padding:11px 14px;background:#F0F9FF;border:1px solid #BAE6FD;border-radius:8px;margin-bottom:8px;font-size:13px;color:#0369A1;gap:12px;}
.chart-container{height:220px;margin-top:8px;}
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;z-index:999;}
.modal{background:#fff;border-radius:16px;padding:28px;width:100%;max-width:480px;max-height:90vh;overflow-y:auto;}
.modal-title{font-family:'Outfit',sans-serif;font-size:18px;font-weight:700;margin-bottom:20px;}
.form-label{font-size:12px;font-weight:600;color:${C.muted};text-transform:uppercase;letter-spacing:0.4px;margin-bottom:5px;display:block;}
.form-group{margin-bottom:14px;}
input[type=text],input[type=email],input[type=tel],select,textarea{padding:9px 12px;border:1px solid ${C.border};border-radius:7px;font-size:13px;font-family:inherit;outline:none;width:100%;}
input:focus,select:focus,textarea:focus{border-color:${C.info};}
textarea{resize:vertical;}
.login-screen{min-height:100vh;background:${C.navy};display:flex;align-items:center;justify-content:center;padding:24px;}
.login-card{background:#fff;border-radius:20px;padding:40px;width:100%;max-width:480px;}
.role-card{border:2px solid ${C.borderL};border-radius:12px;padding:16px 20px;cursor:pointer;transition:all 0.2s;display:flex;align-items:center;gap:14px;margin-bottom:10px;}
.role-card:hover{border-color:${C.gold};background:#FFFBF0;}
.role-card.selected{border-color:${C.gold};background:#FFFBF0;}
.complaint-row{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid ${C.borderL};}
.complaint-row:last-child{border-bottom:none;}
@media(max-width:768px){.sidebar{position:fixed;z-index:100;height:100%;}.two-col,.three-col{grid-template-columns:1fr;}.stats-grid{grid-template-columns:1fr 1fr;}}
`;

const ratingColor=(r)=>r>=90?"#059669":r>=75?"#2563EB":r>=60?"#D97706":"#DC2626";
const ratingLabel=(r)=>r>=90?"Excellent":r>=75?"Satisfactory":r>=60?"Needs Improvement":"Fail";
const ratingBg=(r)=>r>=90?"#D1FAE5":r>=75?"#DBEAFE":r>=60?"#FEF3C7":"#FEE2E2";

const NAV_CONFIG = {
  super_admin:[
    {section:"Overview",items:[
      {id:"dashboard",label:"Dashboard",icon:"⊞"},
      {id:"companies",label:"Companies",icon:"⬡"},
      {id:"analytics",label:"Analytics",icon:"◉"},
    ]},
    {section:"Setup",items:[
      {id:"templates",label:"Templates",icon:"⊟"},
    ]},
  ],
  company_admin:[
    {section:"Overview",items:[
      {id:"dashboard",label:"Dashboard",icon:"⊞"},
      {id:"sectors",label:"Sectors",icon:"⬡"},
      {id:"checklist",label:"Checklist Builder",icon:"⊟"},
      {id:"auditors",label:"Auditors",icon:"◎"},
    ]},
    {section:"Auditing",items:[
      {id:"audit",label:"Start Audit",icon:"✦"},
      {id:"reports",label:"Reports",icon:"⊡"},
      {id:"analytics",label:"Analytics",icon:"◉"},
    ]},
  ],
  auditor:[
    {section:"My Work",items:[
      {id:"dashboard",label:"Dashboard",icon:"⊞"},
      {id:"audit",label:"Start Audit",icon:"✦"},
      {id:"reports",label:"My Reports",icon:"⊡"},
    ]},
  ],
};

function Modal({title,onClose,children}){
  return(
    <div className="modal-overlay" onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
      <div className="modal">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div className="modal-title" style={{margin:0}}>{title}</div>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Sidebar({role,screen,onNav,collapsed,onToggle,onRoleSwitch}){
  const nav=NAV_CONFIG[role]||[];
  const users={super_admin:{name:"Faisal Al Mansoori",role:"Super Admin",initials:"FA"},company_admin:{name:"Ahmed Khalid",role:"Company Admin",initials:"AK"},auditor:{name:"Sara Mohammed",role:"Auditor",initials:"SM"}};
  const u=users[role];
  return(
    <div className={`sidebar${collapsed?" collapsed":""}`}>
      <div className="sidebar-logo">
        <div className="logo-icon">N</div>
        {!collapsed&&<div><div className="logo-text">Nexivo</div><div className="logo-sub">Audit Platform</div></div>}
      </div>
      <div className="nav">
        {nav.map(sec=>(
          <div key={sec.section}>
            {!collapsed&&<div className="nav-sec">{sec.section}</div>}
            {sec.items.map(item=>(
              <div key={item.id} className={`nav-item${screen===item.id?" active":""}`} onClick={()=>onNav(item.id)}>
                <span style={{fontSize:16,flex:"0 0 18px",textAlign:"center"}}>{item.icon}</span>
                {!collapsed&&<span>{item.label}</span>}
              </div>
            ))}
          </div>
        ))}
        {!collapsed&&(
          <div className="role-switcher">
            <div className="role-sw-title">Demo: Switch Role</div>
            {["super_admin","company_admin","auditor"].map(r=>(
              <div key={r} className="role-sw-btn" onClick={()=>onRoleSwitch(r)} style={{color:role===r?C.goldL:"rgba(255,255,255,0.5)",background:role===r?"rgba(233,160,32,0.15)":"transparent"}}>
                {r==="super_admin"?"Super Admin":r==="company_admin"?"Company Admin":"Auditor"}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="sidebar-bottom">
        <div className="user-card">
          <div className="avatar">{u.initials}</div>
          {!collapsed&&<div><div className="user-name">{u.name}</div><div className="user-role">{u.role}</div></div>}
        </div>
      </div>
    </div>
  );
}

// ─── SUPER ADMIN: COMPANY MANAGEMENT ─────────────────────────────────────────
function CompanyManagement(){
  const [companies,setCompanies]=useState([
    {id:1,name:"Al Fakhir Auto Garage",industry:"Automotive",city:"Dubai",contact:"Ahmed Khalid",email:"ahmed@alfakhir.ae",phone:"+971 50 123 4567",sectors:["Vehicle Safety","Parts & Inventory","Workshop Hygiene"],auditors:4,rating:82,complaints:2,status:"active"},
    {id:2,name:"Spice Route Catering",industry:"Food & Beverage",city:"Abu Dhabi",contact:"Priya Nair",email:"priya@spiceroute.ae",phone:"+971 55 987 6543",sectors:["Kitchen Hygiene","Food Storage","Staff Hygiene","Waste Management"],auditors:3,rating:91,complaints:0,status:"active"},
    {id:3,name:"Gulf Retail Mart",industry:"Retail",city:"Sharjah",contact:"Omar Hassan",email:"omar@gulfretail.ae",phone:"+971 52 456 7890",sectors:["Store Hygiene","Stock Management"],auditors:6,rating:67,complaints:5,status:"pending"},
    {id:4,name:"Desert Bloom Pharma",industry:"Healthcare",city:"Dubai",contact:"Dr. Lena Aziz",email:"lena@desertbloom.ae",phone:"+971 54 321 9876",sectors:["Lab Safety","Cold Chain","Documentation"],auditors:5,rating:88,complaints:1,status:"active"},
  ]);
  const [modal,setModal]=useState(null);
  const [form,setForm]=useState({});
  const [detailModal,setDetailModal]=useState(null);

  const allSectors=["Vehicle Safety","Parts & Inventory","Workshop Hygiene","Electrical Systems","Customer Area","Kitchen Hygiene","Food Storage","Staff Hygiene","Waste Management","Store Hygiene","Stock Management","Lab Safety","Cold Chain","Documentation","Accounting & Finance","Machines Operation","General Safety"];

  const openAdd=()=>{setForm({name:"",industry:"",city:"",contact:"",email:"",phone:"",sectors:[],status:"pending"});setModal("add");};
  const openEdit=(c)=>{setForm({...c});setModal("edit");};
  const save=()=>{
    if(modal==="add"){setCompanies(cs=>[...cs,{...form,id:Date.now(),auditors:0,rating:null,complaints:0}]);}
    else{setCompanies(cs=>cs.map(c=>c.id===form.id?form:c));}
    setModal(null);
  };
  const remove=(id)=>setCompanies(cs=>cs.filter(c=>c.id!==id));
  const toggleSector=(sec)=>{
    const cur=form.sectors||[];
    setForm(f=>({...f,sectors:cur.includes(sec)?cur.filter(s=>s!==sec):[...cur,sec]}));
  };

  return(
    <div>
      <div className="page-title">Company Management</div>
      <div className="page-sub">Add, edit, and manage all registered companies and their audit sectors</div>
      <div style={{display:"flex",justifyContent:"flex-end",marginBottom:16}}>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Company</button>
      </div>
      <div className="card">
        <table className="table">
          <thead><tr><th>Company</th><th>Industry</th><th>City</th><th>Sectors</th><th>Rating</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {companies.map(c=>(
              <tr key={c.id}>
                <td>
                  <div style={{fontWeight:600,fontSize:13}}>{c.name}</div>
                  <div style={{fontSize:11,color:C.muted}}>{c.contact} · {c.email}</div>
                </td>
                <td><span className="badge gray">{c.industry}</span></td>
                <td style={{fontSize:12,color:C.muted}}>{c.city}</td>
                <td><span style={{fontSize:12}}>{c.sectors.length} sectors</span></td>
                <td>{c.rating?<span style={{fontWeight:700,color:ratingColor(c.rating)}}>{c.rating}</span>:<span style={{color:C.muted,fontSize:12}}>N/A</span>}</td>
                <td><span className={`badge ${c.status==="active"?"green":"amber"}`}>{c.status}</span></td>
                <td>
                  <div style={{display:"flex",gap:5}}>
                    <button className="btn-icon" title="View Details" onClick={()=>setDetailModal(c)}>👁</button>
                    <button className="btn-icon" title="Edit" onClick={()=>openEdit(c)}>✏️</button>
                    <button className="btn-icon" title="Remove" onClick={()=>remove(c.id)} style={{color:C.danger}}>🗑</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ADD / EDIT MODAL */}
      {modal&&(
        <Modal title={modal==="add"?"Add New Company":"Edit Company"} onClose={()=>setModal(null)}>
          <div className="form-group"><label className="form-label">Company Name *</label><input type="text" value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="e.g. Al Fakhir Auto Garage"/></div>
          <div className="two-col">
            <div className="form-group"><label className="form-label">Industry *</label>
              <select value={form.industry||""} onChange={e=>setForm(f=>({...f,industry:e.target.value}))}>
                <option value="">Select industry</option>
                {["Automotive","Food & Beverage","Retail","Healthcare","Manufacturing","Logistics","Education","Hospitality"].map(i=><option key={i}>{i}</option>)}
              </select>
            </div>
            <div className="form-group"><label className="form-label">City</label><input type="text" value={form.city||""} onChange={e=>setForm(f=>({...f,city:e.target.value}))} placeholder="Dubai"/></div>
          </div>
          <div className="form-group"><label className="form-label">Contact Person</label><input type="text" value={form.contact||""} onChange={e=>setForm(f=>({...f,contact:e.target.value}))} placeholder="Full name"/></div>
          <div className="two-col">
            <div className="form-group"><label className="form-label">Email</label><input type="email" value={form.email||""} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="name@company.ae"/></div>
            <div className="form-group"><label className="form-label">Phone</label><input type="tel" value={form.phone||""} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} placeholder="+971 50 000 0000"/></div>
          </div>
          <div className="form-group">
            <label className="form-label">Audit Sectors ({(form.sectors||[]).length} selected)</label>
            <div style={{display:"flex",flexWrap:"wrap",gap:7,marginTop:6}}>
              {allSectors.map(sec=>{
                const sel=(form.sectors||[]).includes(sec);
                return<button key={sec} onClick={()=>toggleSector(sec)} style={{padding:"5px 11px",borderRadius:20,fontSize:12,cursor:"pointer",border:`1.5px solid ${sel?C.gold:C.borderL}`,background:sel?"#FFFBF0":"transparent",color:sel?C.goldD:C.muted,fontWeight:sel?600:400,fontFamily:"inherit"}}>{sec}</button>;
              })}
            </div>
          </div>
          <div className="form-group"><label className="form-label">Status</label>
            <select value={form.status||"pending"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
              <option value="pending">Pending</option><option value="active">Active</option><option value="suspended">Suspended</option>
            </select>
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:4}}>
            <button className="btn btn-secondary" onClick={()=>setModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={save}>Save Company</button>
          </div>
        </Modal>
      )}

      {/* DETAIL MODAL */}
      {detailModal&&(
        <Modal title={detailModal.name} onClose={()=>setDetailModal(null)}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
            {[["Industry",detailModal.industry],["City",detailModal.city],["Contact",detailModal.contact],["Email",detailModal.email],["Phone",detailModal.phone],["Auditors",detailModal.auditors],["Status",detailModal.status],["Rating",detailModal.rating||"N/A"]].map(([k,v])=>(
              <div key={k} style={{background:C.bg,borderRadius:8,padding:"10px 12px"}}>
                <div style={{fontSize:11,color:C.muted,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.4px",marginBottom:3}}>{k}</div>
                <div style={{fontSize:13,fontWeight:500}}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{fontSize:12,fontWeight:600,color:C.muted,textTransform:"uppercase",letterSpacing:"0.4px",marginBottom:8}}>Sectors ({detailModal.sectors.length})</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
            {detailModal.sectors.map(s=><span key={s} className="badge blue">{s}</span>)}
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:20}}>
            <button className="btn btn-secondary" onClick={()=>setDetailModal(null)}>Close</button>
            <button className="btn btn-primary" onClick={()=>{openEdit(detailModal);setDetailModal(null);}}>Edit Company</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── COMPANY ADMIN: AUDITOR MANAGEMENT ───────────────────────────────────────
function AuditorManagement(){
  const [auditors,setAuditors]=useState([
    {id:1,name:"Sara Mohammed",email:"sara.m@alfakhir.ae",phone:"+971 50 111 2222",role:"Senior Auditor",sectors:["Vehicle Safety","Workshop Hygiene"],audits:12,lastActive:"May 20",status:"active"},
    {id:2,name:"Ahmed Khalid",email:"ahmed.k@alfakhir.ae",phone:"+971 55 333 4444",role:"Auditor",sectors:["Parts & Inventory"],audits:8,lastActive:"May 18",status:"active"},
    {id:3,name:"Khalid Rasheed",email:"khalid.r@alfakhir.ae",phone:"+971 52 555 6666",role:"Auditor",sectors:["Vehicle Safety","Parts & Inventory"],audits:5,lastActive:"May 10",status:"active"},
    {id:4,name:"Nour Al Zaabi",email:"nour.z@alfakhir.ae",phone:"+971 54 777 8888",role:"Junior Auditor",sectors:["Workshop Hygiene"],audits:2,lastActive:"Apr 28",status:"inactive"},
  ]);
  const [modal,setModal]=useState(null);
  const [form,setForm]=useState({});
  const sectorOptions=["Vehicle Safety","Parts & Inventory","Workshop Hygiene","Electrical Systems","Customer Area"];

  const openAdd=()=>{setForm({name:"",email:"",phone:"",role:"Auditor",sectors:[],status:"active"});setModal("add");};
  const openEdit=(a)=>{setForm({...a});setModal("edit");};
  const save=()=>{
    if(modal==="add"){setAuditors(as=>[...as,{...form,id:Date.now(),audits:0,lastActive:"—"}]);}
    else{setAuditors(as=>as.map(a=>a.id===form.id?form:a));}
    setModal(null);
  };
  const remove=(id)=>setAuditors(as=>as.filter(a=>a.id!==id));
  const toggleSector=(sec)=>{
    const cur=form.sectors||[];
    setForm(f=>({...f,sectors:cur.includes(sec)?cur.filter(s=>s!==sec):[...cur,sec]}));
  };

  return(
    <div>
      <div className="page-title">Auditor Management</div>
      <div className="page-sub">Al Fakhir Auto Garage · Manage who can submit audits and which sectors they cover</div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <div style={{display:"flex",gap:8}}>
          <span className="badge green">{auditors.filter(a=>a.status==="active").length} Active</span>
          <span className="badge gray">{auditors.filter(a=>a.status==="inactive").length} Inactive</span>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Auditor</button>
      </div>
      <div className="card">
        <table className="table">
          <thead><tr><th>Auditor</th><th>Role</th><th>Sectors</th><th>Audits Done</th><th>Last Active</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {auditors.map(a=>(
              <tr key={a.id}>
                <td>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:32,height:32,borderRadius:"50%",background:C.navyLL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"#fff",flexShrink:0}}>{a.name.split(" ").map(n=>n[0]).join("")}</div>
                    <div>
                      <div style={{fontWeight:600,fontSize:13}}>{a.name}</div>
                      <div style={{fontSize:11,color:C.muted}}>{a.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{fontSize:12,color:C.muted}}>{a.role}</td>
                <td>
                  <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                    {a.sectors.map(s=><span key={s} className="badge blue" style={{fontSize:10}}>{s}</span>)}
                  </div>
                </td>
                <td style={{fontWeight:600}}>{a.audits}</td>
                <td style={{fontSize:12,color:C.muted}}>{a.lastActive}</td>
                <td><span className={`badge ${a.status==="active"?"green":"gray"}`}>{a.status}</span></td>
                <td>
                  <div style={{display:"flex",gap:5}}>
                    <button className="btn-icon" onClick={()=>openEdit(a)}>✏️</button>
                    <button className="btn-icon" onClick={()=>setAuditors(as=>as.map(x=>x.id===a.id?{...x,status:x.status==="active"?"inactive":"active"}:x))}>{a.status==="active"?"🔒":"🔓"}</button>
                    <button className="btn-icon" onClick={()=>remove(a.id)} style={{color:C.danger}}>🗑</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal&&(
        <Modal title={modal==="add"?"Add New Auditor":"Edit Auditor"} onClose={()=>setModal(null)}>
          <div className="form-group"><label className="form-label">Full Name *</label><input type="text" value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="e.g. Sara Mohammed"/></div>
          <div className="two-col">
            <div className="form-group"><label className="form-label">Email *</label><input type="email" value={form.email||""} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="name@company.ae"/></div>
            <div className="form-group"><label className="form-label">Phone</label><input type="tel" value={form.phone||""} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} placeholder="+971 50 000 0000"/></div>
          </div>
          <div className="two-col">
            <div className="form-group"><label className="form-label">Role</label>
              <select value={form.role||"Auditor"} onChange={e=>setForm(f=>({...f,role:e.target.value}))}>
                {["Senior Auditor","Auditor","Junior Auditor","Supervisor"].map(r=><option key={r}>{r}</option>)}
              </select>
            </div>
            <div className="form-group"><label className="form-label">Status</label>
              <select value={form.status||"active"} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
                <option value="active">Active</option><option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Assigned Sectors ({(form.sectors||[]).length} selected)</label>
            <div style={{display:"flex",flexWrap:"wrap",gap:7,marginTop:6}}>
              {sectorOptions.map(sec=>{
                const sel=(form.sectors||[]).includes(sec);
                return<button key={sec} onClick={()=>toggleSector(sec)} style={{padding:"5px 11px",borderRadius:20,fontSize:12,cursor:"pointer",border:`1.5px solid ${sel?C.gold:C.borderL}`,background:sel?"#FFFBF0":"transparent",color:sel?C.goldD:C.muted,fontWeight:sel?600:400,fontFamily:"inherit"}}>{sec}</button>;
              })}
            </div>
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:4}}>
            <button className="btn btn-secondary" onClick={()=>setModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={save}>Save Auditor</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── SECTOR SETUP ─────────────────────────────────────────────────────────────
function SectorSetup(){
  const [sectors,setSectors]=useState([
    {id:1,name:"Vehicle Safety Check",questions:12,rating:85,active:true,icon:"🔧"},
    {id:2,name:"Parts & Inventory",questions:8,rating:78,active:true,icon:"📦"},
    {id:3,name:"Workshop Hygiene",questions:6,rating:82,active:true,icon:"🧹"},
    {id:4,name:"Electrical Systems",questions:10,rating:null,active:false,icon:"⚡"},
    {id:5,name:"Customer Waiting Area",questions:5,rating:null,active:false,icon:"🪑"},
    {id:6,name:"Waste & Chemical Disposal",questions:7,rating:null,active:false,icon:"♻️"},
  ]);
  const [modal,setModal]=useState(null);
  const [form,setForm]=useState({});
  const icons=["🔧","📦","🧹","⚡","🪑","♻️","🏭","📋","🔬","🚗","🍽️","💊","📊","⚙️","🛡️"];

  const toggle=(id)=>setSectors(s=>s.map(x=>x.id===id?{...x,active:!x.active}:x));
  const openAdd=()=>{setForm({name:"",icon:"⚙️",active:true});setModal("add");};
  const openEdit=(s)=>{setForm({...s});setModal("edit");};
  const save=()=>{
    if(modal==="add"){setSectors(ss=>[...ss,{...form,id:Date.now(),questions:0,rating:null}]);}
    else{setSectors(ss=>ss.map(s=>s.id===form.id?form:s));}
    setModal(null);
  };
  const remove=(id)=>setSectors(ss=>ss.filter(s=>s.id!==id));
  const active=sectors.filter(s=>s.active);
  const inactive=sectors.filter(s=>!s.active);

  return(
    <div>
      <div className="page-title">Sector Management</div>
      <div className="page-sub">Select sectors to audit. Add custom sectors specific to your business.</div>
      <div style={{display:"flex",justifyContent:"flex-end",marginBottom:16}}>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Custom Sector</button>
      </div>
      <div className="card" style={{marginBottom:16}}>
        <div className="card-title">Active Sectors ({active.length})</div>
        <div className="three-col">
          {active.map(s=>(
            <div key={s.id} className="sector-card active-s">
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                <span style={{fontSize:24}}>{s.icon}</span>
                <div style={{display:"flex",gap:4}}>
                  <button className="btn-icon" style={{fontSize:11,padding:"3px 6px"}} onClick={()=>openEdit(s)}>✏️</button>
                  <span className="badge green">Active</span>
                </div>
              </div>
              <div style={{fontWeight:600,fontSize:14,marginBottom:4}}>{s.name}</div>
              <div style={{fontSize:12,color:C.muted,marginBottom:s.rating?8:0}}>{s.questions} questions</div>
              {s.rating&&<div style={{fontSize:13,fontWeight:700,color:ratingColor(s.rating)}}>Last: {s.rating} · {ratingLabel(s.rating)}</div>}
              <button onClick={()=>toggle(s.id)} style={{marginTop:10,width:"100%",background:C.dangerBg,border:"none",color:C.danger,padding:"6px",borderRadius:6,fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Deactivate</button>
            </div>
          ))}
        </div>
      </div>
      {inactive.length>0&&(
        <div className="card">
          <div className="card-title">Available to Add ({inactive.length})</div>
          <div className="three-col">
            {inactive.map(s=>(
              <div key={s.id} className="sector-card" style={{opacity:0.7}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                  <span style={{fontSize:24}}>{s.icon}</span>
                  <div style={{display:"flex",gap:4}}>
                    <button className="btn-icon" style={{fontSize:11,padding:"3px 6px"}} onClick={()=>openEdit(s)}>✏️</button>
                    <button className="btn-icon" style={{fontSize:11,padding:"3px 6px",color:C.danger}} onClick={()=>remove(s.id)}>🗑</button>
                  </div>
                </div>
                <div style={{fontWeight:600,fontSize:14,marginBottom:4}}>{s.name}</div>
                <div style={{fontSize:12,color:C.muted}}>{s.questions} questions</div>
                <button onClick={()=>toggle(s.id)} style={{marginTop:10,width:"100%",background:C.successBg,border:"none",color:C.success,padding:"6px",borderRadius:6,fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>Activate</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {modal&&(
        <Modal title={modal==="add"?"Add Custom Sector":"Edit Sector"} onClose={()=>setModal(null)}>
          <div className="form-group"><label className="form-label">Sector Name *</label><input type="text" value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="e.g. Accounting & Finance"/></div>
          <div className="form-group">
            <label className="form-label">Icon</label>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:6}}>
              {icons.map(ic=>(
                <button key={ic} onClick={()=>setForm(f=>({...f,icon:ic}))} style={{width:38,height:38,borderRadius:8,border:`2px solid ${form.icon===ic?C.gold:C.borderL}`,background:form.icon===ic?"#FFFBF0":"transparent",fontSize:20,cursor:"pointer"}}>
                  {ic}
                </button>
              ))}
            </div>
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:16}}>
            <button className="btn btn-secondary" onClick={()=>setModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={save}>Save Sector</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── CHECKLIST BUILDER ────────────────────────────────────────────────────────
function ChecklistBuilder(){
  const [questions,setQuestions]=useState([
    {id:1,text:"Are all vehicles hoisted properly before service begins?",type:"yesno",weight:"1x",mandatory:true},
    {id:2,text:"Is all PPE (gloves, goggles, boots) available and in active use?",type:"yesno",weight:"2x",mandatory:true},
    {id:3,text:"Rate the cleanliness of the workshop floor (1–5)",type:"scale",weight:"1x",mandatory:true},
    {id:4,text:"Are fire extinguishers accessible, labelled and within expiry?",type:"yesno",weight:"2x",mandatory:true},
    {id:5,text:"Is oil / chemical disposal documented and logged daily?",type:"yesno",weight:"1x",mandatory:false},
  ]);
  const [showAI,setShowAI]=useState(false);
  const [aiLoading,setAILoading]=useState(false);
  const [aiAdded,setAIAdded]=useState([]);
  const [newQ,setNewQ]=useState("");
  const aiSuggestions=["Are hydraulic jacks tested and certified within the last 6 months?","Is there a signed entry/exit checklist for each vehicle?","Are technicians trained on MSDS for all chemicals in use?","Is the electrical panel accessible and obstruction-free?","Are tyre pressure gauges calibrated and maintained in a log?"];
  const loadAI=()=>{setAILoading(true);setShowAI(false);setTimeout(()=>{setAILoading(false);setShowAI(true);},1500);};
  const addFromAI=(text)=>{setAIAdded(a=>[...a,text]);setQuestions(q=>[...q,{id:Date.now(),text,type:"yesno",weight:"1x",mandatory:false,ai:true}]);};
  const removeQ=(id)=>setQuestions(q=>q.filter(x=>x.id!==id));
  const addManual=()=>{if(!newQ.trim())return;setQuestions(q=>[...q,{id:Date.now(),text:newQ,type:"yesno",weight:"1x",mandatory:false}]);setNewQ("");};
  return(
    <div>
      <div className="page-title">Checklist Builder</div>
      <div className="page-sub">Sector: Vehicle Safety Check · {questions.length} questions</div>
      <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
        <button className="btn btn-navy" onClick={loadAI} disabled={aiLoading}>{aiLoading?"🤖 Generating...":"🤖 AI Suggest Questions"}</button>
        <button className="btn btn-secondary">Change Sector ▾</button>
      </div>
      {aiLoading&&<div style={{background:C.infoBg,border:`1px solid #BFDBFE`,borderRadius:10,padding:14,marginBottom:16,fontSize:13,color:C.info}}>◌ Analysing sector context...</div>}
      {showAI&&(
        <div className="card" style={{marginBottom:16,border:`1.5px solid #BAE6FD`}}>
          <div className="card-title" style={{color:C.info}}>🤖 AI Suggestions</div>
          {aiSuggestions.filter(s=>!aiAdded.includes(s)).map((s,i)=>(
            <div key={i} className="ai-sug"><span>{s}</span><button onClick={()=>addFromAI(s)} style={{background:C.navy,color:"#fff",border:"none",padding:"4px 10px",borderRadius:5,fontSize:11,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap",fontFamily:"inherit"}}>+ Add</button></div>
          ))}
          {aiSuggestions.filter(s=>!aiAdded.includes(s)).length===0&&<div style={{fontSize:13,color:C.success}}>✓ All suggestions added</div>}
        </div>
      )}
      {questions.map((q,i)=>(
        <div key={q.id} className="q-card" style={q.ai?{borderLeft:`3px solid ${C.info}`}:{}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10}}>
            <div style={{flex:1}}>
              <div style={{fontSize:11,color:C.muted,marginBottom:4,fontWeight:600}}>Q{i+1} · {q.type==="yesno"?"Yes/No":"Scale"} · {q.weight}{q.mandatory&&<span style={{color:C.danger}}> · Required</span>}{q.ai&&<span style={{marginLeft:6,fontSize:10,background:C.infoBg,color:C.info,padding:"1px 6px",borderRadius:4}}>AI</span>}</div>
              <div className="q-text">{q.text}</div>
            </div>
            <button onClick={()=>removeQ(q.id)} style={{background:C.dangerBg,border:"none",color:C.danger,borderRadius:5,padding:"3px 8px",cursor:"pointer",fontSize:11,fontWeight:600,flexShrink:0,fontFamily:"inherit"}}>Remove</button>
          </div>
          <div style={{display:"flex",gap:8}}>
            <select style={{width:"auto",padding:"4px 8px",fontSize:12}} defaultValue={q.type}>
              <option value="yesno">Yes / No</option><option value="scale">Rating 1–5</option><option value="text">Free Text</option>
            </select>
            <select style={{width:"auto",padding:"4px 8px",fontSize:12}} defaultValue={q.weight}>
              <option>1x</option><option>2x</option><option>3x</option>
            </select>
          </div>
        </div>
      ))}
      <div style={{display:"flex",gap:8,marginTop:14}}>
        <input type="text" placeholder="Add a new question..." value={newQ} onChange={e=>setNewQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addManual()} style={{flex:1}}/>
        <button className="btn btn-primary" onClick={addManual}>+ Add</button>
      </div>
      <div style={{marginTop:16,display:"flex",gap:10}}>
        <button className="btn btn-navy">💾 Save Checklist</button>
        <button className="btn btn-secondary">Preview</button>
      </div>
    </div>
  );
}

// ─── AUDIT FORM ───────────────────────────────────────────────────────────────
function AuditForm({onComplete}){
  const questions=[
    {id:1,text:"Are all vehicles hoisted properly before service begins?",type:"yesno",mandatory:true},
    {id:2,text:"Is all PPE (gloves, goggles, boots) available and in active use?",type:"yesno",mandatory:true},
    {id:3,text:"Rate the cleanliness of the workshop floor (1–5)",type:"scale",mandatory:true},
    {id:4,text:"Are fire extinguishers accessible, labelled and within expiry?",type:"yesno",mandatory:true},
    {id:5,text:"Is oil / chemical disposal documented and logged daily?",type:"yesno",mandatory:false},
  ];
  const [current,setCurrent]=useState(0);
  const [answers,setAnswers]=useState({});
  const [comments,setComments]=useState({});
  const [showComment,setShowComment]=useState({});
  const [complained,setComplained]=useState({});
  const [showImgNote,setShowImgNote]=useState({});
  const q=questions[current];
  const progress=(current/questions.length)*100;
  const answered=answers[q.id]!==undefined;
  const next=()=>{if(current<questions.length-1)setCurrent(c=>c+1);else onComplete();};
  return(
    <div style={{maxWidth:640,margin:"0 auto"}}>
      <div className="page-title">Vehicle Safety Check</div>
      <div className="page-sub">Al Fakhir Auto Garage · Auditor: Sara Mohammed</div>
      <div style={{fontSize:12,color:C.muted,marginBottom:8}}>Question {current+1} of {questions.length}</div>
      <div className="progress-bar"><div className="progress-fill" style={{width:`${progress}%`}}/></div>
      <div className="card" style={{border:complained[q.id]?`1.5px solid ${C.danger}`:undefined}}>
        {complained[q.id]&&<div style={{background:C.dangerBg,border:`1px solid #FECACA`,borderRadius:7,padding:"8px 12px",fontSize:12,color:C.danger,marginBottom:12}}>⚑ Flagged as complaint</div>}
        <div style={{fontSize:11,color:C.muted,fontWeight:600,marginBottom:8,textTransform:"uppercase"}}>Q{current+1}{q.mandatory&&<span style={{color:C.danger}}> · Required</span>}</div>
        <div style={{fontSize:16,fontWeight:500,marginBottom:20,lineHeight:1.5}}>{q.text}</div>
        {q.type==="yesno"&&(
          <div className="yesno-group">
            <button className={`yesno-btn yes${answers[q.id]==="yes"?" sel":""}`} onClick={()=>setAnswers(a=>({...a,[q.id]:"yes"}))}>✓ Yes / Compliant</button>
            <button className={`yesno-btn no${answers[q.id]==="no"?" sel":""}`} onClick={()=>setAnswers(a=>({...a,[q.id]:"no"}))}>✗ No / Non-Compliant</button>
          </div>
        )}
        {q.type==="scale"&&(
          <div className="scale-group">
            {[1,2,3,4,5].map(n=>(
              <button key={n} className={`scale-btn${answers[q.id]===n?" sel":""}`} onClick={()=>setAnswers(a=>({...a,[q.id]:n}))}>{n}</button>
            ))}
          </div>
        )}
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          <button className={`q-btn${showImgNote[q.id]?" active":""}`} onClick={()=>setShowImgNote(s=>({...s,[q.id]:!s[q.id]}))}>📷 Photo</button>
          <button className={`q-btn${showComment[q.id]?" active":""}`} onClick={()=>setShowComment(s=>({...s,[q.id]:!s[q.id]}))}>💬 Comment</button>
          <button className={`q-btn${complained[q.id]?" complaint":""}`} onClick={()=>setComplained(s=>({...s,[q.id]:!s[q.id]}))}>⚑ {complained[q.id]?"Unflag":"Flag Complaint"}</button>
        </div>
        {showImgNote[q.id]&&<div style={{background:C.infoBg,border:`1px solid #BFDBFE`,borderRadius:7,padding:10,marginTop:8,fontSize:13,color:C.info}}>📷 Full build: upload up to 5 images per question (JPG/PNG/HEIC · max 5MB)</div>}
        {showComment[q.id]&&<textarea style={{marginTop:8,padding:"8px 10px",border:`1px solid ${C.borderL}`,borderRadius:7,fontSize:13,fontFamily:"inherit",width:"100%",resize:"none"}} rows={2} placeholder="Add a note..." value={comments[q.id]||""} onChange={e=>setComments(c=>({...c,[q.id]:e.target.value}))}/>}
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:16}}>
        <button className="btn btn-secondary" onClick={()=>setCurrent(c=>Math.max(0,c-1))} disabled={current===0} style={{opacity:current===0?0.4:1}}>← Previous</button>
        <div style={{display:"flex",gap:8}}>
          <button className="btn btn-secondary">💾 Draft</button>
          <button className="btn btn-primary" onClick={next} disabled={q.mandatory&&!answered} style={{opacity:q.mandatory&&!answered?0.5:1}}>
            {current===questions.length-1?"Submit Audit ✓":"Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}

function AuditResult({onNav}){
  const score=82;
  const sectors=[{name:"Vehicle Safety",score:85,issues:0},{name:"Parts & Inventory",score:73,issues:1},{name:"Workshop Hygiene",score:88,issues:0}];
  const [dl,setDl]=useState(false);
  return(
    <div style={{maxWidth:640,margin:"0 auto"}}>
      <div style={{textAlign:"center",background:"#fff",border:`1px solid ${C.borderL}`,borderRadius:16,padding:36,marginBottom:20}}>
        <div style={{fontSize:12,color:C.muted,marginBottom:16,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.5px"}}>Vehicle Safety Check · Al Fakhir Auto Garage</div>
        <div style={{width:140,height:140,borderRadius:"50%",border:`8px solid ${ratingColor(score)}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",margin:"0 auto 16px",background:ratingBg(score)}}>
          <div style={{fontFamily:"Outfit,sans-serif",fontSize:42,fontWeight:700,color:ratingColor(score)}}>{score}</div>
          <div style={{fontSize:12,fontWeight:600,color:ratingColor(score)}}>/ 100</div>
        </div>
        <div style={{fontFamily:"Outfit,sans-serif",fontSize:22,fontWeight:700,color:ratingColor(score),marginBottom:4}}>{ratingLabel(score)}</div>
        <div style={{fontSize:13,color:C.muted}}>Submitted {new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"})}</div>
      </div>
      <div className="card" style={{marginBottom:16}}>
        <div className="card-title">Sector Breakdown</div>
        {sectors.map((s,i)=>(
          <div key={i} style={{marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:13}}>
              <span style={{fontWeight:500}}>{s.name}</span>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                {s.issues>0&&<span className="badge red">{s.issues} issue</span>}
                <span style={{fontWeight:700,color:ratingColor(s.score)}}>{s.score}</span>
              </div>
            </div>
            <div style={{height:8,background:C.borderL,borderRadius:4,overflow:"hidden"}}>
              <div style={{width:`${s.score}%`,height:"100%",background:ratingColor(s.score),borderRadius:4}}/>
            </div>
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
        <button className="btn btn-primary" onClick={()=>{setDl(true);setTimeout(()=>setDl(false),2000);}}>{dl?"✓ Report Ready!":"⬇ Download PDF"}</button>
        <button className="btn btn-navy" onClick={()=>onNav("analytics")}>View Analytics</button>
        <button className="btn btn-secondary" onClick={()=>onNav("audit")}>New Audit</button>
      </div>
    </div>
  );
}

function Analytics(){
  const rTrend=[{m:"Dec",r:71},{m:"Jan",r:75},{m:"Feb",r:79},{m:"Mar",r:77},{m:"Apr",r:83},{m:"May",r:82}];
  const bySector=[{s:"Vehicle Safety",v:85},{s:"Parts & Inv.",v:78},{s:"Workshop",v:82}];
  const complaints=[
    {text:"PPE not available at Bay 3",sector:"Vehicle Safety",auditor:"Ahmed K.",date:"May 20",status:"open"},
    {text:"Chemical disposal log missing",sector:"Parts & Inventory",auditor:"Sara M.",date:"May 18",status:"in-review"},
    {text:"Fire extinguisher blocked",sector:"Workshop Hygiene",auditor:"Khalid R.",date:"Apr 30",status:"resolved"},
  ];
  const sb=(s)=>s==="open"?"red":s==="in-review"?"amber":"green";
  return(
    <div>
      <div className="page-title">Analytics</div>
      <div className="page-sub">Al Fakhir Auto Garage · Last 6 months</div>
      <div className="stats-grid">
        <div className="stat-card gold"><div className="stat-label">Avg Rating</div><div className="stat-value">82</div><div className="stat-sub">+11 vs Dec</div></div>
        <div className="stat-card blue"><div className="stat-label">Audits Done</div><div className="stat-value">23</div></div>
        <div className="stat-card red"><div className="stat-label">Complaints</div><div className="stat-value">10</div><div className="stat-sub">3 open</div></div>
        <div className="stat-card green"><div className="stat-label">Resolved</div><div className="stat-value">70%</div></div>
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-title">Rating Over Time</div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={rTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.borderL}/>
                <XAxis dataKey="m" tick={{fontSize:11,fill:C.muted}} axisLine={false} tickLine={false}/>
                <YAxis domain={[60,100]} tick={{fontSize:11,fill:C.muted}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{fontSize:12,borderRadius:8,border:`1px solid ${C.borderL}`}}/>
                <Line type="monotone" dataKey="r" stroke={C.gold} strokeWidth={2.5} dot={{fill:C.gold,r:4}}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <div className="card-title">Score by Sector</div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bySector} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={C.borderL} horizontal={false}/>
                <XAxis type="number" domain={[0,100]} tick={{fontSize:11,fill:C.muted}} axisLine={false} tickLine={false}/>
                <YAxis type="category" dataKey="s" tick={{fontSize:10,fill:C.muted}} axisLine={false} tickLine={false} width={90}/>
                <Tooltip contentStyle={{fontSize:12,borderRadius:8,border:`1px solid ${C.borderL}`}}/>
                <Bar dataKey="v" radius={[0,4,4,0]} fill={C.navyLL}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div style={{height:14}}/>
      <div className="card">
        <div className="card-title">Complaints Tracker<div style={{display:"flex",gap:6}}><span className="badge red">3 Open</span><span className="badge amber">1 In Review</span><span className="badge green">6 Resolved</span></div></div>
        {complaints.map((c,i)=>(
          <div key={i} className="complaint-row">
            <div style={{flex:1}}><div style={{fontWeight:500,fontSize:13,marginBottom:3}}>{c.text}</div><div style={{fontSize:12,color:C.muted}}>Sector: {c.sector} · {c.auditor} · {c.date}</div></div>
            <span className={`badge ${sb(c.status)}`}>{c.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Reports(){
  const [dl,setDl]=useState({});
  const reports=[
    {id:1,sector:"Vehicle Safety Check",date:"May 20, 2026",auditor:"Sara Mohammed",rating:82,complaints:1},
    {id:2,sector:"Parts & Inventory",date:"May 15, 2026",auditor:"Ahmed Khalid",rating:78,complaints:2},
    {id:3,sector:"Workshop Hygiene",date:"May 10, 2026",auditor:"Khalid Rasheed",rating:88,complaints:0},
    {id:4,sector:"Vehicle Safety Check",date:"Apr 22, 2026",auditor:"Sara Mohammed",rating:79,complaints:0},
  ];
  return(
    <div>
      <div className="page-title">Audit Reports</div>
      <div className="page-sub">All reports · PDF download available</div>
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
        <input type="text" placeholder="🔍 Search..." style={{width:200}}/>
        <select style={{width:"auto"}}><option>All Sectors</option><option>Vehicle Safety</option><option>Parts & Inventory</option></select>
        <button className="btn btn-secondary">📊 Export CSV</button>
      </div>
      <div className="card">
        <table className="table">
          <thead><tr><th>Date</th><th>Sector</th><th>Auditor</th><th>Rating</th><th>Complaints</th><th>Actions</th></tr></thead>
          <tbody>
            {reports.map(r=>(
              <tr key={r.id}>
                <td style={{color:C.muted,fontSize:12}}>{r.date}</td>
                <td style={{fontWeight:500}}>{r.sector}</td>
                <td>{r.auditor}</td>
                <td><span style={{fontWeight:700,color:ratingColor(r.rating)}}>{r.rating}</span></td>
                <td>{r.complaints>0?<span className="badge red">{r.complaints}</span>:<span className="badge green">None</span>}</td>
                <td><div style={{display:"flex",gap:6}}>
                  <button className="btn btn-secondary btn-sm" onClick={()=>{setDl(d=>({...d,[r.id]:true}));setTimeout(()=>setDl(d=>({...d,[r.id]:false})),2000);}}>{dl[r.id]?"✓":"⬇ PDF"}</button>
                  <button className="btn btn-secondary btn-sm">🔗 Share</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SuperAdminDash({onNav}){
  const companies=[
    {name:"Al Fakhir Auto Garage",industry:"Automotive",rating:82,complaints:2,auditors:4,status:"active"},
    {name:"Spice Route Catering",industry:"F&B",rating:91,complaints:0,auditors:3,status:"active"},
    {name:"Gulf Retail Mart",industry:"Retail",rating:67,complaints:5,auditors:6,status:"pending"},
    {name:"Desert Bloom Pharma",industry:"Healthcare",rating:88,complaints:1,auditors:5,status:"active"},
  ];
  return(
    <div>
      <div className="page-title">Platform Overview</div>
      <div className="page-sub">All companies and audit activity across Nexivo</div>
      <div className="stats-grid">
        <div className="stat-card gold"><div className="stat-label">Companies</div><div className="stat-value">4</div><div className="stat-sub">3 active · 1 pending</div></div>
        <div className="stat-card blue"><div className="stat-label">Audits This Month</div><div className="stat-value">23</div></div>
        <div className="stat-card green"><div className="stat-label">Avg Rating</div><div className="stat-value">82</div></div>
        <div className="stat-card red"><div className="stat-label">Open Complaints</div><div className="stat-value">7</div></div>
      </div>
      <div className="card">
        <div className="card-title">Registered Companies<button className="btn btn-primary btn-sm" onClick={()=>onNav("companies")}>Manage →</button></div>
        <table className="table">
          <thead><tr><th>Company</th><th>Industry</th><th>Rating</th><th>Complaints</th><th>Auditors</th><th>Status</th></tr></thead>
          <tbody>
            {companies.map((c,i)=>(
              <tr key={i} style={{cursor:"pointer"}} onClick={()=>onNav("companies")}>
                <td style={{fontWeight:500}}>{c.name}</td>
                <td><span className="badge gray">{c.industry}</span></td>
                <td><span style={{fontWeight:700,color:ratingColor(c.rating)}}>{c.rating}</span></td>
                <td>{c.complaints>0?<span className="badge red">{c.complaints}</span>:<span className="badge green">None</span>}</td>
                <td>{c.auditors}</td>
                <td><span className={`badge ${c.status==="active"?"green":"amber"}`}>{c.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CompanyAdminDash({onNav}){
  const sectorData=[{name:"Vehicle Safety",rating:85},{name:"Parts & Inventory",rating:78},{name:"Workshop Hygiene",rating:82}];
  return(
    <div>
      <div className="page-title">Al Fakhir Auto Garage</div>
      <div className="page-sub">Company Admin Dashboard · Dubai, UAE</div>
      <div className="stats-grid">
        <div className="stat-card gold"><div className="stat-label">Active Sectors</div><div className="stat-value">3</div></div>
        <div className="stat-card green"><div className="stat-label">Overall Rating</div><div className="stat-value">82</div><div className="stat-sub">Satisfactory</div></div>
        <div className="stat-card blue"><div className="stat-label">Auditors</div><div className="stat-value">4</div></div>
        <div className="stat-card red"><div className="stat-label">Open Complaints</div><div className="stat-value">2</div></div>
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-title">Sector Ratings</div>
          {sectorData.map((s,i)=>(
            <div key={i} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:13,fontWeight:500}}><span>{s.name}</span><span style={{color:ratingColor(s.rating),fontWeight:700}}>{s.rating}</span></div>
              <div style={{height:7,background:C.borderL,borderRadius:4,overflow:"hidden"}}><div style={{width:`${s.rating}%`,height:"100%",background:ratingColor(s.rating),borderRadius:4}}/></div>
            </div>
          ))}
          <button className="btn btn-secondary" style={{width:"100%",fontSize:12,marginTop:8}} onClick={()=>onNav("sectors")}>Manage Sectors →</button>
        </div>
        <div className="card">
          <div className="card-title">Rating Trend</div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[{m:"Dec",r:71},{m:"Jan",r:75},{m:"Feb",r:79},{m:"Mar",r:77},{m:"Apr",r:83},{m:"May",r:82}]}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.borderL}/>
                <XAxis dataKey="m" tick={{fontSize:11,fill:C.muted}} axisLine={false} tickLine={false}/>
                <YAxis domain={[60,100]} tick={{fontSize:11,fill:C.muted}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{fontSize:12,borderRadius:8}}/>
                <Line type="monotone" dataKey="r" stroke={C.gold} strokeWidth={2.5} dot={{fill:C.gold,r:4}}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div style={{height:14}}/>
      <div className="card">
        <div className="card-title">Quick Actions</div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          <button className="btn btn-primary" onClick={()=>onNav("audit")}>▶ Start Audit</button>
          <button className="btn btn-navy" onClick={()=>onNav("auditors")}>◎ Manage Auditors</button>
          <button className="btn btn-secondary" onClick={()=>onNav("checklist")}>⊟ Edit Checklist</button>
          <button className="btn btn-secondary" onClick={()=>onNav("reports")}>⊡ Reports</button>
        </div>
      </div>
    </div>
  );
}

function AuditorDash({onNav}){
  return(
    <div>
      <div className="page-title">My Audits</div>
      <div className="page-sub">Sara Mohammed · Al Fakhir Auto Garage</div>
      <div className="stats-grid">
        <div className="stat-card blue"><div className="stat-label">Submitted</div><div className="stat-value">2</div></div>
        <div className="stat-card amber"><div className="stat-label">Drafts</div><div className="stat-value">1</div></div>
        <div className="stat-card green"><div className="stat-label">Avg Rating</div><div className="stat-value">85</div></div>
      </div>
      <div className="card" style={{marginBottom:16}}>
        <div className="card-title">Recent Audits</div>
        <table className="table">
          <thead><tr><th>Sector</th><th>Date</th><th>Rating</th><th>Status</th></tr></thead>
          <tbody>
            {[{s:"Vehicle Safety Check",d:"May 20",r:82,st:"submitted"},{s:"Parts & Inventory",d:"May 15",r:null,st:"draft"},{s:"Workshop Hygiene",d:"May 10",r:88,st:"submitted"}].map((a,i)=>(
              <tr key={i}>
                <td style={{fontWeight:500}}>{a.s}</td>
                <td style={{color:C.muted,fontSize:12}}>{a.d}</td>
                <td>{a.r?<span style={{fontWeight:700,color:ratingColor(a.r)}}>{a.r}</span>:<span style={{color:C.muted}}>—</span>}</td>
                <td><span className={`badge ${a.st==="submitted"?"green":"amber"}`}>{a.st}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="btn btn-primary" onClick={()=>onNav("audit")}>▶ Start New Audit</button>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function NexivoApp(){
  const [loggedIn,setLoggedIn]=useState(false);
  const [selectedRole,setSelectedRole]=useState("company_admin");
  const [role,setRole]=useState("company_admin");
  const [screen,setScreen]=useState("dashboard");
  const [collapsed,setCollapsed]=useState(false);
  const [auditDone,setAuditDone]=useState(false);

  const handleLogin=()=>{setRole(selectedRole);setLoggedIn(true);setScreen("dashboard");setAuditDone(false);};
  const handleRoleSwitch=(r)=>{setRole(r);setScreen("dashboard");setAuditDone(false);};
  const handleNav=(s)=>{setScreen(s);setAuditDone(false);};

  const titles={dashboard:"Dashboard",companies:"Companies",analytics:"Analytics",templates:"Templates",sectors:"Sectors",checklist:"Checklist Builder",auditors:"Auditor Management",audit:"New Audit",audit_result:"Audit Result",reports:"Reports"};
  const roleLabels={super_admin:"Super Admin",company_admin:"Company Admin",auditor:"Auditor"};

  if(!loggedIn){
    const roles=[
      {id:"super_admin",label:"Super Admin",sub:"Full platform · All companies",icon:"⬡"},
      {id:"company_admin",label:"Company Admin",sub:"Sectors, checklists & auditors",icon:"⊟"},
      {id:"auditor",label:"Auditor",sub:"Submit audits & view reports",icon:"✦"},
    ];
    return(
      <>
        <style>{css}</style>
        <div className="login-screen">
          <div className="login-card">
            <div style={{textAlign:"center",marginBottom:32}}>
              <div style={{width:52,height:52,background:C.navy,borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:24,color:C.gold,margin:"0 auto 12px"}}>N</div>
              <div style={{fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:24,color:C.navy}}>Welcome to Nexivo</div>
              <div style={{fontSize:13,color:C.muted,marginTop:4}}>Audit Management Platform</div>
            </div>
            <div style={{fontSize:12,fontWeight:600,color:C.muted,marginBottom:12,textTransform:"uppercase",letterSpacing:"0.5px"}}>Select Demo Role</div>
            {roles.map(r=>(
              <div key={r.id} className={`role-card${selectedRole===r.id?" selected":""}`} onClick={()=>setSelectedRole(r.id)}>
                <div style={{width:40,height:40,borderRadius:10,background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{r.icon}</div>
                <div>
                  <div style={{fontWeight:600,fontSize:14}}>{r.label}</div>
                  <div style={{fontSize:12,color:C.muted}}>{r.sub}</div>
                </div>
                {selectedRole===r.id&&<div style={{marginLeft:"auto",width:20,height:20,borderRadius:"50%",background:C.gold,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:C.navy,fontWeight:700}}>✓</div>}
              </div>
            ))}
            <button className="btn btn-primary" style={{width:"100%",marginTop:20,padding:"13px",fontSize:15,borderRadius:10,justifyContent:"center"}} onClick={handleLogin}>Enter Demo →</button>
            <div style={{textAlign:"center",marginTop:12,fontSize:11,color:C.light}}>Demo build · v1.0 · Nexivo</div>
          </div>
        </div>
      </>
    );
  }

  let content;
  if(screen==="dashboard"){
    if(role==="super_admin")content=<SuperAdminDash onNav={handleNav}/>;
    else if(role==="auditor")content=<AuditorDash onNav={handleNav}/>;
    else content=<CompanyAdminDash onNav={handleNav}/>;
  } else if(screen==="companies")content=<CompanyManagement/>;
  else if(screen==="sectors")content=<SectorSetup/>;
  else if(screen==="auditors")content=<AuditorManagement/>;
  else if(screen==="checklist")content=<ChecklistBuilder/>;
  else if(screen==="audit"&&!auditDone)content=<AuditForm onComplete={()=>{setAuditDone(true);setScreen("audit_result");}}/>;
  else if(screen==="audit_result")content=<AuditResult onNav={handleNav}/>;
  else if(screen==="analytics")content=<Analytics/>;
  else if(screen==="reports")content=<Reports/>;
  else content=<div style={{padding:20,color:C.muted,fontSize:14}}>Available in full build.</div>;

  return(
    <>
      <style>{css}</style>
      <div className="app">
        <Sidebar role={role} screen={screen} onNav={handleNav} collapsed={collapsed} onToggle={()=>setCollapsed(c=>!c)} onRoleSwitch={handleRoleSwitch}/>
        <div className="main">
          <div className="topbar">
            <button onClick={()=>setCollapsed(c=>!c)} style={{background:"none",border:"none",cursor:"pointer",fontSize:18,color:C.muted,padding:"4px 8px",borderRadius:6}}>☰</button>
            <div className="topbar-title">{titles[screen]||screen}</div>
            <span className="topbar-badge">{roleLabels[role]}</span>
            <div style={{width:32,height:32,borderRadius:"50%",background:C.gold,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:C.navy,cursor:"pointer"}} onClick={()=>setLoggedIn(false)}>
              {role==="super_admin"?"FA":role==="company_admin"?"AK":"SM"}
            </div>
          </div>
          <div className="content">{content}</div>
        </div>
      </div>
    </>
  );
}
