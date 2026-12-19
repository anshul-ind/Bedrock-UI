import './Component.css';

const markup = "<div class=\"s\"><nav><b>Easel Row</b><span>Work&emsp;Studio&emsp;Contact</span></nav><h1>A place to hang your<br>best work.</h1><div class=\"row\"><i style=\"--i:0;--h:0\"></i><i style=\"--i:1;--h:51\"></i><i style=\"--i:2;--h:102\"></i><i style=\"--i:3;--h:153\"></i><i style=\"--i:4;--h:204\"></i><i style=\"--i:5;--h:255\"></i><i style=\"--i:6;--h:306\"></i></div><p>Artists show their pieces. Buyers find the ones that speak to them.</p><button>Join as an artist</button></div>";

// Static trusted markup. Do not pass user input into it.
export default function Component() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
