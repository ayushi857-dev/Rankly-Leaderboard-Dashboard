    const COLORS = ["#8b5cf6,#22d3ee","#f472b6,#fb7185","#34d399,#06b6d4","#facc15,#f97316","#60a5fa,#a78bfa","#f87171,#fb923c","#4ade80,#16a34a"];
    let base = {
      week: [["Aisha",820],["Rohan",760],["Mira",705],["Kenji",640],["Elena",590],["Tom",520]],
      month: [["Mira",2540],["Aisha",2410],["Rohan",2300],["Elena",1980],["Kenji",1700],["Tom",1400]],
      all: [["Rohan",12400],["Aisha",11850],["Elena",10230],["Mira",9900],["Kenji",8120],["Tom",7600]],
    };
    let tab = "week";
    let prevRank = {};
    const $ = id => document.getElementById(id);
    const initials = n => n.slice(0, 2).toUpperCase();
    const fmt = n => n.toLocaleString();
    const grad = i => `linear-gradient(135deg,${COLORS[i % COLORS.length]})`;

    function sorted() {
      return [...base[tab]].sort((a, b) => b[1] - a[1]);
    }

    function render(animate = true) {
      const rows = sorted();
      const top3 = rows.slice(0, 3);
      const order = [top3[1], top3[0], top3[2]].filter(Boolean);
      const medals = ["🥈","🥇","🥉"];
      $("podium").innerHTML = order.map((p, i) => {
        const idx = rows.indexOf(p);
        const isFirst = idx === 0;
        return `
          <div class="pod ${isFirst ? "first" : ""}" style="--d:${i * .1}s">
            <div class="medal">${isFirst ? "👑" : medals[idx === 1 ? 0 : 2]}</div>
            <div class="av" style="background:${grad(idx)}">${initials(p[0])}</div>
            <div class="nm">${p[0]}</div>
            <div class="pts">${fmt(p[1])} pts</div>
          </div>`;
      }).join("");

      $("list").innerHTML = rows.slice(3).map((p, i) => {
        const r = i + 4;
        const moved = prevRank[p[0]] !== undefined && prevRank[p[0]] > r;
        return `
          <div class="row" style="--d:${i * .06}s">
            <div class="rank">${r}</div>
            <div class="who"><div class="av" style="background:${grad(r)}">${initials(p[0])}</div><div class="n">${p[0]}<small>${moved ? "▲ moved up" : "Member"}</small></div></div>
            <div class="score">${fmt(p[1])}</div>
          </div>`;
      }).join("");

      prevRank = Object.fromEntries(rows.map((p, i) => [p[0], i + 1]));
    }

    $("tabs").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      tab = b.dataset.t;
      $("tabs").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      render();
    });

    $("play").addEventListener("click", () => {
      const me = base[tab].find(p => p[0] === "Aisha");
      me[1] += 10;
      if (tab !== "week") { /* keep other tabs in sync */
        ["week","month","all"].forEach(t => { const x = base[t].find(p => p[0] === "Aisha"); if (x && t !== tab) x[1] += 10; });
      }
      render();
      document.querySelectorAll(".row, .pod").forEach(el => {
        if (el.textContent.includes("Aisha")) el.animate([{ transform:"scale(1)" }, { transform:"scale(1.04)" }, { transform:"scale(1)" }], { duration: 400 });
      });
    });

    render();
  
