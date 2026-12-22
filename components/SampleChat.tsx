import { ChoiceAnnounce } from "./ChoiceAnnounce";

const SAMPLES = [
  {
    id: "sample-email",
    ask: "Is this email a scam?",
    reply: "Look at the sender's address, not just the display name. Don't follow a link that asks you to sign in or pay. If it claims to be your bank, open the bank's app or site yourself. Never send a password or a login code to someone who contacted you first.",
  },
  {
    id: "sample-router",
    ask: "How do I lock down my router?",
    reply: "Change the default password, turn on automatic updates, and use WPA2 or WPA3. Put guests on their own network so they aren't sitting next to your computers. Write the new password somewhere you control.",
  },
  {
    id: "sample-account",
    ask: "Someone got into my account",
    reply: "If money moved, call your bank first. Then, from a device you trust, change the password, turn on two-step sign-in, and sign out other sessions if the account lets you. Don't delete the odd messages yet. They help show what happened.",
  },
];

const ANNOUNCEMENTS = Object.fromEntries(
  SAMPLES.map((sample) => [sample.id, `Showing the sample for: ${sample.ask}`]),
);

export function SampleChat() {
  return (
    <div className="chat" id="sample">
      <p className="chat-note">Sample only. Dorothy is in development and this is not a live chat.</p>
      <ChoiceAnnounce rootId="sample" name="sample" labels={ANNOUNCEMENTS} />
      <div className="picker-options" role="radiogroup" aria-label="Sample questions">
        {SAMPLES.map((sample, index) => (
          <label className="choice" key={sample.id}>
            <input type="radio" name="sample" id={sample.id} defaultChecked={index === 0} />
            {sample.ask}
          </label>
        ))}
      </div>
      <div className="chat-log">
        {SAMPLES.map((sample) => (
          <div className={`chat-thread thread-${sample.id}`} key={sample.id}>
            <p className="bubble you">{sample.ask}</p>
            <p className="bubble dorothy">
              <span className="who">Sample reply</span>
              {sample.reply}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
