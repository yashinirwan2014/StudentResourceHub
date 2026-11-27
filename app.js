const resources = [
{id:1,title:"NCERT Textbooks",subject:"All",type:"Official",description:"Official school textbook portal.",url:"https://ncert.nic.in/textbook.php"},
{id:2,title:"CBSE Academic",subject:"All",type:"Official",description:"Curriculum and sample paper portal.",url:"https://cbseacademic.nic.in/"},
{id:3,title:"Python Documentation",subject:"Informatics Practices",type:"Reference",description:"Official Python documentation.",url:"https://docs.python.org/3/"},
{id:4,title:"SQL Tutorial",subject:"Informatics Practices",type:"Reference",description:"Introductory SQL reference.",url:"https://www.w3schools.com/sql/"},
{id:5,title:"Khan Academy Mathematics",subject:"Mathematics",type:"Practice",description:"Free mathematics lessons and practice.",url:"https://www.khanacademy.org/math"},
{id:6,title:"PhET Simulations",subject:"Physics",type:"Interactive",description:"Interactive science simulations.",url:"https://phet.colorado.edu/"},
{id:7,title:"Chemistry LibreTexts",subject:"Chemistry",type:"Reference",description:"Open chemistry learning material.",url:"https://chem.libretexts.org/"},
{id:8,title:"British Council LearnEnglish",subject:"English",type:"Practice",description:"English learning activities.",url:"https://learnenglish.britishcouncil.org/"}
];
const $ = selector => document.querySelector(selector);
const key = "student-resource-hub-bookmarks";
function bookmarks(){
  try { const saved = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(saved) ? saved : []; }
  catch { return []; }
}
function fillFilters(){
  [...new Set(resources.map(r=>r.subject))].sort().forEach(v=>$("#subject").add(new Option(v,v)));
  [...new Set(resources.map(r=>r.type))].sort().forEach(v=>$("#type").add(new Option(v,v)));
}
function filtered(){
  const query = $("#search").value.trim().toLowerCase();
  return resources.filter(r=>{
    const text = (r.title+" "+r.description+" "+r.subject+" "+r.type).toLowerCase();
    return (!query || text.includes(query)) &&
      (!$("#subject").value || r.subject === $("#subject").value) &&
      (!$("#type").value || r.type === $("#type").value) &&
      (!$("#saved").checked || bookmarks().includes(r.id));
  });
}
function toggle(id){
  let values = bookmarks();
  values = values.includes(id) ? values.filter(v=>v!==id) : [...values,id];
  localStorage.setItem(key,JSON.stringify(values));
  render();
}
function render(){
  const items = filtered(), target = $("#cards");
  target.innerHTML = "";
  $("#count").textContent = items.length+" resource(s) found";
  if(!items.length){ target.innerHTML='<p class="empty">No resources match these filters.</p>'; return; }
  items.forEach(r=>{
    const card=document.createElement("article"); card.className="card";
    const title=document.createElement("h2"); title.textContent=r.title;
    const desc=document.createElement("p"); desc.textContent=r.description;
    const meta=document.createElement("p"); meta.className="meta"; meta.textContent=r.subject+" · "+r.type;
    const actions=document.createElement("div"); actions.className="actions";
    const link=document.createElement("a"); link.href=r.url; link.target="_blank"; link.rel="noopener noreferrer"; link.textContent="Open resource";
    const button=document.createElement("button"); button.textContent=bookmarks().includes(r.id)?"Remove bookmark":"Bookmark";
    button.addEventListener("click",()=>toggle(r.id));
    actions.append(link,button); card.append(title,desc,meta,actions); target.append(card);
  });
}
["#search","#subject","#type","#saved"].forEach(selector=>$(selector).addEventListener("input",render));
fillFilters(); render();