import './Component.css';

const markup = "<div class=\"s\"><div class=\"big\">BRASA&nbsp;BRASA&nbsp;BRASA&nbsp;BRASA&nbsp;BRASA&nbsp;BRASA&nbsp;</div><div class=\"box\"><i></i><b>BRASA</b></div></div>";

// Static trusted markup. Do not pass user input into it.
export default function Component() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
