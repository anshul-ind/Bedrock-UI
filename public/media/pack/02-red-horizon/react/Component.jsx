import './Component.css';

const markup = "<div class=\"s\"><svg class=\"art\" viewBox=\"0 0 160 90\" preserveAspectRatio=\"xMidYMid slice\"><path class=\"w\" d=\"M-20 40Q20 25 50 38T110 35T190 30V55H-20Z\" fill=\"#E8413A\"/><rect y=\"50\" width=\"160\" height=\"14\" fill=\"#FFF1D6\"/><rect y=\"64\" width=\"160\" height=\"26\" fill=\"#0b2230\"/><g class=\"t\"><path d=\"M86 56V46\" stroke=\"#14262e\" stroke-width=\"1.5\"/><circle cx=\"86\" cy=\"42\" r=\"8\" fill=\"#2c4650\"/></g><path d=\"M42 57v-5\" stroke=\"#14262e\" stroke-width=\"1.6\"/><ellipse cx=\"86\" cy=\"70\" rx=\"8\" ry=\"5\" fill=\"#000\" opacity=\".4\"/></svg><h1>Stand still a while</h1></div>";

// Static trusted markup. Do not pass user input into it.
export default function Component() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
