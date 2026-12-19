import './Component.css';
const html="<main class=\"s\"><div class=\"r lg\"><svg viewBox=\"-50 -50 100 100\" fill=\"currentColor\"><g fill=\"none\" stroke=\"#c77dff\" stroke-width=\"7\"><ellipse cy=\"-28\" rx=\"24\" ry=\"9\"/><ellipse cy=\"28\" rx=\"24\" ry=\"9\"/><path d=\"M-24-28v56M24-28v56\"/></g></svg><h2>PortPipe</h2></div></main>";
export default function Component(){return <div dangerouslySetInnerHTML={{__html:html}}/>;}
