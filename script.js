// Settings: add your Fiverr link. Keep SHOW_CONTACT false for the Fiverr version.
const FIVERR_URL = "";
const SHOW_CONTACT = false;

const $ = id => document.getElementById(id);
const cards = (id, list, tag = "div") =>
  $(id).innerHTML = list.map(x => `<${tag} class="card">${x}</${tag}>`).join("");
const table = rows => `<table>${rows.map(r => `<tr>${r.split("|").map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const titled = list => list.map(([t, d]) => `<h3>${t}</h3><p>${d}</p>`);

cards("svc", titled([
 ["Excel &amp; Google Sheets","Spreadsheets set up and organised."],["Data cleaning &amp; entry","Duplicates, formats and typing."],
 ["Formulas, pivots, charts","Summaries that update easily."],["SQL &amp; MySQL","Queries to fetch and analyse data."],
 ["Power BI","Dashboards and reports."],["Python &amp; Pandas","Data analysis with scripts."],
 ["Word formatting","Headings, tables and layout."],["PDF conversion","PDF to Word or Excel, checked by hand."],
 ["PowerPoint design","Clear, consistent slides."],["Web research","Data collection from public sources."],
 ["MIS &amp; business reports","Regular summaries for decisions."],["Basic automation","Scripts for repeat tasks."]]));

const slide = (t, body) => `<b>${t}</b><br>${body}`;
const compare = [
 ["Excel data cleaning", table(["name|city|salary","  amit KUMAR|delhi|25k","priya|PUNE |Rs 30000","priya|PUNE |Rs 30000"]), table(["Name|City|Salary (₹)","Amit Kumar|Delhi|25,000","Priya|Pune|30,000"])],
 ["Spreadsheet formatting", "jan 4000 rent<br>food 2500 jan<br>feb rent 4000<br>2700 food feb", table(["Expense|Jan|Feb","Rent|4,000|4,000","Food|2,500|2,700","<b>Total</b>|<b>6,500</b>|<b>6,700</b>"])],
 ["Word document", "sales report march sales went up team added 2 people next new region", slide("Sales Report: March","<p>1. Summary: sales increased.</p><p>2. Team: two new members.</p><p>3. Next step: new region.</p>")],
 ["PowerPoint redesign", "our results<br>- sales good - more customers - costs ok - we will grow next year and hire", `<div class="kpi">${slide("Growth","Sales up")}${slide("Customers","More reached")}${slide("Plan","Hire and expand")}</div>`]];
$("ba").innerHTML = compare.map(([t, a, b]) => `<div class="card"><h3>${t}</h3><button class="on">Before</button> <button>After</button><div class="view">${a}</div><div class="view" hidden>${b}</div></div>`).join("");
document.querySelectorAll("#ba .card").forEach(card => {
  const btn = card.querySelectorAll("button"), view = card.querySelectorAll(".view");
  btn.forEach((b, i) => b.onclick = () => btn.forEach((x, j) => { x.classList.toggle("on", i === j); view[j].hidden = i !== j; }));
});

const boards = [
 ["HR Analytics","Employees:120|Attrition:8%|Open roles:5",[40,35,30,15],["Sales","IT","Ops","HR"],["Dept|Joined|Left","Sales|6|3","IT|5|2"]],
 ["Sales Analytics","Revenue:₹20.4 L|Orders:860|Avg order:₹2,372",[4.2,5.1,4.8,6.3],["Q1","Q2","Q3","Q4"],["Region|Revenue","North|₹8.1 L","South|₹6.9 L"]],
 ["Financial","Income:₹50 L|Expense:₹38 L|Margin:24%",[18,9,7,4],["Salary","Rent","Ads","Other"],["Item|₹ L","Profit|12"]],
 ["Employee Performance","Avg score:78|Top rated:14|Goals met:82%",[14,52,38,16],["A","B","C","D"],["Name (demo)|Score|Rating","Asha|91|A","Ravi|76|B"]]];
cards("boards", boards.map(([t, k, v, l, rows]) => {
  const max = Math.max(...v);
  const pts = v.map((n, i) => `${i * 100},${75 - n / max * 70}`).join(" ");
  return `<h3>${t} <small>(sample)</small></h3><div class="kpi">${k.split("|").map(x => { const [a, b] = x.split(":"); return `<span><b>${b}</b>${a}</span>`; }).join("")}</div>
  <div class="bars">${v.map((n, i) => `<div style="height:${n / max * 100}%" title="${n}"><span>${l[i]}: ${n}</span></div>`).join("")}</div><br>
  ${t === "Sales Analytics" ? `<svg class="line" viewBox="0 0 300 80" preserveAspectRatio="none" aria-label="Quarterly trend"><polyline points="${pts}"/></svg>` : ""}${table(rows)}`;
}));

const projects = [
 ["SQL","JOIN with GROUP BY","Total sales per customer.",`SELECT c.name, SUM(o.amount) AS total
FROM customers c
JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name;`],
 ["SQL","CASE WHEN","Label orders by size.",`SELECT id, amount,
  CASE WHEN amount >= 5000 THEN 'High'
       ELSE 'Regular' END AS size
FROM orders;`],
 ["SQL","Subquery","Orders above the average.",`SELECT * FROM orders
WHERE amount > (SELECT AVG(amount) FROM orders);`],
 ["Python","Pandas cleaning","Fix spacing, case and duplicates.",`import pandas as pd
df = pd.read_csv("data.csv")
df["name"] = df["name"].str.strip().str.title()
df = df.drop_duplicates()
df.to_csv("clean.csv", index=False)`],
 ["Excel","Report formulas","Region total and lookup (Excel 365).",`=SUMIFS(C:C, A:A, "North")
=XLOOKUP(E2, A:A, C:C, "Not found")`],
 ["Power BI","DAX measures","Sales and growth over last year (needs a date table).",`Total Sales = SUM(Orders[Amount])
YoY % =
VAR prev = CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date]))
RETURN DIVIDE([Total Sales] - prev, prev)`]];
function show(tag) {
  cards("code", projects.filter(p => tag === "All" || p[0] === tag).map(([g, t, d, c]) => `<h3>${g}: ${t}</h3><p>${d}</p><pre>${c.replace(/</g, "&lt;")}</pre><button class="copy">Copy code</button>`));
}
["All","SQL","Python","Excel","Power BI"].forEach(t => {
  const b = document.createElement("button");
  b.textContent = t; b.className = t === "All" ? "on" : "";
  b.onclick = () => { [...$("filters").children].forEach(x => x.classList.toggle("on", x === b)); show(t); };
  $("filters").append(b, " ");
});
show("All");
$("code").onclick = e => {
  if (!e.target.matches(".copy")) return;
  const area = document.createElement("textarea");
  area.value = e.target.previousElementSibling.textContent;
  document.body.append(area); area.select();
  e.target.textContent = document.execCommand("copy") ? "Copied" : "Select and copy";
  area.remove();
};

cards("ms", titled([["Business report","Title, summary, numbered sections and tables."],["Resume formatting","One clean page: profile, skills, education, projects."],
 ["Presentation","One idea per slide with consistent fonts."],["PDF conversion","Editable Word or Excel, checked against the original."],["Excel report","Summary sheet, pivot table and chart."]]));
cards("skills", "Advance Excel,MySQL,Power BI,Python,Pandas,MS Word,PowerPoint,Google Sheets,Data Cleaning,Reporting, Data Visualizations, Common Services".split(",").map(s => `<b>${s}</b>`));
cards("steps", titled([["Requirements","I understand what you need."],["Scope","We agree the work and deadline."],["Work","I complete the task."],["Delivery","I review it and send the final files."]]), "li");
cards("why", "Attention to detail,Accuracy and quality,Clear communication,On-time delivery,Confidential file handling,Focus on your satisfaction".split(",").map(s => `<b>${s}</b>`));
$("qa").innerHTML = [["What services do you offer?","Data cleaning, Advance Excel, SQL, Power BI, Python, Google Sheet and Office work."],["How long does delivery take?","It depends on size. We agree a date before I start."],["Do you offer revisions?","Yes, the number is stated in the offer."],["Which file formats?","XLSX, CSV, DOCX, PPTX, PDF and PBIX."],["Are my files confidential?","Yes. I use them only for your order."],["What do you need from me?","A sample file, the result you want and your deadline."]].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");

if (FIVERR_URL) $("fiverr").href = FIVERR_URL;
$("private").hidden = !SHOW_CONTACT;
$("year").textContent = new Date().getFullYear();
$("menu").onclick = () => $("links").classList.toggle("open");
$("links").onclick = () => $("links").classList.remove("open");

const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.remove("hide")));
document.querySelectorAll("section h2").forEach(h => { h.style.transition = ".6s"; h.classList.add("hide"); seen.observe(h); });
