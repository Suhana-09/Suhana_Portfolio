const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const icons = {
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  arrow: "M3 12h18m-7-7 7 7-7 7",
  terminal: "M4 5l7 7-7 7m9 0h7",
  menu: "M3 6h18M3 12h18M3 18h18",
  mail: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M2 6l10 7L22 6",
  award:
    "M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 15l-2 7 6-3 6 3-2-7M9 9l2 2 4-4",
};
function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
}
all("[data-icon]").forEach((i) => (i.innerHTML = icon(i.dataset.icon)));
const links = {
  GitHub: "https://github.com/Suhana-09",
  LinkedIn: "https://www.linkedin.com/in/suhana-s-0805012a4/",
  LeetCode: "https://leetcode.com/u/Suhana09/",
  Email: "mailto:suhanasuhana038@gmail.com",
  HackerRank: "https://www.hackerrank.com/profile/suhanasuhana038",
  CodeChef: "https://www.codechef.com/users/apt_vivid_73",
};
all(".socials").forEach(
  (el, i) =>
    (el.innerHTML = Object.entries(links)
      .slice(0, i ? 6 : 4)
      .map(
        ([name, url], j) =>
          `<a href="${url}" target="_blank" title="${name}" aria-label="${name}">${j < 3 ? '<img alt="" src="' + name.toLowerCase() + '.svg">' : j === 3 ? icon("mail") : "<small>" + name + "</small>"}</a>`,
      )
      .join("")),
);
const sections = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Certifications",
  "Contact",
  "Achievements",
  "Terminal",
];
const anchor = (name) => `<a href="#${name.toLowerCase()}">${name}</a>`;
$("nav").innerHTML = sections.slice(0, 7).map(anchor).join("");
function menu(show) {
  $("nav").classList.toggle("open", show);
  $("#menu").setAttribute("aria-expanded", show);
}
document.addEventListener("click", (e) =>
  menu(!!e.target.closest("#menu") && !$("nav").classList.contains("open")),
);
function active() {
  let current = all("main section")
    .filter((s) => s.getBoundingClientRect().top < innerHeight * 0.4)
    .pop();
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4)
    current = $("#contact");
  all("nav a").forEach((a) =>
    a.classList.toggle("active", a.hash === "#" + current?.id),
  );
}
addEventListener("scroll", active, { passive: true });
active();
const modal = $("dialog");
function show(html) {
  $("#content").innerHTML = html;
  modal.showModal();
  modal.scrollTop = 0;
}
$("#close").onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target === modal || e.target.closest("a")) modal.close();
};
function palette() {
  show(
    '<input id="query" aria-label="Search sections" placeholder="Search sections…"><div id="results"></div>',
  );
  const q = $("#query");
  q.oninput = () =>
    ($("#results").innerHTML =
      sections
        .filter((n) => n.toLowerCase().includes(q.value.trim().toLowerCase()))
        .map(anchor)
        .join("") || "No matching section");
  q.onkeydown = (e) => {
    if (e.key === "Enter") $("#results a")?.click();
  };
  q.oninput();
  q.focus();
}
$("#key").onclick = palette;
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    modal.open ? modal.close() : palette();
  }
});
const skills = {
  Programming: ["Python", "SQL", "Java", "C basics", "MySQL", "DSA", "OOP"],
  Automation: ["Ansible", "Automation engineering", "ServiceNow"],
  DevOps: ["Git", "Linux", "Docker fundamentals", "GitHub"],
  Cloud: ["Azure", "AWS", "Cloud fundamentals"],
  Web: ["HTML", "CSS", "JavaScript", "React", "PHP"],
  Infrastructure: ["Virtualization", "Hyper-V", "Storage", "Networking"],
  AI: ["Generative AI", "AI-powered development tools"],
  Tools: ["VS Code", "Eclipse"],
};
function tags(list) {
  return list.map((t) => '<span class="tag">' + t + "</span>").join(" ");
}
function filters(section, categories, render) {
  const bar = $(section + " .filters");
  for (const name of ["All", ...categories]) {
    const b = document.createElement("button");
    b.textContent = name;
    bar.append(b);
    b.onclick = () => {
      for (const other of bar.children)
        other.setAttribute("aria-pressed", other === b);
      render(name);
      if (!reduced.matches)
        $(section + " .cards").animate(
          [
            { opacity: 0.5, translate: "0 6px" },
            { opacity: 1, translate: "0" },
          ],
          260,
        );
    };
  }
  bar.firstChild.click();
}
filters("#skills", Object.keys(skills), (name) => {
  $("#skills .cards").innerHTML = Object.entries(skills)
    .filter(([k]) => name === "All" || k === name)
    .map(
      ([k, v]) =>
        `<article><h3>${icon("terminal")} ${k}</h3>${tags(v)}</article>`,
    )
    .join("");
});
const projects = [
  [
    "Alumni Management System",
    "Web",
    ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    "A responsive directory for finding alumni and registering for events.",
    "Graduates need a way to find one another and stay involved in campus events.",
    ["User authentication", "Alumni search filters", "Event registration"],
    "#5842ca",
    "https://github.com/suhana-09/alumni_management_system",
  ],
  [
    "Day Capsule Scheduler",
    "Desktop",
    ["Python", "Tkinter"],
    "A lightweight college calendar that opens in a pop-up window.",
    "Finding a single academic activity in a full semester calendar takes time.",
    [
      "Select day, month and year",
      "See scheduled activities for the chosen date",
      "Browse events by semester",
    ],
    "#097f9e",
  ],
  [
    "AI Financial Advisor Lite",
    "AI",
    ["AI", "Predictive modeling"],
    "A college hackathon project for understanding expenses and planning a budget.",
    "It can be hard to account for upcoming expenses when making a budget.",
    [
      "Trained models for expense prediction",
      "Budgeting insights",
      "Simplified financial guidance",
    ],
    "#335fc9",
  ],
  [
    "Voting System using Blockchain",
    "Blockchain",
    ["Blockchain"],
    "A voting system designed for transparent, tamper-resistant records.",
    "Election records need to be verifiable and protected against alteration.",
    ["Blockchain-based vote recording", "Transparent voting history"],
    "#8c42be",
  ],
];
function cover(i) {
  const lines = (n, fn) => Array.from({ length: n }, (_, j) => fn(j)).join("");
  const drawings = [
    lines(
      3,
      (j) =>
        `<g transform="translate(${60 + j * 100} ${j === 1 ? 80 : 108})"><rect x="-45" y="-56" width="90" height="120" rx="12" fill="#171739"/><circle r="16" cy="-22"/><path d="M-25 14q25-36 50 0M-26 32h52m-41 13h30"/></g>`,
    ),
    '<rect x="68" y="20" width="184" height="154" rx="17" fill="#092338"/><path d="M68 57h184M110 10v24m100-24v24"/>' +
      lines(
        28,
        (j) =>
          `<rect x="${81 + (j % 7) * 23}" y="${70 + Math.floor(j / 7) * 24}" width="15" height="15" rx="4" fill="${j === 11 ? "cyan" : "#31899c"}"/>`,
      ),
    lines(
      12,
      (j) =>
        `<rect x="${20 + j * 24}" y="${170 - [35, 60, 40, 50, 80, 63, 90, 107, 85, 104, 120, 145][j]}" width="12" height="${[35, 60, 40, 50, 80, 63, 90, 107, 85, 104, 120, 145][j]}" rx="5" fill="#829dff" opacity=".6"/>`,
    ) +
      '<path d="M15 117L55 83 94 101 125 64 157 79 197 36 225 57 289 10" stroke-width="4"/>',
    lines(
      3,
      (j) =>
        `<path transform="translate(0 ${-j * 23})" d="M160 81l92 42v16l-92 43-92-43v-16zM68 123l92 43 92-43m-92 43v16" fill="#351f59"/>`,
    ) + '<path d="M128 75l25 14 39-26" stroke-width="7"/>',
  ];
  return `<div class="cover" style="--tone:${projects[i][6]}"><svg viewBox="0 0 320 200" fill="none" stroke="#cadfff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[i]}</svg></div>`;
}
filters(
  "#projects",
  projects.map((p) => p[1]),
  (name) => {
    const grid = $("#projects .cards");
    grid.replaceChildren();
    projects.forEach(
      ([title, type, stack, summary, problem, features, color, url], i) => {
        if (name !== "All" && type !== name) return;
        const card = document.createElement("article");
        grid.append(card);
        card.className = "project";
        card.innerHTML =
          cover(i) +
          "<h3>" +
          title +
          "</h3><p>" +
          summary +
          "</p>" +
          tags(stack) +
          "<button>Explore project ↗</button>";
        card.onclick = () =>
          show(
            cover(i) +
              "<h3>" +
              title +
              "</h3>" +
              tags(stack) +
              "<p>" +
              problem +
              "</p><b>Key features</b><ul>" +
              features.map((f) => "<li>" + f + "</li>").join("") +
              "</ul>" +
              (url
                ? '<a class="btn glass" target="_blank" href="' +
                  url +
                  '">GitHub · README only ↗</a>'
                : ""),
          );
        card.onpointermove = (e) => {
          if (reduced.matches || e.pointerType !== "mouse") return;
          const r = card.getBoundingClientRect();
          card.style.setProperty(
            "--x",
            3 - (6 * (e.clientY - r.top)) / r.height + "deg",
          );
          card.style.setProperty(
            "--y",
            (6 * (e.clientX - r.left)) / r.width - 3 + "deg",
          );
        };
        card.onpointerleave = () => card.removeAttribute("style");
      },
    );
  },
);
const credentials = [
  [
    "ServiceNow",
    "Certified System Administrator",
    "Servicenow CSA.jpeg",
    "Credential ID 27480649",
  ],
  [
    "ServiceNow",
    "Certified Application Developer",
    "Servicenow CAD.jpg",
    "Credential ID 27558525",
  ],
  ["Oracle", "OCI 2025 Generative AI Professional", "Oracle Gen AI.jpeg"],
  [
    "NPTEL",
    "Introduction to Internet of Things",
    "IoT nptel.jpeg",
    "12 weeks · Elite · 96%",
  ],
  ["NPTEL", "Database Management System", "DBMS NPTEL.jpeg", "8 weeks"],
  [
    "GUVI",
    "SAWiT.AI Learnathon",
    "GuviCertification - R71eV131K7xr12XF78.png",
    "Fundamentals of Generative AI",
  ],
  ["Simplilearn", "Generative AI Fundamentals", "Simplilearn Gen AI.jpeg"],
  ["Office Master", "Power BI Workshop", "Power BI.jpeg"],
  [
    "ServiceNow",
    "Welcome to ServiceNow",
    null,
    "Micro-certification · Listed in résumé",
  ],
];
for (const [org, name, file, note] of credentials) {
  const card = document.createElement("article");
  card.innerHTML = `<button class="cert">${icon("award")}<span><small>${org} ↗</small>${name}</span></button>`;
  card.querySelector("button").onclick = () =>
    show(
      `<h3>${name}</h3><p>${org} · ${note || "Certificate"}</p>` +
        (file
          ? `<a target="_blank" href="${file}"><img src="${file}" alt="${name}">Open full size ↗</a>`
          : '<a href="Suhana_S_Rezume.pdf" target="_blank">View résumé ↗</a>'),
    );
  $("#certifications .cards").append(card);
}
const answers = {
  help: "about · skills · projects · experience · contact · resume · clear",
  about: $("#about p").textContent.trim().replace(/\s+/g, " "),
  skills: Object.values(skills).flat().join(", "),
  projects: projects.map((p) => p[0]).join("\n"),
  experience:
    "Software Engineer at Mphasis, deployed at HPE. Focus: infrastructure automation, Ansible and Azure Local.",
  contact: "suhanasuhana038@gmail.com",
  resume: "View my résumé",
  clear: "",
};
const input = $("#command"),
  log = $("#log");
function run(raw) {
  const cmd = raw.trim().toLowerCase();
  if (cmd === "clear") log.replaceChildren();
  else {
    const line = document.createElement("div");
    line.textContent =
      "❯ " +
      raw +
      "\n" +
      (Object.hasOwn(answers, cmd)
        ? answers[cmd]
        : cmd === "hi"
          ? "Hello! Type help to explore."
          : cmd === "who are you"
            ? answers.about
            : "Unknown command. Try help.");
    if (cmd === "resume" || cmd === "contact") {
      const a = document.createElement("a");
      a.href = cmd === "resume" ? "Suhana_S_Rezume.pdf" : links.Email;
      a.target = "_blank";
      a.textContent = " Open ↗";
      line.append(a);
    }
    log.append(line);
    log.scrollTop = log.scrollHeight;
  }
  input.value = "";
  input.focus({ preventScroll: true });
}
$("form").onsubmit = (e) => {
  e.preventDefault();
  run(input.value);
};
Object.keys(answers).forEach((cmd) => {
  let b = document.createElement("button");
  b.textContent = cmd;
  b.onclick = () => run(cmd);
  $("#terminal .filters").append(b);
});
$("#launch").onclick = () => {
  location.hash = "terminal";
  input.focus({ preventScroll: true });
};

const canvas = $("canvas"),
  ctx = canvas.getContext("2d");
const stars = Array.from({ length: innerWidth < 600 ? 110 : 240 }, () => [
  Math.random(),
  Math.random(),
  Math.random(),
]);
let last = 0,
  frame = 0;
function draw(t) {
  if (t - last > 45 || !t) {
    last = t;
    const w = canvas.width,
      h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    for (const [x, y, r] of stars) {
      ctx.fillStyle = r > 0.85 ? "#cfdfff" : "#9987ff";
      ctx.globalAlpha = 0.54 + 0.38 * Math.sin(x * 230 + t * 0.001);
      ctx.beginPath();
      ctx.arc(
        x * w,
        (h * y + h - ((t * 0.002 * r) % h)) % h,
        0.35 + r * 0.95,
        0,
        7,
      );
      ctx.fill();
    }
  }
  if (!reduced.matches && scrollY < canvas.height)
    frame = requestAnimationFrame(draw);
}
function start() {
  cancelAnimationFrame(frame);
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  draw(0);
}
new ResizeObserver(start).observe(canvas);
new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) start();
}).observe(canvas);
reduced.onchange = start;
document.addEventListener("pointermove", (e) => {
  if (reduced.matches || e.pointerType !== "mouse") return;
  const x = e.clientX,
    y = e.clientY;
  $("#cursor").style.translate = x + "px " + y + "px";
  $("#cursor").style.scale = e.target.closest("a,button,summary") ? 1.7 : 1;
  if (scrollY < innerHeight) {
    $(".scene").style.translate =
      (x / innerWidth - 0.5) * 24 +
      "px " +
      ((y / innerHeight - 0.5) * 20 + scrollY * 0.075) +
      "px";
    $(".flux").style.transform =
      "rotateY(" +
      (x / innerWidth - 0.5) * 22 +
      "deg) rotateX(" +
      (y / innerHeight - 0.5) * -20 +
      "deg)";
  }
});
all(".btn").forEach((b) => {
  b.onpointermove = (e) => {
    if (reduced.matches || e.pointerType !== "mouse") return;
    const r = b.getBoundingClientRect();
    b.style.translate =
      (e.clientX - r.left - r.width / 2) * 0.08 +
      "px " +
      (e.clientY - r.top - r.height / 2) * 0.15 +
      "px";
  };
  b.onpointerleave = () => (b.style.translate = "");
});
const reveal = new IntersectionObserver((entries) =>
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting || reduced.matches) return;
    reveal.unobserve(target);
    target.animate(
      [
        { opacity: 0.2, translate: "0 20px" },
        { opacity: 1, translate: "0" },
      ],
      { duration: 550, easing: "ease-out" },
    );
    if (target.matches(".stats")) {
      const count = target.querySelector("strong"),
        start = performance.now();
      function tick(t) {
        let n = Math.min(300, Math.round((t - start) * 0.4));
        count.textContent = n + "+";
        if (n < 300) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
  }),
);
all(".stats,#projects .cards,.console").forEach((el) => reveal.observe(el));
