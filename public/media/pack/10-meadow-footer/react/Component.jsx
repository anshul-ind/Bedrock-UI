import './Component.css';

const markup = "<div class=\"s\"><footer><div><b>Fernly</b><br>Privacy by default.</div><div><b>Product</b><br>Features<br>Pricing<br>Roadmap</div><div><b>Company</b><br>About<br>Careers<br>Contact</div><div><b>Legal</b><br>Privacy<br>Terms<br>Security</div></footer><div class=\"w\">fernly</div><svg class=\"art\" viewBox=\"0 0 160 90\" preserveAspectRatio=\"xMidYMid slice\"><path d=\"M0 68Q40 48 85 67T160 62V90H0Z\" fill=\"#3F8F2F\"/><path d=\"M0 80Q70 62 160 84V90H0Z\" fill=\"#63ad35\"/></svg></div>";

// Static trusted markup. Do not pass user input into it.
export default function Component() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
