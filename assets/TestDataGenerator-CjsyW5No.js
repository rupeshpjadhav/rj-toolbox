import{r as h,j as a,C as I,a as V,_}from"./index-UtU1WgP8.js";import{c as U}from"./clipboard-4AVuv3jI.js";import{T as A}from"./ToolCard-BBoYrNxz.js";import{b as H}from"./csv-BlmvqBbq.js";const C=t=>"'"+t.replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")+"'",x=(t,o=0)=>{const c="    ".repeat(o+1),b="    ".repeat(o);if(t==null)return"None";if(typeof t=="boolean")return t?"True":"False";if(typeof t=="number")return Number.isNaN(t)?'float("nan")':Number.isFinite(t)?String(t):t>0?'float("inf")':'float("-inf")';if(typeof t=="string")return C(t);if(Array.isArray(t))return t.length===0?"[]":`[
`+t.map(m=>c+x(m,o+1)).join(`,
`)+`
`+b+"]";if(typeof t=="object"){const m=Object.entries(t);return m.length===0?"{}":`{
`+m.map(([y,g])=>`${c}${C(y)}: ${x(g,o+1)}`).join(`,
`)+`
`+b+"}"}return C(String(t))},S={list:"List  [ ... ]",tuple:"Tuple  ( ... )",dict:"Dict  { 1: ..., 2: ... }",set:"Set  { (...), ... }"},X=t=>{if(t.length===0)return"()";const o=t.map(c=>x(c)).join(", ");return t.length===1?`(${o},)`:`(${o})`},G=(t,o)=>{switch(o){case"list":return`data = ${x(t)}`;case"tuple":return t.length===0?"data = ()":`data = (
${t.map(c=>`    ${x(c,1)},`).join(`
`)}
)`;case"dict":return t.length===0?"data = {}":`data = {
${t.map((c,b)=>`    ${b+1}: ${x(c,1)},`).join(`
`)}
}`;case"set":return t.length===0?"data = set()":`data = {
${t.map(c=>`    ${X(Object.values(c))},`).join(`
`)}
}`}},Q={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},f=t=>String(t??"").replace(/[&<>"']/g,o=>Q[o]),q=t=>t.split(",").map(o=>o.trim()).filter(o=>o!==""),W=[{id:1,name:"id",type:"RowNumber"},{id:2,name:"name",type:"FullName"},{id:3,name:"email",type:"Email"}],B=["RowNumber","UUID","FullName","FirstName","LastName","Email","PhoneNumber","City","Country","RandomNumber","RandomWords","PickFromList"],Y={PickFromList:"Pick from list"},te=()=>{const[t,o]=h.useState(W),[c,b]=h.useState(10),[m,y]=h.useState("JSON"),[g,w]=h.useState("list"),[p,u]=h.useState(""),[k,v]=h.useState(!1),T=()=>{var l;const e=(((l=t[t.length-1])==null?void 0:l.id)||0)+1;o([...t,{id:e,name:`column${e}`,type:"RandomWords"}])},L=e=>{o(t.filter(l=>l.id!==e))},j=(e,l,s)=>{o(t.map(i=>i.id===e?{...i,[l]:s}:i))},$=async()=>{const{faker:e}=await _(async()=>{const{faker:i}=await import("./index-scQ6lXBA.js");return{faker:i}},[]),l=[],s=Math.min(1e3,Math.max(1,c||1));for(let i=1;i<=s;i++){const r={};for(const n of t)switch(n.type){case"RowNumber":r[n.name]=i;break;case"UUID":r[n.name]=e.string.uuid();break;case"FullName":r[n.name]=e.person.fullName();break;case"FirstName":r[n.name]=e.person.firstName();break;case"LastName":r[n.name]=e.person.lastName();break;case"Email":r[n.name]=e.internet.email();break;case"PhoneNumber":r[n.name]=e.phone.number();break;case"City":r[n.name]=e.location.city();break;case"Country":r[n.name]=e.location.country();break;case"RandomNumber":r[n.name]=e.number.int({min:1,max:1e3});break;case"RandomWords":r[n.name]=e.lorem.words(3);break;case"PickFromList":{const d=q(n.choices??"");r[n.name]=d.length>0?e.helpers.arrayElement(d):"";break}}l.push(r)}return l},O=e=>`<?xml version="1.0" encoding="UTF-8"?>
<data>
${e.map(s=>`  <row>
${Object.entries(s).map(([r,n])=>`    <${f(r)}>${f(n)}</${f(r)}>`).join(`
`)}
  </row>`).join(`
`)}
</data>`,P=e=>{const l=Object.keys(e[0]||{}),s=l.map(r=>`    <th>${f(r)}</th>`).join(`
`),i=e.map(r=>`  <tr>
${l.map(d=>`    <td>${f(r[d])}</td>`).join(`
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
${i}
  </table>
</body>
</html>`},E=e=>{if(e.length===0)return"";const l="generated_data",s=Object.keys(e[0]),i=`CREATE TABLE ${l} (
  ${s.map(n=>`${n} ${typeof e[0][n]=="number"?"INTEGER":"VARCHAR(255)"}`).join(`,
  `)}
);

`,r=e.map(n=>{const d=Object.values(n).map(N=>typeof N=="string"?`'${N.replace(/'/g,"''")}'`:N).join(", ");return`INSERT INTO ${l} (${s.join(", ")}) VALUES (${d});`}).join(`
`);return i+r},R=e=>G(e,g),M=e=>`const data = ${JSON.stringify(e,null,2)};`,F=async()=>{const e=await $();switch(m){case"JSON":u(JSON.stringify(e,null,2));break;case"CSV":u(H(e));break;case"XML":u(O(e));break;case"HTML":u(P(e));break;case"SQL":u(E(e));break;case"Python":u(R(e));break;case"JavaScript":u(M(e));break}},J=()=>{p&&U(p).then(e=>{e&&(v(!0),setTimeout(()=>v(!1),2e3))})},D=()=>{if(!p)return;const l={JSON:".json",CSV:".csv",XML:".xml",HTML:".html",SQL:".sql",Python:".py",JavaScript:".js"}[m],i={JSON:"application/json",CSV:"text/csv",XML:"application/xml",HTML:"text/html",SQL:"text/plain",Python:"text/x-python",JavaScript:"application/javascript"}[m],r=new Blob([p],{type:i}),n=URL.createObjectURL(r),d=document.createElement("a");d.href=n,d.download=`test_data${l}`,d.click(),URL.revokeObjectURL(n)};return a.jsxs(A,{title:"Test Data Generator",description:"Define your data structure, and generate realistic test data as JSON, CSV, XML, HTML, SQL, Python or JavaScript.",children:[a.jsxs("div",{className:"bg-slate-900/50 p-4 rounded-lg border border-slate-700 mb-6",children:[a.jsx("h3",{className:"font-semibold text-lg text-white mb-4",children:"Configuration"}),a.jsxs("div",{className:"flex flex-wrap items-center gap-6",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-slate-400 mb-1",children:"Number of Rows"}),a.jsx("input",{type:"number",value:c,onChange:e=>b(Number.parseInt(e.target.value,10)||0),min:"1",max:"1000",className:"w-32 bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-slate-400 mb-1",children:"Output Format"}),a.jsxs("select",{value:m,onChange:e=>y(e.target.value),className:"w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white",children:[a.jsx("option",{value:"JSON",children:"JSON"}),a.jsx("option",{value:"CSV",children:"CSV"}),a.jsx("option",{value:"XML",children:"XML"}),a.jsx("option",{value:"HTML",children:"HTML"}),a.jsx("option",{value:"SQL",children:"SQL"}),a.jsx("option",{value:"Python",children:"Python"}),a.jsx("option",{value:"JavaScript",children:"JavaScript"})]})]}),m==="Python"&&a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-slate-400 mb-1",children:"Python structure"}),a.jsx("select",{"aria-label":"Python structure",value:g,onChange:e=>w(e.target.value),className:"w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white",children:Object.keys(S).map(e=>a.jsx("option",{value:e,children:S[e]},e))})]})]})]}),a.jsxs("div",{className:"space-y-3 mb-6",children:[a.jsx("h3",{className:"font-semibold text-lg text-white",children:"Column Definitions"}),t.map((e,l)=>a.jsxs("div",{className:"flex flex-wrap items-center gap-3 bg-slate-800/60 p-3 rounded-md border border-slate-700",children:[a.jsx("input",{type:"text",value:e.name,onChange:s=>j(e.id,"name",s.target.value),placeholder:"Column Name",className:"flex-grow bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white"}),a.jsx("select",{"aria-label":`Type for ${e.name}`,value:e.type,onChange:s=>j(e.id,"type",s.target.value),className:"flex-grow bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white",children:B.map(s=>a.jsx("option",{value:s,children:Y[s]??s},s))}),e.type==="PickFromList"&&a.jsxs("div",{className:"w-full",children:[a.jsx("label",{className:"block text-sm font-medium text-slate-400 mb-1",children:"Values (comma separated)"}),a.jsx("input",{type:"text","aria-label":`Values for ${e.name}`,value:e.choices??"",onChange:s=>j(e.id,"choices",s.target.value),placeholder:"active, inactive, pending",className:"w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white"})]}),a.jsx("button",{onClick:()=>L(e.id),className:"bg-red-600 hover:bg-red-500 text-white font-bold py-1.5 px-3 rounded-md text-sm",children:"Remove"})]},e.id)),a.jsx("button",{onClick:T,className:"bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200",children:"Add Column"})]}),a.jsxs("div",{className:"mt-6 flex flex-wrap items-center gap-4",children:[a.jsx("button",{onClick:F,className:"bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200",children:"Generate Data"}),p&&a.jsx(a.Fragment,{children:a.jsx("button",{onClick:D,className:"bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200",children:"Download"})})]}),a.jsxs("div",{className:"relative mt-4",children:[a.jsx("textarea",{value:p,readOnly:!0,className:"w-full h-80 bg-slate-900 border border-slate-700 rounded-md p-3 text-sm font-mono",placeholder:"-- Generated data will appear here --"}),p&&a.jsx("button",{onClick:J,className:"absolute top-2 right-2 bg-slate-700 hover:bg-slate-600 text-slate-300 p-2 rounded-md transition-colors duration-200 z-10",title:"Copy to clipboard",children:k?a.jsx(I,{}):a.jsx(V,{})})]})]})};export{te as default};
