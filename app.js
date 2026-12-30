'use strict'
const $ = selector => document.querySelector(selector)
const github = 'https://github.com/KOMARAUDAYKIRAN/'
function toggleMenu(open){
  $('#menu').setAttribute('aria-expanded',open)
  $('nav').classList.toggle('open',open)
}
$('#menu').onclick=()=>toggleMenu(!$('nav').classList.contains('open'))
$('nav').onclick=()=>toggleMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape') toggleMenu(false)})
$('#theme').onclick=()=>{
  const light = document.documentElement.classList.toggle('light')
  $('#theme').textContent=light?'☾':'☼'
  $('#theme').setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme')
}
window.addEventListener('scroll',()=>{
  $('#progress').style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%'
},{passive:true})
$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText($('#mail').textContent)
    $('#copy').textContent='Copied ✓'
  }catch{
    const selection=getSelection()
    selection.selectAllChildren($('#mail'))
    $('#copy').textContent='Email selected'
  }
  setTimeout(()=>$('#copy').textContent='Copy email',2200)
}

function choices(id,labels,onSelect){
  const buttons=labels.map((label,index)=>{
    const el=document.createElement('button')
    el.textContent=label
    el.onclick=()=>select(index)
    $(id).append(el)
    return el
  })
  function select(index){
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',index===i))
    onSelect(index)
  }
  select(0)
  return select
}
const stages=[
  ['Form validation','JavaScript combines the names and shows the spouse field only for married leads. The browser checks the email before saving.'],
  ['C# plug-in · PreOperation','Before the write, a plug-in can set a routing field on the target row. Here referrals go to Partnerships and web leads go to Inside Sales.'],
  ['Dataverse · Create','The lead row gets a record ID. A lookup can connect many leads to the same account without copying account details.'],
  ['Power Automate · After save','A row-added trigger starts a follow-up flow. The simulation queues a notification for the assigned team.'],
  ['Lead update','The sample flow marks the follow-up as queued. Listening only for new rows keeps this update from triggering another run.']
]
const selectStep=choices('#steps',stages.map(([name],i)=>'0'+(i+1)+'   '+name),i=>$('#explain').textContent=stages[i][1])
document.querySelectorAll('[data-node]').forEach(a=>a.onclick=()=>selectStep(Number(a.dataset.node)))
const leadForm=$('#lead')
const fields=leadForm.elements
function changeLead(){
  fields.full.value=(fields.first.value.trim()+' '+fields.last.value.trim()).trim()
  const married=fields.status.value==='Married'
  fields.spouse.parentElement.hidden=!married
  if(!married) fields.spouse.value=''
  $('#steps').classList.remove('done')
  $('#result').textContent=''
  selectStep(0)
}
leadForm.oninput=changeLead
leadForm.onreset=()=>queueMicrotask(changeLead)
changeLead()
let sequence=100
leadForm.onsubmit=e=>{
  e.preventDefault()
  const team=fields.source.value==='Web'?'Inside Sales':'Partnerships'
  $('#steps').classList.add('done')
  selectStep(4)
  $('#result').textContent='✓ L-'+(++sequence)+' · '+fields.full.value+' → '+team+' · Follow-up queued (simulation)'
  if(innerWidth<=760) $('#steps').scrollIntoView({block:'center'})
}
const layers=[
  ['Forms','A model-driven form can listen for changes to marital status.','formContext.getControl("spousesname").setVisible(\n  formContext.getAttribute("familystatuscode").getValue() === 2\n)'],
  ['Plug-ins','Example C# fragment using a custom column in PreOperation.','target["new_team"] = referral ? "Partnerships" : "Inside Sales";'],
  ['Data','Use an account lookup to link several people to one organization.','Account A ← Contact 1\n          ← Contact 2'],
  ['Automation','A flow can notify the assigned team after the transaction.','Lead added → Read team → Notify owner → Update lead'],
  ['Web API','Request just the fields needed for a contact list.','GET /api/data/v9.2/contacts?$select=fullname,emailaddress1&$top=5'],
  ['Solutions','Group table changes, forms, plug-in steps and flows in a solution.','Development → Export managed solution → Test → Production']
]
choices('#layers',layers.map(x=>x[0]),i=>$('#example').textContent=layers[i].slice(1).join('\n\n'))

// Illustrations are generated geometry. Case study content is local and reviewed.
const projects=[
 ['NovaCRM','CRM · C# · React · PostgreSQL','NovaCRM','Sales and support teams need a shared history for each customer.','I linked contacts, opportunities and support tickets inside a workspace. A read-only Dataverse preview lets an authorized member inspect a small sample without giving the integration write access.','React + TypeScript → ASP.NET Core → PostgreSQL','Full CRM features run locally. The optional preview needs a configured development environment.','#62afff'],
 ['Employee Management API','.NET 8 · C# · EF Core','Employee_Management_System_MP2/tree/live','HR staff need to search records while limiting who can change them.','The API checks JWTs, restricts writes to Admin and handles filtering and pagination on the server. A duplicate email on create returns a conflict.','Controller → EmployeeService → Repository → SQL Server','The public demo stores sample accounts and records in your browser. Run the .NET API separately.','#ac86ff'],
 ['AgriGro','Java · Spring Boot · MySQL','E-commerce-AgriGro-Website-Project','An agricultural storefront needs a public catalog and a separate path for administrative operations.','The customer gateway routes storefront requests to Spring Boot. The deployment design keeps admin access separate. An opt-in seed adds eight products to an empty demo catalog.','Storefront → Customer gateway → Spring Boot → MySQL','The sample catalog is for testing. This case study makes no live checkout claim.','#4ce0b0'],
 ['IT Incident Auto-Triage','Python · Regex · HTML','Batch7_UdayKiranKomara_IT_IncidentAutoTriageTracker','A support queue mixes network failures, security reports and application errors.','Regex rules classify JSON incidents by type and severity. An HTML report groups the results and displays mock ServiceNow, Jira and Azure Boards tickets.','JSON → Classifier → Mock tickets → HTML report','Keyword rules are easy to inspect but can miss context. Try the simplified classifier in the playground.','#ffb36f'],
 ['Employee dashboard','JavaScript · Bootstrap · jQuery','UdayKiranKomara_.NetFSD_upGrad_B4_Python/tree/main/Batch7_UdayKiranKomara_EmployeeManagementSystem','An HR team needs to find and update a record without scanning a long list.','The interface combines search, filters and sorting with create, edit and delete actions. Dashboard totals give a summary of the employee list.','Bootstrap views → JavaScript services → Employee records','This training frontend is presented separately from the .NET API.','#6adceb'],
 ['Weather forecast','JavaScript · Open-Meteo','Weather_Forecast_Web_Application','Travelers need a quick comparison of current weather and the next five days.','A city search requests weather data asynchronously. The responsive view separates current temperature, humidity and wind from the daily forecast.','City input → Weather API → Forecast cards','Live readings depend on the external weather provider.','#f494d9'],
["Playto community feed","Python · Django · React","playto-community-feed","How do replies and votes change a community leaderboard?","Like a sample post or add a threaded reply. Each like adds five points to the author’s score.","Post → Vote → Leaderboard","The preview runs in memory and resets on refresh. The Django project is available on GitHub.","#76d8fb"],
["Credit card fraud detection","Python · Machine learning","Credit-Card-Fraud-Detection","Fraud accounts for only 123 of the 71,202 test cases. Accuracy alone can hide missed cases.","Compare precision, recall and F1 across six runs, with and without SMOTE.","Transactions → Classification → Evaluation","These are saved notebook results. No transaction data is collected.","#bd92ff"],
["Digital voting machine","Verilog · Digital logic","Digital-Voting-Machine","What happens when a four-bit vote counter reaches its limit?","Select a candidate, step the clock and compare the binary and decimal counts. The sixteenth increment wraps a counter to zero.","Select input → Clock edge → Register","The browser simulation illustrates the Verilog module. The repository includes its test bench.","#63e7b4"],
["Restaurant menu","HTML · CSS · JavaScript","Whether-","How can diners narrow a menu without scrolling past unrelated dishes?","The category selector filters the menu in place and keeps each dish next to its price in rupees.","Category → Filter → Menu rows","This interactive preview builds on an HTML training exercise. Prices are illustrative.","#ffbc71"]
]
function illustration(i,color){
  const lines=Array.from({length:38},(_,n)=>{
    const k=n-19
    const d=[
      'M44 70 Q180 '+(k*10+70)+' 316 70 Z',
      'M'+(86+n*3)+' 20 l-46 50 46 50 M'+(160+n*3)+' 20 l46 50 -46 50',
      'M28 '+(55+n*2)+' Q130 '+(-80+n*5)+' 180 70 T332 '+(52+n*2),
      'M26 '+(70+k*1.8)+' H106 L145 '+(70-k*3)+' 183 '+(70+k*3)+' 225 '+(70-k*1.6)+' H334',
      'M'+(62+n*6)+' 115 v-'+(26+(n%8)*5+Math.floor(n/8)*9),
      'M70 108 A110 '+(n*2.6)+' 0 0 1 290 108'
      , 'M28 70 C100 '+(n*4)+' 260 '+(140-n*4)+' 332 70',
      'M40 114 Q'+(70+n*5)+' 20 320 '+(110-n*2),
      'M36 '+(30+n*2)+' H110 V'+(112-n*2)+' H250 V'+(30+n*2)+' H324',
      'M'+(55+n*4)+' 20 q130 50 0 100'
    ][i]
    return '<path d="'+d+'" />'
  }).join('')
  return '<div class="art" style="color:'+color+'"><svg viewBox="0 0 360 140" aria-hidden="true" fill="none" stroke="currentColor" opacity=".8">'+lines+'</svg></div>'
}
const previews=["https://komaraudaykiran.github.io/NovaCRM/","https://komaraudaykiran.github.io/Employee_Management_System_MP2/","https://komaraudaykiran.github.io/E-commerce-AgriGro-Website-Project/","https://komaraudaykiran.github.io/Batch7_UdayKiranKomara_IT_IncidentAutoTriageTracker/","https://komaraudaykiran.github.io/UdayKiranKomara_.NetFSD_upGrad_B4_Python/","https://komaraudaykiran.github.io/Weather_Forecast_Web_Application/","https://komaraudaykiran.github.io/playto-community-feed/","https://komaraudaykiran.github.io/Credit-Card-Fraud-Detection/","https://komaraudaykiran.github.io/Digital-Voting-Machine/","https://komaraudaykiran.github.io/Whether-/"]
projects.forEach(([name,stack,path,problem,solution,architecture,notes,color],i)=>{
  const card=document.createElement('article')
  card.className='panel'
  const label=['Try pipeline','Browser demo','Showcase','Try classifier','Dashboard','Forecast','Try feed','Compare results','Simulation','Menu'][i]
  const demo='<a href="'+previews[i]+'">'+label+' ↗</a>'+(i===2?' <a href="https://gateway-production-c1e0e57f.up.railway.app/">Marketplace ↗</a>':'')
  const links='<div class="project-links">'+demo+'<a href="'+github+path+'" aria-label="GitHub source for '+name+'">GitHub ↗</a></div>'
  card.innerHTML=illustration(i,color)+'<small>'+stack+'</small><h3>'+name+'</h3><p>'+problem+'</p><button aria-label="Read case study for '+name+'">Read case study</button>'+links
  card.querySelector('button').onclick=()=>{
    $('#case').innerHTML='<small>'+stack+'</small><h2 id="title">'+name+'</h2><p>'+problem+'</p><pre>'+architecture+'</pre><p>'+solution+'</p><p>'+notes+'</p>'+links
    $('dialog').showModal()
  }
  $('#cards').append(card)
})
const groups=[projects.map((_,i)=>i),[0],[0,1],[2],[3,6,7],[4,5,6,9],[8]]
choices('#filters',['All projects','CRM','.NET','Java','Python','Frontend','Verilog'],i=>{
  Array.from($('#cards').children).forEach((card,j)=>card.hidden=!groups[i].includes(j))
})
async function recent(){
  try{
    const response=await fetch('https://api.github.com/users/KOMARAUDAYKIRAN/repos?sort=pushed&per_page=5')
    if(!response.ok) return
    const [repo]=await response.json()
    if(repo) $('#recent').textContent='Latest public push · '+repo.name+' · '+new Date(repo.pushed_at).toLocaleDateString('en-GB')
  }catch{ /* Project links remain available offline. */ }
}
recent()

const apiForm=$('#api')
let exists=true
apiForm.onreset=()=>{
  exists=true
  $('#api pre').textContent='Sample record #7 is ready.'
}
apiForm.onsubmit=e=>{
  e.preventDefault()
  const {role,method,employee}=apiForm.elements
  const deleting=method.value==='DELETE'
  let response
  if(role.value==='Guest') response='401 Unauthorized'
  else if(deleting && role.value!=='Admin') response='403 Forbidden · Admin required'
  else if(!exists || Number(employee.value)!==7) response='404 Not Found'
  else if(deleting){
    exists=false
    response='200 OK\n{"message":"Employee deleted successfully"}'
  }else response='200 OK\n{"id":7,"name":"Sam Lee"}'
  $('#api pre').textContent=method.value+' /api/employees/'+employee.value+'\n'+response
}
$('#triage').onsubmit=e=>{
  e.preventDefault()
  const report=e.target.elements.report.value.trim()
  const category=/unauthorized|suspicious|breach|phishing/i.test(report)?'Security':/network|vpn|router|dns/i.test(report)?'Network':/application|error|crash/i.test(report)?'Application':'Manual review'
  const severity=/outage|breach|critical/i.test(report)?'Critical':/suspicious|unauthorized|crash|phishing/i.test(report)?'High':/slow|error/i.test(report)?'Medium':'Low'
  $('#triage pre').textContent=category==='Manual review'?'No category matched. Route to manual review.':category+' · '+severity+'\nSimulated queue → '+category+' support'
}
