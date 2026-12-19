import './Component.css';

const markup = "<div class=\"s\"><nav><b>Studio Kite</b><span>Work&emsp;Studio&emsp;Contact</span></nav><p>We are good at making</p><h1>Ideas people get<br>through clear visuals.</h1><div class=\"k\"><i style=\"--i:0;--c:#fff;--t:#111\">Y</i><i style=\"--i:1;--c:#EE3124;--t:#111\">E</i><i style=\"--i:2;--c:#161616;--t:#fff\">S</i><i style=\"--i:3;--c:#fff;--t:#111\">♡</i></div></div>";

// Static trusted markup. Do not pass user input into it.
export default function Component() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
