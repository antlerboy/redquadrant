import { PracticeCases } from "../practice-evidence/PracticeCases";
import Link from "next/link";

export const metadata = {
  title: "Prevention and early intervention in local public services",
  description: "Help for councils and place partnerships to identify preventable harm, test an earlier response, and judge its effect on residents, services, and budgets.",
  alternates: { canonical: "/prevention/" },
};

export default function Prevention() {
  return (
    <article className="site-frame offer-page">
      <h1>Prevention and early intervention</h1>
      <p className="offer-lead">Which problems could your council and its partners prevent, what would it take, and who could decide? We help you answer that for a specific group of residents and a decision you need to make.</p>
      <p>You may be facing a rise in temporary accommodation, expensive placements, or families repeatedly asking for help that has already been agreed. The largest budget pressure is a reason to investigate. It tells you little about how much of it an earlier response could have prevented.</p>
      <p><Link href="/total-place/">Total Place Prevention Budgets</Link> – work through a decision that crosses budgets with RedQuadrant and the Public Service Transformation Academy, or try the free exercise with your partners.</p>
      <section><h2>Start with a decision you can take</h2>
        <p>Could something the council already does be making the problem worse? If a family is struggling to keep up with the rent, what happens to this week’s rent when the council collects an old debt? <a href="https://www.publicservicetransformation.org/prevention/worked-housing-example/">Work through the housing example with the Public Service Transformation Academy</a>.</p>
        <p>Suppose a young person is due to leave school. Their next placement is agreed. Transport and support have separate approval routes. One useful question is whether anyone checks before the end of term that the young person can actually start. Some families will tell you it worked. Ask them what made the difference. Others can show you exactly when an agreement stopped short of delivery.</p>
        <p>We can help you compare a small number of such opportunities using existing records, the accounts of residents and front-line staff, service capacity, and the next decision about money. A first commission can end there, with a recommendation, alternatives, and the evidence that would change the choice.</p>
      </section>
      <section>
        <h2>When a referral works and the problem remains</h2>
        <p>A Chorley resident got central heating and was pleased with it. The larger repairs would have meant finding extra money and moving out while the work was done. She declined. Her home was still damp.</p>
        <p>Chorley Council worked with Jane Searles on Circles of Customer Need. We use this approach to compare what people want to achieve with the terms on which help is available. If several households turn down work because they would have to leave home, could a different specification let people stay? A commissioner can ask contractors to cost that option. Residents can say whether it would make a difference.</p>
        <p><a href="https://www.publicservicetransformation.org/prevention/circles-of-customer-need/">Work through the Chorley case with the Public Service Transformation Academy</a> or <a href="https://www.publicservicetransformation.org/prevention/learning-from-chorley/">try Jane’s five perspectives on how local services learn</a>.</p>
      </section>
      <section><h2>What you can commission</h2>
        <ul>
          <li><strong>Find a promising place to act.</strong> Follow demand across services, establish who is missing from the figures, and identify an earlier decision that someone has the means to change. You receive a short decision brief and the assumptions behind it.</li>
          <li><strong>Test an earlier response.</strong> Agree the change with residents and the people delivering it, establish what usually happens, and review a bounded test. We help your team decide whether to continue, adapt, or stop.</li>
          <li><strong>Settle the investment question.</strong> Bring service, commissioning, finance, and partner leads together. Trace who pays, when capacity becomes available, whether an invoice or staffing commitment can change, and who carries risk in the meantime.</li>
        </ul>
        <p>Agree the scope against the decision date, the records already available, and the people who can act. You should be able to use the evidence and repeat the inquiry with your own staff.</p>
      </section>
      <section><h2>Relevant RedQuadrant work</h2>
        <p>The Department of Health and Social Care commissioned RedQuadrant to examine funding flows in Building the Right Support. The question was how financial arrangements affected community support for autistic people and people with a learning disability. It is directly relevant when the organisation that could fund earlier support is different from the organisation paying for a later placement. <a href="https://www.gov.uk/government/publications/building-the-right-support-an-analysis-of-funding-flows">Read the published analysis</a>.</p>
        <p>RedQuadrant also evaluated the national Customer-led Transformation Programme. The <a href="https://www.local.gov.uk/sites/default/files/documents/evaluation-customer-led-t-fc3.pdf">evaluation published by the Local Government Association</a> examines how councils used insight from residents to redesign services. For a commissioning example, the <a href="https://www.councils.coop/wp-content/uploads/2024/03/2024-Case-Study-RedQuadrant.pdf">Gateshead case account</a> describes our review of children’s and adults’ social care commissioning and includes the council’s account of how it used the work.</p>
      </section>
      <PracticeCases path="/prevention/" />
      <section><h2>Use the open guide or discuss a commission</h2>
        <p>The Public Service Transformation Academy publishes a <a href="https://www.publicservicetransformation.org/prevention/">free prevention practice library and field workbook</a>. It includes evidence by service, questions for finance colleagues, and accounts of what other places have tried.</p>
        <p>The Treasury plans to protect some departmental spending on prevention at the 2027 Spending Review. What would that change for a council or a family? Our partners at the Public Service Transformation Academy examine local spending decisions, unpaid care, and what happens when one public body pays and another benefits. <a href="https://www.publicservicetransformation.org/prevention/preventative-del/">Read the briefing on preventative DEL and local decisions</a>.</p>
        <p><a href="mailto:benjamin.taylor@redquadrant.com">Discuss a prevention question with Benjamin Taylor</a>. Tell us what is happening, what decision you face, and when you need to take it. A short description without personal case details is enough.</p>
        <p><Link href="/practice-evidence/">More published RedQuadrant work</Link> · <Link href="/frameworks/">Procurement routes</Link></p>
      </section>
    </article>
  );
}
