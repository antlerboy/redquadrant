import Link from "next/link";
import type { Metadata } from "next";
import styles from "./feedback.module.css";

export const metadata: Metadata = {
  title: "Leadership 360° feedback for public services",
  description: "Find out how people respond to your leadership. Explore the questions, a private feedback conversation, and a six-week review with RedQuadrant.",
  alternates: { canonical: "/leadership-360/" },
};

const prompts = [
  ["Who gets to decide?", "Makes clear which decisions I can take without coming back for permission.", "Backs a decision within my authority when someone more senior questions it."],
  ["What happens to unwelcome news?", "Asks for a different reading of the situation before giving their own.", "Tells the person who raised a concern what happened to it."],
  ["Whose experience counts?", "Finds out who has most difficulty taking part in a decision.", "Explains how the experience of people using the service affected the choice."],
  ["What happens across a boundary?", "Checks what their request will cost another team in time or work.", "Brings the people experiencing a recurring problem into the decision about how to solve it."],
  ["What gives way under pressure?", "Names the work that can wait when a new priority arrives.", "Checks where the delay or risk went after a change."],
  ["When does the leader change their mind?", "Says what evidence would make them reconsider.", "Returns to an earlier decision to compare what happened with what they expected."],
] as const;

export default function LeadershipFeedback() {
  return <article className={`site-frame offer-page ${styles.page}`}>
    <p className="eyebrow">Leadership development</p>
    <h1>Leadership 360° feedback</h1>
    <p className="offer-lead">You say ‘Use your judgement’. Your team still copies you into every difficult email. What happened the last time somebody used theirs?</p>
    <p>We ask the people you work with what they see you do and what they do in response. A director who steps in to help can make a colleague’s day easier. The same intervention can teach an entire team to wait for the director. You need to hear both accounts to decide what to do next.</p>
    <section>
      <h2>Try the questions</h2>
      <p>Think of a particular piece of work from the last three months. Compare your experience with that of someone who reports to you, a peer, a manager, or a partner outside your organisation. Here are twelve examples we can adapt with you.</p>
      <div className={styles.questions}>{prompts.map(([area, first, second]) =>
        <details key={area}><summary>{area}</summary><ul><li>{first}</li><li>{second}</li></ul></details>
      )}</div>
      <p>For each behaviour, people indicate how often they saw it when the opportunity arose. They can say they had no opportunity to observe it. Then we ask ‘What did you do next? What would you like this person to keep doing, or try differently?’</p>
    </section>
    <section>
      <h2>How two apparently contradictory accounts can both be right</h2>
      <p>In this example, colleagues describe a head of service as someone who gives them room to act. Partner organisations say that even small changes need her approval. The head of service recognises the first account. She can’t think of a single change she has refused.</p>
      <p>The facilitator asks what happens when a partner rings her directly. She sorts it out. Her team then has to unwind whatever it had agreed with the partner. Calling the head has become the quickest way of getting a decision changed.</p>
      <p>She decides to ask callers who is already dealing with the request. Where it falls within a colleague’s authority, she brings the colleague into the conversation and backs their decision. She keeps a direct route for urgent concerns and complaints. At six weeks she asks both sides which cases still came back, which needed to, and whether anyone found it harder to raise a concern.</p>
    </section>
    <section>
      <h2>What you get</h2>
      <p><strong>Design and set-up.</strong> We agree the leadership work you want to improve, adapt the questions to your context, test the wording, and brief participants. We can run the survey or work with your existing provider.</p>
      <p><strong>A private report and conversation.</strong> You have time to read your report before a facilitated conversation. We look at where accounts differ, explore a strength worth keeping, and agree a change you can test with colleagues. We set aside time for preparation and a review six weeks later.</p>
      <p><strong>Learning for the organisation.</strong> If several people encounter the same difficulty, we agree what can safely be fed back to a sponsor. Sometimes a change to a meeting, a target, or an approval rule will help more than asking every manager to change individually.</p>
    </section>
    <section>
      <h2>Who sees what?</h2>
      <p>We agree the purpose, recipients, retention period, and limits to confidentiality before inviting feedback. We flag identifiable perspectives, such as a sole line manager, in advance. We withhold small groups and identifying comments where attribution is a risk. A participant decides what to share from their own development conversation. The sponsor receives only agreed, non-identifying themes.</p>
      <p>We use the questions for development. We don’t rank people or infer a personality type from their colleagues’ answers.</p>
    </section>
    <section>
      <h2>Planning a cohort</h2>
      <p>As a guide, budget £3,900 excluding VAT for 20 leaders sharing one question set, including online set-up, reports, a private 45-minute conversation each, and a facilitated group review after six weeks. We will agree the scope and quote before you commission any work.</p>
      <p>Tell us how many people you have in mind, whether you already have a survey provider, and what you’d like colleagues to notice six weeks later.</p>
      <p><a className="rq-button" href="mailto:benjamin.taylor@redquadrant.com?subject=Leadership%20360%20feedback">Discuss 360° feedback with Benjamin Taylor</a></p>
      <p><Link href="/training-and-development/">Training and development</Link> · <Link href="/system-leadership/">System leadership</Link></p>
    </section>
  </article>;
}
