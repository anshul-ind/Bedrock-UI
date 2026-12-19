import './Component.css';
const html="<main class=\"s\"><nav><b>TALLY</b><span>Product&emsp;Pricing&emsp;Docs</span><button>Contact sales</button></nav><h1>The data platform<br>for modern finance</h1><div class=\"st\"><div class=\"coin\"></div><div class=\"abs card l\">Transaction ID<br>03331987635</div><div class=\"abs card rt\">Corner Café<br><b>−$10.38</b></div></div><p>Messy transaction data in, clean verified records out.</p><button>Contact sales</button></main>";
export default function Component(){return <div dangerouslySetInnerHTML={{__html:html}}/>;}
