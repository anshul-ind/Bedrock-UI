import './Component.css';

const markup = "<div class=\"s\"><svg class=\"art\" viewBox=\"0 0 160 90\" preserveAspectRatio=\"xMidYMid slice\"><g class=\"man\"><path d=\"M22 48h20l18 6 8 22h-7l-7-16-18 1-3 18h-6l3-23z\" fill=\"#111\"/><path d=\"M15 36h20l5 16H20z\" fill=\"#222\"/><path class=\"bk\" d=\"M24 24l13 4 13-5-3 17-10 3-12-3z\" fill=\"#E24B38\"/></g><text class=\"x\" x=\"55\" y=\"24\" font-size=\"22\" fill=\"#E24B38\">*</text></svg><div class=\"t\"><span>THE</span><span>SECOND</span><span>CHOICE</span></div></div>";

// Static trusted markup. Do not pass user input into it.
export default function Component() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
