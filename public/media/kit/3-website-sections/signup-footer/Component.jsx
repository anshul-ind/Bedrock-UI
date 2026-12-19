import './Component.css';
const html="<main class=\"s\"><div class=\"w\">Loomen</div><div class=\"panel\"><div><h3>Don’t miss out</h3><input placeholder=\"Enter your email\"> <button>→</button></div><span>Product<br>Web app<br>Pricing</span><span>Company<br>About<br>Careers</span><span>Community<br>Discord<br>LinkedIn</span></div></main>";
export default function Component(){return <div dangerouslySetInnerHTML={{__html:html}}/>;}
