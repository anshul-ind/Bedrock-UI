import './Component.css';

const markup = "<div class=\"s\"><h1>Keeping every<br><em>passing moment</em></h1><p>A looping record of small scenes.</p><button>View gallery</button><div class=\"tr\"><i style=\"height:14vh;--h:0\"></i><i style=\"height:20vh;--h:44\"></i><i style=\"height:28vh;--h:88\"></i><i style=\"height:34vh;--h:132\"></i><i style=\"height:38vh;--h:176\"></i><i style=\"height:30vh;--h:220\"></i><i style=\"height:24vh;--h:264\"></i><i style=\"height:18vh;--h:308\"></i><i style=\"height:14vh;--h:0\"></i><i style=\"height:20vh;--h:44\"></i><i style=\"height:28vh;--h:88\"></i><i style=\"height:34vh;--h:132\"></i><i style=\"height:38vh;--h:176\"></i><i style=\"height:30vh;--h:220\"></i><i style=\"height:24vh;--h:264\"></i><i style=\"height:18vh;--h:308\"></i></div></div>";

// Static trusted markup. Do not pass user input into it.
export default function Component() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
