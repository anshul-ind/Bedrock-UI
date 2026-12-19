import './Component.css';
const html="<main class=\"s\"><div class=\"c\"><h2>Make every customer<br>conversation count.</h2><div class=\"r\"><button>Request a demo</button><button class=\"g\">See how it works</button></div></div></main>";
export default function Component(){return <div dangerouslySetInnerHTML={{__html:html}}/>;}
