const sections = [
  { title: "Mining and physical readiness", description: "Characterise what the land can safely support and whether future mining remains possible.", questions: [
    ["restoration", "Physical rehabilitation readiness", "From disturbed/unshaped to stable, soil-ready land", ["Not started", "Major earthworks required", "Partially prepared", "Stable and prepared", "Ready for use"]],
    ["futureMining", "Freedom from future mining", "Likelihood that the parcel will not be disturbed again", ["Likely to be re-mined", "Material uncertainty", "Possible", "Unlikely", "Permanent release"]],
    ["soil", "Soil and substrate suitability", "Depth, fertility, contamination and amendment needs", ["Severely constrained", "Highly constrained", "Manageable constraints", "Generally suitable", "Highly suitable"]],
    ["terrain", "Terrain stability and accessibility", "Slope, erosion, machinery access and safety", ["Unsuitable", "Major constraints", "Moderate constraints", "Suitable", "Highly suitable"]]
  ]},
  { title: "Climate, water and ecology", description: "Assess long-term ecological fit, not only whether a pilot can survive initial establishment.", questions: [
    ["water", "Reliable water availability", "Sustainable source, infrastructure, cost and competing demand", ["None", "Very limited", "Seasonal/costly", "Reliable with constraints", "Reliable and affordable"]],
    ["aridityFit", "Fit for drought-resilient uses", "Potential for low-water species, extensive or pastoral systems", ["Very low", "Low", "Moderate", "High", "Very high"]],
    ["ecologicalValue", "Ecological restoration value", "Connectivity, erosion control, habitat or biodiversity potential", ["Low", "Limited", "Moderate", "High", "Strategic"]]
  ]},
  { title: "Territory and capabilities", description: "Identify who can operate the project and whether the surrounding economy can support it.", questions: [
    ["settlement", "Proximity and relevance to communities", "Nearby settlements and realistic community use", ["Remote", "Weak relevance", "Moderate", "High", "Integral to local territory"]],
    ["labour", "Available labour and skills", "Agricultural, pastoral, technical or entrepreneurial capabilities", ["Absent", "Very limited", "Basic", "Relevant", "Strong and organised"]],
    ["infrastructure", "Infrastructure and market access", "Roads, power, storage, processing and buyers", ["Absent", "Very weak", "Partial", "Good", "Excellent"]],
    ["localOrganisation", "Local organisational capacity", "Cooperatives, associations, firms or credible operating partners", ["None", "Fragile", "Emerging", "Functional", "Strong track record"]]
  ]},
  { title: "Property, access and exclusion", description: "A project is viable only if its use and benefit rights match its technical design.", questions: [
    ["rights", "Clarity of ownership and use rights", "Legal title plus historical, customary and current claims", ["Contested", "Material ambiguity", "Partly documented", "Mostly clear", "Fully verified"]],
    ["historicalUse", "Compatibility with historical uses", "Past cultivation, grazing, passage or community expectations", ["Direct conflict", "Major tension", "Trade-offs required", "Mostly compatible", "Strong continuity"]],
    ["exclusion", "Feasibility of exclusion or controlled access", "Ability to protect assets and enforce agreed access rules", ["Impossible", "Very difficult", "Possible at high cost", "Feasible", "Established and legitimate"]],
    ["usufruct", "Feasibility of secure delegated use rights", "Capacity to grant enforceable usufruct, lease or stewardship rights", ["Not feasible", "Legally unclear", "Requires design", "Feasible", "Instrument available"]]
    ,["conflict", "Conflict and competing-claim risk", "Past or present claims, informal use, litigation, protest or damaged assets", ["Active/high", "Material evidence", "Possible/unverified", "Low", "No conflict after verification"]]
  ]},
  { title: "Governance and legitimacy", description: "Determine whether beneficiaries can be selected and value distributed through a legitimate process.", questions: [
    ["representation", "Legitimate community representation", "Credible process for identifying voices and aggregating preferences", ["Absent/contested", "Weak", "Partial", "Credible", "Strong and inclusive"]],
    ["benefitRules", "Feasibility of benefit-allocation rules", "Who receives access, income and employment, and on what basis", ["No viable basis", "High conflict risk", "Design required", "Broad agreement possible", "Rules established"]],
    ["maintenance", "Accountability for long-term maintenance", "Identifiable operator with incentives, capability and enforceable duties", ["No operator", "Unfunded/unclear", "Potential operator", "Credible arrangement", "Contracted and financed"]],
    ["coordination", "Institutional coordination capacity", "Mine, SQR, Future Is Mine, Act4Community, authorities and partners", ["Fragmented", "Weak", "Project-based", "Coordinated", "Integrated"]]
  ]},
  { title: "Economics and strategic fit", description: "Test whether value can persist after the initial OCP intervention.", questions: [
    ["market", "Demand and route to market", "Buyer, price logic, processing and commercial access", ["No market", "Speculative", "Potential", "Credible", "Contracted/proven"]],
    ["finance", "Lifecycle financial viability", "Investment, operating cost, time to revenue and subsidy dependence", ["Unsustainable", "Highly dependent", "Uncertain", "Plausible", "Robust"]],
    ["ocpFit", "OCP strategic and operational fit", "Contribution to rehabilitation obligations, SLO and territorial strategy", ["Weak", "Limited", "Moderate", "Strong", "Strategic"]],
    ["reversibility", "Reversibility and learning value", "Ability to pilot, learn and change course without locking in failure", ["Irreversible", "Low", "Moderate", "High", "Highly modular"]]
  ]}
];

const projects = [
  {
    code: "A", name: "Ecological restoration landscape", category: "Restoration and biodiversity",
    description: "Steppe restoration, habitat, erosion control and ecological corridors.",
    weights: { restoration:2, futureMining:1, soil:2, terrain:2, ecologicalValue:5, aridityFit:3, rights:1, historicalUse:1, ocpFit:2 },
    gates: [["restoration",1]],
    governance: "OCP-led ecological stewardship with defined monitoring responsibility; consultation on access and surrounding uses.",
    rights: "Ownership and conservation restrictions must be clear; controlled community access can remain compatible.",
    indicators: ["Stable landform", "Vegetation trajectory", "Erosion and habitat indicators", "Long-term stewardship cost"]
  },
  {
    code: "B", name: "Managed pastoral system", category: "Extensive territorial use",
    description: "Rotational grazing, Atriplex-based forage, fodder reserves and water points.",
    weights: { aridityFit:5, historicalUse:5, settlement:3, labour:3, rights:4, exclusion:3, representation:4, benefitRules:4, maintenance:3, water:2, conflict:4 },
    gates: [["rights",1],["representation",1]],
    governance: "Collective-resource governance with grazing calendar, stocking rules, recognised user group and local dispute mechanism.",
    rights: "Defined access rights are more important than individual ownership; exclusion must operate against outsiders and overuse.",
    indicators: ["Eligible users", "Carrying capacity", "Animal-water access", "Compliance with grazing rules"]
  },
  {
    code: "C", name: "Low-water orchard or agroforestry", category: "Productive resilient landscape",
    description: "Carob, argan, cactus, medicinal plants or mixed drought-resilient systems.",
    weights: { soil:3, water:2, aridityFit:5, labour:3, infrastructure:2, rights:4, exclusion:5, usufruct:5, localOrganisation:4, market:3, maintenance:5, finance:3, conflict:4 },
    gates: [["rights",2],["exclusion",2],["maintenance",2],["conflict",2]],
    governance: "Secure cooperative or enterprise stewardship agreement covering establishment, maintenance, harvest and benefit distribution.",
    rights: "Multi-year usufruct or stewardship rights must be secure enough to justify care before revenue begins.",
    indicators: ["Survival after establishment", "Maintenance compliance", "Time to first income", "Net community income"]
  },
  {
    code: "D", name: "High-value irrigated agriculture", category: "Intensive production",
    description: "Saffron, cumin, quinoa, orchards, horticulture or other market-led irrigated production.",
    weights: { soil:4, terrain:3, water:6, labour:4, infrastructure:5, rights:4, exclusion:5, usufruct:4, localOrganisation:4, market:6, finance:5, maintenance:4, conflict:4 },
    gates: [["water",3],["soil",2],["rights",2],["exclusion",3],["market",2],["maintenance",2],["conflict",2]],
    governance: "Commercial operating entity or cooperative with enforceable land, water, maintenance, quality and offtake arrangements.",
    rights: "Exclusive and stable use rights are essential because investment, water and crops are readily appropriable.",
    indicators: ["Water cost per unit", "Yield and quality", "Offtake secured", "Net margin and employment"]
  },
  {
    code: "E", name: "Solar or agrivoltaic use", category: "Energy and climate",
    description: "Solar generation, agrivoltaics or compatible carbon and energy infrastructure.",
    weights: { futureMining:5, terrain:5, infrastructure:5, rights:5, exclusion:4, finance:5, ocpFit:5, settlement:1, conflict:5 },
    gates: [["futureMining",3],["terrain",2],["rights",3],["exclusion",2],["infrastructure",2],["conflict",2]],
    governance: "OCP or concession-led asset governance, with explicit local benefit, access and land-use provisions.",
    rights: "Long-duration exclusive control is required; historical users and benefit expectations must be resolved before commitment.",
    indicators: ["Grid and access feasibility", "Land-use security", "Energy output", "Local benefit mechanism"]
  },
  {
    code: "F", name: "Research and circular-economy platform", category: "Experimentation and learning",
    description: "Experimental farms, soil reconstruction, composting, residue valorisation and demonstration sites.",
    weights: { restoration:2, futureMining:2, soil:2, infrastructure:4, coordination:5, ocpFit:5, reversibility:6, finance:2, rights:2 },
    gates: [["terrain",1],["coordination",2]],
    governance: "Time-bound research consortium with named owner, hypotheses, data rules, transition criteria and exit responsibility.",
    rights: "Temporary controlled-use rights can be sufficient, provided liabilities and post-pilot use are defined.",
    indicators: ["Learning objectives", "Evidence quality", "Replication potential", "Post-pilot decision"]
  },
  {
    code: "G", name: "Community and territorial infrastructure", category: "Social and public use",
    description: "Public space, recreation, training, ecotourism or community-serving infrastructure.",
    weights: { futureMining:4, terrain:4, settlement:6, infrastructure:4, rights:4, representation:6, benefitRules:4, coordination:4, maintenance:5, ocpFit:3, conflict:4 },
    gates: [["futureMining",3],["terrain",2],["rights",2],["representation",2],["maintenance",2]],
    governance: "Co-designed public-value project with a legitimate authority, community participation and funded long-term operator.",
    rights: "Public access and operating responsibility must be explicit; consultation alone does not establish legitimacy.",
    indicators: ["User demand", "Inclusive access", "Operating budget", "Utilisation and satisfaction"]
  },
  {
    code: "H", name: "Mixed-use rehabilitation landscape", category: "Integrated territorial transformation",
    description: "Zoned combination of restoration, grazing, agriculture, energy and community uses.",
    weights: { restoration:3, terrain:3, water:3, ecologicalValue:3, settlement:3, infrastructure:3, rights:5, historicalUse:3, representation:5, benefitRules:5, coordination:6, finance:3, ocpFit:4, conflict:5 },
    gates: [["rights",2],["representation",2],["coordination",3]],
    governance: "Territorial masterplan under a metagovernance body that coordinates zones, actors, timelines and cross-project effects.",
    rights: "A mapped bundle of ownership, access, usufruct, exclusion and benefit rights is required for each zone.",
    indicators: ["Integrated land-use plan", "Cross-project compatibility", "Distribution of value", "Territorial outcomes"]
  }
];

const targetedByCategory = {
  A: ["What ecological reference or future ecosystem is sought?", "Who will monitor the site after establishment?", "Which community uses must remain compatible with conservation?"],
  B: ["Which people or herds have legitimate grazing claims?", "Can a user group enforce stocking and seasonal-access rules?", "Where will animals obtain water and supplementary feed?", "How will outsiders and overuse be controlled?"],
  C: ["Can OCP grant secure multi-year cultivation and harvest rights?", "Who bears maintenance costs before the first harvest?", "Can livestock and unauthorised harvesting be effectively controlled?", "Who buys or processes the output?"],
  D: ["Is the water source legally, physically and financially sustainable?", "Is an offtake or market channel credible?", "Who carries crop, price and operating risk?", "Can exclusive occupation be secured for the investment horizon?"],
  E: ["Can OCP commit the land for the full asset life?", "Are historical users or claims resolved?", "What grid or energy infrastructure is available?", "What local-benefit arrangement accompanies exclusive occupation?"],
  F: ["What decision will the experiment inform?", "Who owns the data and the post-pilot liability?", "What are the success, replication and exit criteria?", "Which operating unit will absorb a successful result?"],
  G: ["Who has authority to define the public value sought?", "Who will operate and finance the facility after construction?", "How will inclusive access be protected?", "Does the location reflect actual demand rather than proximity alone?"],
  H: ["Which zones require different rights and operating regimes?", "Who arbitrates conflicts across component projects?", "How will dependencies between restoration, access and commercial uses be sequenced?", "What common territorial outcome holds the portfolio together?"]
};

const rightTypes = ["Legal title", "Access", "Passage", "Cultivation or grazing", "Harvest", "Exclusion", "Management and decisions", "Income and benefits", "Transfer or inheritance", "Future mining / re-entry", "Monitoring and audit", "Termination and reversion"];
const quickIds = new Set(["restoration","futureMining","soil","water","aridityFit","settlement","labour","rights","historicalUse","exclusion","conflict","representation","maintenance","market","ocpFit"]);

const statusOptions = ["Unknown", "Pending verification", "Manager estimate", "Verified evidence"];
const reviewOptions = ["Unreviewed","Tentatively accepted","Manager confirmed","Legally verified","Rejected / contradicted"];
const diagnostic = document.getElementById("diagnostic");
const byId = id => document.getElementById(id);
const escapeHtml = value => String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[ch]);
const siteName = byId("siteName"), basin = byId("basin"), manager = byId("manager"), assessmentDate = byId("assessmentDate");
const saveBtn = byId("saveBtn"), exportBtn = byId("exportBtn"), analyseBtn = byId("analyseBtn"), analyseBtnBottom = byId("analyseBtnBottom");
const sampleBtn = byId("sampleBtn"), resetBtn = byId("resetBtn"), results = byId("results"), resultsTitle = byId("resultsTitle");
const confidenceBadge = byId("confidenceBadge"), alerts = byId("alerts"), ranking = byId("ranking");
const verificationList = byId("verificationList"), nextStep = byId("nextStep"), completionText = byId("completionText"), progressBar = byId("progressBar");
const previousTenure = byId("previousTenure"), previousTenureStatus = byId("previousTenureStatus"), ocpSince = byId("ocpSince"), transferMethod = byId("transferMethod");
const tenureDocumentation = byId("tenureDocumentation"), rightObtained = byId("rightObtained"), addLandEvidenceBtn = byId("addLandEvidenceBtn"), landEvidenceList = byId("landEvidenceList");
const conflictSignal = byId("conflictSignal"), conflictEvidenceSource = byId("conflictEvidenceSource"), knownUses = byId("knownUses"), rightsNotes = byId("rightsNotes");
const latitude = byId("latitude"), longitude = byId("longitude"), locateBtn = byId("locateBtn"), drawBtn = byId("drawBtn"), finishDrawBtn = byId("finishDrawBtn"), clearBoundaryBtn = byId("clearBoundaryBtn"), mapStatus = byId("mapStatus");
const boundaryMetrics = byId("boundaryMetrics"), contextRadius = byId("contextRadius"), analyseContextBtn = byId("analyseContextBtn"), nearbyResults = byId("nearbyResults");
const showAllBtn = byId("showAllBtn"), pathway = byId("pathway"), pathwayTitle = byId("pathwayTitle"), pathwayIntro = byId("pathwayIntro"), targetedQuestions = byId("targetedQuestions");
const retainedRights = byId("retainedRights"), delegatedRights = byId("delegatedRights"), proposedOperator = byId("proposedOperator"), beneficiaries = byId("beneficiaries"), rightsDuration = byId("rightsDuration"), terminationCondition = byId("terminationCondition");
const savePathwayBtn = byId("savePathwayBtn"), refineBtn = byId("refineBtn"), refinedOutput = byId("refinedOutput"), changeCategoryBtn = byId("changeCategoryBtn");
let selectedCategory = null, pathways = {}, landEvidence = [], fullQuestionnaire = false;
let map, siteMarker, boundaryLayer, contextLayer, drawing = false, boundaryPoints = [], nearbyContext = null;

sections.forEach((section, sectionIndex) => {
  const el = document.createElement("section");
  el.className = "diagnostic-section panel";
  el.innerHTML = `<p class="section-label">Diagnostic ${sectionIndex + 1}</p><h2>${section.title}</h2><p>${section.description}</p><div class="question-grid"></div>`;
  const grid = el.querySelector(".question-grid");
  section.questions.forEach(([id, title, help, options]) => {
    const q = document.createElement("div");
    q.className = "question";
    q.dataset.question = id;
    q.innerHTML = `<div class="question-title">${title}<small>${help}</small></div>
      <select class="value" id="${id}" aria-label="${title}">${options.map((o,i)=>`<option value="${i}" ${i===2?'selected':''}>${o}</option>`).join("")}</select>
      <select class="evidence" id="${id}Status" aria-label="Evidence status for ${title}">${statusOptions.map((o,i)=>`<option value="${i}">${o}</option>`).join("")}</select>`;
    grid.appendChild(q);
  });
  diagnostic.appendChild(el);
});

function applyQuestionMode() {
  document.querySelectorAll(".diagnostic-section").forEach(section => {
    let visible = 0;
    section.querySelectorAll(".question").forEach(q => {
      const show = fullQuestionnaire || quickIds.has(q.dataset.question);
      q.classList.toggle("hidden-question", !show); if (show) visible++;
    });
    section.classList.toggle("hidden-section", visible === 0);
  });
  showAllBtn.textContent = fullQuestionnaire ? "Show rapid diagnostic only" : "Show full evidence questionnaire";
}
applyQuestionMode();

function questionMap() {
  const data = {};
  document.querySelectorAll(".question").forEach(q => {
    const id = q.dataset.question;
    data[id] = { value: Number(q.querySelector(".value").value), status: Number(q.querySelector(".evidence").value) };
  });
  return data;
}

function allData() {
  return {
    schemaVersion: 1,
    metadata: { siteName: siteName.value, basin: basin.value, manager: manager.value, assessmentDate: assessmentDate.value },
    spatial: { latitude: latitude.value, longitude: longitude.value, boundary: boundaryPoints, contextRadius:contextRadius.value, nearbyContext },
    landHistory: { previousTenure:previousTenure.value, tenureDocumentation:tenureDocumentation.value, rightObtained:rightObtained.value, previousTenureStatus:previousTenureStatus.value, ocpSince:ocpSince.value, transferMethod:transferMethod.value, conflictSignal:conflictSignal.value, conflictEvidenceSource:conflictEvidenceSource.value, knownUses:knownUses.value, rightsNotes:rightsNotes.value, evidence:landEvidence },
    diagnostic: questionMap(), selectedCategory, pathways, savedAt: new Date().toISOString()
  };
}

function applyData(data) {
  if (!data) return;
  Object.entries(data.metadata || {}).forEach(([key,value]) => { const el = document.getElementById(key); if (el) el.value = value || ""; });
  Object.entries(data.diagnostic || {}).forEach(([id,item]) => {
    const value = document.getElementById(id), status = document.getElementById(`${id}Status`);
    if (value) value.value = item.value; if (status) status.value = item.status;
  });
  const history={...(data.landHistory||{})};
  if(history.previousTenure==="state")history.previousTenure="state_private";
  const oldTransfer={"Purchase by agreement":"Purchase or amicable transfer","Expropriation":"Expropriation for public utility","Administrative allocation":"Transfer by State or public body","Lease or concession":"Lease","Land exchange":"Exchange","Several successive transfers":"Several successive instruments"};
  if(oldTransfer[history.transferMethod])history.transferMethod=oldTransfer[history.transferMethod];
  const oldReview={"Unknown":"Unreviewed","Reported / pending":"Tentatively accepted","Manager assessment":"Manager confirmed"};
  if(oldReview[history.previousTenureStatus])history.previousTenureStatus=oldReview[history.previousTenureStatus];
  Object.entries(history).forEach(([key,value]) => { const el=byId(key); if(el) el.value=value ?? ""; });
  landEvidence=Array.isArray(history.evidence)?history.evidence:[]; renderLandEvidence();
  if (data.spatial) {
    latitude.value=data.spatial.latitude || ""; longitude.value=data.spatial.longitude || ""; boundaryPoints=data.spatial.boundary || [];
    contextRadius.value=data.spatial.contextRadius || "10000"; nearbyContext=data.spatial.nearbyContext || null;
    if (latitude.value && longitude.value) locateMap(false);
    renderBoundary();
    renderNearbyContext();
  }
  pathways=data.pathways || {}; selectedCategory=data.selectedCategory || null;
  if (selectedCategory) openPathway(selectedCategory, false);
  updateEvidenceUI();
}

function persistSilently() { localStorage.setItem("rehabDiagnostic",JSON.stringify(allData())); }
function newEvidenceLead() {
  landEvidence.push({id:crypto.randomUUID?.()||String(Date.now()),claim:"",sourceType:"Open source",sourceReference:"",recordDate:"",reviewStatus:"Unreviewed"});
  renderLandEvidence(); persistSilently();
}
function renderLandEvidence() {
  if(!landEvidence.length){landEvidenceList.innerHTML='<p class="map-status">No evidence leads recorded yet.</p>';return;}
  landEvidenceList.innerHTML=landEvidence.map((item,i)=>`<div class="evidence-item" data-index="${i}">
    <label class="evidence-claim">Claim or finding<input data-field="claim" value="${escapeHtml(item.claim||"")}" placeholder="e.g. parcel reportedly acquired by expropriation"></label>
    <label>Evidence type<select data-field="sourceType">${["Open source","Manager knowledge","OCP archive","Legal document","Community account","Other"].map(x=>`<option ${item.sourceType===x?'selected':''}>${x}</option>`).join("")}</select></label>
    <label>Document date<input data-field="recordDate" value="${escapeHtml(item.recordDate||"")}" placeholder="Year or date"></label>
    <label class="evidence-source">Source URL or reference<input data-field="sourceReference" value="${escapeHtml(item.sourceReference||"")}" placeholder="URL, title, archive or file reference"></label>
    <label>Review status<select data-field="reviewStatus">${reviewOptions.map(x=>`<option ${item.reviewStatus===x?'selected':''}>${x}</option>`).join("")}</select></label>
    <button class="button ghost danger remove-evidence" type="button">Remove</button>
  </div>`).join("");
  landEvidenceList.querySelectorAll(".evidence-item").forEach(row=>{
    const i=Number(row.dataset.index);
    row.querySelectorAll("[data-field]").forEach(el=>el.addEventListener("change",()=>{landEvidence[i][el.dataset.field]=el.value;persistSilently();}));
    row.querySelector(".remove-evidence").addEventListener("click",()=>{landEvidence.splice(i,1);renderLandEvidence();persistSilently();});
  });
}

function updateEvidenceUI() {
  const questions = [...document.querySelectorAll(".question")];
  let points = 0;
  questions.forEach(q => {
    const status = Number(q.querySelector(".evidence").value);
    q.classList.toggle("status-verified", status === 3);
    q.classList.toggle("status-pending", status === 1);
    points += [0, .25, .55, 1][status];
  });
  const pct = Math.round(points / questions.length * 100);
  completionText.textContent = `${pct}% evidenced`;
  progressBar.style.width = `${pct}%`;
}

function analyse() {
  const data = questionMap();
  const pending = [];
  document.querySelectorAll(".question").forEach(q => {
    const status = Number(q.querySelector(".evidence").value);
    if (status < 2) pending.push({ id:q.dataset.question, title:q.querySelector(".question-title").childNodes[0].textContent.trim(), status });
  });
  const confidence = Math.round(Object.values(data).reduce((s,x)=>s+[0,.25,.55,1][x.status],0) / Object.keys(data).length * 100);
  const ranked = projects.map(project => {
    let weighted = 0, total = 0;
    Object.entries(project.weights).forEach(([id,w]) => { weighted += (data[id]?.value ?? 2) * w; total += 4*w; });
    const score = Math.round(weighted / total * 100);
    const blocked = [], unresolved = [];
    project.gates.forEach(([id,min]) => {
      const item = data[id];
      if (!item || item.status < 2) unresolved.push(id);
      else if (item.value < min) blocked.push(id);
    });
    const status = blocked.length ? "Not currently feasible" : unresolved.length ? "Conditional" : "Feasible for appraisal";
    return { ...project, score, blocked, unresolved, status };
  }).sort((a,b) => {
    const penalty = x => x.blocked.length*35 + x.unresolved.length*6;
    return (b.score-penalty(b)) - (a.score-penalty(a));
  });

  results.classList.remove("hidden");
  setStage(1);
  resultsTitle.textContent = `${siteName.value || "Site"}: prioritised project archetypes`;
  confidenceBadge.textContent = `${confidence}% evidence confidence`;
  const historyFlags=[];
  if(previousTenure.value==="soulaliyat") historyFlags.push("The land is reported as formerly soulaliyat; identify the rights-holding collective, transfer mechanism, compensation history and continuing uses.");
  if(["historical","current_informal","active"].includes(conflictSignal.value)) historyFlags.push("A conflict or competing claim has been reported. This evidence affects suitability immediately even before legal verification is complete.");
  alerts.innerHTML = `${pending.length?`<div class="alert">${pending.length} diagnostic items remain unknown or pending verification. Rankings are provisional and will update as evidence is confirmed.</div>`:""}${historyFlags.map(x=>`<div class="alert">${x}</div>`).join("")}`;
  ranking.innerHTML = ranked.map((p,i) => {
    const gateText = p.blocked.length ? `Fails current gates: ${p.blocked.map(labelFor).join(", ")}` : p.unresolved.length ? `Verify gates: ${p.unresolved.map(labelFor).join(", ")}` : "All minimum gates evidenced";
    const fit = topDrivers(p, data);
    return `<article class="project-card">
      <div class="project-summary" role="button" tabindex="0" aria-expanded="false">
        <div class="rank-number">${i+1}</div>
        <div class="project-name"><strong>${p.code}. ${p.name}</strong><span>${p.category}</span><span class="status-pill ${p.status==='Conditional'?'conditional':''}">${p.status}</span></div>
        <div class="score">${p.score}/100</div>
        <div class="project-reason">${fit}. ${gateText}.</div><div class="chevron">⌄</div>
      </div>
      <div class="project-detail">
        <div><h4>Project logic</h4><p>${p.description}</p></div>
        <div><h4>Required governance</h4><p>${p.governance}</p></div>
        <div><h4>Rights specification</h4><p>${p.rights}</p></div>
        <div><h4>Evaluation indicators</h4><ul>${p.indicators.map(x=>`<li>${x}</li>`).join("")}</ul><button class="select-project" data-code="${p.code}">Explore this category</button></div>
      </div>
    </article>`;
  }).join("");
  ranking.querySelectorAll(".project-summary").forEach(el => {
    const toggle=()=>{ const card=el.parentElement, open=card.classList.toggle("open"); el.setAttribute("aria-expanded",open); };
    el.addEventListener("click",toggle); el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle();}});
  });
  ranking.querySelectorAll(".select-project").forEach(btn => btn.addEventListener("click", e => { e.stopPropagation(); openPathway(btn.dataset.code); }));
  verificationList.innerHTML = pending.length ? pending.map(x=>`<li>${x.title} — ${x.status===1?'pending verification':'currently unknown'}</li>`).join("") : "<li>No unresolved diagnostic items.</li>";
  const top = ranked.find(x=>!x.blocked.length) || ranked[0];
  nextStep.textContent = top.unresolved.length ? `Verify the binding conditions for ${top.name.toLowerCase()} before comparing detailed project variants or commissioning a pilot.` : `Develop a pre-feasibility concept for ${top.name.toLowerCase()}, including its rights instrument, operating entity, beneficiaries and lifecycle economics.`;
  results.scrollIntoView({behavior:"smooth",block:"start"});
}

function labelFor(id) {
  const q = document.querySelector(`[data-question="${id}"] .question-title`);
  return q ? q.childNodes[0].textContent.trim().toLowerCase() : id;
}
function topDrivers(project, data) {
  const ranked = Object.entries(project.weights).map(([id,w])=>({id, contribution:(data[id]?.value??2)*w})).sort((a,b)=>b.contribution-a.contribution).slice(0,3);
  return `Strongest fit: ${ranked.map(x=>labelFor(x.id)).join(", ")}`;
}

function setStage(index) {
  document.querySelectorAll(".workflow span").forEach((el,i)=>el.classList.toggle("active",i===index));
}

function currentPathwayData() {
  if (!selectedCategory) return null;
  const answers={};
  targetedQuestions.querySelectorAll(".targeted-item").forEach((el,i)=>{
    answers[i]={answer:el.querySelector("textarea").value,status:el.querySelector("select").value};
  });
  return {
    answers,
    retained:[...retainedRights.querySelectorAll("input:checked")].map(x=>x.value),
    delegated:[...delegatedRights.querySelectorAll("input:checked")].map(x=>x.value),
    proposedOperator:proposedOperator.value, beneficiaries:beneficiaries.value, rightsDuration:rightsDuration.value, terminationCondition:terminationCondition.value
  };
}

function saveCurrentPathway(showFeedback=true) {
  if (!selectedCategory) return;
  pathways[selectedCategory]=currentPathwayData();
  localStorage.setItem("rehabDiagnostic",JSON.stringify(allData()));
  if(showFeedback){savePathwayBtn.textContent="Saved";setTimeout(()=>savePathwayBtn.textContent="Save pathway",1100);}
}

function openPathway(code, scroll=true) {
  if (selectedCategory && selectedCategory!==code) saveCurrentPathway(false);
  selectedCategory=code;
  const project=projects.find(x=>x.code===code), existing=pathways[code] || {};
  pathway.classList.remove("hidden"); setStage(2);
  pathwayTitle.textContent=`${project.code}. ${project.name}`;
  pathwayIntro.textContent=`The category remains provisional. Answer only what is currently known; unresolved questions will become targeted verification tasks. ${project.governance}`;
  targetedQuestions.innerHTML=targetedByCategory[code].map((q,i)=>`<div class="targeted-item"><label>${q}<textarea rows="3" placeholder="Record the current answer, assumption or observation">${existing.answers?.[i]?.answer || ""}</textarea></label><label>Evidence status<select>${statusOptions.map((x,j)=>`<option ${existing.answers?.[i]?.status===x?'selected':''}>${x}</option>`).join("")}</select></label></div>`).join("");
  const defaultRetained=["Legal title","Future mining / re-entry","Monitoring and audit","Termination and reversion"];
  const defaultDelegated=["Access","Cultivation or grazing","Harvest","Management and decisions","Income and benefits"];
  retainedRights.innerHTML=rightTypes.map(r=>`<label class="right-check"><input type="checkbox" value="${r}" ${(existing.retained || defaultRetained).includes(r)?'checked':''}>${r}</label>`).join("");
  delegatedRights.innerHTML=rightTypes.map(r=>`<label class="right-check"><input type="checkbox" value="${r}" ${(existing.delegated || defaultDelegated).includes(r)?'checked':''}>${r}</label>`).join("");
  proposedOperator.value=existing.proposedOperator || ""; beneficiaries.value=existing.beneficiaries || ""; rightsDuration.value=existing.rightsDuration || ""; terminationCondition.value=existing.terminationCondition || "";
  refinedOutput.innerHTML="";
  if(scroll) pathway.scrollIntoView({behavior:"smooth",block:"start"});
}

function refineRecommendation() {
  saveCurrentPathway(false);
  const project=projects.find(x=>x.code===selectedCategory), p=pathways[selectedCategory];
  const unanswered=Object.values(p.answers).filter(x=>!x.answer.trim()).length;
  const unverified=Object.values(p.answers).filter(x=>x.status!=="Verified evidence").length;
  const overlapping=p.retained.filter(x=>p.delegated.includes(x));
  const missing=[];
  if(!p.proposedOperator) missing.push("operator"); if(!p.beneficiaries) missing.push("beneficiaries"); if(!p.rightsDuration) missing.push("duration");
  refinedOutput.innerHTML=`<div class="refined-card"><h3>Refined pathway assessment</h3><p><strong>${project.name}</strong> remains suitable for development as a project concept, subject to its feasibility gates and the rights architecture below.</p><p>${unanswered} category-specific questions are unanswered and ${unverified} are not yet supported by verified evidence. ${missing.length?`The proposed ${missing.join(", ")} still need to be defined.`:"The operating identity, beneficiaries and duration have been provisionally defined."}</p>${overlapping.length?`<p><strong>Rights requiring clarification:</strong> ${overlapping.join(", ")} are currently marked as both retained and delegated. This may represent shared authority, but the division must be specified.</p>`:""}<p><strong>Next verification priority:</strong> ${unanswered?"complete the unanswered project-specific questions":"verify the assumptions most capable of changing feasibility"}, while preserving this category as a reversible working hypothesis.</p></div>`;
  setStage(3); refinedOutput.scrollIntoView({behavior:"smooth",block:"nearest"});
}

function initMap() {
  if (typeof L === "undefined") { mapStatus.textContent="Map library could not load. Coordinates can still be recorded manually."; return; }
  map=L.map("map").setView([32.88,-6.91],11);
  const street=L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap contributors"});
  const satellite=L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{maxZoom:19,attribution:"Imagery © Esri and contributors"});
  street.addTo(map); L.control.layers({Street:street,Satellite:satellite}).addTo(map);
  map.on("click",e=>{
    if(!drawing) return;
    nearbyContext=null; renderNearbyContext();
    boundaryPoints.push([Number(e.latlng.lat.toFixed(6)),Number(e.latlng.lng.toFixed(6))]); renderBoundary();
  });
}

function locateMap(zoom=true) {
  const lat=Number(latitude.value), lng=Number(longitude.value);
  if(!Number.isFinite(lat)||!Number.isFinite(lng)){mapStatus.textContent="Enter valid latitude and longitude.";return;}
  if(map){ if(siteMarker)siteMarker.remove(); siteMarker=L.marker([lat,lng]).addTo(map).bindPopup("Site reference point"); if(zoom)map.setView([lat,lng],14); }
  mapStatus.textContent=boundaryPoints.length?`${boundaryPoints.length}-vertex provisional boundary recorded.`:"Reference point recorded; boundary not yet drawn.";
}
function renderBoundary() {
  if(map){
    if(boundaryLayer)boundaryLayer.remove();
    if(boundaryPoints.length){boundaryLayer=L.polygon(boundaryPoints,{color:"#bd7b2a",weight:3,fillOpacity:.18}).addTo(map); if(boundaryPoints.length>2)map.fitBounds(boundaryLayer.getBounds(),{padding:[20,20]});}
  }
  mapStatus.textContent=boundaryPoints.length<3?`${boundaryPoints.length} point(s). Add at least three vertices.`:`${boundaryPoints.length}-vertex provisional operational boundary. Legal and mine-GIS verification required.`;
  renderBoundaryMetrics();
}
function haversine(a,b) {
  const rad=Math.PI/180, lat1=a[0]*rad, lat2=b[0]*rad, dLat=(b[0]-a[0])*rad, dLon=(b[1]-a[1])*rad;
  const h=Math.sin(dLat/2)**2+Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLon/2)**2;
  return 6371000*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));
}
function boundaryMeasurements() {
  if(boundaryPoints.length<3)return null;
  const lat0=boundaryPoints.reduce((s,p)=>s+p[0],0)/boundaryPoints.length, rad=Math.PI/180, earth=6371000;
  const xy=boundaryPoints.map(([lat,lng])=>[lng*rad*earth*Math.cos(lat0*rad),lat*rad*earth]);
  let twiceArea=0, perimeter=0;
  for(let i=0;i<xy.length;i++){const j=(i+1)%xy.length;twiceArea+=xy[i][0]*xy[j][1]-xy[j][0]*xy[i][1];perimeter+=haversine(boundaryPoints[i],boundaryPoints[j]);}
  return {areaM2:Math.abs(twiceArea)/2,perimeterM:perimeter};
}
function renderBoundaryMetrics() {
  const m=boundaryMeasurements();
  boundaryMetrics.innerHTML=m?`<strong>Boundary measures</strong><span>${(m.areaM2/10000).toLocaleString(undefined,{maximumFractionDigits:2})} ha · ${(m.areaM2/1e6).toLocaleString(undefined,{maximumFractionDigits:3})} km² · ${(m.perimeterM/1000).toLocaleString(undefined,{maximumFractionDigits:2})} km perimeter</span><small>Calculated from the provisional operational boundary.</small>`:`<strong>Boundary measures</strong><span>Draw at least three points to calculate area and perimeter.</span>`;
}
function contextCentre() {
  const pts=boundaryPoints.length>=3?boundaryPoints:null;
  if(pts)return [pts.reduce((s,p)=>s+p[0],0)/pts.length,pts.reduce((s,p)=>s+p[1],0)/pts.length];
  const lat=Number(latitude.value),lng=Number(longitude.value); return Number.isFinite(lat)&&Number.isFinite(lng)?[lat,lng]:null;
}
function pointInBoundary([lat,lng]) {
  if(boundaryPoints.length<3)return false; let inside=false;
  for(let i=0,j=boundaryPoints.length-1;i<boundaryPoints.length;j=i++){
    const [yi,xi]=boundaryPoints[i],[yj,xj]=boundaryPoints[j];
    if(((yi>lat)!==(yj>lat))&&(lng<(xj-xi)*(lat-yi)/(yj-yi)+xi))inside=!inside;
  }
  return inside;
}
function distanceToBoundary(pos) {
  if(boundaryPoints.length<3)return {distance:haversine(contextCentre(),pos),basis:"site reference point"};
  if(pointInBoundary(pos))return {distance:0,basis:"provisional boundary perimeter"};
  const lat0=pos[0]*Math.PI/180, scaleX=111320*Math.cos(lat0), scaleY=110540;
  const p=[pos[1]*scaleX,pos[0]*scaleY]; let minimum=Infinity;
  for(let i=0;i<boundaryPoints.length;i++){
    const a0=boundaryPoints[i],b0=boundaryPoints[(i+1)%boundaryPoints.length],a=[a0[1]*scaleX,a0[0]*scaleY],b=[b0[1]*scaleX,b0[0]*scaleY];
    const dx=b[0]-a[0],dy=b[1]-a[1],den=dx*dx+dy*dy,t=den?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/den)):0;
    minimum=Math.min(minimum,Math.hypot(p[0]-(a[0]+t*dx),p[1]-(a[1]+t*dy)));
  }
  return {distance:minimum,basis:"provisional boundary perimeter"};
}
function elementCentre(el) { return el.type==="node"?[el.lat,el.lon]:el.center?[el.center.lat,el.center.lon]:null; }
function readablePopulation(value) { const n=Number(String(value||"").replace(/[^0-9.]/g,"")); return Number.isFinite(n)&&n>0?n:null; }
async function analyseNearbyContext() {
  const centre=contextCentre(); if(!centre){nearbyResults.innerHTML="<p>Enter coordinates or draw a boundary first.</p>";return;}
  const radius=Number(contextRadius.value), [lat,lng]=centre;
  const boundaryReach=boundaryPoints.length>=3?Math.max(...boundaryPoints.map(p=>haversine(centre,p))):0, queryRadius=Math.ceil(radius+boundaryReach);
  const query=`[out:json][timeout:18];(node[\"place\"~\"^(city|town|village|hamlet)$\"](around:${queryRadius},${lat},${lng});way[\"highway\"~\"^(motorway|trunk|primary|secondary|tertiary)$\"][\"name\"](around:${queryRadius},${lat},${lng}););out tags center 250;`;
  analyseContextBtn.disabled=true; analyseContextBtn.textContent="Analysing…"; nearbyResults.innerHTML="<p>Reading available settlement and road data…</p>";
  try {
    const endpoints=["https://overpass.private.coffee/api/interpreter","https://overpass-api.de/api/interpreter","https://ovp.dresel.systems/api-af/interpreter"];
    let json=null,lastError=null;
    for(const endpoint of endpoints){
      const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),20000);
      try {
        const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},body:new URLSearchParams({data:query}),signal:controller.signal});
        if(!response.ok)throw new Error(`server returned ${response.status}`);
        json=await response.json(); break;
      } catch(error) { lastError=error.name==="AbortError"?new Error("server timed out"):error; }
      finally { clearTimeout(timer); }
    }
    if(!json)throw lastError||new Error("all map services were unavailable");
    const settlements=new Map(), roads=new Map();
    json.elements.forEach(el=>{
      const tags=el.tags||{}, pos=elementCentre(el); if(!pos)return; const proximity=distanceToBoundary(pos); if(proximity.distance>radius)return;
      if(tags.place){const name=tags.name||tags["name:fr"]||"Unnamed settlement", key=name.toLowerCase(), item={name,type:tags.place,distance:proximity.distance,distanceBasis:proximity.basis,population:readablePopulation(tags.population),populationDate:tags["population:date"]||null,populationSource:tags["source:population"]||"OpenStreetMap",reviewStatus:"Unreviewed",pos}; const old=settlements.get(key); if(!old||item.distance<old.distance)settlements.set(key,item);}
      if(tags.highway){const name=tags.name||tags.ref; if(name){const key=name.toLowerCase(), item={name,type:tags.highway,distance:proximity.distance,distanceBasis:`${proximity.basis} (using mapped road-segment centre)`,pos}; const old=roads.get(key); if(!old||item.distance<old.distance)roads.set(key,item);}}
    });
    nearbyContext={analysedAt:new Date().toISOString(),centre,radius,distanceBasis:boundaryPoints.length>=3?"provisional boundary perimeter":"site reference point",settlements:[...settlements.values()].sort((a,b)=>a.distance-b.distance).slice(0,20),roads:[...roads.values()].sort((a,b)=>a.distance-b.distance).slice(0,20)};
    renderNearbyContext(); saveDraft();
  } catch(error) { nearbyResults.innerHTML=`<p>Nearby analysis could not be completed: ${error.message}. Try again later; the boundary record is unaffected.</p>`; }
  finally { analyseContextBtn.disabled=false; analyseContextBtn.textContent="Analyse surroundings"; }
}
function renderNearbyContext() {
  if(contextLayer){contextLayer.remove();contextLayer=null;}
  if(!nearbyContext){nearbyResults.innerHTML="<p>No nearby-context analysis recorded.</p>";return;}
  const settlements=nearbyContext.settlements||[], roads=nearbyContext.roads||[], withPop=settlements.filter(x=>x.population), knownPopulation=withPop.reduce((s,x)=>s+x.population,0);
  nearbyResults.innerHTML=`<article class="villages-card"><h4>${settlements.length} settlements found</h4>${settlements.length?settlements.map((x,i)=>`<div class="village-review" data-index="${i}"><div><strong>${escapeHtml(x.name)}</strong><br><small>${escapeHtml(x.type)} · ${(x.distance/1000).toFixed(1)} km from ${escapeHtml(x.distanceBasis||nearbyContext.distanceBasis||"analysis centre")}<br>Population source: ${escapeHtml(x.populationSource||"OpenStreetMap / manager entry")}</small></div><label>Population estimate<input type="number" min="0" data-field="population" value="${x.population||""}" placeholder="Unknown"></label><label>Population year<input data-field="populationDate" value="${escapeHtml(x.populationDate||"")}" placeholder="Unknown"></label><label>Manager review<select data-field="reviewStatus">${reviewOptions.map(o=>`<option ${x.reviewStatus===o?'selected':''}>${o}</option>`).join("")}</select></label></div>`).join(""):"<p>None recorded in map data.</p>"}</article><article><h4>Population coverage</h4><p>${withPop.length?`${knownPopulation.toLocaleString()} residents recorded across ${withPop.length} of ${settlements.length} settlements.`:"No population figures are attached to the settlements found."}</p><p>Each figure remains provisional until reviewed.</p></article><article><h4>${roads.length} named major roads found</h4><ul>${roads.slice(0,8).map(x=>`<li>${escapeHtml(x.name)} (${escapeHtml(x.type)}) · ${(x.distance/1000).toFixed(1)} km</li>`).join("")||"<li>None recorded in map data</li>"}</ul></article><p class="context-note">OpenStreetMap-derived screening result within ${(nearbyContext.radius/1000).toFixed(0)} km. Settlement distance is measured from ${escapeHtml(nearbyContext.distanceBasis||"the analysis centre")}. Road distance uses the mapped road-segment centre. Population is incomplete where settlements lack a figure and must not be treated as a full census estimate.</p>`;
  nearbyResults.querySelectorAll(".village-review").forEach(row=>{const i=Number(row.dataset.index);row.querySelectorAll("[data-field]").forEach(el=>el.addEventListener("change",()=>{settlements[i][el.dataset.field]=el.dataset.field==="population"?readablePopulation(el.value):el.value;nearbyContext.settlements=settlements;persistSilently();renderNearbyContext();}));});
  if(map&&typeof L!=="undefined") { contextLayer=L.layerGroup().addTo(map); settlements.slice(0,20).forEach(x=>L.circleMarker(x.pos,{radius:5,color:"#0e6b4f",fillOpacity:.8}).bindTooltip(`${escapeHtml(x.name)} · ${(x.distance/1000).toFixed(1)} km`).addTo(contextLayer)); }
}
function syncConflictEvidence() {
  const mapValue={unknown:2,none_reported:3,historical:2,current_informal:1,active:0};
  const value=byId("conflict"), status=byId("conflictStatus");
  if(value)value.value=mapValue[conflictSignal.value] ?? 2;
  if(status)status.value=conflictSignal.value==="unknown"?0:Math.max(1,conflictEvidenceSource.selectedIndex);
  updateEvidenceUI();
}

function saveDraft() { localStorage.setItem("rehabDiagnostic", JSON.stringify(allData())); saveBtn.textContent="Saved"; setTimeout(()=>saveBtn.textContent="Save draft",1200); }
function exportDiagnostic() {
  const blob = new Blob([JSON.stringify(allData(),null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=`${(siteName.value||"rehabilitation-site").toLowerCase().replace(/[^a-z0-9]+/g,"-")}-diagnostic.json`; a.click(); URL.revokeObjectURL(a.href);
}
function isDiagnosticFile(data) {
  return data && typeof data === "object" && !Array.isArray(data) &&
    data.metadata && typeof data.metadata === "object" &&
    data.diagnostic && typeof data.diagnostic === "object";
}
async function importDiagnostic(file) {
  if (!file) return;
  try {
    if (file.size > 2 * 1024 * 1024) throw new Error("The selected file is larger than 2 MB.");
    const data=JSON.parse(await file.text());
    if (!isDiagnosticFile(data)) throw new Error("This is not a valid rehabilitation diagnostic export.");
    if (!confirm("Replace the diagnostic currently open in this browser with the imported record?")) return;
    applyData(data);
    localStorage.setItem("rehabDiagnostic",JSON.stringify(allData()));
    results.classList.add("hidden");
    importBtn.textContent="Imported";
    setTimeout(()=>importBtn.textContent="Import diagnostic",1400);
  } catch (error) {
    alert(`Import failed: ${error.message}`);
  } finally {
    importFile.value="";
  }
}
function loadSample() {
  const values={restoration:3,futureMining:4,soil:2,terrain:3,water:1,aridityFit:4,ecologicalValue:3,settlement:4,labour:3,infrastructure:2,localOrganisation:2,rights:3,historicalUse:1,exclusion:1,usufruct:2,conflict:1,representation:1,benefitRules:1,maintenance:2,coordination:2,market:2,finance:2,ocpFit:4,reversibility:3};
  siteName.value="Illustrative semi-arid parcel"; basin.value="Khouribga"; manager.value="Diagnostic workshop";
  previousTenure.value="soulaliyat"; tenureDocumentation.value="unknown"; rightObtained.value="Full ownership"; previousTenureStatus.value="Tentatively accepted"; transferMethod.value="Expropriation for public utility"; conflictSignal.value="current_informal"; conflictEvidenceSource.selectedIndex=1; knownUses.value="Reported seasonal grazing by neighbouring herders.";
  latitude.value="32.88"; longitude.value="-6.91"; locateMap();
  Object.entries(values).forEach(([id,value])=>{document.getElementById(id).value=value;document.getElementById(`${id}Status`).value=["rights","historicalUse","exclusion","conflict","representation","benefitRules"].includes(id)?1:2;});
  updateEvidenceUI();
}
function clearAll() { if (!confirm("Clear all diagnostic information stored in this browser?")) return; localStorage.removeItem("rehabDiagnostic"); location.reload(); }

document.querySelectorAll(".evidence").forEach(x=>x.addEventListener("change",updateEvidenceUI));
saveBtn.addEventListener("click",saveDraft); exportBtn.addEventListener("click",exportDiagnostic);
importBtn.addEventListener("click",()=>importFile.click()); importFile.addEventListener("change",()=>importDiagnostic(importFile.files[0]));
analyseBtn.addEventListener("click",analyse); analyseBtnBottom.addEventListener("click",analyse);
sampleBtn.addEventListener("click",loadSample); resetBtn.addEventListener("click",clearAll);
showAllBtn.addEventListener("click",()=>{fullQuestionnaire=!fullQuestionnaire;applyQuestionMode();});
locateBtn.addEventListener("click",()=>locateMap());
drawBtn.addEventListener("click",()=>{drawing=!drawing;drawBtn.textContent=drawing?"Click map to add points":"Draw boundary";mapStatus.textContent=drawing?"Drawing active: click around the operational unit, then finish.":mapStatus.textContent;});
finishDrawBtn.addEventListener("click",()=>{drawing=false;drawBtn.textContent="Draw boundary";renderBoundary();});
clearBoundaryBtn.addEventListener("click",()=>{drawing=false;boundaryPoints=[];nearbyContext=null;drawBtn.textContent="Draw boundary";renderBoundary();renderNearbyContext();});
analyseContextBtn.addEventListener("click",analyseNearbyContext);
addLandEvidenceBtn.addEventListener("click",newEvidenceLead);
conflictSignal.addEventListener("change",syncConflictEvidence); conflictEvidenceSource.addEventListener("change",syncConflictEvidence);
savePathwayBtn.addEventListener("click",()=>saveCurrentPathway(true)); refineBtn.addEventListener("click",refineRecommendation);
changeCategoryBtn.addEventListener("click",()=>{saveCurrentPathway(false);pathway.classList.add("hidden");setStage(1);results.scrollIntoView({behavior:"smooth",block:"start"});});
assessmentDate.value = new Date().toISOString().slice(0,10);
initMap();
applyData(JSON.parse(localStorage.getItem("rehabDiagnostic") || "null"));
renderLandEvidence();
updateEvidenceUI();
