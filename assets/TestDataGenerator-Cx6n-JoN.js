import{r as h,j as a,C as I,a as V,_}from"./index-DKriqRW3.js";import{c as U}from"./clipboard-4AVuv3jI.js";import{T as H}from"./ToolCard-Cl5FlwOK.js";import{b as X}from"./csv-BlmvqBbq.js";const S=t=>"'"+t.replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t")+"'",x=(t,i=0)=>{const c="    ".repeat(i+1),b="    ".repeat(i);if(t==null)return"None";if(typeof t=="boolean")return t?"True":"False";if(typeof t=="number")return Number.isNaN(t)?'float("nan")':Number.isFinite(t)?String(t):t>0?'float("inf")':'float("-inf")';if(typeof t=="string")return S(t);if(Array.isArray(t))return t.length===0?"[]":`[
`+t.map(d=>c+x(d,i+1)).join(`,
`)+`
`+b+"]";if(typeof t=="object"){const d=Object.entries(t);return d.length===0?"{}":`{
`+d.map(([N,g])=>`${c}${S(N)}: ${x(g,i+1)}`).join(`,
`)+`
`+b+"}"}return S(String(t))},w={list:"List  [ ... ]",tuple:"Tuple  ( ... )",dict:"Dict  { 1: ..., 2: ... }",set:"Set  { (...), ... }"},G=t=>{if(t.length===0)return"()";const i=t.map(c=>x(c)).join(", ");return t.length===1?`(${i},)`:`(${i})`},Q=(t,i)=>{switch(i){case"list":return`data = ${x(t)}`;case"tuple":return t.length===0?"data = ()":`data = (
${t.map(c=>`    ${x(c,1)},`).join(`
`)}
)`;case"dict":return t.length===0?"data = {}":`data = {
${t.map((c,b)=>`    ${b+1}: ${x(c,1)},`).join(`
`)}
}`;case"set":return t.length===0?"data = set()":`data = {
${t.map(c=>`    ${G(Object.values(c))},`).join(`
`)}
}`}},q={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},f=t=>String(t??"").replace(/[&<>"']/g,i=>q[i]),W=t=>t.split(",").map(i=>i.trim()).filter(i=>i!==""),j=t=>Array.isArray(t)?t.join(", "):String(t??""),B=[{id:1,name:"id",type:"RowNumber"},{id:2,name:"name",type:"FullName"},{id:3,name:"email",type:"Email"}],Y=["RowNumber","UUID","FullName","FirstName","LastName","Email","PhoneNumber","City","Country","RandomNumber","RandomWords","PickFromList"],z={PickFromList:"Pick from list"},ae=()=>{const[t,i]=h.useState(B),[c,b]=h.useState(10),[d,N]=h.useState("JSON"),[g,k]=h.useState("list"),[p,u]=h.useState(""),[T,v]=h.useState(!1),L=()=>{var o;const e=(((o=t[t.length-1])==null?void 0:o.id)||0)+1;i([...t,{id:e,name:`column${e}`,type:"RandomWords"}])},$=e=>{i(t.filter(o=>o.id!==e))},C=(e,o,r)=>{i(t.map(l=>l.id===e?{...l,[o]:r}:l))},O=async()=>{const{faker:e}=await _(async()=>{const{faker:l}=await import("./index-scQ6lXBA.js");return{faker:l}},[]),o=[],r=Math.min(1e3,Math.max(1,c||1));for(let l=1;l<=r;l++){const s={};for(const n of t)switch(n.type){case"RowNumber":s[n.name]=l;break;case"UUID":s[n.name]=e.string.uuid();break;case"FullName":s[n.name]=e.person.fullName();break;case"FirstName":s[n.name]=e.person.firstName();break;case"LastName":s[n.name]=e.person.lastName();break;case"Email":s[n.name]=e.internet.email();break;case"PhoneNumber":s[n.name]=e.phone.number();break;case"City":s[n.name]=e.location.city();break;case"Country":s[n.name]=e.location.country();break;case"RandomNumber":s[n.name]=e.number.int({min:1,max:1e3});break;case"RandomWords":s[n.name]=e.lorem.words(3);break;case"PickFromList":{const m=W(n.choices??"");s[n.name]=m.length>1?m:m[0]??"";break}}o.push(s)}return o},P=e=>`<?xml version="1.0" encoding="UTF-8"?>
<data>
${e.map(r=>`  <row>
${Object.entries(r).map(([s,n])=>`    <${f(s)}>${f(j(n))}</${f(s)}>`).join(`
`)}
  </row>`).join(`
`)}
</data>`,E=e=>{const o=Object.keys(e[0]||{}),r=o.map(s=>`    <th>${f(s)}</th>`).join(`
`),l=e.map(s=>`  <tr>
${o.map(m=>`    <td>${f(j(s[m]))}</td>`).join(`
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
${r}
    </tr>
${l}
  </table>
</body>
</html>`},R=e=>{if(e.length===0)return"";const o="generated_data",r=Object.keys(e[0]),l=`CREATE TABLE ${o} (
  ${r.map(n=>`${n} ${typeof e[0][n]=="number"?"INTEGER":"VARCHAR(255)"}`).join(`,
  `)}
);

`,s=e.map(n=>{const m=Object.values(n).map(y=>typeof y=="string"||Array.isArray(y)?`'${j(y).replace(/'/g,"''")}'`:y).join(", ");return`INSERT INTO ${o} (${r.join(", ")}) VALUES (${m});`}).join(`
`);return l+s},M=e=>Q(e,g),F=e=>`const data = ${JSON.stringify(e,null,2)};`,J=async()=>{const e=await O();switch(d){case"JSON":u(JSON.stringify(e,null,2));break;case"CSV":u(X(e.map(o=>Object.fromEntries(Object.entries(o).map(([r,l])=>[r,j(l)])))));break;case"XML":u(P(e));break;case"HTML":u(E(e));break;case"SQL":u(R(e));break;case"Python":u(M(e));break;case"JavaScript":u(F(e));break}},A=()=>{p&&U(p).then(e=>{e&&(v(!0),setTimeout(()=>v(!1),2e3))})},D=()=>{if(!p)return;const o={JSON:".json",CSV:".csv",XML:".xml",HTML:".html",SQL:".sql",Python:".py",JavaScript:".js"}[d],l={JSON:"application/json",CSV:"text/csv",XML:"application/xml",HTML:"text/html",SQL:"text/plain",Python:"text/x-python",JavaScript:"application/javascript"}[d],s=new Blob([p],{type:l}),n=URL.createObjectURL(s),m=document.createElement("a");m.href=n,m.download=`test_data${o}`,m.click(),URL.revokeObjectURL(n)};return a.jsxs(H,{title:"Test Data Generator",description:"Define your data structure, and generate realistic test data as JSON, CSV, XML, HTML, SQL, Python or JavaScript.",children:[a.jsxs("div",{className:"bg-slate-900/50 p-4 rounded-lg border border-slate-700 mb-6",children:[a.jsx("h3",{className:"font-semibold text-lg text-white mb-4",children:"Configuration"}),a.jsxs("div",{className:"flex flex-wrap items-center gap-6",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-slate-400 mb-1",children:"Number of Rows"}),a.jsx("input",{type:"number",value:c,onChange:e=>b(Number.parseInt(e.target.value,10)||0),min:"1",max:"1000",className:"w-32 bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-slate-400 mb-1",children:"Output Format"}),a.jsxs("select",{value:d,onChange:e=>N(e.target.value),className:"w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white",children:[a.jsx("option",{value:"JSON",children:"JSON"}),a.jsx("option",{value:"CSV",children:"CSV"}),a.jsx("option",{value:"XML",children:"XML"}),a.jsx("option",{value:"HTML",children:"HTML"}),a.jsx("option",{value:"SQL",children:"SQL"}),a.jsx("option",{value:"Python",children:"Python"}),a.jsx("option",{value:"JavaScript",children:"JavaScript"})]})]}),d==="Python"&&a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-slate-400 mb-1",children:"Python structure"}),a.jsx("select",{"aria-label":"Python structure",value:g,onChange:e=>k(e.target.value),className:"w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white",children:Object.keys(w).map(e=>a.jsx("option",{value:e,children:w[e]},e))})]})]})]}),a.jsxs("div",{className:"space-y-3 mb-6",children:[a.jsx("h3",{className:"font-semibold text-lg text-white",children:"Column Definitions"}),t.map((e,o)=>a.jsxs("div",{className:"flex flex-wrap items-center gap-3 bg-slate-800/60 p-3 rounded-md border border-slate-700",children:[a.jsx("input",{type:"text",value:e.name,onChange:r=>C(e.id,"name",r.target.value),placeholder:"Column Name",className:"flex-grow bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white"}),a.jsx("select",{"aria-label":`Type for ${e.name}`,value:e.type,onChange:r=>C(e.id,"type",r.target.value),className:"flex-grow bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white",children:Y.map(r=>a.jsx("option",{value:r,children:z[r]??r},r))}),e.type==="PickFromList"&&a.jsxs("div",{className:"w-full",children:[a.jsx("label",{className:"block text-sm font-medium text-slate-400 mb-1",children:"Values (comma separated)"}),a.jsx("input",{type:"text","aria-label":`Values for ${e.name}`,value:e.choices??"",onChange:r=>C(e.id,"choices",r.target.value),placeholder:"active, inactive, pending",className:"w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-white"})]}),a.jsx("button",{onClick:()=>$(e.id),className:"bg-red-600 hover:bg-red-500 text-white font-bold py-1.5 px-3 rounded-md text-sm",children:"Remove"})]},e.id)),a.jsx("button",{onClick:L,className:"bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200",children:"Add Column"})]}),a.jsxs("div",{className:"mt-6 flex flex-wrap items-center gap-4",children:[a.jsx("button",{onClick:J,className:"bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200",children:"Generate Data"}),p&&a.jsx(a.Fragment,{children:a.jsx("button",{onClick:D,className:"bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200",children:"Download"})})]}),a.jsxs("div",{className:"relative mt-4",children:[a.jsx("textarea",{value:p,readOnly:!0,className:"w-full h-80 bg-slate-900 border border-slate-700 rounded-md p-3 text-sm font-mono",placeholder:"-- Generated data will appear here --"}),p&&a.jsx("button",{onClick:A,className:"absolute top-2 right-2 bg-slate-700 hover:bg-slate-600 text-slate-300 p-2 rounded-md transition-colors duration-200 z-10",title:"Copy to clipboard",children:T?a.jsx(I,{}):a.jsx(V,{})})]})]})};export{ae as default};
