 const products = [
        [
          "Apple",
          "iPhone 16",
          "Phones",
          69900,
          "128 GB · OLED display",
          "phone",
        ],
        [
          "Samsung",
          "Galaxy S24",
          "Phones",
          54999,
          "128 GB · AMOLED display",
          "phone",
        ],
        ["Google", "Pixel 9", "Phones", 54999, "128 GB · Android", "phone"],
        ["OnePlus", "OnePlus 13", "Phones", 64999, "256 GB · Android", "phone"],
        [
          "Apple",
          "MacBook Air M4",
          "Laptops",
          99900,
          "13-inch · Apple silicon",
          "laptop",
        ],
        [
          "Lenovo",
          "IdeaPad Slim 5",
          "Laptops",
          62990,
          "14-inch · Everyday computing",
          "laptop",
        ],
        [
          "ASUS",
          "Vivobook 15",
          "Laptops",
          45990,
          "15-inch · Everyday computing",
          "laptop",
        ],
        [
          "HP",
          "Pavilion 14",
          "Laptops",
          57990,
          "14-inch · Productivity",
          "laptop",
        ],
        [
          "Sony",
          "WH-1000XM5",
          "Audio",
          24990,
          "Wireless over-ear headphones",
          "headphone",
        ],
        [
          "JBL",
          "Tune 770NC",
          "Audio",
          6499,
          "Wireless over-ear headphones",
          "headphone",
        ],
        [
          "boAt",
          "Rockerz 450",
          "Audio",
          1499,
          "Wireless over-ear headphones",
          "headphone",
        ],
        [
          "VoltKart",
          "VoltBuds Air 2",
          "Audio",
          2499,
          "Bluetooth · Up to 6 hours per charge",
          "buds",
          7,
        ],
        ["Garmin", "Venu 3", "Wearables", 39990, "Fitness smartwatch", "watch"],
        ["Samsung", "Galaxy Watch7", "Wearables", 24999, "Smartwatch", "watch"],
        ["Apple", "Watch Series 10", "Wearables", 39900, "Smartwatch", "watch"],
        [
          "Logitech",
          "MX Master 3S",
          "Accessories",
          8995,
          "Wireless mouse",
          "mouse",
        ],
        [
          "VoltKart",
          "VoltKeys K75",
          "Accessories",
          3499,
          "75% layout · Wired USB-C mechanical",
          "keyboard",
          10,
        ],
        [
          "VoltKart",
          "VoltCharge 20K",
          "Accessories",
          1899,
          "20,000 mAh · USB-C up to 20 W",
          "power",
          7,
        ],
        [
          "VoltKart",
          "VoltHub 6-in-1",
          "Accessories",
          2799,
          "HDMI up to 4K at 30 Hz on compatible devices",
          "hub",
          7,
        ],
        [
          "Anker",
          "USB-C Charger",
          "Accessories",
          2499,
          "Compact charging accessory",
          "power",
        ],
      ].map((p, i) => ({
        id: i,
        brand: p[0],
        name: p[1],
        category: p[2],
        price: p[3],
        spec: p[4],
        type: p[5],
        days: p[6] || 7,
      }));
      const $ = (id) => document.getElementById(id),
        money = (n) => "₹" + n.toLocaleString("en-IN"),
        esc = (s) =>
          String(s ?? "").replace(
            /[&<>"']/g,
            (c) =>
              ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
              })[c],
          );
      const colors = ["#7185c4", "#b0a4dc", "#899ba8", "#626b83", "#c0a78c"];
      function art(type, i = 0) {
        const c = colors[i % colors.length];
        let s = "";
        switch (type) {
          case "phone":
            s = `<rect x="99" y="12" width="101" height="176" rx="19" fill="#252a39"/><rect x="105" y="18" width="89" height="164" rx="14" fill="url(#g)"/><path d="M105 133Q149 50 194 72V182H105Z" fill="#ffffff35"/><rect x="132" y="24" width="35" height="8" rx="4" fill="#252a39"/>`;
            break;
          case "laptop":
            s = `<rect x="47" y="24" width="206" height="135" rx="8" fill="#252a39"/><rect x="54" y="31" width="192" height="119" rx="3" fill="url(#g)"/><path d="M54 112Q130 36 246 79V150H54Z" fill="#ffffff40"/><path d="M47 159H253L282 176Q275 185 256 185H44Q25 185 18 176Z" fill="#a6afc1"/><rect x="124" y="160" width="52" height="6" rx="3" fill="#707b94"/>`;
            break;
          case "headphone":
            s = `<path d="M72 112V80a78 78 0 0 1 156 0v32" fill="none" stroke="#272b40" stroke-width="25"/><path d="M72 98V80a78 78 0 0 1 156 0v18" fill="none" stroke="${c}" stroke-width="14"/><rect x="54" y="92" width="48" height="87" rx="22" fill="url(#g)"/><rect x="198" y="92" width="48" height="87" rx="22" fill="url(#g)"/><rect x="86" y="102" width="23" height="68" rx="11" fill="#272b40"/><rect x="191" y="102" width="23" height="68" rx="11" fill="#272b40"/>`;
            break;
          case "buds":
            s = `<rect x="75" y="82" width="150" height="100" rx="38" fill="#eeeef5" stroke="#c4c6d3" stroke-width="3"/><path d="M77 122H223" stroke="#c4c6d3" stroke-width="3"/><g fill="#f8f8fc" stroke="#aeb4c3" stroke-width="2"><rect x="105" y="40" width="22" height="72" rx="11"/><ellipse cx="112" cy="44" rx="23" ry="19"/><rect x="173" y="40" width="22" height="72" rx="11"/><ellipse cx="188" cy="44" rx="23" ry="19"/></g><circle cx="150" cy="143" r="3" fill="#39b99a"/>`;
            break;
          case "watch":
            s = `<rect x="117" y="3" width="66" height="194" rx="20" fill="${c}"/><rect x="99" y="48" width="102" height="104" rx="30" fill="#222638"/><rect x="106" y="55" width="88" height="90" rx="24" fill="#121a34"/><circle cx="150" cy="100" r="31" stroke="#a78bfa" stroke-width="6" fill="none"/><path d="M150 77V100L168 112" stroke="white" stroke-width="4" fill="none"/>`;
            break;
          case "keyboard":
            s =
              `<rect x="22" y="55" width="256" height="93" rx="10" fill="#45495c"/>` +
              Array.from(
                { length: 48 },
                (_, j) =>
                  `<rect x="${31 + (j % 12) * 20}" y="${63 + Math.floor(j / 12) * 19}" width="16" height="15" rx="3" fill="${j % 7 === 0 ? c : "#c5cbd9"}"/>`,
              ).join("");
            break;
          case "mouse":
            s = `<rect x="105" y="22" width="90" height="158" rx="43" fill="url(#g)"/><path d="M150 25V83M106 83H194" stroke="#383e54" stroke-width="3"/><rect x="143" y="37" width="14" height="28" rx="7" fill="#30354a"/>`;
            break;
          default:
            s = `<rect x="${type === "hub" ? 42 : 101}" y="${type === "hub" ? 70 : 22}" width="${type === "hub" ? 216 : 98}" height="${type === "hub" ? 60 : 155}" rx="12" fill="url(#g)"/><rect x="${type === "hub" ? 58 : 119}" y="${type === "hub" ? 88 : 42}" width="62" height="10" rx="4" fill="#283049"/><circle cx="150" cy="${type === "hub" ? 100 : 151}" r="4" fill="#a7f3d0"/>`;
        }
        return `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="#343b63"/></linearGradient></defs>${s}</svg>`;
      }
      const select = $("selected");
      let logs = [];
      try {
        logs = JSON.parse(localStorage.getItem("vk-simple-v1") || "[]");
        if (!Array.isArray(logs)) logs = [];
      } catch {}
      let current = null;
      for (const p of products)
        select.add(new Option(p.brand + " — " + p.name, p.id));
      for (const [id, key] of [
        ["brand", "brand"],
        ["cat", "category"],
      ])
        for (const v of [...new Set(products.map((p) => p[key]))].sort())
          $(id).add(new Option(v, v));
      function render() {
        let q = $("search").value.toLowerCase(),
          b = $("brand").value,
          c = $("cat").value;
        let a = products.filter(
          (p) =>
            (!b || p.brand === b) &&
            (!c || p.category === c) &&
            `${p.brand} ${p.name} ${p.spec}`.toLowerCase().includes(q),
        );
        $("products").innerHTML =
          a
            .map(
              (p) =>
                `<article class="product ${select.value === String(p.id) ? "selected" : ""}"><div class="art">${art(p.type, p.id)}</div><div class="brand">${esc(p.brand)}</div><h3>${esc(p.name)}</h3><p>${esc(p.spec)}</p><div class="price">${money(p.price)}</div><button type="button" onclick="choose(${p.id})">Ask about this product</button></article>`,
            )
            .join("") || "<p>No matching products.</p>";
      }
      function product() {
        return select.value === "" ? null : products[Number(select.value)];
      }
      function update() {
        let p = product();
        $("context").innerHTML = p
          ? `<strong>${esc(p.brand)} · ${esc(p.name)}</strong>${esc(p.spec)} · ${money(p.price)}<br><span class="policy">Demo store policy: ${p.days}-day return window for eligible defective, damaged or incorrect items. Verification required.</span>`
          : "Select a product to load its catalogue details and demo policy.";
        render();
        if ($("example").value) sample();
        else
          $("output").innerHTML =
            '<div class="empty">Enter a query for this product and analyse it.</div>';
      }
      function choose(id) {
        select.value = String(id);
        update();
        $("studio").scrollIntoView({ behavior: "smooth" });
        $("query").focus({ preventScroll: true });
      }
      function sample() {
        let p = product(),
          k = $("example").value;
        if (!p || !k) return;
        const name = p.brand + " " + p.name;
        let s = {
          price: [
            `What is the price and specification of the ${name}?`,
            "Neutral",
          ],
          damage: [
            `My ${name} arrived damaged four days ago. Can I get a replacement?`,
            "Frustrated",
          ],
          delivery: [
            `My ${name} order has not arrived. Can you check the delivery status?`,
            "Frustrated",
          ],
          refund: [
            `My approved refund for ${name} has not arrived after nine business days. I want to dispute the charge.`,
            "Angry",
          ],
          invoice: [`Could you resend the invoice for my ${name}?`, "Polite"],
          unclear: [`I need help with my ${name}.`, "Neutral"],
        }[k];
        $("query").value = s[0];
        $("tone").value = s[1];
        $("category").value = "Auto-detect";
        $("output").innerHTML =
          '<div class="empty">Sample loaded. Click Analyse & optimise response.</div>';
      }
      function demo(x) {
        const p = x.product,
          n = p.brand + " " + p.name,
          q = x.query.toLowerCase();
        let other = products.find(
            (z) => z.id !== p.id && q.includes(z.name.toLowerCase()),
          ),
          safety = /\b(overheat\w*|smoke|fire|unsafe|sparks?|swollen)\b/.test(
            q,
          ),
          risk = /chargeback|disput|legal|privacy|fraud|unauthori[sz]ed/.test(
            q,
          ),
          refund = /refund|chargeback/.test(q),
          late = /delay|not arrived|not received|missing|nine business/.test(q),
          review = safety || risk || (refund && late),
          c = "Unclear request",
          draft,
          reply,
          critique;
        const id = /\border\s*(?:id|number|#)\s*[:#-]?\s*[a-z]*\d[\w-]*/i.test(
          x.query,
        )
          ? "Support must verify the provided order ID."
          : "Please share your order ID.";
        if (other) {
          c = "Unclear request";
          draft = "Please confirm which product you mean.";
          reply = `You selected ${n}, but your message mentions ${other.brand} ${other.name}. Which product do you need help with?`;
          critique =
            "Detected conflicting product context; no policy or product facts assumed.";
          if (review) {
            reply += " A support specialist should review the concern.";
            if (safety) reply += " Stop using the affected product.";
          }
        } else if (safety) {
          c = "Complaint";
          draft = `We are sorry about the issue with your ${n}.`;
          reply = `Please stop using your ${n}. ${id} A support specialist must review the reported safety issue. Do not attempt repairs or share payment credentials.`;
          critique = "Prioritised safety and human review.";
        } else if (refund || risk) {
          c =
            refund || /chargeback|disput/.test(q)
              ? "Refund request"
              : "Service request";
          draft = `We can help with your ${n} concern.`;
          reply = refund
            ? `We understand your concern about the ${n} refund. ${id} Our demo policy allows 5–7 business days after refund approval. Support must verify the payment status${review ? " and escalate this for human review" : ""}.`
            : `We understand your concern about ${n}. ${id} A support specialist must review this sensitive request; please do not share passwords, OTPs or card numbers.`;
          critique =
            "Used the selected product and avoided claiming a refund or other action was completed.";
        } else if (/invoice|receipt/.test(q)) {
          c = "Service request";
          draft = `We can help with the invoice for ${n}.`;
          reply = `${id} After verification, support can resend the invoice for your ${n} to the registered email address.`;
          critique =
            "Added order verification and the registered-email policy.";
        } else if (
          /damag|defect|broken|not working|fault|replacement|return|crack|won.t turn on|not charging/.test(
            q,
          )
        ) {
          c = "Complaint";
          draft = `Sorry about the issue with your ${n}. Please contact support.`;
          let timing = /four days|4 days/.test(q)
            ? `Based on the reported four-day timing, this is within the ${p.days}-day demo return window. `
            : `Eligible damaged, defective or incorrect items have a ${p.days}-day demo return window from delivery. `;
          if (/change of mind|changed my mind|don.t like/.test(q))
            timing =
              "Change-of-mind returns require an unopened product and eligibility verification. ";
          reply = `We are sorry about the issue with your ${n}. ${timing}${id} ${/four days|4 days/.test(q) ? "" : "Please confirm the delivery date. "}Replacement or return approval depends on verification and, for replacement, stock.`;
          critique =
            "Added product-specific return policy, empathy and a conditional next step.";
        } else if (
          /delivery|tracking|shipment|shipping|where is my order|not arrived/.test(
            q,
          )
        ) {
          c = "Delivery enquiry";
          draft = `We can help track your ${n} order.`;
          reply = `We understand you are waiting for your ${n}. ${id} Support must verify the tracking information before confirming an arrival date. We cannot access live tracking in this prototype.`;
          critique = "Avoided inventing tracking status or delivery dates.";
        } else if (
          /price|cost|spec|feature|support|compatible|battery|warranty|available|stock|how much|does it|can it|size|colour|color/.test(
            q,
          )
        ) {
          c = "Product enquiry";
          draft = `Thank you for your interest in ${n}.`;
          let facts = [];
          if (/price|cost|how much/.test(q))
            facts.push(
              `The illustrative catalogue price is ${money(p.price)}.`,
            );
          if (
            /spec|feature|support|compatible|battery|does it|can it|size|colour|color/.test(
              q,
            )
          )
            facts.push(`Our catalogue lists: ${p.spec}.`);
          if (/warranty/.test(q))
            facts.push(
              "The manufacturer warranty is not recorded; support must verify it.",
            );
          if (/stock|available/.test(q))
            facts.push(
              "Live availability is not connected and must be verified.",
            );
          if (
            /compatible|support|does it|can it|battery|size|colour|color/.test(
              q,
            )
          )
            facts.push(
              "Any detail not explicitly listed must be confirmed by support.",
            );
          reply = `For ${n}: ${facts.join(" ") || "Please clarify which product detail you need."}`;
          critique =
            "Used only the selected catalogue facts; unknown details are not invented.";
        } else {
          draft = `How can we help with your ${n}?`;
          reply = `Could you clarify what you need help with regarding your ${n} — product details, delivery, a return, or an invoice?`;
          critique =
            "Asked a focused clarification rather than assuming the issue.";
        }
        if (x.style === "Friendly and reassuring")
          reply = "Happy to help. " + reply;
        else if (x.style === "Formal and direct")
          reply = "Thank you for contacting VoltKart. " + reply;
        else if (x.style === "Step-by-step")
          reply = reply
            .split(/(?<=[.!?])\s+/)
            .map((s, i) => `${i + 1}. ${s}`)
            .join("\n");
        return {
          category: c,
          urgency: review
            ? "High"
            : c === "Complaint" || c === "Delivery enquiry"
              ? "Medium"
              : "Low",
          sentiment: x.tone,
          review,
          draft,
          critique,
          reply,
          mode: "Rule-based demo (not LLM)",
        };
      }
      function display(r) {
        current = r;
        $("output").className = "";
        $("output").innerHTML =
          `<p class="brand">${esc(r.productName)}</p><span class="badge">${esc(r.category)}</span><span class="badge">${esc(r.urgency)} priority</span><span class="badge">${esc(r.sentiment)}</span><span class="badge ${r.review ? "warn" : ""}">${r.review ? "Human review required" : "Agent approval before sending"}</span><div class="result"><b>Initial response</b>${esc(r.draft)}</div><div class="result"><b>Quality review</b>${esc(r.critique)}</div><div class="result good"><b>Optimised response</b>${esc(r.reply)}</div><p class="hint">${esc(r.mode)} · Draft only; verify before sending.</p><button type="button" class="secondary" id="copy">Copy improved reply</button>`;
        $("copy").onclick = async () => {
          try {
            await navigator.clipboard.writeText(r.reply);
            $("copy").textContent = "Copied";
          } catch {
            $("copy").textContent = "Select and copy the reply manually";
          }
        };
      }
      function drawLogs() {
        $("logs").innerHTML = logs.length
          ? logs
              .map(
                (r, i) =>
                  `<div class="log"><div><strong>${esc(r.productName)}</strong><p class="hint">${esc(r.category)} · ${esc(new Date(r.time).toLocaleString())} · ${r.review ? "Human review" : "Agent check"}</p></div><button class="secondary" onclick="display(logs[${i}]);$('studio').scrollIntoView({behavior:'smooth'})">View</button></div>`,
              )
              .join("")
          : '<p class="muted">No saved responses yet.</p>';
      }
      $("form").onsubmit = async (e) => {
        e.preventDefault();
        let p = product(),
          q = $("query").value.trim();
        if (!p || !q) return;
        let x = {
          product: p,
          query: q,
          category: $("category").value,
          tone: $("tone").value,
          style: $("style").value,
        };
        $("submit").disabled = true;
        $("submit").textContent = "Analysing…";
        let r;
        try {
          if (location.protocol === "file:") throw Error();
          let res = await fetch("/api/optimise", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(x),
          });
          if (!res.ok) throw Error();
          r = await res.json();
          if (!r.reply) throw Error();
        } catch {
          r = demo(x);
        }
        r = {
          ...r,
          productName: p.brand + " " + p.name,
          query: q,
          time: new Date().toISOString(),
        };
        display(r);
        startTicket(x, r);
        logs.unshift(r);
        try {
          localStorage.setItem("vk-simple-v1", JSON.stringify(logs));
          $("status").textContent = r.mode + " · Saved locally.";
        } catch {
          $("status").textContent =
            r.mode + " · Saved in session only (browser storage unavailable).";
        }
        drawLogs();
        $("submit").disabled = false;
        $("submit").textContent = "Analyse & optimise response";
      };
      $("export").onclick = () => {
        let k = [
          "time",
          "productName",
          "query",
          "category",
          "urgency",
          "sentiment",
          "review",
          "draft",
          "critique",
          "reply",
          "mode",
        ];
        let csv = [
          k.join(","),
          ...logs.map((r) =>
            k
              .map(
                (a) =>
                  '"' +
                  String(r[a] ?? "")
                    .replace(/^[=+\-@\t\r]/, "'$&")
                    .replace(/"/g, '""') +
                  '"',
              )
              .join(","),
          ),
        ].join("\n");
        let a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
        a.download = "voltkart-responses.csv";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      };
      select.onchange = update;
      $("example").onchange = sample;
      $("query").oninput = () => {
        $("example").value = "";
      };
      for (const id of ["search", "brand", "cat"]) $(id).oninput = render;
      render();
      drawLogs();
      // Ticket state is independent of the product selector: changing the catalogue does not change an existing case.
      let tickets = [];
      try {
        tickets = JSON.parse(localStorage.getItem("vk-tickets-v1") || "[]");
        if (!Array.isArray(tickets)) tickets = [];
      } catch {}
      let active = null,
        busy = false;
      const terminal = (t) => ["Resolved", "Closed"].includes(t.status);
      function persist() {
        try {
          localStorage.setItem("vk-tickets-v1", JSON.stringify(tickets));
          return true;
        } catch {
          return false;
        }
      }
      function orderId(q) {
        return (
          (q.match(/\border\s*(?:id|number|#)\s*[:#-]?\s*([a-z]*\d[\w-]*)/i) ||
            q.trim().match(/^([a-z]{1,5}\d[\w-]*)$/i) ||
            [])[1] || ""
        );
      }
      function safety(q) {
        return /\b(smoke|fire|swollen|sparks?|overheat\w*|unsafe)\b/i.test(q);
      }
      function dispute(q) {
        return /chargeback|disput|legal|privacy|fraud|unauthori[sz]ed/i.test(q);
      }
      function hardware(q) {
        return /not charging|won.t charge|not working|won.t turn on|no sound|not connect|not pairing|not responding/i.test(
          q,
        );
      }
      function initialTip(p) {
        return (
          {
            phone:
              "Try a known-working compatible charging cable and adapter if there is no visible damage. Does a charging symbol appear?",
            laptop:
              "If there is no visible damage, connect a compatible charger and check whether the power indicator lights up. Does it respond?",
            headphone:
              "If there is no visible damage, check the charge and Bluetooth connection. Does the device connect to your phone?",
            buds: "If there is no visible damage, check the case charge and seat both earbuds in the case. Does either earbud show a charging indicator?",
            watch:
              "If there is no visible damage, check that the compatible charger is connected and aligned. Does the watch show a charging symbol?",
            mouse:
              "Check the battery or charge and reconnect the mouse. Does the computer detect it?",
            keyboard:
              "Reconnect the keyboard to a compatible port. Does the computer detect it?",
            hub: "Reconnect the hub to a compatible port and check the cable. Does the connected device appear?",
            power:
              "If there is no visible damage, check the compatible cable and power source. Does the indicator light up?",
          }[p.type] ||
          "Check the connection and power source if safe. What happens when you try again?"
        );
      }
      function startTicket(x, r) {
        let t = {
          id:
            "VK-" +
            Date.now().toString(36).toUpperCase() +
            "-" +
            Math.random().toString(36).slice(2, 5).toUpperCase(),
          product: x.product,
          category: r.category,
          tone: x.tone,
          style: x.style,
          status: r.review ? "Human review" : "Awaiting customer",
          order: orderId(x.query),
          created: new Date().toISOString(),
          messages: [
            { role: "user", text: x.query },
            { role: "support", text: r.reply, mode: r.mode },
          ],
          analysis: r,
          step: 0,
          initial: x.query,
        };
        if (safety(x.query) || dispute(x.query)) {
          t.status = "Human review";
        }
        if (
          t.status !== "Human review" &&
          hardware(x.query) &&
          !/damag|crack|broken/i.test(x.query)
        ) {
          t.step = 1;
          t.messages.push({ role: "support", text: initialTip(t.product) });
        } else if (
          t.status !== "Human review" &&
          r.category === "Product enquiry"
        ) {
          t.messages.push({
            role: "support",
            text: "Did that answer your question, or is there another detail you would like to check?",
          });
        }
        tickets.unshift(t);
        active = t;
        paintTicket();
        $("chat").scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      function paintTicket() {
        if (!active) return;
        let t = active;
        $("chat").classList.remove("hidden");
        $("chatProduct").textContent =
          t.product.brand + " " + t.product.name + " · " + t.id;
        $("ticketStatus").textContent = t.status;
        $("ticketStatus").className =
          "badge " + (t.status === "Human review" ? "warn" : "");
        $("thread").innerHTML = t.messages
          .map(
            (m) =>
              `<div class="bubble ${m.role === "user" ? "user" : ""}"><small>${m.role === "user" ? "You" : "VoltKart support" + (m.mode ? " · " + esc(m.mode) : "")}</small>${esc(m.text)}</div>`,
          )
          .join("");
        $("thread").scrollTop = $("thread").scrollHeight;
        $("followForm").classList.toggle("hidden", terminal(t));
        $("quick").classList.toggle("hidden", terminal(t));
        $("feedback").classList.toggle("hidden", t.status !== "Resolved");
        $("reopen").classList.toggle("hidden", !terminal(t));
        $("escalate").disabled = t.status === "Human review";
        $("sendFollow").disabled = busy;
        $("chatNote").textContent =
          (t.status === "Human review"
            ? "Local demo review queue only — no real specialist has been contacted. "
            : "") +
          "Use fictional order IDs only. No private payment information.";
        let saved = persist();
        if (!saved)
          $("chatNote").textContent +=
            " Browser storage unavailable; session only.";
        drawTickets();
      }
      function drawTickets() {
        $("ticketList").innerHTML = tickets.length
          ? tickets
              .map(
                (t, i) =>
                  `<div class="ticketrow"><div><strong>${esc(t.id)} · ${esc(t.product.brand + " " + t.product.name)}</strong><p class="hint">${esc(t.category)} · ${t.messages.length} messages${t.rating ? " · Rating " + esc(t.rating) + "/5" : ""}</p></div><span class="badge ${t.status === "Human review" ? "warn" : ""}">${esc(t.status)}</span><button class="secondary" type="button" onclick="openTicket(${i})">Open ticket</button></div>`,
              )
              .join("")
          : '<p class="muted">No tickets yet. Start by asking about a product.</p>';
      }
      function openTicket(i) {
        if (busy) return;
        active = tickets[i];
        display(active.analysis);
        paintTicket();
        $("chat").scrollIntoView({ behavior: "smooth" });
      }
      function nextReply(t, q) {
        const n = t.product.brand + " " + t.product.name,
          found = orderId(q);
        if (found) t.order = found;
        const id = t.order
          ? "Your demo order ID " + t.order + " is recorded."
          : "Please share a fictional order ID (for example VK10245).";
        if (safety(q) || dispute(q)) {
          t.status = "Human review";
          return (
            (safety(q)
              ? "Stop using the affected product and do not attempt repairs. "
              : "") +
            id +
            " This concern requires specialist verification. Your ticket is marked for human review in this demo; no real action has been taken."
          );
        }
        if (t.status === "Human review") {
          return (
            id +
            " Your " +
            n +
            " ticket remains in the local specialist-review queue. A real support employee would need to verify the details before approving any action."
          );
        }
        if (
          /^(yes[,!. ]*)?(it works now|it is working now|problem solved|issue resolved|fixed now|it.s fixed|that answers my question)[.! ]*$/i.test(
            q.trim(),
          )
        ) {
          return "Glad to hear that. Please click “My issue is solved” to confirm and rate the support experience.";
        }
        let other = products.find(
          (p) =>
            p.id !== t.product.id &&
            q.toLowerCase().includes(p.name.toLowerCase()),
        );
        if (other)
          return (
            "This ticket is for " +
            n +
            ". Please start a new ticket for " +
            other.brand +
            " " +
            other.name +
            " to avoid mixing product details."
          );
        if (found) {
          if (
            t.category === "Product enquiry" ||
            t.category === "Unclear request"
          )
            return id + " What specific detail or issue do you need help with?";
          t.status = "Human review";
          return (
            id +
            " A support specialist must verify the " +
            n +
            " order before confirming " +
            (t.category === "Refund request"
              ? "refund status"
              : t.category === "Delivery enquiry"
                ? "tracking information"
                : t.category === "Service request"
                  ? "the invoice request"
                  : "return or replacement eligibility") +
            ". The ticket is marked for local human review; nothing has been approved or processed."
          );
        }
        if (t.step === 1 && /still|tried|no|not|doesn.t|didn.t/i.test(q)) {
          t.step = 2;
          return (
            "Thanks for trying that. If your " +
            n +
            " still does not work, avoid further repair attempts. Please confirm when it was delivered and provide a fictional order ID so support can check eligibility."
          );
        }
        if (t.step >= 2) {
          if (t.order) {
            t.status = "Human review";
            return (
              id +
              " We have recorded the troubleshooting history. A specialist needs to verify the order and assess next steps."
            );
          }
          return (
            "I have noted your update about " +
            n +
            ". " +
            id +
            " Support must verify eligibility before a repair or replacement can be arranged."
          );
        }
        if (t.category === "Complaint" && hardware(q)) {
          t.step = 1;
          return initialTip(t.product);
        }
        if (/still|not solved|didn.t help/i.test(q)) {
          t.status = "Human review";
          return (
            "I understand the issue with " +
            n +
            " is still unresolved. " +
            id +
            " A specialist should review the ticket. This is a simulated review queue."
          );
        }
        let r = demo({
          product: t.product,
          query: q,
          category: t.category,
          tone: t.tone,
          style: t.style,
        });
        if (r.category !== "Unclear request") {
          t.category = r.category;
          if (r.review) t.status = "Human review";
          return r.reply;
        }
        if (
          t.category === "Product enquiry" ||
          t.category === "Unclear request"
        )
          return (
            "Could you specify the detail you need about " +
            n +
            " — price, specifications, warranty or availability?"
          );
        return (
          "Thank you for the update about " +
          n +
          ". " +
          id +
          " Could you confirm the remaining issue so support can identify the next step?"
        );
      }
      async function sendMessage(q) {
        if (!active || terminal(active) || busy || !q.trim()) return;
        const t = active;
        q = q.trim();
        busy = true;
        $("sendFollow").disabled = true;
        t.messages.push({ role: "user", text: q });
        let reply = nextReply(t, q);
        let mode = "Rule-based follow-up"; // The local server optionally refines a follow-up, using history and the guarded next step.
        if (
          location.protocol !== "file:" &&
          t.analysis.mode.startsWith("Ollama") &&
          t.status !== "Human review" &&
          !safety(q) &&
          !dispute(q)
        ) {
          try {
            let res = await fetch("/api/followup", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                product: t.product,
                query: q,
                history: t.messages.slice(-12),
                next_step: reply,
                style: t.style,
                order_recorded: !!t.order,
              }),
            });
            if (res.ok) {
              let r = await res.json();
              if (r.reply) {
                reply = r.reply;
                mode = r.mode;
              }
            }
          } catch {}
        }
        t.messages.push({ role: "support", text: reply, mode });
        busy = false;
        $("follow").value = "";
        paintTicket();
      }
      $("followForm").onsubmit = (e) => {
        e.preventDefault();
        sendMessage($("follow").value);
      };
      document
        .querySelectorAll("[data-quick]")
        .forEach((b) => (b.onclick = () => sendMessage(b.dataset.quick)));
      $("escalate").onclick = () => {
        if (!active || busy) return;
        active.status = "Human review";
        active.messages.push({
          role: "support",
          text: "Marked for specialist review in the local demo ticket queue. No real support employee has been notified.",
        });
        paintTicket();
      };
      $("resolved").onclick = () => {
        if (!active || busy) return;
        active.status = "Resolved";
        active.messages.push({
          role: "user",
          text: "I confirm that my issue is solved.",
        });
        paintTicket();
      };
      $("closeTicket").onclick = () => {
        if (!active || active.status !== "Resolved") return;
        active.rating = $("rating").value;
        active.status = "Closed";
        paintTicket();
      };
      $("reopen").onclick = () => {
        if (!active || busy) return;
        active.status = "Awaiting customer";
        delete active.rating;
        active.messages.push({
          role: "support",
          text: "Ticket reopened. What remains unresolved?",
        });
        paintTicket();
      };
      $("ticketExport").onclick = () => {
        let a = document.createElement("a");
        a.href = URL.createObjectURL(
          new Blob([JSON.stringify(tickets, null, 2)], {
            type: "application/json",
          }),
        );
        a.download = "voltkart-tickets.json";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      };
      drawTickets();