import './Component.css';
const html="<main class=\"s\"><div class=\"w\">relay</div><div class=\"r f\"><span>© 2026 Relay</span><span>Company<br>About</span><span>Product<br>Docs</span><span>Resources<br>Blog</span></div></main>";
export default function Component(){return <div dangerouslySetInnerHTML={{__html:html}}/>;}
