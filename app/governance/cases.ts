export const caseGroups = [
  {
    "id": "boards",
    "title": "Independent board effectiveness reviews",
    "label": "Board reviews"
  },
  {
    "id": "ownership",
    "title": "Council-owned companies, shared services, and mutuals",
    "label": "Companies and shared services"
  },
  {
    "id": "partnerships",
    "title": "Partnerships, trusts, and safeguarding",
    "label": "Partnerships and trusts"
  },
  {
    "id": "oversight",
    "title": "Oversight of programmes and public services",
    "label": "Programmes and public services"
  }
] as const;

export type GovernanceCase = {
  group: (typeof caseGroups)[number]["id"];
  id: string;
  client: string;
  title: string;
  brief: string;
  detail: string;
  offers: string[];
  sources: { label: string; href: string }[];
};

// Public copy only. The same records supply the case index and the service pages.
export const governanceCases: GovernanceCase[] = [
  {
    "group": "boards",
    "id": "rail-and-road",
    "client": "Office of Rail and Road",
    "title": "Oversight of risk during rail reform",
    "brief": "As the Office of Rail and Road prepared for rail reform, we found a high-performing board. Its members needed time to consider the changes ahead while keeping sight of the risks they remained responsible for.",
    "detail": "We recommended that the full board retain oversight of strategic risks while its Audit and Risk Committee examined them in detail. We suggested replacing some ordinary board meetings with strategy days. In its 2025–26 annual report, the board said it was acting on the recommendations.",
    "offers": [
      "board-assurance-review",
      "board-capacity-and-agenda-review",
      "board-effectiveness-through-live-work",
      "governance-and-judgement",
      "risk-escalation-review"
    ],
    "sources": [
      {
        "label": "Our external board effectiveness review, February 2026 (PDF)",
        "href": "https://www.orr.gov.uk/sites/default/files/2026-03/redquadrant-orr-board-effectiveness-review-report-2025-6.pdf"
      },
      {
        "label": "The board’s response in its corporate governance report",
        "href": "https://www.orr.gov.uk/annual-report-and-accounts-2025-2026/accountability-report-corporate-governance-report"
      }
    ]
  },
  {
    "group": "boards",
    "id": "social-work",
    "client": "Social Work England",
    "title": "Getting policy issues to the board in time",
    "brief": "Social Work England asked us to review the effectiveness of its board. We examined which policy questions its committee could settle and when the full board needed the opportunity to challenge a proposal.",
    "detail": "We recommended a stronger role for the Policy Committee in shaping the board’s strategy discussions. The published action plan records changes to how the committee ran its meetings. It also confirms that all board members could see the policy and audit committees’ agendas, papers, and minutes.",
    "offers": [
      "committee-effectiveness-review",
      "board-information-review",
      "board-decision-review",
      "governance-and-judgement"
    ],
    "sources": [
      {
        "label": "Our review in the May 2024 board papers (PDF)",
        "href": "https://www.socialworkengland.org.uk/media/cjan0cnc/social-work-england-board-meeting-may-2024.pdf#page=109"
      },
      {
        "label": "The board’s initial action plan (PDF)",
        "href": "https://www.socialworkengland.org.uk/media/cjan0cnc/social-work-england-board-meeting-may-2024.pdf#page=100"
      },
      {
        "label": "Progress reported in January 2025 (PDF)",
        "href": "https://www.socialworkengland.org.uk/media/ezkdc1wg/social-work-england-board-meeting-31-january-2025-for-web.pdf#page=81"
      },
      {
        "label": "Social Work England’s annual report",
        "href": "https://www.socialworkengland.org.uk/about/publications/annual-report-and-accounts-2023-to-2024/"
      }
    ]
  },
  {
    "group": "boards",
    "id": "anti-doping",
    "client": "UK Anti-Doping",
    "title": "What should a board member know about a doping test?",
    "brief": "When we presented our external review to the UK Anti-Doping board, members discussed how new and serving directors could develop their understanding of the work they oversee.",
    "detail": "The board asked for members to have the opportunity to accompany a testing team or experience a simulated test. It also asked for updated induction materials and a plan for responding to the review.",
    "offers": [
      "board-induction-decision-practice",
      "board-effectiveness-through-live-work",
      "committee-effectiveness-review"
    ],
    "sources": [
      {
        "label": "Board minutes, March 2026, item 6 (PDF)",
        "href": "https://www.ukad.org.uk/sites/default/files/2026-11/Board%20Meeting%2067%20Minutes%20-%2024%20March%202026.pdf#page=2"
      },
      {
        "label": "Board development day, December 2025 (PDF)",
        "href": "https://www.ukad.org.uk/sites/default/files/2026-06/Board%20Development%20Day%20Minutes%20%20-%209%20December%202025.pdf"
      }
    ]
  },
  {
    "group": "boards",
    "id": "health-and-safety",
    "client": "Health and Safety Executive",
    "title": "Checking the effect of a board review",
    "brief": "Our independent review covered the Health and Safety Executive’s public and private board meetings, its Audit and Risk Assurance Committee, and the relationship between the board and the executive.",
    "detail": "We put 13 recommendations to the board. In February 2024 it broadly accepted them, subject to putting arrangements in place to assess their effect on the board’s performance a year later.",
    "offers": [
      "decision-learning-review",
      "executive-and-non-executive-role-review",
      "board-assurance-review"
    ],
    "sources": [
      {
        "label": "Board decision, February 2024, item 8 (PDF)",
        "href": "https://www.hse.gov.uk/aboutus/assets/docs/board-meeting-270224.pdf#page=5"
      },
      {
        "label": "HSE’s account of the following year’s review (PDF)",
        "href": "https://assets.publishing.service.gov.uk/media/691eec44c62d57eb3a7107ce/ARA_v16_print.pdf#page=72"
      }
    ]
  },
  {
    "group": "boards",
    "id": "sponsorship",
    "client": "A national agency",
    "title": "Where the board’s responsibilities met the sponsor’s",
    "brief": "We reviewed a national agency’s board as it prepared to deliver its strategy. Ministers, the board, and executives each had a part in setting the direction.",
    "detail": "Our report distinguished the issues the board needed to settle with its sponsor department from those it could resolve with the executive team. It recommended dedicated time for the board and executives to plan together.",
    "offers": [
      "executive-and-non-executive-role-review",
      "chair-chief-executive-working-agreement",
      "strategy-to-decisions-review"
    ],
    "sources": []
  },
  {
    "group": "boards",
    "id": "regulatory-decisions",
    "client": "A regulator",
    "title": "When the board can still influence a proposal",
    "brief": "We reviewed how a regulatory board and its executive shared responsibility for decisions, including those the board had delegated.",
    "detail": "The report addressed when members could contribute to the development of proposals and what remained for them to decide at the point of formal approval.",
    "offers": [
      "delegated-authority-review",
      "board-decision-review"
    ],
    "sources": []
  },
  {
    "group": "boards",
    "id": "board-renewal",
    "client": "An executive agency",
    "title": "Keeping continuity as membership changes",
    "brief": "The agency was changing its leadership and preparing for changes in board membership. Its external review considered what the board would need to carry forward as responsibility passed to new members.",
    "detail": "We reported on the contribution of executive and non-executive members, succession planning, and the support the board would need to oversee the strategy.",
    "offers": [
      "governance-after-organisation-change",
      "board-induction-decision-practice"
    ],
    "sources": []
  },
  {
    "group": "boards",
    "id": "customer-experience",
    "client": "A public service agency",
    "title": "What the board hears from customers",
    "brief": "An agency changing how it delivered services asked us to review its board. What did members know about customers’ experience, and how did that inform their assessment of performance?",
    "detail": "We reported on the board’s forward programme and the opportunities for members to consider evidence from service users while they could still influence the changes.",
    "offers": [
      "board-information-review",
      "stakeholder-legitimacy-review",
      "service-measures-and-management-routines"
    ],
    "sources": []
  },
  {
    "group": "ownership",
    "id": "ubico",
    "client": "Ubico",
    "title": "Directors who also represent a shareholder",
    "brief": "When we reviewed Ubico’s board, eight councils owned the company. Some directors had to balance their responsibilities to the company with their role representing a shareholder.",
    "detail": "We assessed progress since the previous review and the skills the board would need as the business grew. Ubico’s annual report identifies three changes the board wanted to make – simplify its agenda, make it easier to reach decisions, and improve communication with shareholders.",
    "offers": [
      "executive-and-non-executive-role-review",
      "governance-after-organisation-change",
      "decision-learning-review",
      "board-effectiveness-through-live-work",
      "board-capacity-and-agenda-review"
    ],
    "sources": [
      {
        "label": "Ubico’s account of the review in its 2022–23 annual report (PDF)",
        "href": "https://www.ubico.co.uk/media/ivdjnlij/ubico-annual-report-2023-final.pdf#page=6"
      }
    ]
  },
  {
    "group": "ownership",
    "id": "local-partnerships",
    "client": "Local Partnerships LLP",
    "title": "A first review for a jointly owned organisation",
    "brief": "Local Partnerships commissioned its first board effectiveness and skills review as a new chair and chief executive were putting a five-year business plan into effect.",
    "detail": "The public bodies that owned the partnership also had seats on its board. We examined how their representatives contributed to the work of the board as a whole and made recommendations on chairing and working relationships.",
    "offers": [
      "chair-chief-executive-working-agreement",
      "joint-decision-protocol"
    ],
    "sources": []
  },
  {
    "group": "ownership",
    "id": "cornwall",
    "client": "Cornwall Council",
    "title": "What should a council expect from its companies?",
    "brief": "Cornwall commissioned us to review its companies and develop a commercial strategy. The council had to consider what each business contributed to its objectives and what the companies meant for the council’s finances as a whole.",
    "detail": "We drew on the company reviews to draft a strategy for commercial decisions across the council. Cabinet approved it on 23 September 2026 for the period 2026–30.",
    "offers": [
      "public-value-options-review",
      "strategy-to-decisions-review",
      "governance-and-judgement"
    ],
    "sources": [
      {
        "label": "Cabinet decision",
        "href": "https://democracy.cornwall.gov.uk/ieDecisionDetails.aspx?ID=8976"
      },
      {
        "label": "Cabinet report (PDF)",
        "href": "https://democracy.cornwall.gov.uk/documents/s200763/Cornwall%20Council%20Commercial%20Strategy%20-%20Report.pdf"
      },
      {
        "label": "Commercial strategy 2026–30 (PDF)",
        "href": "https://democracy.cornwall.gov.uk/documents/s200764/Cornwall%20Council%20Commercial%20Strategy%20-%20Appendix%201.pdf"
      }
    ]
  },
  {
    "group": "ownership",
    "id": "shared-services",
    "client": "oneSource",
    "title": "Which shared services were ready to trade?",
    "brief": "Three London boroughs already ran services together. They wanted to know which of those services could take on work for other customers and what the partner councils would need to agree first.",
    "detail": "We developed the business case and led reviews of passenger transport, health and safety, and enforcement with service managers and finance colleagues. The partnership used the work to plan the transition and clarify how the councils would commission services. We also supported a staff-led review of payroll.",
    "offers": [
      "insourcing-outsourcing-options-review",
      "service-business-case-challenge",
      "strategy-assumptions-stress-test"
    ],
    "sources": [
      {
        "label": "The managing director’s report to the joint committee, November 2017 (PDF)",
        "href": "https://democracy.havering.gov.uk/documents/s26245/MD%20update%20report%20-%20Onesource%20Committee%20November.pdf#page=2"
      },
      {
        "label": "The partnership’s account of the service reviews (PDF)",
        "href": "https://democracy.havering.gov.uk/documents/s29372/4.%20Service%20Reviews%20-%20Overview.pdf"
      }
    ]
  },
  {
    "group": "ownership",
    "id": "community-benefit",
    "client": "Libraries, arts, and adult learning",
    "title": "Could a community benefit society run the services?",
    "brief": "A county council was considering moving its libraries, arts, and adult learning services into a new organisation. It asked us to test whether the proposed structure would serve its communities.",
    "detail": "We assessed the case for a community benefit society. We helped the services work through their business plan, the transfer of staff, and the arrangements for getting specialist support if they left the council.",
    "offers": [
      "insourcing-outsourcing-options-review",
      "public-value-options-review"
    ],
    "sources": []
  },
  {
    "group": "partnerships",
    "id": "childrens-partnership",
    "client": "Enfield Safeguarding Children Partnership",
    "title": "Scrutiny of a children’s safeguarding partnership",
    "brief": "Enfield asked us to scrutinise how its safeguarding partners worked together. We examined how they planned their work, involved children and families, and learned from reviews.",
    "detail": "The partnership ran joint training for staff from different agencies. We recommended that it show what staff did differently for children and families as a result. The council subsequently reported our assessment of the safeguarding arrangements to Cabinet.",
    "offers": [
      "scrutiny-evidence-review",
      "partnership-accountability-review",
      "transformation-learning-transfer"
    ],
    "sources": [
      {
        "label": "Our independent review, September 2022 (PDF)",
        "href": "https://www.enfield.gov.uk/__data/assets/pdf_file/0024/35466/Enfield-safeguarding-review-sept-22-FINAL.pdf"
      },
      {
        "label": "The council’s report to Cabinet, October 2023 (PDF)",
        "href": "https://governance.enfield.gov.uk/documents/s101245/Cabinet%20Report%20Safeguarding%20Children%20Partnership%20Annual%20Report%202022_2023%2018102023%20Cabinet.pdf#page=3"
      }
    ]
  },
  {
    "group": "partnerships",
    "id": "adults-board",
    "client": "Enfield Safeguarding Adults Board",
    "title": "What the board could learn from safeguarding enquiries",
    "brief": "Enfield’s Safeguarding Adults Board commissioned us to review the board and its partnership arrangements, and to audit how the council conducted safeguarding enquiries.",
    "detail": "The board’s annual report says it used our feedback to improve internal audits. It also identified a further priority for the next year – to hear more from adults who had experienced the safeguarding process and use their feedback to improve practice.",
    "offers": [
      "board-assurance-review",
      "scrutiny-evidence-review",
      "stakeholder-legitimacy-review"
    ],
    "sources": [
      {
        "label": "Safeguarding Enfield annual report 2022–23 (PDF)",
        "href": "https://governance.enfield.gov.uk/documents/s101244/HHASC442%20Safeguarding%20Enfield%20Annual%20Report%202022-23_v2.pdf#page=20"
      }
    ]
  },
  {
    "group": "partnerships",
    "id": "economic-development",
    "client": "A county partnership",
    "title": "Giving businesses a say in economic development",
    "brief": "Councils, business leaders, and education providers were considering where responsibility for economic development should sit if the local enterprise partnership’s functions transferred.",
    "detail": "We set out three ways to organise the work. For each, we showed what a business board could influence, how it would relate to elected leaders, and how businesses without a seat on the board could contribute.",
    "offers": [
      "place-governance-reset",
      "stakeholder-legitimacy-review",
      "joint-decision-protocol"
    ],
    "sources": []
  },
  {
    "group": "partnerships",
    "id": "libraries",
    "client": "A library consortium",
    "title": "Sharing the work of running a consortium",
    "brief": "A group of library services had grown, but staff in a few member councils still did much of the work of running the consortium.",
    "detail": "We asked the member councils what they wanted to do together and what time they could commit. We gave them options for sharing management responsibilities so that the consortium could grow without depending on a few individuals.",
    "offers": [
      "partnership-resource-decision",
      "place-governance-reset"
    ],
    "sources": []
  },
  {
    "group": "partnerships",
    "id": "school-governance",
    "client": "A multi-academy trust",
    "title": "The trust board and local governing bodies",
    "brief": "The trust wanted to clarify which responsibilities belonged to trustees and which rested with governors in each school. We reviewed the arrangements across the trust and presented a plan to the trustees.",
    "detail": "We worked with the trust to revise a committee’s remit, connect strategic priorities to the work of the executive, and plan support and training for local governors.",
    "offers": [
      "delegated-authority-review",
      "committee-effectiveness-review"
    ],
    "sources": []
  },
  {
    "group": "partnerships",
    "id": "trustees",
    "client": "A heritage charity and a council",
    "title": "Running a heritage site after restoration",
    "brief": "Trustees and a council commissioned a governance review to help a volunteer organisation sustain a heritage site after a major restoration project.",
    "detail": "Our report addressed how the charity would recruit and induct trustees, what it would ask of them, and how the trustees and volunteers would work with the council once the project ended.",
    "offers": [
      "community-board-decision-rules",
      "board-induction-decision-practice"
    ],
    "sources": []
  },
  {
    "group": "oversight",
    "id": "project-governance",
    "client": "City of London Corporation",
    "title": "Which projects deserved committee time?",
    "brief": "The City referred capital projects above £50,000 to a subcommittee. Members could receive more than 600 pages for a single meeting. Yet a definition of projects based on physical deliverables could leave major organisational changes outside the same scrutiny.",
    "detail": "We recommended changes to the rules for referring projects to members and a way to oversee the whole portfolio. The Policy and Resources Committee endorsed the findings in July 2023. The Corporation’s 2025 update describes how it was putting portfolio management into practice.",
    "offers": [
      "board-capacity-and-agenda-review",
      "delegated-authority-review",
      "transformation-portfolio-prioritisation",
      "programme-board-decision-reset"
    ],
    "sources": [
      {
        "label": "Our project governance review (PDF)",
        "href": "https://democracy.cityoflondon.gov.uk/documents/s188041/APPENDIX%201%20-%20RQ%20Summative%20Report%20for%20Project%20Governance%20Review.pdf"
      },
      {
        "label": "The Corporation’s proposals, 2023 (PDF)",
        "href": "https://democracy.cityoflondon.gov.uk/documents/s190409/Project%20Governance%20review.pdf"
      },
      {
        "label": "Finance Committee update, July 2025, page 19 (PDF)",
        "href": "https://democracy.cityoflondon.gov.uk/documents/g24856/Public%20reports%20pack%2001st-Jul-2025%2012.45%20Finance%20Committee.pdf?T=10#page=19"
      }
    ]
  },
  {
    "group": "oversight",
    "id": "fire-brigade",
    "client": "London Fire Brigade",
    "title": "Can the brigade deliver all its change programmes at once?",
    "brief": "London Fire Brigade needed to know whether staff could carry out all the work in its separate programmes, projects, and action plans alongside their everyday duties. We drew up a plan for managing those commitments together.",
    "detail": "Our portfolio blueprint set out how to prioritise work, what decisions a portfolio board would take, and how a central team could help departments deliver the changes. The brigade agreed the approach in principle in March 2021 and published its first phase of implementation.",
    "offers": [
      "transformation-portfolio-prioritisation",
      "programme-board-decision-reset"
    ],
    "sources": [
      {
        "label": "The brigade’s decision paper and our blueprint (PDF)",
        "href": "https://www.london-fire.gov.uk/media/5789/lfc-0510-implementation-of-a-portfolio-approach.pdf"
      },
      {
        "label": "First phase of implementation (PDF)",
        "href": "https://www.london-fire.gov.uk/media/6014/lfc-0567-implementation-of-the-portfolio-strategy-phase-1-signed.pdf"
      }
    ]
  },
  {
    "group": "oversight",
    "id": "rail-ombudsman",
    "client": "Office of Rail and Road",
    "title": "Protecting the Rail Ombudsman’s independence",
    "brief": "The regulator asked us to review the Rail Ombudsman. Passengers and train operators both needed confidence in the independence of decisions about complaints.",
    "detail": "Our report examined how the scheme protected that independence and how the industry could learn from individual complaints. We recommended identifying patterns across cases and reporting them regularly to the body overseeing the scheme and to others able to act on them.",
    "offers": [
      "partnership-accountability-review",
      "board-information-review",
      "ethics-and-public-value-deliberation"
    ],
    "sources": [
      {
        "label": "Our review of the Rail Ombudsman, July 2020 (PDF)",
        "href": "https://www.orr.gov.uk/sites/default/files/om/review-of-the-rail-ombudsman.pdf"
      }
    ]
  },
  {
    "group": "oversight",
    "id": "ombudsman-strategy",
    "client": "Parliamentary and Health Service Ombudsman",
    "title": "What an ombudsman can change beyond the individual complaint",
    "brief": "We worked with the Ombudsman, its board, and staff on a three-year strategy. Alongside improving how the service handled complaints, the organisation wanted public bodies to learn from its casework.",
    "detail": "We presented the rationale for the draft strategy to the board and led a discussion of the consultation responses. The published strategy set out how the Ombudsman would resolve complaints earlier, share learning from investigations, and work with public bodies to improve their own handling of complaints.",
    "offers": [
      "strategy-choice-workshop",
      "strategy-to-decisions-review"
    ],
    "sources": [
      {
        "label": "Board discussion of the draft strategy, December 2017, item 16 (PDF)",
        "href": "https://www.ombudsman.org.uk/sites/default/files/PHSO%20Board%20Minutes-14%20December%202017.pdf#page=10"
      },
      {
        "label": "The Ombudsman’s strategy for 2018–21",
        "href": "https://www.ombudsman.org.uk/our-strategy-2018-2021"
      }
    ]
  },
  {
    "group": "oversight",
    "id": "local-audit",
    "client": "A public audit body",
    "title": "A digital return for the smallest councils",
    "brief": "We assessed the case for moving an annual return online. The board needed to understand what that would mean for small councils and for the auditors who check their accounts.",
    "detail": "We compared options for collecting and using the information, taking account of parish clerks who work part time and have limited IT support. We presented our appraisal to the board and discussed the implications for councils and auditors.",
    "offers": [
      "strategy-assumptions-stress-test",
      "service-business-case-challenge"
    ],
    "sources": []
  }
];

export function casesForService(slug: string) {
  return governanceCases.filter(item => item.offers.includes(slug));
}
