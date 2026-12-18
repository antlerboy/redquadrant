import Link from "next/link";

const title = "Total Place Prevention Budgets";
const description = "Bring a decision that keeps getting passed between services. RedQuadrant and the Public Service Transformation Academy will help you cost the alternatives and agree who can act.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/total-place/" },
  openGraph: {
    title,
    description,
    url: "https://redquadrant.com/total-place/",
    images: [{ url: "https://redquadrant.com/downloads/total-place-prevention-budgets-cover.jpg?v=bcac6acbd6", width: 1080, height: 1350, alt: "The job starts at nine. So does the care visit. Who could change that by Monday?" }],
  },
};

export default function TotalPlace() {
  return (
    <article className="site-frame offer-page">
      <h1>Total Place Prevention Budgets</h1>
      <p className="offer-lead">Which decision would you take differently if you had the use of some of another public service’s budget? Who would have to agree?</p>
      <p>RedQuadrant and the Public Service Transformation Academy help councils and their partners work through one such decision, cost the alternatives, and find out what changes for the people concerned. You can start with the powers and money you have now.</p>
      <p><a href="https://redquadrant.com/downloads/2026-12-18%20RedQuadrant%20and%20the%20PSTA%20Total%20Place%20Prevention%20Budgets%20v0.02%20BT.pdf?v=8af25c6ada" download="2026-12-18 RedQuadrant and the PSTA Total Place Prevention Budgets v0.02 BT.pdf">Download the five-page offer (PDF, 169 KB)</a> · <a href="https://www.publicservicetransformation.org/prevention/total-place/">Try the free 45-minute exercise</a></p>
      <section>
        <h2>The job starts at nine. So does the care visit.</h2>
        <p>Imagine you need help to get up. You’ve been offered a job and you need to leave home at 8.15. Your sister can take Monday morning off to help you. The employment adviser can record a successful job start. What happens on Tuesday?</p>
        <p>Ask the person planning the round. Could they move a visit by agreement? Does the contract allow it? Would another person have to wait, or a care worker have to travel in their own time? If an earlier round needs ten extra paid hours a week including travel, at an illustrative £30 an hour that’s £1,800 for six weeks. Who could authorise it in time, and who pays in week seven?</p>
        <p>Try <a href="https://www.publicservicetransformation.org/prevention/circles-of-customer-need/">Circles of Customer Need, developed with Jane Searles in Chorley</a>. Put what the person wants to do alongside what each service is funded to achieve. Which offer relies on the sister giving up paid work, and who can change that?</p>
        <p>It could equally be a decision about school transport when a family moves into temporary accommodation, or the rent arrears policy that’s frustrating a council’s own homelessness prevention work.</p>
      </section>
      <section>
        <h2>What we do together</h2>
        <p>Bring a sponsor with a decision date, the people who can commit resources, and the people who know what actually happens. We agree how residents want to take part, how to pay them for their time, and how they can challenge the account afterwards.</p>
        <ol>
          <li><strong>Before we meet,</strong> RedQuadrant follows the decision with residents and staff. We compare an occasion when it worked with one when it didn’t, using anonymised records, contracts, costs, and the rules people were working to.</li>
          <li><strong>In the first working session,</strong> the Public Service Transformation Academy brings residents, practitioners, providers, commissioners, and finance colleagues together to reconstruct the last point at which someone still had a choice. Each explains what they knew and could do at the time.</li>
          <li><strong>Between sessions,</strong> RedQuadrant costs the alternatives. We distinguish money that could come out of a budget from capacity someone else can use, future costs that might be avoided, and work transferred to a family or another service.</li>
          <li><strong>In the second session,</strong> the Academy helps partners rehearse the next decision against a real deadline. The people with authority say what they will agree, what they can delegate, and where they still disagree. We record what would make them reconsider.</li>
          <li><strong>Six weeks later,</strong> we check back with the people affected. Did the arrangement last? Who waited longer? Could staff do it again without a senior intervention? The sponsor decides whether to continue, change, or stop it.</li>
        </ol>
      </section>
      <section>
        <h2>What you can take to your partnership</h2>
        <p>You get a costed recommendation with alternatives, a short decision record showing who can authorise what and by when, and a review of what actually happened. The record includes who will put things right if the arrangement fails. If a national condition prevents a local decision, you’ll have the wording, the practical consequence, the change you’re asking for, and the department that can make it.</p>
        <p>Page 195 of <a href="https://www.gov.uk/government/publications/hope-for-britain">Hope for Britain</a> proposes that, from the next Spending Review, partnerships convened by councils in England will manage a share of existing national funding for services that remain non-devolved. A useful starting point for that negotiation is a decision you can show was prevented by the current arrangements. This work assumes no new allocation.</p>
      </section>
      <section>
        <h2>Discuss a commission</h2>
        <p><a href="mailto:benjamin.taylor@redquadrant.com">Email Benjamin Taylor</a> with the decision, the partners involved, and the date by which you need an answer. Please leave out personal case details. We’ll agree the scope, participation costs, and fee with you before starting.</p>
        <p>For a published example of our work on commissioning, see the <a href="https://www.councils.coop/wp-content/uploads/2024/03/2024-Case-Study-RedQuadrant.pdf">Gateshead review of children’s and adults’ social care commissioning</a>.</p>
        <p><Link href="/prevention/">Prevention and early intervention</Link> · <Link href="/place-based-public-services/">Place-based public services</Link> · <Link href="/frameworks/">Procurement routes</Link></p>
      </section>
    </article>
  );
}
