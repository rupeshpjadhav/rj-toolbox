import{r as h,j as n,C as I,a as _,_ as U}from"./index-zs055Mz_.js";import{c as A}from"./clipboard-4AVuv3jI.js";import{T as H}from"./ToolCard-4XItXkye.js";import{b as V}from"./csv-BlmvqBbq.js";const N=t=>"'"+t.replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")+"'",x=(t,i=0)=>{const c="    ".repeat(i+1),b="    ".repeat(i);if(t==null)return"None";if(typeof t=="boolean")return t?"True":"False";if(typeof t=="number")return Number.isNaN(t)?'float("nan")':Number.isFinite(t)?String(t):t>0?'float("inf")':'float("-inf")';if(typeof t=="string")return N(t);if(Array.isArray(t))return t.length===0?"[]":`[
`+t.map(d=>c+x(d,i+1)).join(`,
`)+`
`+b+"]";if(typeof t=="object"){const d=Object.entries(t);return d.length===0?"{}":`{
`+d.map(([y,g])=>`${c}${N(y)}: ${x(g,i+1)}`).join(`,
`)+`
`+b+"}"}return N(String(t))},v={list:"List  [ ... ]",tuple:"Tuple  ( ... )",dict:"Dict  { 1: ..., 2: ... }",set:"Set  { (...), ... }"},X=t=>{if(t.length===0)return"()";const i=t.map(c=>x(c)).join(", ");return t.length===1?`(${i},)`:`(${i})`},G=(t,i)=>{switch(i){case"list":return`data = ${x(t)}`;case"tuple":return t.length===0?"data = ()":`data = (
${t.map(c=>`    ${x(c,1)},`).join(`
`)}
)`;case"dict":return t.length===0?"data = {}":`data = {
${t.map((c,b)=>`    ${b+1}: ${x(c,1)},`).join(`
`)}
}`;case"set":return t.length===0?"data = set()":`data = {
${t.map(c=>`    ${X(Object.values(c))},`).join(`
`)}
}`}},Q={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},f=t=>String(t??"").replace(/[&<>"']/g,i=>Q[i]),q=[{id:1,name:"id",type:"RowNumber"},{id:2,name:"name",type:"FullName"},{id:3,name:"email",type:"Email"}],W=["RowNumber","UUID","FullName","FirstName","LastName","Email","PhoneNumber","City","Country","RandomNumber","RandomWords"],Z=()=>{const[t,i]=h.useState(q),[c,b]=h.useState(10),[d,y]=h.useState("JSON"),[g,w]=h.useState("list"),[m,u]=h.useState(""),[T,C]=h.useState(!1),k=()=>{var o;const e=(((o=t[t.length-1])==null?void 0:o.id)||0)+1;i([...t,{id:e,name:`column${e}`,type:"RandomWords"}])},$=e=>{i(t.filter(o=>o.id!==e))},S=(e,o,s)=>{i(t.map(l=>l.id===e?{...l,[o]:s}:l))},L=async()=>{const{faker:e}=await U(async()=>{const{faker:l}=await import("./index-scQ6lXBA.js");return{faker:l}},[]),o=[],s=Math.min(1e3,Math.max(1,c||1));for(let l=1;l<=s;l++){const a={};for(const r of t)switch(r.type){case"RowNumber":a[r.name]=l;break;case"UUID":a[r.name]=e.string.uuid();break;case"FullName":a[r.name]=e.person.fullName();break;case"FirstName":a[r.name]=e.person.firstName();break;case"LastName":a[r.name]=e.person.lastName();break;case"Email":a[r.name]=e.internet.email();break;case"PhoneNumber":a[r.name]=e.phone.number();break;case"City":a[r.name]=e.location.city();break;case"Country":a[r.name]=e.location.country();break;case"RandomNumber":a[r.name]=e.number.int({min:1,max:1e3});break;case"RandomWords":a[r.name]=e.lorem.words(3);break}o.push(a)}return o},O=e=>`<?xml version="1.0" encoding="UTF-8"?>
<data>
${e.map(s=>`  <row>
${Object.entries(s).map(([a,r])=>`    <${f(a)}>${f(r)}</${f(a)}>`).join(`
`)}
  </row>`).join(`
`)}
</data>`,R=e=>{const o=Object.keys(e[0]||{}),s=o.map(a=>`    <th>${f(a)}</th>`).join(`
`),l=e.map(a=>`  <tr>
${o.map(p=>`    <td>${f(a[p])}</td>`).join(`
`)}
  </tr>`).join(`
`);return`<!DOCTYPE html>
<html>
<head>
  <style>
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    th { background-color: #f2f2f2; }
  </style>
</head>
<body>
  <table>
    <tr>
${s}
    </tr>
${l}
  </table>
</body>
</html>`},E=e=>{if(e.length===0)return"";const o="generated_data",s=Object.keys(e[0]),l=`CREATE TABLE ${o} (
  ${s.map(r=>`${r} ${typeof e[0][r]=="number"?"INTEGER":"VARCHAR(255)"}`).join(`,
  `)}
);

`,a=e.map(r=>{const p=Object.values(r).map(j=>typeof j=="string"?`'${j.replace(/'/g,"''")}'`:j).join(", ");return`INSERT INTO ${o} (${s.join(", ")}) VALUES (${p});`}).join(`
`);return l+a},M=e=>G(e,g),P=e=>`const data = ${JSON.stringify(e,null,2)};`,J=async()=>{const e=await L();switch(d){case"JSON":u(JSON.stringify(e,null,2));break;case"CSV":u(V(e));break;case"XML":u(O(e));break;case"HTML":u(R(e));break;case"SQL":u(E(e));break;case"Python":u(M(e));break;case"JavaScript":u(P(e));break}},D=()=>{m&&A(m).then(e=>{e&&(C(!0),setTimeout(()=>C(!1),2e3))})},F=()=>{if(!m)return;const o={JSON:".json",CSV:".csv",XML:".xml",HTML:".html",SQL:".sql",Python:".py",JavaScript:".js"}[d],l={JSON:"application/json",CSV:"text/csv",XML:"application/xml",HTML:"text/html",SQL:"text/plain",Python:"text/x-python",JavaScript:"application/javascript"}[d],a=new Blob([m],{type:l}),r=URL.createObjectURL(a),p=document.createElement("a");p.href=r,p.download=`test_data${o}`,p.click(),URL.revokeObjectURL(r)};return n.jsxs(H,{title:"Test Data Generator",description:"Define your data structure, and generate realistic test data as JSON, CSV, XML, HTML, SQL, Python or JavaScript.",children:[n.jsxs("div",{className:"bg-slate-900/50 p-4 rounded-lg border border-slate-700 mb-6",children:[n.jsx("h3",{className:"font-semibold text-lg text-white mb-4",children:"Configuration"}),n.jsxs("div",{className:"flex flex-wrap items-center gap-6",children:[n.jsxs("div",{children:[n.jsx("label",{className:"block text-sm font-medium text-slate-400 mb-1",children:"Number of Rows"}),n.jsx("input",{type:"number",value:c,onChange:e=>b(Number.parseInt(e.target.value,10)||0),min:"1",max:"1000",className:"w-32 bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white"})]}),n.jsxs("div",{children:[n.jsx("label",{className:"block text-sm font-medium text-slate-400 mb-1",children:"Output Format"}),n.jsxs("select",{value:d,onChange:e=>y(e.target.value),className:"w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white",children:[n.jsx("option",{value:"JSON",children:"JSON"}),n.jsx("option",{value:"CSV",children:"CSV"}),n.jsx("option",{value:"XML",children:"XML"}),n.jsx("option",{value:"HTML",children:"HTML"}),n.jsx("option",{value:"SQL",children:"SQL"}),n.jsx("option",{value:"Python",children:"Python"}),n.jsx("option",{value:"JavaScript",children:"JavaScript"})]})]}),d==="Python"&&n.jsxs("div",{children:[n.jsx("label",{className:"block text-sm font-medium text-slate-400 mb-1",children:"Python structure"}),n.jsx("select",{"aria-label":"Python structure",value:g,onChange:e=>w(e.target.value),className:"w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white",children:Object.keys(v).map(e=>n.jsx("option",{value:e,children:v[e]},e))})]})]})]}),n.jsxs("div",{className:"space-y-3 mb-6",children:[n.jsx("h3",{className:"font-semibold text-lg text-white",children:"Column Definitions"}),t.map((e,o)=>n.jsxs("div",{className:"flex flex-wrap items-center gap-3 bg-slate-800/60 p-3 rounded-md border border-slate-700",children:[n.jsx("input",{type:"text",value:e.name,onChange:s=>S(e.id,"name",s.target.value),placeholder:"Column Name",className:"flex-grow bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white"}),n.jsx("select",{value:e.type,onChange:s=>S(e.id,"type",s.target.value),className:"flex-grow bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white",children:W.map(s=>n.jsx("option",{value:s,children:s},s))}),n.jsx("button",{onClick:()=>$(e.id),className:"bg-red-600 hover:bg-red-500 text-white font-bold py-1.5 px-3 rounded-md text-sm",children:"Remove"})]},e.id)),n.jsx("button",{onClick:k,className:"bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200",children:"Add Column"})]}),n.jsxs("div",{className:"mt-6 flex flex-wrap items-center gap-4",children:[n.jsx("button",{onClick:J,className:"bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200",children:"Generate Data"}),m&&n.jsx(n.Fragment,{children:n.jsx("button",{onClick:F,className:"bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200",children:"Download"})})]}),n.jsxs("div",{className:"relative mt-4",children:[n.jsx("textarea",{value:m,readOnly:!0,className:"w-full h-80 bg-slate-900 border border-slate-700 rounded-md p-3 text-sm font-mono",placeholder:"-- Generated data will appear here --"}),m&&n.jsx("button",{onClick:D,className:"absolute top-2 right-2 bg-slate-700 hover:bg-slate-600 text-slate-300 p-2 rounded-md transition-colors duration-200 z-10",title:"Copy to clipboard",children:T?n.jsx(I,{}):n.jsx(_,{})})]})]})};export{Z as default};
