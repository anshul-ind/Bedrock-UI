import './Component.css';
const html="<main class=\"s\"><div class=\"p\"><span style=\"--i:0;background:#eadffd;color:#4b23a0\">☺ To do</span><span style=\"--i:1;background:#dde8fd;color:#1e429f\">◔ In review</span><span style=\"--i:2;background:#fbdce6;color:#a11d55\">♥ Shipped</span><span style=\"--i:3;background:#fcedb8;color:#73560a\">❚❚ Paused</span></div></main>";
export default function Component(){return <div dangerouslySetInnerHTML={{__html:html}}/>;}
