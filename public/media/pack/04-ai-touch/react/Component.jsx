import './Component.css';

const markup = "<div class=\"s\"><nav><b>lumora</b><span>Work&emsp;Studio&emsp;Contact</span></nav><h1>Where instinct meets<br>the machine</h1><p>Human judgment and precise software, working as one.</p><button>See it in action</button><svg class=\"art\" viewBox=\"0 0 160 90\" preserveAspectRatio=\"xMidYMid slice\"><defs><pattern id=\"d\" width=\"3\" height=\"3\" patternUnits=\"userSpaceOnUse\"><circle cx=\"1.5\" cy=\"1.5\" r=\"1.2\" fill=\"#fff\"/></pattern></defs><path class=\"hl\" d=\"M0 60L35 66L65 74L50 78L58 86L30 82L0 90Z\" fill=\"url(#d)\" opacity=\".7\"/><path class=\"hr\" d=\"M160 66L125 66L95 70L112 76L103 82L135 84L160 90Z\" fill=\"url(#d)\" opacity=\".6\"/><g class=\"star\" stroke=\"#A78BFA\" stroke-width=\"4\"><path d=\"M80 65v22M69 76h22M72 68l16 16M88 68L72 84\"/></g></svg></div>";

// Static trusted markup. Do not pass user input into it.
export default function Component() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
