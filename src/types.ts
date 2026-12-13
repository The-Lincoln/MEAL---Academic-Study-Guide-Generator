/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LogframeNode {
  id: string;
  type: 'Input' | 'Activity' | 'Output' | 'Outcome' | 'Impact';
  content: string;
  assumptions?: string;
  indicators?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  userAnswer?: number;
}

export interface StudyGuideModule {
  id: string;
  title: string;
  category: string;
  summary: string;
  fullContent: string;
  goodEnoughTips: string[];
  suggestedTools: {
    name: string;
    type: 'proactive' | 'reactive' | 'digital';
    description: string;
  }[];
  defaultLogframe: LogframeNode[];
}

export interface FeedbackMessage {
  id: string;
  channel: string;
  clientType: 'Community Leader' | 'Local Farmer' | 'Displaced Person' | 'Health Volunteer' | 'General Client';
  content: string;
  sentiment: 'positive' | 'critical' | 'neutral' | 'urgent';
  recommendedResponse: string;
}

export interface EvaluationResult {
  relevance: { score: number; text: string };
  effectiveness: { score: number; text: string };
  efficiency: { score: number; text: string };
  impact: { score: number; text: string };
  sustainability: { score: number; text: string };
  summary: string;
  recommendations: string[];
}

// Prepopulated expert MEAL lessons based on your research criteria
export const PRELOADED_MEAL_MODULES: StudyGuideModule[] = [
  {
    id: "meal-logic-models",
    title: "1. Design Logic Models & Theory of Change",
    category: "Design & Logic Models",
    summary: "Mastering Theory of Change (ToC) causal pathways, precondition maps, and complementary Logical Framework (Logframe) matrices.",
    fullContent: `## Theory of Change (ToC) & Logical Frameworks

Project design in humanitarian response is anchored in creating **evidence-based, responsive, and adaptive** planning instruments. The two primary pillars are the **Theory of Change (ToC)** and the **Logical Framework (Logframe)**.

### Theory of Change (ToC)
A ToC is a comprehensive, visual illustration of **how and why** a desired long-term social or political change is expected to happen. It maps out:
1. **Causal Pathways**: The step-by-step logic detailing how early-stage preconditions lead to final high-level goals.
2. **Pre-conditions**: Realities that must exist before a subsequent outcome can be unlocked.
3. **Justifications**: Evidence-based rationales stating why specific interventions trigger specific changes.

### The Logical Framework (Logframe)
The Logframe is a complementary structured 4x4 matrix or table. It forms the core operational contract of the project by explicitly linking:
* **Project Hierarchy**: Activities and outputs up to intermediate outcomes and the final goal.
* **Indicators**: Metrics detailing how progress will be measured.
* **Means of Verification**: Data sources where indicators are checked.
* **Key Assumptions**: External factors beyond the team's direct control that must remain true for success.

To make sure these logic models are grounded in reality, practitioners must develop them collaboratively using **client feedback loops, historical monitoring data, academic research, and evaluation learning** from past interventions.`,
    goodEnoughTips: [
      "Keep logic pathways simple: limit outcomes to 3-4 key focal points per logframe.",
      "Always source assumptions from secondary risk indexes or local community interviews.",
      "Base ToC pathways on evaluated context history, not speculative scenarios."
    ],
    suggestedTools: [
      { name: "Theory of Change Canvas", type: "proactive", description: "Collocated planning board containing input/precondition stickies shared during stakeholder workshops." },
      { name: "Indicator Selection Tool (IST)", type: "digital", description: "Interactive repository to standardise program metrics across countries." }
    ],
    defaultLogframe: [
      { id: "lf-1", type: "Input", content: "Funding, standard water filtration kits, training modules, and qualified engineers.", assumptions: "Stable exchange rate during local sourcing." },
      { id: "lf-2", type: "Activity", content: "Conduct 5-day community water management training workshops and distribute filtration systems.", assumptions: "Community leaders support community attendance.", indicators: "Number of courses held" },
      { id: "lf-3", type: "Output", content: "250 targeted families receive fully operational water filtration kits and educational booklets.", assumptions: "Imported units pass customs on schedule.", indicators: "100% of target group receives kits" },
      { id: "lf-4", type: "Outcome", content: "85% sustained utilization of clean water filters and adoption of sanitary hygiene behaviors.", assumptions: "Willingness to pivot traditional washing styles.", indicators: "% decrease in waterborne diseases in area" },
      { id: "lf-5", type: "Impact", content: "Broad, long-term improvement in health, child attendance in school, and community resilience.", assumptions: "Regional climate remains stable.", indicators: "Under-5 child mortality rate index drop" }
    ]
  },
  {
    id: "meal-good-enough",
    title: "2. The 'Good Enough' Monitoring Principle",
    category: "Monitoring Methodology",
    summary: "Prioritizing timely, fit-for-purpose and simple tracking over technical perfection during emergencies, evolving as situations stabilize.",
    fullContent: `## The \"Good Enough\" Monitoring Principle

Especially during the highly volatile, early-stage initiation phases of a sudden-onset emergency response, MEAL frameworks must adhere to the **\"Good Enough\" Principle**.

### Prioritization Guide
This approach focuses on **simplicity, timeliness, and direct utility** over scientific or statistical perfection. Field coordinators need rapid feedback loops. 
* **Timeliness**: Having ~80% reliable data *tomorrow* is far vastly superior to having 99% perfect data *in three months* when the crisis has already evolved.
* **Simplicity**: Standardized survey forms must be short, visually clear, and clean so that freshly-hired local volunteers can run them with zero errors.
* **Utility**: Every collected data point must have a ready-made operational purpose. If a metric doesn't directly influence a daily coordinate, pause collecting it.

### Iterative Complexity
Rather than remaining static, "good enough" systems are designed as living blueprints:
1. **Phase 1 (Immediate Emergency)**: Fast checklists, rapid suggestion desks, and community vocal town-halls.
2. **Phase 2 (Stabilization)**: Form-based digital survey sweeps and simple quantitative databases.
3. **Phase 3 (Extended Recovery)**: Complete longitudinal study panels, comprehensive indicator directories, and formalized complaints mechanisms.`,
    goodEnoughTips: [
      "Limit rapid surveys to a maximum of 10 key questions.",
      "Utilize paper forms on day 1, transitioning to pre-designed KoBo forms in week 2.",
      "Review collected indicators weekly to drop redundant metrics."
    ],
    suggestedTools: [
      { name: "Kobo Collect Rapid Template", type: "digital", description: "Mobile client application working offline to log basic nutrition status in active crisis regions." },
      { name: "Weekly Action Review Forums", type: "proactive", description: "A simple 30-minute Friday stand-up of humanitarian staff to analyze immediate field metrics." }
    ],
    defaultLogframe: [
      { id: "ge-1", type: "Input", content: "Portable tablets, rapid assessment surveys, and designated MEAL monitors.", assumptions: "Tablets are kept charged." },
      { id: "ge-2", type: "Activity", content: "Administer 9-question mobile surveys to camp arrivals.", assumptions: "Clients are communicative.", indicators: "Number of completed survey forms" },
      { id: "ge-3", type: "Output", content: "Real-time key dashboard of food and medical access generated for logistics planners within 48 hours.", assumptions: "Cellular signals are active.", indicators: "Availability of weekly reports" },
      { id: "ge-4", type: "Outcome", content: "Logistical routes are responsive, reducing response bottlenecks from 5 days down to less than 24 hours.", assumptions: "Suppliers have fuel resources.", indicators: "Average delivery times" },
      { id: "ge-5", type: "Impact", content: "Zero excess deaths due to supply-line delay inside the local distribution hub.", assumptions: "Conflict lines remain stable." }
    ]
  },
  {
    id: "meal-results-chain",
    title: "3. The Results Chain: The Causal Backbone",
    category: "Monitoring Methodology",
    summary: "Visualizing the direct, causal flow of resources (Inputs) to activities, immediate outputs, behavioral outcomes, and societal impact.",
    fullContent: `## The Results Chain: Causal Sequences

The **Results Chain** is the logical causal backbone of any humanitarian or developmental design, illustrating step-by-step how resources materialize into long-term systemic shifts.

### The Five Causal Tiers
1. **Inputs (Resources)**: The physical, financial, and cerebral capital committed (e.g. $450,000 grant, 12 trucks, 8 nutrition experts).
2. **Activities (Tasks)**: Actions performed to translate inputs into tangible products (e.g. preparing soil packs, training local midwife volunteers, digging septic basins).
3. **Outputs (Deliverables)**: The immediate, direct products or services. Crucially, outputs are fully under the project's direct implementation control (e.g. 5,000 hygiene kits distributed, 10 wells waterproofed).
4. **Outcomes (Changes)**: Detectable changes in client behavior, community relationships, or regional guidelines (e.g. families wash hands at key intervals, target group boils borehole water before drinking). Outcomes are influenced but NOT directly controlled by the team.
5. **Impact (Broader Goals)**: High-altitude structural changes in context or child health (e.g. 40% drop in child mortality rates across the province).`,
    goodEnoughTips: [
      "Always check if there is a realistic direct leap between your Output and Outcome.",
      "Clearly formulate inputs as physical objects/monies, and activities as verbs.",
      "Outcomes should represent measurable shifts in behavior, knowledge, or status."
    ],
    suggestedTools: [
      { name: "Interactive Results Tree Builder", type: "digital", description: "Flow diagramming canvas aligning program resources systematically into clear milestones." },
      { name: "Kobo Collect Survey Tool", type: "digital", description: "Mobile client application deployed for registering output targets and measuring outcome behavior." }
    ],
    defaultLogframe: [
      { id: "rc-1", type: "Input", content: "Seeds, agricultural tools, regional agronomists.", assumptions: "Local seed distributors can deliver." },
      { id: "rc-2", type: "Activity", content: "Demonstrate drought-resistant planting techniques.", assumptions: "Farmers are willing to attend.", indicators: "Attending farmers count" },
      { id: "rc-3", type: "Output", content: "1,500 smallholder farmers graduate training with a drought-hardy agricultural package.", assumptions: "Climate offers a minimal window of planting.", indicators: "Graduation rate percentage" },
      { id: "rc-4", type: "Outcome", content: "Farmers adopt dry-land cultivation methods, yielding 30% larger food yields.", assumptions: "Pest infestations do not disrupt the crop.", indicators: "Crop yield weight index" },
      { id: "rc-5", type: "Impact", content: "Food security is consolidated across 4 districts during dry periods.", assumptions: "No territorial military blockades." }
    ]
  },
  {
    id: "meal-accountability",
    title: "4. Accountability, Client Responsiveness & Learning",
    category: "Accountability & learning",
    summary: "Designing active suggestion and complaints lines, maintaining proactive vs reactive mechanisms, and embedding adaptive management.",
    fullContent: `## Accountability & Client Responsiveness

Accountability in MEAL is rooted in **Client-Responsive Programming**, prioritizing the rights, feedback, dignity, and choices of the affected populations.

### Feedback & Complaint Channels
Humanitarians divide feedback mechanisms into two clear categories:
1. **Proactive Channels**: The humanitarian agency takes the first step to gather information (e.g. focus group discussion forums, systematic SMS household surveys, structured interviews).
2. **Reactive Channels**: Mechanisms left open where the families communicate whenever they choose (e.g. toll-free hotlines, local suggestion feedback desks, secure comment collection boxes).

### Capturing Lessons & Adaptive Management
MEAL is not simply a compliance review; its real engine is **Learning**. 
* **Adaptive Management**: The active utilization of real-time monitoring data to safely pivot programmatic directions (e.g. changing seed varieties mid-season when client feedback notes the soil properties are too sandy).
* **Reflection Culture**: Integrating weekly reviews, post-implementation retrospectives, and visual lesson logs to ensure future projects avoid repeating expensive errors.`,
    goodEnoughTips: [
      "Keep feedback desks visible next to distribution points.",
      "Always design responsive lines that are accessible to vulnerable groups (such as non-literate community members).",
      "Assign a target resolution timeline of 72 hours for critical feedback."
    ],
    suggestedTools: [
      { name: "Suggestion & Complaint Desk", type: "reactive", description: "A secure comment collector staffed by neutral humanitarians during relief handouts." },
      { name: "CommCare Integration", type: "digital", description: "Digital platform for logging longitudinal client data and updating case management in real time." }
    ],
    defaultLogframe: [
      { id: "ac-1", type: "Input", content: "Humanitarian staff, local local translators, feedback logs, cellular hotline line.", assumptions: "Safe transport routes are open." },
      { id: "ac-2", type: "Activity", content: "Install suggest boxes, publish toll-free numbers, and conduct focus groups.", assumptions: "Communities trust the team's security protocols.", indicators: "Call center volume counter" },
      { id: "ac-3", type: "Output", content: "100% of reported community grievances logged, categorized, and addressed within 72 hours.", assumptions: "Qualified staff are on duty to handle sensitive complaints.", indicators: "Resolved complaints ratio" },
      { id: "ac-4", type: "Outcome", content: "Program operations pivot dynamically based on suggestions (e.g. adjustments in dietary package varieties).", assumptions: "Procurement retains flexibility.", indicators: "Implementation adjustments count" },
      { id: "ac-5", type: "Impact", content: "Communities report extremely high trust, collaborative local dignity, and zero exploitation incidents.", assumptions: "Regional social cohesion holds." }
    ]
  },
  {
    id: "meal-oecd-dac",
    title: "5. OECD/DAC Evaluation Criteria",
    category: "Evaluation Frameworks",
    summary: "Systematically assessing project criteria: Relevance, Effectiveness, Efficiency, Impact, and Sustainability.",
    fullContent: `## OECD/DAC Evaluation Standards

Systematic assessments of a project's real worth, outcomes, and broader societal context are guided by the standardized **OECD/DAC Evaluation Criteria**:

| Criterion | Key Operational Question |
| :--- | :--- |
| **Relevance** | Are we doing the right things? Do project goals match client needs and local priorities? |
| **Effectiveness** | Are we achieving our results? Did the intervention accomplish what it set out to do? |
| **Efficiency** | Are resources utilized optimally? Were inputs delivered in an economic, timely, and smart manner? |
| **Impact** | What difference does the project make? What higher-order, long-term changes occurred (both planned and unplanned)? |
| **Sustainability** | Will the benefits last? Can community structures keep generating outcomes without external foreign funding? |

### Practical Integration
Humanitarians integrate these criteria into standard evaluations:
* **Mid-Term Reviews**: Evaluate Relevance and Efficiency to adjust the course.
* **Final Evaluations**: Check Effectiveness and Impact.
* **Post-Project Assessments**: Measure Sustainability several years after the project concludes to inform future policy.`,
    goodEnoughTips: [
      "Map out visual indicators for every OECD criteria in your evaluation plan.",
      "Engage an independent evaluator to avoid confirmation bias.",
      "Formally publish lessons on sustainability to open-source humanitarian databases."
    ],
    suggestedTools: [
      { name: "OECD/DAC scoring dashboard", type: "digital", description: "Grading grid evaluating every core principle with evidence tags." }
    ],
    defaultLogframe: [
      { id: "od-1", type: "Input", content: "Qualified independent evaluator, field access funds, stakeholder lists.", assumptions: "Sufficient security clearance is provided." },
      { id: "od-2", type: "Activity", content: "Conduct key informant interviews, home visits, and administrative audits.", assumptions: "Respondents speak safely without fear.", indicators: "Evaluator field-days spent" },
      { id: "od-3", type: "Output", content: "High-quality, peer-reviewed evaluation report published with core OECD scores.", assumptions: "Data remains uncorrupted.", indicators: "Disseminated report drafts" },
      { id: "od-4", type: "Outcome", content: "The humanitarian agency adopts recommendations in subsequent regional designs.", assumptions: "Leadership remains committed to reform.", indicators: "Recommendation adoption index" },
      { id: "od-5", type: "Impact", content: "Regional relief initiatives become 40% more efficient and robust over successive cycles.", assumptions: "Donors remain connected to regional funding." }
    ]
  }
];
