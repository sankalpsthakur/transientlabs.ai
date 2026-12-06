/*
 * Homepage copy: Transient Labs as the governance harness for AI agents in
 * industrial operations. Keep it truthful: no customer names beyond the
 * collaborations already on the site, no metrics, no certifications claimed.
 */

export const collaborators = [
    { name: "Climitra", src: "/images/logos/climitra.svg" },
    { name: "Visusta", src: "/images/logos/visusta.png" },
    { name: "Alan Scott Automation", src: "/images/logos/automation-logo.svg" },
    { name: "Satwik Himalayan Products", src: "/images/logos/satwik-logo.svg" },
];

export const navLinks = [
    { href: "#harness", label: "Harness" },
    { href: "#purdue", label: "Purdue map" },
    { href: "#air-gapped", label: "Air-gapped" },
    { href: "#engage", label: "Engage" },
    { href: "/the-deep-end", label: "Podcast" },
];

export const problems = [
    {
        label: "Shared credentials",
        title: "Agents borrow someone else's login.",
        body: "Most pilots run on a service account or a person's session. When something changes, the log shows the account. Not the agent, not the prompt, not the person who asked.",
    },
    {
        label: "No record of intent",
        title: "Logs show the call, not the reasoning.",
        body: "An incident review needs to know what the agent read, which model version decided, and who it was acting for. API logs capture none of that.",
    },
    {
        label: "No line between suggest and actuate",
        title: "Below Level 3, a bad action is not a rollback.",
        body: "In IT a wrong write is an undo. On the plant it can be a trip, a scrapped batch or a safety event. The boundary has to be enforced, not assumed.",
    },
];

export const primitives = [
    {
        index: "01",
        name: "Identity",
        metaphor: "The badge",
        title: "Every agent is a principal.",
        points: [
            "Its own cryptographic identity per agent, never a shared service account.",
            "Short-lived credentials issued per task and bound to the person it acts for.",
            "Authorized by role, zone and Purdue level before every tool call.",
            "One switch to revoke: kill the identity and every token it holds stops working.",
        ],
    },
    {
        index: "02",
        name: "Accounting",
        metaphor: "The logbook",
        title: "Every action is a ledger entry.",
        points: [
            "Append-only, hash-chained record of the request, context read, model version, tool call and result.",
            "Metering per agent, per workflow and per site, so cost and load have an owner.",
            "Replay any decision exactly as the agent saw it, for incident review or audit.",
            "Streams to your SIEM and historian. The ledger itself stays on site.",
        ],
    },
    {
        index: "03",
        name: "Ticketing",
        metaphor: "The permit to work",
        title: "Every boundary crossing is a permit.",
        points: [
            "Actions above a risk threshold open a ticket instead of executing.",
            "Each ticket names the agent, its human sponsor, the target system and level, and the rollback.",
            "A named person approves. OT changes can require two.",
            "Bridges into the ITSM, CMMS or management-of-change queue you already run.",
        ],
    },
];

export const flow = [
    { step: "Request", body: "An agent asks to act: read a tag, draft a work order, change a schedule." },
    { step: "Authenticate", body: "It presents its own identity and a task-scoped token tied to its sponsor." },
    { step: "Authorize", body: "Policy checks role, zone and Purdue level of the target system." },
    { step: "Permit", body: "Low-risk reads pass. Anything else becomes a ticket for a named approver." },
    { step: "Execute", body: "The broker performs the approved action with a credential that expires after it." },
    { step: "Record", body: "Request, context, model version, approval and result are chained into the ledger." },
];

export type AccessTone = "delegated" | "scoped" | "harness" | "permit" | "propose" | "none";

export type PurdueLevel = {
    id: string;
    level: string;
    name: string;
    systems: string;
    access: string;
    tone: AccessTone;
    rule: string;
};

export const purdueLevels: PurdueLevel[] = [
    {
        id: "l5",
        level: "L5",
        name: "Enterprise",
        systems: "Corporate network, identity provider, cloud apps",
        access: "Delegated",
        tone: "delegated",
        rule: "Agents act on behalf of a signed-in user, under your existing IT policy.",
    },
    {
        id: "l4",
        level: "L4",
        name: "Business planning & logistics",
        systems: "ERP, CMMS, planning, site email",
        access: "Scoped",
        tone: "scoped",
        rule: "Read and write with task-scoped tokens. Production-impacting changes open a ticket.",
    },
    {
        id: "l35",
        level: "L3.5",
        name: "Industrial DMZ",
        systems: "Identity broker, policy engine, ledger, permit queue, model serving",
        access: "Harness",
        tone: "harness",
        rule: "The harness lives here. No agent traverses the DMZ directly; every request goes through the broker.",
    },
    {
        id: "l3",
        level: "L3",
        name: "Site operations",
        systems: "MES, historian, batch, quality, LIMS",
        access: "Read · write by permit",
        tone: "permit",
        rule: "Agents read freely within scope. Every write is a ticket with a named approver and a rollback.",
    },
    {
        id: "l2",
        level: "L2",
        name: "Area supervisory control",
        systems: "SCADA, HMI, alarm management",
        access: "Propose only",
        tone: "propose",
        rule: "Read through a historian mirror. An agent can draft a setpoint change; a qualified operator executes it.",
    },
    {
        id: "l1",
        level: "L1",
        name: "Basic control",
        systems: "PLCs, DCS controllers, RTUs",
        access: "No path",
        tone: "none",
        rule: "No agent route exists. Control logic is never in reach of a model.",
    },
    {
        id: "l0",
        level: "L0",
        name: "Physical process",
        systems: "Sensors, actuators, drives, valves",
        access: "No path",
        tone: "none",
        rule: "Observed only through data already published upward to the historian.",
    },
];

export const airGapped = [
    {
        label: "Open-weight models",
        title: "Models chosen per task, served on your hardware.",
        body: "Qwen, Llama, Mistral, Gemma and gpt-oss families, each checked against its licence and evaluated for the job before it ships.",
    },
    {
        label: "No outbound path",
        title: "Nothing phones home. Including us.",
        body: "Inference, retrieval, identity and the ledger all run inside the site boundary. The harness works with the uplink unplugged.",
    },
    {
        label: "Signed transfer",
        title: "Weights cross the gap the way patches do.",
        body: "Models, adapters and updates arrive as signed, hash-verified bundles through your existing removable-media or one-way transfer procedure.",
    },
    {
        label: "Offline evals",
        title: "No version is promoted untested.",
        body: "Each model version runs your site's eval suite before it can serve. The ledger records which version made every decision.",
    },
    {
        label: "Right-sized compute",
        title: "From one edge workstation to a rack.",
        body: "Hardware is sized to the workflows during the assessment, not assumed up front.",
    },
    {
        label: "Fail-safe by design",
        title: "If the agents stop, the plant doesn't.",
        body: "Agents advise and request; they never sit in a control loop. Operations continue unchanged when the harness is down.",
    },
];

export const standards = [
    {
        name: "IEC 62443",
        role: "Zones and conduits",
        body: "The harness is a governed conduit between the IT and OT zones, with policy on every flow.",
    },
    {
        name: "ISA-95 · Purdue",
        role: "Reference levels",
        body: "Agent permissions are written per level, so the rules read the way your network diagram already does.",
    },
    {
        name: "NIST SP 800-82r3",
        role: "OT security guidance",
        body: "Segmentation, least privilege and monitoring applied to a new kind of user: software that acts.",
    },
    {
        name: "NIST AI RMF",
        role: "Govern · map · measure · manage",
        body: "Evals, model versioning and the ledger give risk owners evidence instead of assurances.",
    },
    {
        name: "OAuth 2.0 token exchange",
        role: "RFC 8693",
        body: "How an agent's short-lived credential is bound to the human it acts for, using your identity provider.",
    },
];

export const engagement = [
    {
        index: "01",
        name: "Site assessment",
        duration: "4 weeks",
        body: "Map your networks to Purdue levels, find where agents and scripts already act, and pick one workflow worth governing. Built on our industrial energy and automation assessment.",
        link: { href: "/industrial-energy-automation", label: "The assessment" },
    },
    {
        index: "02",
        name: "Harness pilot",
        duration: "6 weeks",
        body: "Stand up identity, the ledger and permits around that one workflow, on your hardware, with your operators in the approval loop. Run as our fixed-scope sprint.",
    },
    {
        index: "03",
        name: "Handover",
        duration: "Yours",
        body: "Your code, your keys, your models. Runbooks, eval suites and the full ledger stay with your team.",
    },
];

export const faqs = [
    {
        q: "Is the harness a product or a service?",
        a: "It is delivered as an engagement. We build and deploy the harness inside your environment, adapt it to your systems and approval chain, then hand over the code, keys and runbooks.",
    },
    {
        q: "Will an agent ever write to a PLC?",
        a: "No. Levels 0 and 1 have no agent path by design, and safety instrumented systems are out of scope entirely. At Level 2 an agent can draft a change; a qualified operator executes it.",
    },
    {
        q: "Which models do you run?",
        a: "On site, open-weight models such as the Qwen, Llama, Mistral, Gemma and gpt-oss families, chosen per task and licence. Where your policy allows hosted models for business-side work at Levels 4 and 5, the harness governs them the same way.",
    },
    {
        q: "Does it need an internet connection?",
        a: "No. Inference, retrieval, identity, policy and the ledger run inside your boundary. Updates arrive as signed bundles through your existing transfer procedure.",
    },
    {
        q: "How does it fit our existing tools?",
        a: "Agent identities are issued under your identity provider and PKI where possible, ledger events stream to your SIEM, and tickets bridge into the ITSM, CMMS or change process you already run.",
    },
    {
        q: "What does it cost?",
        a: "The assessment is fixed-scope and quoted in a working session. The pilot is quoted once the assessment has named the workflow, the systems and the hardware.",
    },
];

export const publicWork = [
    {
        name: "3W held-out-well",
        label: "Industrial AI · Evaluation",
        description: "A benchmark protocol that separates wells, publishes its split rules, and makes scoring inspectable.",
        limit: "Research protocol; a path to evaluate before deployment.",
        href: "https://github.com/sankalpsthakur/3w-held-out-well",
    },
    {
        name: "gridload-compact",
        label: "Compact AI · Load forecasting",
        description: "Small quantile forecasting models with an ONNX service, frozen configurations, and published evaluation logs.",
        limit: "Archive evaluation; no official ranking claimed.",
        href: "https://github.com/sankalpsthakur/gridload-compact",
    },
];
