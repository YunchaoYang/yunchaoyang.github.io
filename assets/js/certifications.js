// Certification tree: provider -> category -> credential. Data from LinkedIn and the resume.
(function () {
  const NV = (id) => `https://courses.nvidia.com/certificates/${id}/`;
  const CR = (path) => `https://www.coursera.org/account/accomplishments/${path}`;
  const INSTRUCTOR = "https://www.nvidia.com/en-gb/training/instructor-directory/bio/?instructorId=0038Z00002o6ZHjQAM";

  const tree = {
    label: "Certifications",
    children: [
      {
        label: "NVIDIA Deep Learning Institute",
        brand: "nvidia",
        children: [
          {
            label: "Certified Instructor",
            color: "#76b900",
            items: [
              ["Generative AI with Diffusion Models", 2024, INSTRUCTOR],
              ["Model Parallel Neural Network Training", 2023, INSTRUCTOR],
              ["Fundamentals of Accelerated Computing with CUDA Python", 2022, NV("f64fa074503c4b99aab10a1eebad171a")],
              ["Fundamentals of Deep Learning", 2022, "https://learn.next.courses.nvidia.com/certificates/91a9c53b1eac4651b4c3758feca55ccd"],
            ],
          },
          {
            label: "Generative AI & LLMs",
            color: "#9b7bea",
            items: [
              ["Efficient Large Language Model (LLM) Customization", 2024, "https://learn.nvidia.com/certificates?id=Fq3BJ6LrTPihEXabxAHfGQ"],
              ["Generative AI with Diffusion Models", 2024, NV("42624eef58354adbb9cc6ef6fdfb3e64")],
              ["Building RAG Agents with LLMs", 2024, "https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+S-FX-15+V1"],
              ["Deploying RAG for Production at Scale", 2024, "https://www.nvidia.com/en-us/on-demand/session/gtc24-dlit63054/"],
              ["Building Transformer-Based NLP Applications", 2022, NV("88bf686daa8f47258f716ef55c3a4f6d")],
            ],
          },
          {
            label: "Accelerated & Distributed Computing",
            color: "#5da8dc",
            items: [
              ["Accelerating CUDA C++ Applications with Multiple GPUs", 2024, "https://learn.nvidia.com/certificates?id=rMvu22ItTPCTKDST0t3b2Q"],
              ["Model Parallelism: Building and Deploying Large Neural Networks", 2023, NV("6d7c1cc30163485b980faa90c5d6d392")],
              ["Data Parallelism: Training Deep Learning Models on Multiple GPUs", 2023, NV("6fcf586069d34982b3977399a5bc12fb")],
              ["Fundamentals of Accelerated Computing with CUDA C/C++", 2022, NV("02a6f59d96ed43179dd0013b5bb3ad95")],
              ["Fundamentals of Accelerated Computing with CUDA Python", 2022, NV("c4d98f5237de402e932734fdd9fb3af1")],
            ],
          },
          {
            label: "Applied AI & Edge",
            color: "#f0a35e",
            items: [
              ["Building Video AI Applications at the Edge on Jetson Nano", 2023, NV("7f85d97d17ba433a8396dde26aa78590")],
              ["Computer Vision for Industrial Inspection", 2022, NV("399fd544e363463ab3ab541287a4ec56")],
              ["Applications of AI for Anomaly Detection", 2022, NV("1aba0d9e7d0d4614b0eb167ba5512806")],
              ["Getting Started with Deep Learning", 2022, NV("83a6f9efc3764c32b34c83b5c422a6ab")],
            ],
          },
        ],
      },
      {
        label: "Coursera",
        brand: "coursera",
        children: [
          {
            label: "Deep Learning & Machine Learning",
            color: "#0056d2",
            items: [
              ["Deep Learning Specialization", 2018, CR("specialization/FAENCM3YT5QZ")],
              ["Neural Networks and Deep Learning", 2017, CR("verify/EC3WXZKGREUR")],
              ["Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization", 2017, CR("verify/C3UCEMCP47X5")],
              ["Structuring Machine Learning Projects", 2017, CR("verify/U3NZJZGXUFJ5")],
              ["Machine Learning", 2016, CR("verify/VDHPQRQDYK7S")],
            ],
          },
          {
            label: "Python & Data",
            color: "#3d8bd9",
            items: [
              ["Python for Everybody Specialization", 2017, CR("specialization/7JYFFYF37ADS")],
              ["Capstone: Retrieving, Processing, and Visualizing Data with Python", 2017, CR("verify/2M56MK3HZWTH")],
              ["Using Python to Access Web Data", 2017, CR("verify/5UFAPRMUTLHZ")],
              ["Using Databases with Python", 2016, CR("verify/PPJJ3F2KVQ2M")],
              ["Python Data Structures", 2016, CR("verify/CKASAQ6KXTM8")],
            ],
          },
        ],
      },
      {
        label: "Udemy",
        brand: "udemy",
        children: [
          {
            label: "Big Data",
            color: "#a435f0",
            items: [["Big Data Basics: Hadoop, MapReduce, Hive, Pig & Spark", 2016, null]],
          },
        ],
      },
    ],
  };

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const countCat = (c) => c.items.length;
  const countProv = (p) => p.children.reduce((n, c) => n + countCat(c), 0);
  const total = tree.children.reduce((n, p) => n + countProv(p), 0);

  function leaf([name, year, url]) {
    const inner = `<span class="ct-year">${year}</span><span class="ct-name">${esc(name)}</span>`;
    return url
      ? `<li class="ct-leaf"><a href="${url}" target="_blank" rel="noopener">${inner}<i class="fas fa-external-link-alt" aria-hidden="true"></i></a></li>`
      : `<li class="ct-leaf"><span class="ct-nolink">${inner}</span></li>`;
  }

  function category(c, open) {
    return `
      <li class="ct-cat">
        <details id="ct-${slug(c.label)}"${open ? " open" : ""}>
          <summary class="ct-node" style="--c:${c.color}"><span class="ct-dot"></span>${esc(c.label)}<span class="ct-count">${countCat(c)}</span></summary>
          <ul>${c.items.map(leaf).join("")}</ul>
        </details>
      </li>`;
  }

  function provider(p) {
    return `
      <li class="ct-prov">
        <div class="ct-node ct-prov-node"><span class="ct-logo ct-logo-${p.brand}" aria-hidden="true"></span>${esc(p.label)}<span class="ct-count">${countProv(p)}</span></div>
        <ul>${p.children.map((c) => category(c, true)).join("")}</ul>
      </li>`;
  }

  // Bubble summary: one bubble per topic, area roughly proportional to its count,
  // grouped by provider. Clicking a bubble opens and scrolls to that branch.
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const diameter = (n) => Math.round(46 * Math.sqrt(n) + 34);

  function renderSummary() {
    const host = document.querySelector(".ct-summary");
    if (!host) return;
    host.innerHTML = tree.children
      .map(
        (p) => `
      <div class="cb-group">
        <div class="cb-bubbles">
          ${p.children
            .map((c, i) => {
              const d = diameter(countCat(c));
              return `<button type="button" class="cb-bubble" data-target="ct-${slug(c.label)}"
                style="--d:${d}px;--c:${c.color};--i:${i}" aria-label="${esc(c.label)}: ${countCat(c)} certifications">
                <span class="cb-num">${countCat(c)}</span><span class="cb-lbl">${esc(c.label)}</span>
              </button>`;
            })
            .join("")}
        </div>
        <p class="cb-provider"><span class="ct-logo ct-logo-${p.brand}" aria-hidden="true"></span>${esc(p.label)} <b>${countProv(p)}</b></p>
      </div>`
      )
      .join("");

    host.addEventListener("click", (e) => {
      const b = e.target.closest(".cb-bubble");
      if (!b) return;
      const det = document.getElementById(b.dataset.target);
      if (!det) return;
      det.open = true;
      det.scrollIntoView({ behavior: "smooth", block: "start" });
      det.classList.remove("ct-flash");
      void det.offsetWidth;
      det.classList.add("ct-flash");
    });
  }

  function render() {
    const host = document.querySelector(".cert-tree");
    if (!host) return;
    host.innerHTML = `
      <ul class="ct-root">
        <li>
          <div class="ct-node ct-root-node"><i class="fas fa-award" aria-hidden="true"></i> ${esc(tree.label)}<span class="ct-count">${total}</span></div>
          <ul>${tree.children.map(provider).join("")}</ul>
        </li>
      </ul>`;
    const totalEl = document.querySelector("[data-cert-total]");
    if (totalEl) totalEl.textContent = total;
    renderSummary();

    const setAll = (open) => host.querySelectorAll("details").forEach((d) => (d.open = open));
    const expand = document.querySelector("[data-ct-expand]");
    const collapse = document.querySelector("[data-ct-collapse]");
    if (expand) expand.addEventListener("click", () => setAll(true));
    if (collapse) collapse.addEventListener("click", () => setAll(false));
  }

  document.addEventListener("DOMContentLoaded", render);
})();
