import './Component.css';

const markup = "<div class=\"s\"><h2>You <mark style=\"--c:#FFD84D;--d:.6s\">choose</mark> your response, not the weather;<br>calm comes from <mark style=\"--c:#FF9F45;--d:1.5s\">meeting</mark> each day <mark style=\"--c:#4F8DF7;--d:2.4s\">openly.</mark></h2></div>";

// Static trusted markup. Do not pass user input into it.
export default function Component() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
