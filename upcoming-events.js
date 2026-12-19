/* WHERE TO FIND ME NEXT
   This one list feeds the "Where to find me next" section on the Home page
   and the "Events & Appearances" section on the Exhibitions page.

   To add an event, copy one block between { and } and fill it in.
   To remove an event, delete its block.
   Events disappear on their own the day after "end" (or "start" if there is no end).
   Dates use YYYY-MM-DD. Only add events that are confirmed. */
window.UPCOMING_EVENTS = [
  {
    title: "LOOK AGAIN",
    kind: "Free art event",
    start: "2026-12-30",
    end: "2026-12-30",
    when: "Wednesday, December 30, 2026 · 6 PM",
    where: "Spacy Theater, 1300 South Polk Street, inside Tyler Station in Oak Cliff.",
    note: "Free with RSVP.",
    link: "https://pools.events/event/0ZHnYnmY/asking-for-change-presents-look-again/",
    linkText: "Event details ↗"
  }
];

(function () {
  var targets = document.querySelectorAll("[data-upcoming]");
  if (!targets.length) return;
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var events = (window.UPCOMING_EVENTS || []).filter(function (e) {
    var last = new Date((e.end || e.start) + "T00:00:00");
    return isNaN(last) || last >= today;
  }).sort(function (a, b) { return (a.start || "").localeCompare(b.start || ""); });
  targets.forEach(function (box) {
    box.innerHTML = "";
    if (!events.length) {
      var p = document.createElement("p");
      p.className = "next-empty";
      p.textContent = box.getAttribute("data-empty") || "No upcoming events are listed right now.";
      box.appendChild(p);
      return;
    }
    events.forEach(function (e) {
      var art = document.createElement("article"); art.className = "next-item";
      var when = document.createElement("div"); when.className = "next-when";
      var d = new Date(e.start + "T00:00:00");
      when.textContent = isNaN(d) ? "" : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      var body = document.createElement("div");
      if (e.kind) { var k = document.createElement("div"); k.className = "eyebrow"; k.style.marginBottom = "6px"; k.textContent = e.kind; body.appendChild(k); }
      var h = document.createElement("h3"); h.textContent = e.title; body.appendChild(h);
      [e.when, e.where, e.note].forEach(function (t) { if (t) { var p = document.createElement("p"); p.textContent = t; body.appendChild(p); } });
      if (e.link && box.getAttribute("data-upcoming") !== "exhibitions") {
        var links = document.createElement("div"); links.className = "next-links";
        var a = document.createElement("a"); a.className = "inline-link"; a.href = e.link;
      if (/^https?:/.test(e.link)) { a.target = "_blank"; a.rel = "noopener"; } a.textContent = e.linkText || "Details ↗";
        links.appendChild(a); body.appendChild(links);
      }
      art.append(when, body); box.appendChild(art);
    });
  });
})();
