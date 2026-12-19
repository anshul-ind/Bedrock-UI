import './Component.css';
const html="<main class=\"s\"><b>Join the community</b><h2>Let’s connect</h2><div class=\"r t\"><i style=\"--h:10;height:18vw\"></i><i style=\"--h:70;height:16vw\"></i><i style=\"--h:130;height:15vw\"></i><i style=\"--h:190;height:16vw\"></i><i style=\"--h:250;height:18vw\"></i></div><div class=\"r\"><input placeholder=\"Email\"><button>Submit</button></div></main>";
export default function Component(){return <div dangerouslySetInnerHTML={{__html:html}}/>;}
