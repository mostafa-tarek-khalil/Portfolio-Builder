const TEMPLATES = [
  { id: 1, name: "Minimal Mono Canvas", image: "../assets/images/template-1.jpeg" },
  { id: 2, name: "Modern Tech Stack", image: "../assets/images/template-2.jpeg" },
  { id: 3, name: "Creative Studio Grid", image: "../assets/images/template-3.jpeg" },
  { id: 4, name: "Executive Lead Suite", image: "../assets/images/template-4.jpeg" }
];
const API_URL = "http://127.0.0.1:3000";
const token = localStorage.getItem("token") || sessionStorage.getItem("token");
const currentUser = (JSON.parse(localStorage.getItem("user") || "null")?.email) || localStorage.getItem("currentUser");
if (!currentUser || !token) location.replace("Sign.html");
const grid = document.getElementById("pickGrid");
grid.innerHTML = TEMPLATES.map(t => `
  <article class="tpl-card">
    <div class="tpl-img"><img src="${t.image}" alt="${t.name} preview" loading="lazy"></div>
    <div class="tpl-info"><h3>${t.name}</h3>
      <button class="btn btn-purple use-template" type="button" data-id="${t.id}"><i class="fa-solid fa-wand-magic-sparkles"></i> Use Template</button>
    </div>
  </article>`).join("");
grid.addEventListener("click", async e => {
  const btn = e.target.closest(".use-template");
  if (!btn) return;
  const templateId = Number(btn.dataset.id);

  // Instant visual feedback: navigate FIRST. The template id travels in the
  // URL, so the preview renders immediately — no waiting on Mongo Atlas.
  location.href = `portfolio.html?t=${templateId}&preview=1`;

  // Persist the choice in the background so the dashboard/public page
  // picks it up on the next load.
  try {
    const res = await fetch(`${API_URL}/portfolio/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
      const data = (await res.json()).portfolio;
      if (data.personal && data.personal.name) {
        data.templateId = templateId;

        // fetch + keepalive lets the PUT survive the page navigation
        await fetch(`${API_URL}/portfolio/me`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify(data),
          keepalive: true
        });

        // the backend always creates portfolios as drafts — publish after the update
        await fetch(`${API_URL}/portfolio/publish`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ published: true }),
          keepalive: true
        });
      }
    }
  } catch {}
});
function toPortfolioShape(d) {
  const p=d.personal||{}, c=d.socials||{};
  return {templateId:d.templateId||1,published:true,available:true,name:p.name||"",jobTitle:p.title||"",location:p.location||"",about:p.bio||"",photo:p.photo||"",
    skills:d.skills||[],experience:(d.positions||[]).map(x=>({role:x.job,company:x.company,period:x.years,description:x.desc})),
    education:(d.education||[]).map(x=>({degree:x.degree,school:x.school,period:x.years})),
    projects:(d.projects||[]).map(x=>({title:x.name,description:x.desc,github:x.github,demo:x.demo})),
    contact:{email:p.email||"",phone:p.phone||"",linkedin:c.linkedin||"",github:c.github||"",website:c.website||""}};
}
