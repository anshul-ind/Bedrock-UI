import './Component.css';
const html="<main class=\"s\"><div class=\"r lg\"><svg viewBox=\"-50 -50 100 100\" fill=\"currentColor\"><path d=\"M-40 -32h80l-10 12h-70z\"/><path d=\"M-40 -6h80l-10 12h-70z\"/><path d=\"M-40 20h80l-10 12h-70z\"/></svg><h2>Strata</h2></div></main>";
export default function Component(){return <div dangerouslySetInnerHTML={{__html:html}}/>;}
