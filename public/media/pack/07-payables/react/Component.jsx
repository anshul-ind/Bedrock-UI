import './Component.css';

const markup = "<div class=\"s\"><div class=\"note\">All paid.<br>Thanks!</div><h1>Start your accounts<br>payable today</h1><p>Approve and pay invoices from one place.</p><button>See a demo</button><div class=\"chips\"><div style=\"--i:0\">Invoice approved</div><div style=\"--i:1\">Payment sent</div><div style=\"--i:2\">PAID</div><div style=\"--i:3\">Receipt filed</div></div></div>";

// Static trusted markup. Do not pass user input into it.
export default function Component() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
