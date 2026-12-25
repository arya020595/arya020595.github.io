(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Screenshot list markup, shared by projects, case studies and experience */
  const shotsHTML = (list) =>
    list
      .filter((sh) => IMG[sh.img])
      .map((sh) => {
        const m = IMG[sh.img];
        return `<li style="--r:${(m.w / m.h).toFixed(4)}"><figure><button type="button" class="shot" data-img="${sh.img}" data-cap="${esc(sh.caption)}" aria-label="Enlarge screenshot: ${esc(sh.caption)}"><img src="${m.src}" alt="" width="${m.w}" height="${m.h}" loading="lazy"></button><figcaption>${esc(sh.caption)}</figcaption></figure></li>`;
      })
      .join("");

  /* Links */
  function initLinks() {
    document.querySelectorAll("[data-link]").forEach((a) => {
      const k = a.dataset.link;
      let url = SITE.links[k];
      if (a.dataset.text === "email") a.textContent = SITE.links.email || "";
      if (url) {
        if (k === "email") url = "mailto:" + url + "?subject=" + encodeURIComponent("Opportunity to discuss");
        a.href = url;
        if (/^https?:/.test(url) || k === "resume") {
          a.target = "_blank";
          a.rel = "noopener";
        }
      } else if (SITE.showPlaceholders) {
        a.classList.add("is-pending");
        a.setAttribute("aria-disabled", "true");
        a.title = "Link not set yet: add it in SITE.links";
        a.insertAdjacentHTML("beforeend", ' <span class="pend">(pending)</span>');
      } else {
        a.remove();
      }
    });
  }

  /* What I'm looking for */
  function renderLookingFor() {
    const lf = (SITE.lookingFor || []).filter((r) => r.value);
    const lfEl = $("#looking");
    if (lfEl) {
      if (lf.length)
        lfEl.innerHTML = lf
          .map((r) => `<div><dt>${esc(r.label)}</dt><dd>${esc(r.value)}</dd></div>`)
          .join("");
      else lfEl.remove();
    }
  }

  /* Metrics */
  function renderMetrics() {
    $("#metrics").innerHTML = SITE.metrics
      .map((m) => {
        const val = m.text
          ? esc(m.text)
          : `<span data-count="${m.count}">${m.count}</span>${esc(m.suffix || "")}`;
        return `<li class="metric"><div class="n">${val}${m.unit ? `<small>${esc(m.unit)}</small>` : ""}</div><div class="l">${esc(m.label)}</div><div class="c">${esc(m.context)}</div></li>`;
      })
      .join("");
    if (!reduced && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            const el = e.target,
              end = +el.dataset.count,
              t0 = performance.now(),
              dur = 900;
            const step = (t) => {
              const p = Math.min((t - t0) / dur, 1);
              el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
              if (p < 1) requestAnimationFrame(step);
            };
            el.textContent = "0";
            requestAnimationFrame(step);
          });
        },
        { threshold: 0.6 },
      );
      document.querySelectorAll("[data-count]").forEach((el) => io.observe(el));
    }
  }

  /* Workflow tabs */
  function initWorkflow() {
    const rail = $("#wf-rail"),
      panel = $("#wf-panel");
    rail.innerHTML = SITE.workflow
      .map(
        (s, i) =>
          `<li role="presentation"><button class="wf-tab" role="tab" id="wf-tab-${i}" aria-controls="wf-panel" aria-selected="false" tabindex="-1"><span class="num">${String(i + 1).padStart(2, "0")}</span>${esc(s.title)}</button></li>`,
      )
      .join("");
    const tabs = [...rail.querySelectorAll(".wf-tab")];
    function showStep(i, focus) {
      tabs.forEach((t, j) => {
        t.setAttribute("aria-selected", j === i);
        t.tabIndex = j === i ? 0 : -1;
      });
      const s = SITE.workflow[i];
      panel.setAttribute("aria-labelledby", "wf-tab-" + i);
      let html = `<div class="stepno">Step ${i + 1} of ${SITE.workflow.length}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>`;
      if (s.ta) {
        html += `<ul class="ta-grid" aria-label="What a Technical Analysis may contain">${SITE.taArtifacts.map((a) => `<li><b>${esc(a[0])}</b><span>${esc(a[1])}</span></li>`).join("")}</ul><h4 style="color:var(--night-head)">Why it's worth the time</h4><ul class="why">${SITE.taWhy.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>`;
      }
      panel.innerHTML = html;
      if (rail.scrollWidth > rail.clientWidth) rail.scrollLeft = tabs[i].parentElement.offsetLeft - 8;
      if (focus) {
        tabs[i].focus();
        tabs[i].scrollIntoView({
          block: "nearest",
          inline: "nearest",
          behavior: reduced ? "auto" : "smooth",
        });
      }
    }
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => showStep(i));
      t.addEventListener("keydown", (e) => {
        const k = e.key;
        let n = null;
        if (k === "ArrowDown" || k === "ArrowRight") n = (i + 1) % tabs.length;
        if (k === "ArrowUp" || k === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
        if (k === "Home") n = 0;
        if (k === "End") n = tabs.length - 1;
        if (n !== null) {
          e.preventDefault();
          showStep(n, true);
        }
      });
    });
    showStep(1);
  }

  /* Capacity planner */
  function initCapacityPlanner() {
    const C = SITE.capacity;
    $("#scenarios").insertAdjacentHTML(
      "beforeend",
      C.scenarios
        .map(
          (s, i) =>
            `<label><input type="radio" name="scenario" value="${s.id}"${i === 0 ? " checked" : ""}><span>${esc(s.label)}</span></label>`,
        )
        .join(""),
    );
    const devName = (id) => (C.devs.find((d) => d.id === id) || {}).name || "Unassigned";
    function renderPlan(id) {
      const sc = C.scenarios.find((s) => s.id === id);
      const assign = Object.assign({}, C.base, sc.assign);
      const loads = Object.fromEntries(C.devs.map((d) => [d.id, 0]));
      const rows = C.tasks
        .filter((t) => t.id !== "new" || assign.new)
        .map((t) => {
          const deferred = sc.defer.includes(t.id),
            who = assign[t.id];
          if (!deferred && who) loads[who] += t.md;
          const changed = t.isNew || deferred;
          return `<tr class="${changed ? "changed" : ""}${deferred ? " deferred" : ""}"><td><span class="tt">${esc(t.title)}</span>${t.isNew ? '<span class="tag">New</span>' : ""}</td><td class="num" data-label="Man-days">${t.md}</td><td data-label="Priority" class="pr-${t.priority}">${t.priority}</td><td data-label="Status">${deferred ? "Next cycle" : esc(t.status)}</td><td data-label="Assignee">${deferred ? "—" : esc(devName(who))}</td></tr>`;
        });
      $("#task-rows").innerHTML = rows.join("");
      const pct = (v) => ((v / C.scale) * 100).toFixed(2) + "%";
      $("#devs").innerHTML =
        C.devs
          .map((d) => {
            const l = loads[d.id],
              ok = Math.min(l, C.window),
              over = Math.max(l - C.window, 0);
            return `<div class="dev"><div class="dev-top"><b>${esc(d.name)}</b><span class="${over ? "over" : ""}">${l} / ${C.window} man-days${over ? `, ${over} over` : ""}</span></div><div class="track" role="img" aria-label="${esc(d.name)}: ${l} man-days against ${C.window} available"><div class="fill" style="width:${pct(ok)}"></div><div class="fill-over" style="left:${pct(C.window)};width:${pct(over)}"></div><div class="deadline" style="left:calc(${pct(C.window)} - 1px)"></div></div></div>`;
          })
          .join("") +
        `<div class="axis" aria-hidden="true"><span>Day 0</span><span class="dl" style="left:${pct(C.window)}">Client deadline</span></div>`;
      const maxLoad = Math.max(...Object.values(loads)),
        late = maxLoad - C.window;
      const v = $("#verdict");
      v.textContent = sc.verdict;
      v.classList.toggle("bad", late > 0);
      const active = C.tasks.filter((t) => (t.id !== "new" || assign.new) && !sc.defer.includes(t.id));
      const scope = active.reduce((a, t) => a + t.md, 0);
      const highAll = C.tasks.filter((t) => t.priority === "High" && (t.id !== "new" || assign.new)).length;
      const highIn = active.filter((t) => t.priority === "High").length;
      const busiest = Math.round((maxLoad / C.window) * 100);
      const pill = (k, val, bad) => `<li class="${bad ? "bad" : ""}"><b>${k}</b><span>${val}</span></li>`;
      $("#pillars").innerHTML =
        pill("Scope", `${scope} man-days${sc.defer.length ? `, ${sc.defer.length} item deferred` : ""}`) +
        pill("Priority", `${highIn} of ${highAll} high-priority tasks in`, highIn < highAll) +
        pill("Capacity", `Busiest developer at ${busiest}%`, busiest > 100) +
        pill("Deadline", late > 0 ? `Missed by ${late} day${late > 1 ? "s" : ""}` : "Met", late > 0);
    }
    $("#scenarios").addEventListener("change", (e) => renderPlan(e.target.value));
    renderPlan("base");
  }

  /* Case study screenshots */
  function renderCaseShots() {
    document.querySelectorAll("[data-shots]").forEach((ul) => {
      ul.innerHTML = shotsHTML(SITE.caseShots[ul.dataset.shots] || []);
    });
  }

  /* Featured work */
  function renderFeatured() {
    $("#feats").innerHTML = SITE.featured
      .map((p) => {
        const im = IMG[p.img];
        const site = p.url
          ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.urlLabel || "Visit site")}</a>`
          : "";
        return `<li class="feat"><a class="feat-img" href="${esc(p.link)}" tabindex="-1" aria-hidden="true"><img src="${im.src}" alt="" width="${im.w}" height="${im.h}" loading="lazy"></a><div class="feat-role">${esc(p.role)}</div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><p class="feat-result">${esc(p.result)}</p><p class="stack">${esc(p.stack)}</p><div class="feat-links"><a href="${esc(p.link)}">${esc(p.linkLabel)}</a>${site}</div></li>`;
      })
      .join("");
  }

  /* Projects: one row each, details on demand */
  function renderProjects() {
    $("#project-list").innerHTML = SITE.projects
      .map((p) => {
        const f = (k, v) => (v ? `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>` : "");
        const im = p.shots && IMG[p.shots[0].img];
        const thumb = im
          ? `<img src="${im.src}" alt="" width="${im.w}" height="${im.h}" loading="lazy">`
          : `<span>${esc(p.title.split(" ").slice(0, 2).map((x) => x[0]).join("").toUpperCase())}</span>`;
        return `<details class="proj-row"${p.id ? ` id="${esc(p.id)}"` : ""}><summary><span class="thumb">${thumb}</span><span class="proj-sum"><h3>${esc(p.title)}</h3><span>${esc(p.short || "")}</span></span></summary><article class="proj"><div><div class="meta">${esc(p.meta)}</div>${p.url ? `<a class="proj-link" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.urlLabel || "Visit site")}</a>` : ""}${p.guideUrl ? `<br><a class="proj-link" href="${esc(p.guideUrl)}" target="_blank" rel="noopener">${esc(p.guideLabel)}</a>` : ""}</div><dl>${f("Problem", p.problem)}${f("Engineering challenge", p.challenge)}</dl><dl>${f("What I did", p.did)}${f("Outcome", p.outcome)}${p.stack ? `<div><dt>Stack</dt><dd class="stack">${esc(p.stack)}</dd></div>` : ""}</dl>${p.shots ? `<ul class="shots" aria-label="Screenshots: ${esc(p.title)}">${shotsHTML(p.shots)}</ul>` : ""}</article></details>`;
      })
      .join("");
  }

  /* A link to a folded block opens it */
  function initFoldedTargets() {
    const open = (hash) => {
      const t = hash.length > 1 && document.getElementById(hash.slice(1));
      if (!t) return;
      const d = t.tagName === "DETAILS" ? t : t.closest(".case, .way")?.querySelector("details.more");
      if (d) d.open = true;
    };
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (a) open(a.getAttribute("href"));
    });
    open(location.hash);
  }

  /* Toolbox */
  function renderToolbox() {
    $("#tools").innerHTML = SITE.toolbox
      .map(
        (g) =>
          `<div><h3>${esc(g.group)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`,
      )
      .join("");
  }

  /* Writing */
  function renderWriting() {
    $("#posts").innerHTML = SITE.writing
      .filter((w) => w.url || SITE.showPlaceholders)
      .map((w) => {
        const inner = `<span class="no">#${w.n}</span><h3>${esc(w.title)}</h3><p>${esc(w.summary)}</p><span class="st">${w.url ? "Read on LinkedIn" : "Coming soon"}</span>`;
        return `<li>${w.url ? `<a class="post" href="${esc(w.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="post">${inner}</div>`}</li>`;
      })
      .join("");
    if (!$("#posts").children.length) {
      $("#writing").hidden = true;
      document.querySelectorAll('.nav-links a[href="#writing"]').forEach((a) => a.parentElement.remove());
    }
  }

  /* Experience & education: long lists show three bullets, the rest fold */
  const bulletsHTML = (list) => {
    const ul = (b) => `<ul>${b.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const cut = list.length > 4 ? 3 : list.length;
    const rest = list.slice(cut);
    return (
      ul(list.slice(0, cut)) +
      (rest.length
        ? `<details class="job-more"><summary><span class="o">Show ${rest.length} more</span><span class="c">Show less</span></summary>${ul(rest)}</details>`
        : "")
    );
  };
  function renderExperience() {
    $("#jobs").innerHTML = SITE.experience
      .map(
        (j) =>
          `<li class="job${j.compact ? " compact" : ""}"><div class="when">${esc(j.when)}</div><div><h3>${esc(j.company)}</h3><div class="role">${esc(j.role)}${j.loc ? `<br><span class="loc">${esc(j.loc)}</span>` : ""}</div>${j.bullets ? bulletsHTML(j.bullets) : ""}${j.stack ? `<div class="stack">${esc(j.stack)}</div>` : ""}${j.shots ? `<ul class="shots small" aria-label="Screenshots: ${esc(j.company)}">${shotsHTML(j.shots)}</ul>` : ""}</div></li>`,
      )
      .join("");
    if (SITE.education.length) {
      const ed = $("#education");
      ed.hidden = false;
      ed.innerHTML =
        `<h3 style="margin-bottom:14px">Education</h3>` +
        SITE.education
          .map(
            (e) =>
              `<p><b>${esc(e.degree)}</b><br><span class="muted">${esc(e.school)}, ${esc(e.years)}</span></p>`,
          )
          .join("");
    }
  }

  /* Screenshot lightbox */
  function initLightbox() {
    const lb = $("#lightbox"),
      lbImg = lb.querySelector("img"),
      lbCap = $("#lb-cap");
    document.addEventListener("click", (e) => {
      const b = e.target.closest(".shot");
      if (!b || !IMG[b.dataset.img]) return;
      const m = IMG[b.dataset.img];
      lbImg.src = m.src;
      lbImg.width = m.w;
      lbImg.height = m.h;
      lbImg.alt = b.dataset.cap;
      lbCap.textContent = b.dataset.cap;
      const wide = m.w / m.h > 1.4;
      lbImg.classList.toggle("wide", wide);
      lb.classList.toggle("has-wide", wide);
      if (lb.showModal) lb.showModal();
      else window.open(m.src);
    });
    lb.addEventListener("click", (e) => {
      if (e.target === lb) lb.close();
    });
  }

  /* Nav: mobile menu, scrolled border, current section */
  function initNav() {
    const nav = $("#top-nav"),
      btn = $(".menu-btn"),
      menu = $("#mobile-menu");
    menu.querySelector("ul").innerHTML = $("#nav-links").innerHTML;
    const closeMenu = () => {
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    };
    btn.addEventListener("click", () => {
      const open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) {
        closeMenu();
        btn.focus();
      }
    });
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
    const heroId = document.querySelector(".hero .id");
    if (heroId && "IntersectionObserver" in window) {
      nav.classList.add("brand-hidden");
      new IntersectionObserver(([e]) => nav.classList.toggle("brand-hidden", e.isIntersecting), {
        rootMargin: "-64px 0px 0px 0px",
      }).observe(heroId);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if ("IntersectionObserver" in window) {
      const links = [...document.querySelectorAll(".nav-links a, .mobile-menu a")];
      const spy = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            links.forEach((a) =>
              a.getAttribute("href") === "#" + e.target.id
                ? a.setAttribute("aria-current", "true")
                : a.removeAttribute("aria-current"),
            );
          }),
        { rootMargin: "-45% 0px -50% 0px" },
      );
      [
        "impact",
        "work",
        "experience",
        "cases",
        "how",
        "projects",
        "writing",
        "contact",
      ].forEach((id) => {
        const s = document.getElementById(id);
        if (s) spy.observe(s);
      });
    }
  }

  /* Order matters: rendered sections must exist before the lightbox and nav hook into them */
  initLinks();
  renderLookingFor();
  renderMetrics();
  initWorkflow();
  initCapacityPlanner();
  renderCaseShots();
  renderFeatured();
  renderProjects();
  renderToolbox();
  renderWriting();
  renderExperience();
  initLightbox();
  initFoldedTargets();
  initNav();
})();
