import './Component.css';
const html="<main class=\"s\"><div class=\"box\"><div class=\"w\"><span>Ask me anything…</span><span>Listening…</span><span>Thinking…</span></div><div class=\"r\"><b>＋</b><b style=\"margin-left:auto\">◉</b><b>✕</b></div><div class=\"dots\"></div></div></main>";
export default function Component(){return <div dangerouslySetInnerHTML={{__html:html}}/>;}
