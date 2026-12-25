(() => {
  // cast.ts
  var visitors = ["\u4E66\u751F", "\u7EE3\u5A18", "\u91C7\u83B2\u5973", "\u884C\u5546", "\u8239\u5BA2"];
  function portrait(g) {
    const i = visitors.findIndex((name) => name === g.name);
    return i < 0 ? g.n : 3 + i;
  }
  function atlas(width, height) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    return ctx;
  }
  function registerGuests(scene2, original, extra) {
    const ctx = atlas(314 * 4, 360 * 8);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      ctx.drawImage(original, [58, 399, 746, 1083][c], [0, 364, 726][r], 314, 360, c * 314, r * 360, 314, 360);
    }
    const bands = [0, 323, 649, 963, 1276, 1619];
    const anchors = [[187, 482, 774], [192, 489, 784], [185, 488, 782], [190, 491, 787], [183, 479, 774]];
    const baseline = [[316, 313], [642, 634], [955, 948], [1268, 1258], [1603, 1598]];
    const scale = [1.1, 1.09, 1.12, 1.13, 1.07];
    for (let row2 = 0; row2 < 5; row2++) {
      for (const col of [0, 2, 3]) {
        const center = anchors[row2][col ? col - 1 : 0], k = scale[row2];
        const y = bands[row2], height = bands[row2 + 1] - y;
        const foot = baseline[row2][Number(col !== 0)];
        ctx.save();
        ctx.beginPath();
        ctx.rect(col * 314, (row2 + 3) * 360, 314, 360);
        ctx.clip();
        ctx.drawImage(extra, center - 131, y, 262, height, col * 314 + 157 - 131 * k, (row2 + 3) * 360 + 351 - (foot - y) * k, 262 * k, height * k);
        ctx.restore();
      }
    }
    const tex = scene2.textures.addCanvas("guests", ctx.canvas);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) {
      tex.add(r * 4 + c, 0, (r >= 3 && c === 1 ? 0 : c) * 314, r * 360, 314, 360);
    }
  }
  function registerAman(scene2, key2, sheet2) {
    const tex = scene2.textures.addImage(key2, sheet2);
    const centers2 = key2 === "amanWalk" ? [200, 519, 814, 1106, 1414] : [197, 513, 805, 1101, 1414];
    const bottoms2 = key2 === "amanWalk" ? [314, 631, 948] : [317, 635, 951];
    for (let row2 = 0; row2 < 3; row2++) for (let col = 0; col < 5; col++) {
      tex.add(row2 * 5 + col, 0, centers2[col] - 133, bottoms2[row2] - 303, 266, 304);
    }
  }
  function amanPortrait() {
    const image = new Image();
    image.src = window.teaAssets.amanWalk;
    const canvas = atlas(266, 304);
    canvas.canvas.className = "amanPortrait";
    canvas.canvas.setAttribute("role", "img");
    canvas.canvas.setAttribute("aria-label", "\u963F\u6EE1\uFF0C\u8170\u7CFB\u8336\u53F6\u7EB9\u56F4\u88D9\u7684\u8336\u68DA\u4F19\u8BA1");
    image.onload = () => canvas.drawImage(image, 67, 13, 266, 304, 0, 0, 266, 304);
    return canvas.canvas;
  }

  // business.ts
  var people = ["\u67F3\u5A18", "\u6C88\u77E5\u767D", "\u963F\u674F"];
  var teas = ["\u6E05\u8317", "\u6842\u82B1\u70B9\u8336", "\u6A58\u9999\u8336"];
  var furniture = [["bench", "\u6728\u957F\u51F3", 12, "\u6DFB\u4E00\u4E2A\u5EA7\u4F4D\uFF0C\u4E24\u4F4D\u5BA2\u4EBA\u53EF\u540C\u65F6\u70B9\u8336\u3002\u642C\u5E97\u540E\u957F\u51F3\u7559\u5728\u5ECA\u4E0B\u3002"], ["tray", "\u5907\u8336\u53F0", 24, "\u624B\u91CC\u5DF2\u6709\u8336\u4E5F\u80FD\u518D\u6CE1\u4E00\u76CF\uFF0C\u4E24\u5E2D\u53EF\u4E00\u8D77\u5907\u8336\u3002"], ["lamp", "\u8377\u82B1\u706F", 18, "\u5165\u591C\u70B9\u4EAE\u5BA2\u684C\u3002\u6C88\u5148\u751F\u4F1A\u8BB0\u5F97\u706F\u5F71\u3002"], ["flower", "\u674F\u82B1\u63D2\u74F6", 36, "\u6C88\u5148\u751F\u9898\u8FC7\u5B57\u540E\uFF0C\u7559\u82B1\u5728\u4E34\u6C34\u5E2D\u8FC7\u591C\uFF0C\u518D\u7EA6\u4ED6\u6765\u4F5C\u753B\u3002"]];
  function initial() {
    return {
      paid: false,
      duty: 0,
      stopping: false,
      party: false,
      stage: 1,
      stageDay: 1,
      stageSales: 0,
      upgrade: false,
      day: 1,
      cash: 28,
      opening: 28,
      shop: 0,
      phase: "pack",
      move: false,
      first: false,
      bench: false,
      tray: false,
      lamp: -1,
      flower: -1,
      waiting: null,
      q: [0, 1, 2],
      today: [],
      orders: [],
      journal: [],
      last: "",
      selected: 0,
      met: [0, 0, 0],
      notes: [],
      reserved: -1,
      special: 1,
      stock: 0,
      lesson: false,
      recipe: false,
      plan: 0,
      tasted: [false, false, false],
      poem: false,
      painting: false,
      paintDue: false,
      flowerNight: false,
      boat: false,
      justOpened: false,
      ownslamp: false,
      ownsflower: false
    };
  }
  var venues = ["", "\u6E56\u8FB9\u5C0F\u644A", "\u6E56\u8FB9\u8336\u68DA", "\u4E34\u6C34\u5C0F\u8336\u574A", "\u6E56\u7554\u5927\u8336\u697C"];
  var upgradeNames = ["", "\u539F\u5740\u642D\u68DA", "\u79DF\u4E0B\u5C0F\u94FA", "\u76D8\u4E0B\u8336\u697C"];
  var upgradeInfo = ["", "\u6DFB\u4E00\u684C\uFF0C\u8865\u9F50\u56DB\u5EA7\uFF0C\u67B6\u8D77\u96E8\u68DA\u3001\u70B9\u4EAE\u706F\u7B3C\u3002\u53EF\u4EE5\u4E3A\u719F\u5BA2\u7559\u5EA7\u3002", "\u79DF\u91D1\u542B\u7076\u5177\uFF0C\u4E0D\u9700\u7EED\u79DF\u3002\u5F00\u5F20\u540E\u80FD\u8BD5\u84B8\u7C73\u7CD5\uFF0C\u5B66\u505A\u6A58\u9999\u8336\u3002", "\u642C\u8FDB\u4E24\u5C42\u8336\u697C\uFF0C\u4FDD\u7559\u8336\u8C31\u548C\u719F\u5BA2\u3002\u5F00\u697C\u7B2C\u4E00\u76CF\uFF0C\u7559\u7ED9\u67F3\u5A18\u3002"];
  function quote(s2) {
    const cost = [0, s2.bench ? 24 : 36, 60, 100, 0][s2.stage];
    const missing = people.filter((_, i) => !s2.met[i]);
    const reason = s2.stage === 1 && missing.length ? "\u8FD8\u8981\u62DB\u5F85" + missing.join("\u3001") : s2.stage > 1 && !s2.stageSales ? "\u5728\u8FD9\u91CC\u5148\u5949\u4E00\u76CF\u8336" : s2.cash < cost ? "\u8FD8\u5DEE " + (cost - s2.cash) + " \u6587" : "";
    return { cost, reason, can: s2.stage < 4 && !s2.upgrade && !s2.move && !reason && s2.phase === "closed" };
  }
  function upgrade(s2) {
    const { cost, can } = quote(s2);
    if (!can) return false;
    cash(s2, upgradeNames[s2.stage], -cost);
    s2.upgrade = true;
    s2.reserved = -1;
    s2.plan = 0;
    s2.last = "\u5DF2\u4ED8 " + cost + " \u6587\uFF0C\u660E\u65E9\u53BB" + venues[s2.stage + 1] + "\u3002";
    return true;
  }
  function restoreState(raw) {
    const state = { ...initial(), ...raw };
    if (raw.stage == null && (state.shop || state.move)) state.stage = 4;
    return state;
  }
  var cap = (s2) => s2.day === 1 ? 2 : 3;
  function cash(s2, line2, value) {
    s2.cash += value;
    s2.journal.push([line2, value]);
  }
  function record(s2, text) {
    if (!s2.notes.includes(text)) s2.notes.unshift(text);
  }
  function lineup(s2) {
    let q = s2.q.slice(), arr = s2.today.slice(), res = s2.reserved;
    if (s2.stage === 2) return [0, 1, 2].sort((a, b) => Number(b === s2.reserved) - Number(a === s2.reserved));
    if (s2.stage === 1 && !s2.shop) return [...arr, ...q, ...[0, 1, 2]].slice(0, cap(s2));
    if (s2.shop && !s2.first) return [0, ...q.filter((i) => i !== 0), 1, 2].slice(0, 3);
    while (arr.length < 3) {
      if (!q.length) q = [0, 1, 2];
      const who = !arr.length && q.includes(res) ? res : q.find((i) => !arr.includes(i)) ?? [0, 1, 2].find((i) => !arr.includes(i));
      arr.push(who);
      q = q.filter((i) => i !== who);
    }
    return arr;
  }
  function wants(s2, id, idx, next = false) {
    if (s2.stage !== 3 && (!s2.first || s2.shop + (next ? 1 : 0) < 2)) return false;
    if (!s2.lesson && idx === 0) return true;
    const day = ((s2.stage === 3 ? s2.stageDay : s2.shop) + (next ? 1 : 0) - 2) % 3;
    return id === 2 || day === 2 || day === 1 && id === 0;
  }
  function open(s2) {
    if (s2.phase !== "sign") return;
    if ((s2.stage === 3 || s2.shop > 1) && s2.plan) {
      const cost = s2.lesson ? s2.plan === 1 ? 4 : 9 : 0;
      if (cost > s2.cash) return;
      cash(s2, s2.lesson ? "\u7C73\u7CD5\u5907\u6599" : "\u9996\u7B3C\u8BD5\u84B8", -cost);
      s2.stock = s2.plan;
    }
    s2.phase = "open";
    invite(s2);
    if (s2.party && s2.shop && s2.first) invite(s2);
  }
  function invite(s2) {
    if (s2.phase !== "open" || s2.waiting || s2.orders.length >= (s2.stage === 2 ? 3 : 2) || s2.today.length >= cap(s2) || s2.day === 1 && s2.orders.length) return;
    const i = s2.today.length, n = lineup(s2)[i], special = !!s2.shop && !s2.first, booked = (s2.stage === 2 || s2.stage === 3 || s2.shop > 1) && i === 0 && n === s2.reserved;
    if (!special || s2.q[0] === 0) {
      if (!s2.q.includes(n)) s2.q = [.../* @__PURE__ */ new Set([...s2.q, 0, 1, 2])];
      s2.q.splice(s2.q.indexOf(n), 1);
      if (!s2.q.length) s2.q = [0, 1, 2];
    }
    if (s2.stage === 1 && !s2.shop && !s2.bench && s2.orders.length || s2.stage === 2 && s2.orders.length === 2) {
      s2.waiting = { n, tea: n === 2 ? s2.special : 0 };
      s2.today.push(n);
      s2.last = "";
      return;
    }
    const seat = s2.orders.length ? 1 - s2.orders[0].seat : s2.shop || s2.stage > 1 ? i % 2 : 0;
    const tea = n === 2 ? s2.special : 0;
    const cake = !!s2.stock && wants(s2, n, i);
    if (cake) s2.stock--;
    const paint = booked && n === 1 && s2.poem && s2.flowerNight && s2.flower === 0 && !s2.painting && !s2.paintDue;
    s2.orders.push({ n, seat, tea, progress: 0, ready: false, taken: false, cake, teaPaid: false, picked: false, booked, paint, special });
    s2.today.push(n);
    s2.selected = seat;
    s2.last = "";
  }
  function buyBench(s2) {
    const cost = furniture[0][2];
    if (s2.phase !== "closed" || s2.stage !== 1 || s2.upgrade || s2.shop || s2.move || s2.bench || s2.cash < cost) return false;
    cash(s2, furniture[0][1], -cost);
    s2.bench = true;
    return true;
  }
  function current(s2) {
    return s2.orders.find((o) => o.seat === s2.selected) ?? s2.orders[0];
  }
  function finish(s2, o) {
    if (!s2.orders.includes(o)) return;
    const n = o.n;
    if (!o.teaPaid) {
      if (!o.ready) return;
      const price = o.tea ? 18 : 10;
      cash(s2, people[n] + " \xB7 " + teas[o.tea], price);
      o.teaPaid = true;
      o.ready = false;
      s2.stageSales++;
      s2.met[n]++;
      s2.tasted[o.tea] = true;
      let line2 = ["\u4ECA\u513F\u7684\u8336\uFF0C\u771F\u89E3\u4E4F\u3002", "\u8336\u5473\u6E05\uFF0C\u6B63\u597D\u770B\u6C34\u3002", o.tea === 2 ? "\u63ED\u76D6\u5148\u95FB\u6A58\u9999\uFF0C\u559D\u4E0B\u53BB\u624D\u6709\u8336\u5473\u3002" : "\u6842\u82B1\u95FB\u7740\u5C31\u751C\u3002"][n];
      if (n === 0) {
        if (s2.met[0] === 1) line2 = "\u5C0F\u51F3\u5750\u7740\u6B63\u597D\u3002\u660E\u65E5\u9760\u5CB8\uFF0C\u6211\u8FD8\u6765\u3002";
        if (s2.bench && (o.seat === 1 && s2.stage === 1 || s2.shop) || o.booked) {
          s2.boat = true;
          line2 = s2.bench ? s2.shop ? "\u8FD9\u6761\u51F3\u6211\u8BA4\u5F97\uFF0C\u8DDF\u7740\u4F60\u642C\u8FDB\u6765\u4E86\u3002" : "\u4ECA\u513F\u4E5F\u6709\u5750\u5904\u4E86\uFF0C\u591A\u8C22\u638C\u67DC\u3002" : "\u638C\u67DC\u8FD8\u8BB0\u5F97\u7ED9\u6211\u7559\u5EA7\u5462\u3002";
          record(s2, "\u9760\u5CB8\u6709\u5EA7 \xB7 \u67F3\u5A18\u5728\u4F60\u8FD9\u91CC\u6B47\u4E86\u811A\u3002");
        }
        if (o.special) {
          s2.first = true;
          s2.justOpened = true;
          if (!s2.bench) line2 = "\u4ECE\u6E56\u8FB9\u7684\u5C0F\u51F3\uFF0C\u5230\u5E97\u91CC\u7684\u4E34\u6C34\u5E2D\uFF0C\u8FD8\u662F\u8FD9\u76CF\u6E05\u8317\u3002";
          record(s2, "\u5F00\u697C\u7B2C\u4E00\u76CF \xB7 \u67F3\u5A18\u4ECE\u8336\u644A\u4E00\u8DEF\u559D\u5230\u8336\u697C\u3002");
        }
      }
      if (n === 1 && o.booked && s2.shop) {
        if (o.paint) {
          s2.paintDue = true;
          line2 = "\u674F\u82B1\u5165\u753B\u4E86\u3002\u660E\u65E9\u7ED9\u4F60\u9001\u6765\u3002";
        } else {
          s2.poem = true;
          line2 = s2.lamp === 0 ? "\u4E00\u76CF\u8377\u706F\uFF0C\u534A\u6E56\u661F\u5B50\u3002" : "\u4E34\u6C34\u4E00\u5E2D\uFF0C\u6C34\u5149\u90FD\u843D\u8FDB\u76CF\u91CC\u4E86\u3002";
          record(s2, "\u4E34\u6C34\u9898\u8BB0 \xB7 " + line2);
        }
      }
      if (n === 2 && s2.tasted[1] && s2.tasted[2]) record(s2, "\u4E24\u5473\u8336\u9999 \xB7 \u963F\u674F\u7ED9\u4F60\u7684\u62DB\u724C\u8D77\u540D\u300C\u82B1\u679C\u5C0F\u76CF\u300D\u3002");
      s2.last = people[n] + "\u300C" + line2 + "\u300D \uFF0B" + price + " \u6587";
      if (o.cake) return;
    } else {
      if (!o.cake || !o.picked) return;
      cash(s2, people[n] + " \xB7 \u7C73\u7CD5", 6);
      s2.last = "\u7C73\u7CD5\u4E0A\u684C \uFF0B6 \u6587";
      if (!s2.recipe) {
        s2.recipe = true;
        record(s2, "\u6A58\u9999\u8336\u8C31 \xB7 \u653E\u6A58\u76AE\u3001\u6CE8\u8336\u3001\u5408\u76D6\u3002\u6536\u5E97\u540E\u53EF\u6362\u62DB\u724C\u3002");
        s2.last += " \xB7 \u5B66\u4F1A\u6A58\u9999\u8336";
      }
    }
    s2.orders = s2.orders.filter((x) => x !== o);
    if (s2.waiting && (!s2.orders.length || s2.stage === 2)) {
      s2.orders.push({ progress: 0, ready: false, taken: false, cake: false, teaPaid: false, picked: false, booked: false, paint: false, special: false, ...s2.waiting, seat: s2.stage === 2 ? 2 : 0 });
      s2.waiting = null;
    }
    s2.selected = s2.orders[0]?.seat ?? 0;
    if (!s2.orders.length && s2.today.length === cap(s2)) closeDay(s2);
  }
  function closeDay(s2) {
    if (s2.waiting || s2.orders.length || s2.phase !== "open") return;
    s2.phase = "closed";
    s2.party = false;
    s2.reserved = -1;
    s2.plan = 0;
    if ((s2.stage === 3 || s2.first && s2.shop > 1) && s2.recipe) s2.lesson = true;
  }
  function sleep(s2) {
    if (s2.phase !== "closed") return;
    s2.paid = false;
    s2.duty = 0;
    s2.stopping = false;
    s2.day++;
    s2.opening = s2.cash;
    s2.journal = [];
    s2.today = [];
    s2.stock = 0;
    s2.justOpened = false;
    s2.last = "";
    s2.stageDay++;
    if (s2.upgrade || s2.move) {
      s2.stage = s2.move ? 4 : s2.stage + 1;
      s2.stageDay = 1;
      s2.stageSales = 0;
      s2.upgrade = false;
      s2.move = false;
      s2.shop = s2.stage === 4 ? 1 : 0;
      s2.last = venues[s2.stage] + " \xB7 \u4ECA\u65E5\u5F00\u5F20";
      record(s2, "\u7B2C " + s2.day + " \u65E5 \xB7 " + s2.last);
    } else if (s2.shop) s2.shop++;
    s2.phase = s2.stage === 1 ? "pack" : "sign";
    s2.flowerNight = s2.flower === 0;
    if (s2.paintDue) {
      s2.paintDue = false;
      s2.painting = true;
      record(s2, "\u674F\u82B1\u5165\u753B \xB7 \u4E34\u6C34\u4E00\u5E2D\uFF0C\u674F\u82B1\u4E00\u679D\u3002");
      s2.last = "\u6C88\u5148\u751F\u7684\u753B\u5230\u4E86\uFF0C\u5DF2\u7ECF\u6302\u5728\u8336\u697C\u91CC\u3002";
    }
  }
  function place(s2, key2, seat) {
    const other = key2 === "lamp" ? "flower" : "lamp";
    if (seat >= 0 && s2[other] === seat) s2[other] = -1;
    s2[key2] = seat;
  }

  // service.ts
  var duties = ["\u6B47\u811A", "\u542C\u5355", "\u6CE1\u8336", "\u9001\u8336"];
  var places = ["\u706F\u4E0B\u4E00", "\u4E34\u6C34\u4E00", "\u706F\u4E0B\u4E8C", "\u4E34\u6C34\u4E8C", "\u5019\u5EA7"];
  var capacity = (s2) => s2.stage === 2 ? 4 : s2.bench ? 2 : 1;
  var cups = (s2) => s2.stage === 2 ? 3 : 2;
  var traffic = (s2) => s2.stage === 2 ? 8 : s2.day === 1 ? 4 : 6;
  var serving = (s2) => s2.stage <= 2 && s2.phase === "open";
  var guests = (s2) => s2.orders;
  var stages = ["wait", "ask", "brew", "ready"];
  function prepare(s2) {
    if (!serving(s2)) return;
    if (s2.waiting) {
      s2.orders.push({ ...s2.waiting, seat: 4 });
      s2.waiting = null;
    }
    s2.orders.forEach((o, i) => {
      if (o.phase) return;
      Object.assign(o, { serial: i + 1, name: people[o.n], stay: 0, phase: o.seat === 4 ? "wait" : o.ready ? "ready" : o.taken ? "brew" : "ask" });
    });
  }
  function employ(s2, duty) {
    if (s2.stage !== 2 || !["sign", "open"].includes(s2.phase) || ![0, 1, 2, 3].includes(duty)) return;
    if (!s2.paid && duty) {
      if (s2.cash < 12) return;
      cash(s2, "\u963F\u6EE1 \xB7 \u4ECA\u65E5\u5DE5\u94B1", -12);
      s2.paid = true;
    }
    s2.duty = duty;
  }
  function admit(s2) {
    const list2 = guests(s2), i = s2.today.length;
    if (!serving(s2) || s2.stopping || i >= traffic(s2) || list2.some((g) => g.seat === 4)) return false;
    const starters = [0, 1, 2];
    if (s2.reserved >= 0) starters.unshift(...starters.splice(starters.indexOf(s2.reserved), 1));
    const n = i < 3 ? starters[i] : [1, 0, 2, 1, 0][i - 3];
    const name = i < 3 ? people[n] : visitors[i - 3];
    const seat = free(s2);
    list2.push({ n, name, tea: n === 2 ? 1 : 0, serial: i + 1, seat, phase: seat === 4 ? "queue" : "enter", stay: 0 });
    s2.today.push(n);
    return true;
  }
  function free(s2) {
    for (let i = 0; i < capacity(s2); i++) if (!guests(s2).some((g) => g.seat === i)) return i;
    return 4;
  }
  function settled(s2, id) {
    const list2 = guests(s2), g = list2.find((g2) => g2.serial === id);
    if (!g) return;
    if (g.phase === "leave") list2.splice(list2.indexOf(g), 1);
    else if (g.phase === "queue") g.phase = "wait";
    else if (g.phase === "enter" || g.phase === "advance") g.phase = "ask";
  }
  function tick(s2, ms) {
    let changed = false;
    for (const g of guests(s2)) {
      if (g.phase === "drink" && (g.stay -= ms) <= 0) {
        g.phase = "leave";
        changed = true;
      }
      if (g.phase === "wait" && free(s2) !== 4) {
        g.seat = free(s2);
        g.phase = "advance";
        changed = true;
      }
    }
    if (!s2.orders.length && (s2.stopping || s2.today.length >= traffic(s2))) {
      closeDay(s2);
      changed = true;
    }
    return changed;
  }
  function complete(s2, g, kind) {
    if (!guests(s2).includes(g) || g.phase !== stages[kind]) return;
    if (kind === 1) g.phase = "brew";
    if (kind === 2) g.phase = "ready";
    if (kind !== 3) return;
    g.phase = "drink";
    g.stay = 4300;
    const fee = g.tea ? 18 : 10;
    cash(s2, g.name + " \xB7 " + teas[g.tea], fee);
    if (g.serial <= 3) {
      s2.met[g.n]++;
      if (g.n === 0 && (s2.bench || s2.reserved === 0) && !s2.boat) {
        s2.boat = true;
        s2.notes.push("\u9760\u5CB8\u6709\u5EA7 \xB7 \u67F3\u5A18\u5728\u8FD9\u91CC\u6B47\u8FC7\u811A\u3002");
      }
    }
    s2.stageSales++;
    s2.tasted[g.tea] = true;
    s2.last = g.name + " \xB7 " + teas[g.tea] + " \uFF0B" + fee + " \u6587";
  }

  // guestMotion.ts
  var cuts = [
    { hem: 327, split: 183, step: 21 },
    { hem: 322, split: 177, step: 23 },
    { hem: 328, split: 184, step: 20 },
    { hem: 330, split: 175, step: 22 },
    // 书生
    { hem: 332, split: 172, step: 20 },
    // 绣娘
    { hem: 331, split: 176, step: 20 },
    // 采莲女
    { hem: 326, split: 170, step: 21 },
    // 行商
    { hem: 330, split: 160, step: 19 }
    // 船客
  ];
  var ease = (t) => t * t * (3 - 2 * t);
  function createGuestMotion(scene2, sprite) {
    let stop;
    function cancel() {
      stop?.();
    }
    function play(id, points, flip, action, done) {
      cancel();
      const frame = id * 4;
      const { hem, split, step } = cuts[id];
      const standUp = action === "leave" && sprite.visible && [frame + 2, frame + 3].includes(Number(sprite.frame.name));
      const seatFlip = standUp ? sprite.flipX : flip;
      const path = [points[0] ?? [sprite.x, sprite.y]];
      const distances = [0];
      let length = 0;
      for (const p of points.slice(1)) {
        const last = path[path.length - 1];
        const d = Math.hypot(p[0] - last[0], p[1] - last[1]);
        if (d < 1e-3) continue;
        path.push(p);
        distances.push(length += d);
      }
      const end = path[path.length - 1];
      const steps = Math.max(1, Math.round(length / step));
      const stride = length / steps;
      const rise = standUp ? 300 : 0;
      const walk2 = length ? Math.max(140, length * 6.2) : 0;
      const settle = action === "sit" ? 380 : action === "leave" ? 140 : 100;
      const total = rise + walk2 + settle;
      const shadow = scene2.add.ellipse(0, 0, 36, 10, 2626852, 0.34);
      const slice = (x, y, w, h) => scene2.add.image(0, 0, "guests", frame).setOrigin(0.5, 1).setCrop(x, y, w, h);
      const shoes = [
        slice(0, hem - 6, split, 366 - hem),
        slice(split, hem - 6, 314 - split, 366 - hem)
      ];
      const skirt = slice(0, 258, 314, hem - 258);
      const parts = [...shoes, skirt];
      const restore2 = (pose2, facing2) => {
        parts.forEach((p) => p.setVisible(false));
        sprite.setCrop().setFrame(pose2).setOrigin(0.5, 1).setFlipX(facing2).setDisplaySize(79, 90).setAlpha(1).setAngle(0);
      };
      const position2 = (x, y) => {
        sprite.setPosition(x, y).setDepth(y);
        shadow.setPosition(x, y - 2).setDepth(y - 1);
      };
      sprite.setVisible(true);
      let facing = flip;
      let walking = false;
      function move(distance2) {
        let i = 1;
        while (i < path.length - 1 && distances[i] < distance2) i++;
        const [ax, ay] = path[i - 1], [bx, by] = path[i];
        const span = distances[i] - distances[i - 1];
        const dx = (bx - ax) / span, dy = (by - ay) / span;
        const x = ax + dx * (distance2 - distances[i - 1]);
        const y = ay + dy * (distance2 - distances[i - 1]);
        if (Math.abs(dx) > 0.18) facing = dx < 0;
        if (!walking) {
          restore2(frame, facing);
          sprite.setCrop(0, 0, 314, 261);
          skirt.setFrame(frame).setCrop(0, 258, 314, hem - 258);
          walking = true;
        }
        const phase = distance2 / stride;
        const beat = Math.floor(phase);
        const t = phase - beat;
        const weight = Math.min(1, phase * 3, (steps - phase) * 3);
        const lift = Math.sin(Math.PI * t) * weight;
        const sway = Math.sin(Math.PI * phase) * weight;
        position2(x, y);
        sprite.setFlipX(facing).setPosition(x + sway * 0.85, y - lift * 1.7);
        const scale = (facing ? -79 : 79) / 314;
        const stretch = 0.25 + lift * 0.018;
        skirt.setVisible(true).setDepth(y - 0.05).setScale(scale, stretch).setPosition(x + sway * 0.45, y - lift * 1.7 + 102 * (stretch - 0.25));
        shoes.forEach((shoe, side) => {
          const planted = side === beat % 2;
          const offset = ((planted ? 0.5 : 2 * ease(t) - 0.5) - t) * stride * weight;
          shoe.setVisible(true).setDepth(y - 0.15 + side * 0.02).setScale(scale, 0.25).setPosition(
            x + dx * offset,
            y + Math.min(1, dy * offset * 0.42) - (planted ? 0 : lift * 3.3)
          );
        });
      }
      function bend(t, mirror) {
        const seated = t >= 0.5;
        const amount = Math.sin(Math.PI * t);
        const pose2 = frame + (seated ? 2 : 0);
        restore2(pose2, mirror);
        sprite.setCrop(0, 0, 314, 246);
        const drop = amount * (seated ? 4 : 6);
        sprite.y += drop;
        skirt.setFrame(pose2).setCrop(0, 243, 314, 117).setVisible(true).setDepth(sprite.depth - 0.05).setScale((mirror ? -79 : 79) / 314, 0.25 - drop / 117).setPosition(sprite.x, sprite.depth);
      }
      let elapsed = 0;
      function update(_time, delta) {
        elapsed += delta;
        if (elapsed < rise) {
          position2(...path[0]);
          bend(1 - ease(elapsed / rise), seatFlip);
        } else if (elapsed < rise + walk2) {
          move((elapsed - rise) / walk2 * length);
        } else if (elapsed < total) {
          position2(...end);
          const t = (elapsed - rise - walk2) / settle;
          if (action === "sit") bend(ease(t), flip);
          else {
            restore2(frame, action === "leave" ? facing : flip);
            if (action === "leave") {
              sprite.setAlpha(1 - t);
              shadow.setAlpha(0.34 * (1 - t));
            }
          }
        } else {
          position2(...end);
          dispose();
          restoreFinal();
          done();
        }
      }
      function dispose() {
        stop = void 0;
        scene2.events.off("update", update);
        scene2.events.off("shutdown", dispose);
        sprite.off("destroy", dispose);
        for (const obj of [...parts, shadow]) obj.destroy();
      }
      function restoreFinal() {
        sprite.setCrop().setFrame(frame + (action === "sit" ? 2 : 0)).setDisplaySize(79, 90).setFlipX(flip).setAlpha(1).setVisible(action !== "leave");
      }
      stop = () => {
        restore2(frame, facing);
        sprite.setVisible(false);
        dispose();
      };
      scene2.events.on("update", update);
      scene2.events.once("shutdown", dispose);
      sprite.once("destroy", dispose);
      update(0, 0);
    }
    return { play, cancel };
  }

  // ../夜景茶楼2D/navigation.ts
  var floor = [[301, 509], [394, 464], [349, 431], [433, 383], [495, 408], [550, 378], [593, 408], [635, 424], [890, 558], [867, 608], [865, 656], [923, 702], [872, 747], [813, 785], [646, 715], [598, 762], [530, 726], [578, 681]];
  var blocks = [
    [[349, 519], [411, 482], [477, 520], [408, 562]],
    [[411, 488], [490, 432], [579, 467], [489, 526], [437, 507]],
    [[566, 569], [648, 515], [737, 566], [646, 618]],
    [[699, 635], [778, 585], [856, 622], [769, 673]],
    [[781, 680], [843, 645], [884, 701], [822, 735]],
    [[772, 519], [796, 523], [830, 544], [815, 563], [778, 546]],
    [[663, 682], [787, 648], [815, 698], [677, 750]],
    ...[[674, 505], [762, 551], [846, 598]].map(([x, y]) => [[x - 20, y - 14], [x, y - 23], [x + 20, y - 15], [x + 19, y + 7], [x, y + 16], [x - 20, y + 7]])
  ];
  function inside(x, y, poly) {
    let yes = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [a, b] = poly[i], [c, d] = poly[j];
      if (b > y != d > y && x < (c - a) * (y - b) / (d - b) + a) yes = !yes;
    }
    return yes;
  }
  var clear = (x, y) => inside(x, y, floor) && !blocks.some((b) => inside(x, y, b));
  var distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  var nodes = [];
  var ids = /* @__PURE__ */ new Map();
  for (let x = 300; x < 930; x += 7) for (let y = 380; y < 785; y += 7) if (clear(x, y)) {
    ids.set([x, y].join(), nodes.length);
    nodes.push([x, y]);
  }
  function line(a, b) {
    const n = Math.ceil(distance(a, b) / 2);
    for (let i = 1; i < n; i++) if (!clear(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false;
    return true;
  }
  var links = nodes.map(([x, y], i) => {
    const adjacent = [];
    for (const dx of [-7, 0, 7]) for (const dy of [-7, 0, 7]) {
      const j = ids.get([x + dx, y + dy].join());
      if (j != null && i !== j && line(nodes[i], nodes[j])) adjacent.push(j);
    }
    return adjacent;
  });
  function closest(p) {
    let id = 0, min = Infinity;
    nodes.forEach((q, i) => {
      const d = distance(p, q);
      if (d < min) {
        min = d;
        id = i;
      }
    });
    return id;
  }
  function route(start, goal2) {
    const s2 = closest(start), end = closest(goal2);
    const open2 = /* @__PURE__ */ new Set([s2]), prev = [], g = [], f = [];
    g[s2] = 0;
    f[s2] = 0;
    while (open2.size) {
      let u = -1;
      for (const k of open2) if (u < 0 || f[k] < f[u]) u = k;
      if (u === end) {
        const path = [];
        while (u !== s2) {
          path.unshift(nodes[u]);
          u = prev[u];
        }
        const clean = [];
        for (let i = 0; i < path.length; i++) {
          let j = path.length - 1;
          while (j > i && !line(clean.at(-1) || start, path[j])) j--;
          clean.push(path[j]);
          i = j;
        }
        return clean;
      }
      open2.delete(u);
      for (const v of links[u]) {
        const next = g[u] + distance(nodes[u], nodes[v]);
        if (next < (g[v] ?? Infinity)) {
          prev[v] = u;
          g[v] = next;
          f[v] = next + distance(nodes[v], nodes[end]);
          open2.add(v);
        }
      }
    }
    return null;
  }

  // ../夜景茶楼2D/motion.ts
  var column = [2, 1, 0, 1, 2, 3, 4, 3];
  function direction(dx, dy) {
    return (Math.round(Math.atan2(dy, dx) * 4 / Math.PI) + 8) % 8;
  }
  var centers = [[205, 518, 821, 1103, 1414], [204, 522, 817, 1109, 1414]];
  var bottoms = [[313, 631, 947], [313, 630, 948]];
  function register(scene2, key2, sheet2) {
    const tex = scene2.textures.addImage(key2, sheet2);
    const k = Number(key2 === "carry");
    for (let row2 = 0; row2 < 3; row2++) for (let c = 0; c < 5; c++) {
      tex.add(row2 * 5 + c, 0, centers[k][c] - 133, bottoms[k][row2] - 304, 266, 304);
    }
  }
  function pose(dir, stride, moving, loaded) {
    const phase = stride / (loaded ? 54 : 62) % 1;
    const row2 = moving ? [0, 1, 0, 2][Math.floor(phase * 4)] : 0;
    return {
      key: loaded ? "carry" : "walk",
      frame: column[dir] + row2 * 5,
      flip: dir >= 3 && dir <= 5,
      lift: moving ? Math.sin(phase * Math.PI * 2) ** 2 * (loaded ? 1.15 : 2.25) : 0
    };
  }

  // world.ts
  var W = 1672;
  var H = 941;
  var masks = [
    // The balcony fascia covers the upper part of actors entering the gallery.
    [950, [[646, 315], [934, 470], [934, 548], [648, 396]]],
    [509, [[666, 414], [683, 422], [683, 490], [689, 494], [689, 503], [674, 510], [659, 503], [659, 495], [665, 492]]],
    [554, [[753, 462], [771, 469], [771, 538], [778, 541], [778, 548], [761, 557], [747, 550], [747, 541], [753, 537]]],
    [602, [[837, 506], [855, 517], [855, 588], [862, 592], [846, 604], [832, 597], [832, 589], [837, 586]]],
    [470, [[644, 426], [660, 426], [660, 449], [654, 452], [654, 466], [650, 466], [650, 453], [644, 449]]],
    [519, [[733, 474], [752, 474], [752, 495], [745, 499], [745, 514], [740, 514], [740, 500], [733, 496]]],
    [557, [[818, 522], [837, 522], [837, 543], [829, 546], [829, 559], [826, 559], [826, 546], [818, 543]]],
    [489, [[446, 441], [485, 421], [485, 414], [500, 414], [500, 423], [543, 441], [542, 455], [503, 475], [503, 489], [496, 489], [495, 475], [446, 451]]],
    [544, [[373, 492], [407, 475], [449, 491], [448, 504], [410, 524], [410, 541], [404, 541], [403, 521], [373, 504]]],
    [594, [[596, 535], [642, 515], [643, 509], [660, 509], [661, 519], [702, 540], [702, 553], [665, 575], [665, 595], [655, 595], [655, 575], [597, 548]]],
    [648, [[736, 596], [774, 577], [817, 596], [816, 609], [781, 627], [780, 645], [773, 645], [773, 628], [735, 608]]],
    [721, [[674, 687], [788, 642], [788, 688], [746, 716], [674, 740]]],
    [999, [[277, 487], [479, 589], [478, 625], [277, 521]]],
    [999, [[777, 764], [828, 790], [828, 819], [777, 793]]],
    [999, [[865, 611], [939, 510], [997, 541], [929, 695], [927, 739], [920, 739], [920, 692], [866, 651]]]
  ];
  var ids2 = ["desk", "seat0", "seat1", "door"];
  var markers = [
    [[744, 344], [533, 470], [631, 470], [858, 356]],
    [[804, 485], [453, 432], [658, 531], [581, 687]]
  ];
  var stops = [
    [[712, 463], [629, 563], [670, 552], [810, 496]],
    [[797, 574], [530, 511], [728, 558], [613, 670]]
  ];
  var outside = [[602, 587], [700, 438], [820, 490], [908, 553], [720, 689], [554, 614]];
  var bindings = {
    ArrowUp: [0, -1],
    KeyW: [0, -1],
    ArrowDown: [0, 1],
    KeyS: [0, 1],
    ArrowLeft: [-1, 0],
    KeyA: [-1, 0],
    ArrowRight: [1, 0],
    KeyD: [1, 0]
  };
  var innAisle = [[360, 491], [445, 484], [505, 501], [525, 554], [599, 589], [649, 560], [698, 444], [851, 505], [932, 530], [695, 664], [590, 605], [515, 588], [387, 519]];
  var innStops = { door: [528, 576], desk: [717, 470], snack: [821, 509], seat0: [646, 574], seat1: [464, 506] };
  function innPath(x, y, goal2) {
    const bends = [[492, 516], [520, 568], [598, 599], [663, 574], [703, 518]];
    const points = [[x, y], ...bends, goal2];
    const paths = [[]];
    const queue = [0];
    while (queue.length) {
      const i = queue.shift(), [a, b] = points[i];
      for (let j = 1; j < points.length; j++) {
        if (paths[j]) continue;
        const [c, d] = points[j], steps = Math.ceil(Math.hypot(c - a, d - b) / 3);
        let k = 1;
        for (; k < steps; k++) if (!inside(a + (c - a) * k / steps, b + (d - b) * k / steps, innAisle)) break;
        if (k < steps) continue;
        paths[j] = [...paths[i], points[j]];
        if (j === points.length - 1) return paths[j];
        queue.push(j);
      }
    }
    return [goal2];
  }
  var expanded = (v) => v?.stage === 2 || v?.stage === 3;
  var aisle = [[373, 473], [565, 563], [631, 536], [698, 451], [830, 495], [911, 544], [714, 684], [389, 527]];
  function outsidePath(x, y, goal2, wide) {
    if (!wide) return [goal2];
    if (x < 567 && goal2[0] >= 567) return [[560, 597], [635, 568], goal2];
    if (goal2[0] < 567 && x >= 567) return [[635, 568], [560, 597], goal2];
    return [goal2];
  }
  function seats(v) {
    if (v.party) return [[768, 410], [861, 436]];
    if (v.shop) return [[452, 498], [609, 553]];
    if (v.stage === 3) return v.reversed ? [[646, 529], [478, 453]] : [[545, 529], [380, 453]];
    if (expanded(v)) return v.reversed ? [[624, 515], [429, 414], [533, 516]] : [[533, 516], [337, 415], [624, 515]];
    return [[533, 516], v.bench ? [632, 510] : [401, 535]];
  }
  async function boot(tap) {
    const assets = window.teaAssets; let countLoaded=0;
    const names = ["lake", "guests", "walk", "carry", "counter", "shore", "reference", "clean", "inn", "visitors", "amanWalk", "amanCarry"];
    const [lake, actors, walk2, carry, counter, shore, reference, clean, inn, visitors2, amanWalk, amanCarry] = await Promise.all(names.map(name=>window.pix[name]));
    return new Promise((resolve) => {
      let view;
      let x = 684, y = 566, dir = 7, stride = 0;
      let path = [];
      let pending;
      let lastNonce;
      let hero, shadow, ghost, ink;
      let animateCrowd;
      const keys = /* @__PURE__ */ new Set();
      const locked = () => !view || Boolean(view.target || view.seating || view.sipping >= 0 || view.making || document.querySelector("#dialog:not(:empty)"));
      const canStand = (a, b) => view?.shop ? clear(a, b) : inside(a, b, view?.stage === 3 ? innAisle : expanded(view) ? aisle : outside);
      const travel = (a, b, distance2) => {
        const length = Math.hypot(a, b);
        if (!length) return;
        dir = direction(a, b);
        stride += distance2;
        x += a / length * distance2;
        y += b / length * distance2;
      };
      function create() {
        const gameScene = this;
        register(this, "walk", walk2);
        register(this, "carry", carry);
        this.textures.addImage("lake", lake);
        this.textures.addImage("counter", counter);
        this.textures.addImage("shore", shore);
        this.textures.addImage("clean", clean);
        this.textures.addImage("inn", inn);
        registerGuests(this, actors, visitors2);
        registerAman(this, "amanWalk", amanWalk);
        registerAman(this, "amanCarry", amanCarry);
        const background = this.add.image(0, 0, "shore").setOrigin(0);
        const foreground = masks.map(([depth, poly], index) => {
          const left = Math.min(...poly.map((p) => p[0])), top = Math.min(...poly.map((p) => p[1]));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(...poly.map((p) => p[0])) - left;
          canvas.height = Math.max(...poly.map((p) => p[1])) - top;
          const context = canvas.getContext("2d");
          context.translate(-left, -top);
          context.beginPath();
          poly.forEach(([px, py]) => context.lineTo(px, py));
          context.closePath();
          context.clip();
          context.drawImage(lake, 0, 0);
          const key2 = "front" + index;
          this.textures.addImage(key2, canvas);
          return this.add.image(left, top, key2).setOrigin(0).setDepth(depth).setVisible(false);
        });
        const cabinet = this.add.image(775, 501, "counter").setOrigin(0).setDisplaySize(50, 53).setDepth(554).setVisible(false);
        function cut(key2, img, poly, depth) {
          const left = Math.min(...poly.map((p) => p[0])), top = Math.min(...poly.map((p) => p[1]));
          const c = document.createElement("canvas");
          c.width = Math.max(...poly.map((p) => p[0])) - left;
          c.height = Math.max(...poly.map((p) => p[1])) - top;
          const g = c.getContext("2d");
          g.translate(-left, -top);
          g.beginPath();
          for (const [a, b] of poly) g.lineTo(a, b);
          g.closePath();
          g.clip();
          g.drawImage(img, 0, 0, W, H);
          gameScene.textures.addImage(key2, c);
          return gameScene.add.image(left, top, key2).setOrigin(0).setDepth(depth).setVisible(false);
        }
        const table = cut("table", shore, [[526, 496], [579, 469], [633, 496], [633, 503], [625, 506], [625, 536], [617, 539], [612, 537], [612, 513], [586, 526], [586, 550], [575, 552], [574, 526], [546, 513], [546, 539], [536, 541], [534, 505], [529, 502]], 530);
        const extraTables = [clean, inn].map((img, i) => i ? [
          cut("innNear", img, [[546, 505], [595, 481], [644, 505], [644, 513], [595, 537], [546, 513]], 540),
          cut("innFar", img, [[382, 429], [430, 405], [478, 429], [478, 437], [430, 462], [382, 437]], 470)
        ] : [
          cut("frontA" + i, img, [[528, 495], [578, 470], [628, 495], [628, 502], [580, 529], [528, 503]], 530),
          cut("frontB" + i, img, [[335, 395], [381, 371], [427, 395], [427, 402], [381, 427], [335, 402]], 435)
        ]);
        const partyTable = cut("partyTable", lake, [[773, 379], [821, 355], [870, 378], [870, 384], [823, 410], [773, 386]], 945);
        const sign = cut("sign", reference, [[836, 312], [884, 331], [880, 402], [838, 387]], 404);
        const cup = cut("cup", reference, [[552, 480], [565, 478], [571, 483], [569, 491], [557, 493], [552, 488]], 532);
        const bench = this.add.graphics().setDepth(496);
        const decor = this.add.graphics().setDepth(712);
        const guests2 = Array.from({ length: 5 }, Number).map(() => this.add.image(0, 0, "guests", 0).setOrigin(0.5, 1).setDisplaySize(79, 90).setVisible(false));
        const motions = guests2.map((sprite) => createGuestMotion(gameScene, sprite));
        const running = /* @__PURE__ */ new Map();
        const staffShadow = this.add.ellipse(0, 0, 40, 12, 2626852, 0.32).setVisible(false);
        const staff = this.add.image(0, 0, "amanWalk", 0).setOrigin(0.5, 1).setScale(0.296).setVisible(false);
        const badge = this.add.text(0, 0, "\u963F\u6EE1", { font: "bold 17px serif", color: "#ffedb8", backgroundColor: "#154847", padding: { x: 7, y: 3 } }).setOrigin(0.5, 1).setDepth(998).setVisible(false);
        let sx = 788, sy = 518, step = 0, job, trail = [], pause = 0;
        const redrawCrowd = (v) => {
          guests2.forEach((sprite, i) => {
            const g = v.crowd?.find((p) => p.seat === i);
            const key2 = g ? g.serial + g.phase : "";
            if (running.get(i) === key2) return;
            running.set(i, key2);
            motions[i].cancel();
            sprite.setAngle(0);
            if (!g) {
              sprite.setVisible(false);
              return;
            }
            const far = i === 1 || i === 3;
            const mirror = i !== 4 && (v.stage === 1 ? i === 1 : v.reversed !== i >= 2);
            const foot = i === 4 ? [375, 531] : v.stage === 1 ? mirror ? [632, 510] : [533, 516] : far ? mirror ? [429, 414] : [337, 415] : mirror ? [624, 515] : [533, 516];
            const entry2 = [[456, 712], [515, 630], [450, 589]];
            const end = i === 4 ? [foot] : far ? mirror ? [[461, 504], [454, 441], foot] : [[316, 493], [300, 440], foot] : mirror ? [[561, 608], [672, 560], foot] : [[488, 554], foot];
            if (["enter", "queue", "advance", "leave"].includes(g.phase)) {
              const points = g.phase === "advance" ? [[375, 531], [426, 571], ...end] : [...entry2, ...end];
              if (g.phase === "leave") points.reverse();
              motions[i].play(portrait(g), points, mirror, g.phase === "leave" ? "leave" : i === 4 ? "wait" : "sit", () => tap("settled:" + g.serial));
            } else sprite.setFrame(portrait(g) * 4 + (i === 4 ? 0 : g.phase === "drink" ? 3 : 2)).setVisible(true).setAlpha(1).setPosition(...foot).setDepth(foot[1]).setFlipX(mirror);
          });
        };
        animateCrowd = (v, t, delta) => {
          v.crowd?.forEach((g) => {
            const obj = guests2[g.seat];
            if (g.phase === "drink") {
              obj.setFrame(portrait(g) * 4 + 2 + Number(Math.sin(t / 420 + g.serial) > -0.2));
              obj.setAngle(Math.sin(t / 400 + g.serial) * 2);
              const other = v.crowd.find((p) => p.seat !== g.seat && p.seat < 4 && (v.stage === 1 || p.seat % 2 === g.seat % 2));
              if (other && Math.sin(t / 550 + g.serial) > 0.45) {
                ink.fillStyle(16773067, 0.95).fillRoundedRect(obj.x - 17, obj.y - 97, 34, 16, 8);
                for (const dx of [-8, 0, 8]) ink.fillStyle(7815211).fillCircle(obj.x + dx, obj.y - 89, 2);
              }
            } else if (g.phase === "ask" || g.phase === "wait") obj.setAngle(Math.sin(t / 500 + g.serial) * 1.3);
          });
          staff.setVisible(v.staff);
          staffShadow.setVisible(v.staff);
          badge.setVisible(v.staff && !v.task && sx > 740);
          if (!v.staff) {
            job = void 0;
            trail = [];
            return;
          }
          if (job !== v.task) {
            job = v.task;
            const dest = job ? v.staffTarget === "desk" ? [765, 494] : v.staffTarget === "seat1" || v.staffTarget === "seat3" ? [435, 495] : [607, 570] : [788, 518];
            trail = outsidePath(sx, sy, dest, true);
            pause = job?.kind === 2 ? 1360 : 520;
          }
          const point = trail[0];
          let facing = !job ? 1 : job.kind === 2 ? 6 : 5;
          if (point) {
            const dx = point[0] - sx, dy = point[1] - sy, len = Math.hypot(dx, dy), travel2 = Math.min(len, 0.18 * delta);
            facing = direction(dx, dy);
            step += travel2;
            if (len) {
              sx += travel2 * dx / len;
              sy += travel2 * dy / len;
            }
            if (len === travel2) trail.shift();
          } else if (job && !document.querySelector("#dialog:not(:empty)") && (pause -= delta) <= 0) {
            tap("staffDone");
            return;
          }
          const f = pose(facing, step, !!point, job?.kind === 3);
          staffShadow.setPosition(sx, sy - 2).setDepth(sy - 0.2);
          staff.setTexture(f.key === "carry" ? "amanCarry" : "amanWalk", f.frame).setFlipX(f.flip).setPosition(sx, sy - f.lift).setDepth(sy);
          badge.setPosition(sx, sy - 92);
        };
        shadow = this.add.ellipse(x, y, 49, 15, 2626852, 0.36);
        hero = this.add.image(x, y, "walk", 0).setOrigin(0.5, 1);
        ghost = this.add.image(x, y, "walk", 0).setOrigin(0.5, 1).setDepth(1050).setAlpha(0.4).setVisible(false);
        ink = this.add.graphics().setDepth(1100);
        this.input.on("pointerdown", (pointer) => {
          if (view?.crowd && !document.querySelector("#dialog:not(:empty)")) {
            const hit2 = guests2.findIndex((o) => o.visible && Math.abs(o.x - pointer.x) < 36 && Math.abs(o.y - pointer.y - 42) < 47);
            if (hit2 >= 0) {
              tap(hit2 === 4 ? "waiting" : "seat" + hit2);
              return;
            }
            if (Math.abs(pointer.x - 738) < 80 && Math.abs(pointer.y - 343) < 65) {
              tap("desk");
              return;
            }
            if (view.stage === 2 && pointer.x > 323 && pointer.x < 463 && pointer.y > 367 && pointer.y < 444) {
              tap(pointer.x > 381 !== view.reversed ? "seat3" : "seat1");
              return;
            }
          }
          if (locked()) return;
          const scene2 = Number(view.shop);
          if (view.party && pointer.x > 723 && pointer.x < 908 && pointer.y > 324 && pointer.y < 438) {
            tap(pointer.x < 817 ? "seat0" : "seat1");
            return;
          }
          if (view.stage === 3) {
            const { x: px, y: py } = pointer;
            if (px > 340 && px < 510 && py > 361 && py < 484) {
              tap("seat1");
              return;
            }
            if (px > 510 && px < 686 && py > 442 && py < 559) {
              tap("seat0");
              return;
            }
            if (px > 670 && px < 914 && py > 285 && py < 439) {
              tap(view.signed ? "desk" : "door");
              return;
            }
            if (Math.abs(px - 505) < 65 && Math.abs(py - 586) < 33 && !view.signed) {
              tap("door");
              return;
            }
          } else if (expanded(view)) {
            const px = pointer.x, py = pointer.y;
            if (px > 297 && px < 468 && py > 321 && py < 461) {
              tap("seat1");
              return;
            }
            if (px > 490 && px < 661 && py > 420 && py < 556) {
              const side = px > 578 !== view.reversed;
              tap(view.guests[2] >= 0 && (side || view.guests[0] < 0) ? "seat2" : "seat0");
              return;
            }
          }
          if (!scene2 && !expanded(view) && !view.bench && view.guests[1] >= 0 && Math.abs(pointer.x - 401) < 38 && Math.abs(pointer.y - 487) < 52) {
            tap("waiting");
            return;
          }
          if (!scene2 && view.stage !== 3 && pointer.x > 535 && pointer.x < 625 && pointer.y > 483 && pointer.y < 548) {
            tap(view.guests[1] >= 0 && pointer.x > 589 ? "seat1" : "seat0");
            return;
          }
          const hit = view.stage === 3 ? -1 : markers[scene2].findIndex(([a, b]) => Math.abs(pointer.x - a) < 43 && Math.abs(pointer.y - b) < 35);
          if (hit >= 0) {
            tap(ids2[hit]);
            return;
          }
          if (!canStand(pointer.x, pointer.y)) return;
          keys.clear();
          const goal2 = [pointer.x, pointer.y];
          path = view.shop ? route([x, y], goal2) ?? [] : view.stage === 3 ? innPath(x, y, goal2) : outsidePath(x, y, goal2, expanded(view));
        });
        window.addEventListener("keydown", (event) => {
          if (!bindings[event.code] || locked() || event.altKey || event.ctrlKey || event.metaKey || event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]")) return;
          event.preventDefault();
          keys.add(event.code);
          path = [];
        });
        window.addEventListener("keyup", (event) => keys.delete(event.code));
        window.addEventListener("blur", () => keys.clear());
        resolve((next) => {
          const pickedUp = view?.making && !next.making && next.hand;
          if (!next.shop && pickedUp) dir = 3;
          const placing = !next.shop && next.sipping >= 0 && view?.sipping === -1;
          const startEntry = next.seating && next.seating !== view?.seating;
          const movingScenes = view?.stage !== next.stage;
          const targetChanged = view?.target !== next.target || view?.nonce !== next.nonce;
          view = { ...next };
          if (movingScenes) {
            ;
            [x, y] = next.shop ? [618, 634] : [684, 566];
            keys.clear();
            path = [];
          }
          if (movingScenes || targetChanged) {
            pending = void 0;
            if (!next.target) {
              if (targetChanged) path = [];
            } else if (lastNonce !== next.nonce) {
              const stop = next.crowd && next.target === "seat3" ? [421, 494] : next.stage === 3 ? innStops[next.target === "desk" && next.snack ? "snack" : next.target] ?? [x, y] : next.party && next.target.startsWith("seat") ? [850, 658] : next.target === "seat2" ? [642, 558] : expanded(next) && next.target === "seat1" ? [412, 509] : stops[Number(next.shop)][ids2.findIndex((id) => id === next.target)] ?? [x, y];
              const planned = next.shop ? route([x, y], stop) : next.stage === 3 ? innPath(x, y, stop) : outsidePath(x, y, stop, expanded(next));
              if (planned === null) {
                ;
                [x, y] = stop;
                path = [];
              } else {
                path = planned;
              }
              pending = next.nonce;
              keys.clear();
            }
          }
          if (next.making) keys.clear();
          foreground.forEach((layer) => layer.setVisible(next.shop));
          cabinet.setVisible(next.shop);
          if (movingScenes) background.setTexture(["", "shore", "clean", "inn", "lake"][next.stage]).setDisplaySize(W, H);
          sign.setVisible(next.stage === 1 && next.signed);
          table.setVisible(next.stage === 1);
          partyTable.setVisible(next.party);
          extraTables.forEach((pair2, i) => pair2.forEach((layer) => layer.setVisible(next.stage === i + 2)));
          if (placing && !next.treat) {
            const actor = guests2[next.sipping];
            const end = next.stage === 3 ? (next.sipping === 0 ? 595 : 430) + (next.reversed ? 18 : -18) : expanded(next) ? (next.sipping === 0 ? 578 : 381) + (next.reversed !== (next.sipping === 2) ? 17 : -17) : next.sipping === 0 ? 561 : 599;
            cup.setVisible(true).setPosition(x - 26, y - 49).setDepth(590);
            gameScene.tweens.add({ targets: cup, x: end - 9, y: next.stage === 3 ? next.sipping === 1 ? 415 : 491 : expanded(next) && next.sipping === 1 ? 379 : 480, duration: 270, ease: "Sine.easeOut", onComplete: () => {
              cup.setVisible(false);
              actor.setFrame(next.guests[next.sipping] * 4 + 3);
            } });
          } else if (next.sipping < 0) cup.setVisible(false);
          bench.clear();
          const guestPositions = seats(next);
          if (next.crowd) redrawCrowd(next);
          else guests2.forEach((sprite, index) => {
            if (!guestPositions[index]) {
              sprite.setVisible(false);
              return;
            }
            const mirror = expanded(next) ? next.reversed !== (index === 2) : index === 1 && next.bench;
            const [a, b] = guestPositions[index];
            const id = next.guests[index], sitting = next.shop || expanded(next) || index === 0 || next.bench;
            if (next.seating?.seat === index) {
              if (startEntry) {
                const { kind, id: who } = next.seating;
                const walkIn = next.stage === 3 ? [[454, 720], [507, 610], [505, 561]] : [[454, 720], [515, 632], [447, 582]];
                const toSeat = next.stage === 3 ? index === 1 ? mirror ? [[493, 504], [492, 468], [a, b]] : [[364, 497], [367, 467], [a, b]] : mirror ? [[585, 607], [682, 566], [a, b]] : [[522, 548], [a, b]] : expanded(next) && index === 1 ? next.reversed ? [[460, 504], [459, 440], [a, b]] : [[314, 499], [300, 441], [a, b]] : !mirror ? [[498, 543], [a, b]] : [[462, 490], [560, 442], [626, 464], [a, b]];
                let points;
                if (kind === "leave") points = [...walkIn, ...toSeat].reverse();
                else if (kind === "advance") points = [[401, 535], [467, 559], ...toSeat];
                else if (kind === "wait") points = [...walkIn, [401, 535]];
                else points = [...walkIn, ...toSeat];
                motions[index].play(who, points, mirror, kind === "leave" ? "leave" : kind === "wait" ? "wait" : "sit", () => tap("seated"));
              }
              return;
            }
            const entering = !sprite.visible;
            sprite.setVisible(id >= 0);
            if (id >= 0) {
              sprite.setFrame(id * 4 + Number(sitting) * 2 + Number(!placing && !next.treat && next.sipping === index)).setPosition(a, b).setDepth(next.party ? 940 : b).setFlipX(expanded(next) ? mirror : index === 1 && sitting);
              if (entering) {
                sprite.alpha = 0;
                gameScene.tweens.add({ targets: sprite, alpha: 1, duration: 240 });
              }
            }
          });
          decor.clear();
          if (!next.crowd && running.size) {
            running.clear();
            motions.forEach((m) => m.cancel());
          }
          if (!next.shop) {
            if (next.bench && next.stage === 1) {
              bench.fillStyle(3348769, 0.35).fillEllipse(635, 507, 77, 23);
              for (const [a, b] of [[604, 474], [622, 466], [662, 503], [671, 495]]) {
                bench.fillStyle(4201488).fillRoundedRect(a - 2, b, 8, 22, 2);
                bench.fillStyle(8864281).fillRect(a, b, 3, 20);
              }
              const plank = [{ x: 591, y: 474 }, { x: 613, y: 463 }, { x: 679, y: 496 }, { x: 657, y: 507 }];
              for (let h = 7; h > 0; h--) bench.fillStyle(h === 7 ? 3807502 : 8141849).fillPoints(plank.map((p) => ({ ...p, y: p.y + h })), true);
              bench.fillStyle(13402176).fillPoints(plank, true).lineStyle(1, 16762729).strokePoints(plank, true);
              bench.lineStyle(1.4, 9980185).lineBetween(594, 474, 657, 505).lineBetween(657, 505, 676, 496);
              bench.lineStyle(1, 9912345, 0.67).lineBetween(603, 469, 667, 501).lineBetween(620, 470, 653, 486);
              bench.lineStyle(1, 16763512).lineBetween(602, 470, 666, 502).lineBetween(650, 496, 657, 499);
            }
            return;
          }
          if (next.bench) {
            decor.fillStyle(5583904).fillRect(548, 642, 6, 14).fillRect(594, 625, 6, 14);
            decor.fillStyle(11497799).fillPoints([{ x: 539, y: 643 }, { x: 592, y: 619 }, { x: 609, y: 625 }, { x: 556, y: 650 }], true);
          }
          if (next.steamer) {
            decor.fillStyle(7157536).fillEllipse(811, 525, 25, 12);
            decor.fillStyle(13072950).fillRect(799, 515, 24, 10);
            decor.fillStyle(16438932).fillEllipse(811, 515, 25, 12);
            decor.fillStyle(10049582).fillEllipse(811, 515, 21, 9);
            for (const a of [805, 811, 817]) decor.fillStyle(16774344).fillEllipse(a, 514, 6, 5);
          }
          if (next.tray) {
            decor.fillStyle(7818034).fillEllipse(774, 539, 40, 14);
            decor.lineStyle(2, 13476984).strokeEllipse(774, 538, 40, 13);
          }
          const tables = [[497, 441], [653, 538]];
          if (tables[next.lamp]) {
            const [a, b] = tables[next.lamp];
            decor.fillStyle(16756049, 0.18).fillCircle(a, b - 9, 23);
            decor.fillStyle(14387539).fillEllipse(a, b, 21, 9);
            decor.fillStyle(16768137).fillEllipse(a, b - 7, 13, 13);
          }
          if (tables[next.flower]) {
            const [a, b] = tables[next.flower];
            decor.fillStyle(9548711).fillEllipse(a - 14, b - 5, 11, 16);
            decor.lineStyle(2, 6978630).lineBetween(a - 14, b - 8, a - 18, b - 25);
            decor.fillStyle(16173248).fillCircle(a - 18, b - 25, 5).fillCircle(a - 11, b - 20, 4);
          }
          if (next.painting) {
            decor.fillStyle(6832950).fillRect(872, 497, 23, 33);
            decor.fillStyle(14863002).fillRect(874, 499, 19, 29);
            decor.fillStyle(6912888).fillTriangle(875, 521, 882, 509, 891, 521);
          }
        });
      }
      function update(t, delta) {
        if (!view) return;
        const beforeX = x, beforeY = y;
        let speed = (view.hand ? 145 : 188) * Math.min(delta, 60) / 1e3;
        if (!locked() && keys.size) {
          let dx = 0, dy = 0;
          for (const key2 of keys) {
            dx += bindings[key2][0];
            dy += bindings[key2][1];
          }
          const length = Math.hypot(dx, dy);
          if (length) while (speed > 0) {
            const step = Math.min(speed, 2);
            if (!canStand(x + step * dx / length, y + step * dy / length)) break;
            travel(dx, dy, step);
            speed -= step;
          }
        } else if (view.target || !locked()) while (path.length && speed > 0) {
          const [a, b] = path[0];
          const remaining = Math.hypot(a - x, b - y);
          const step = Math.min(speed, remaining);
          travel(a - x, b - y, step);
          if (remaining <= speed) path.shift();
          speed -= step;
        }
        if (pending !== void 0 && !path.length) {
          const nonce2 = pending;
          pending = void 0;
          lastNonce = nonce2;
          dir = view.stage === 3 && view.target === "door" ? 3 : !view.shop ? view.target === "desk" || view.target === "door" ? 7 : 5 : view.target === "desk" ? 6 : 4;
          tap("arrive" + nonce2);
        }
        const moving = Math.hypot(x - beforeX, y - beforeY) > 0.01;
        if (!moving) stride = 0;
        const frame = pose(dir, stride, moving, view.hand);
        const scale = (view.shop ? 91 + (y - 535) * 0.027 : 94) / 304;
        hero.setTexture(frame.key, frame.frame).setFlipX(frame.flip).setScale(scale).setPosition(x, y - frame.lift).setDepth(y);
        shadow.setPosition(x, y - 3).setDepth(y - 0.2);
        const hidden = view.shop && x > 639 && x < 923 && y < x * 0.54 + 113;
        ghost.setVisible(hidden);
        if (hidden) ghost.setTexture(frame.key, frame.frame).setFlipX(frame.flip).setScale(scale).setPosition(x, y - frame.lift);
        ink.clear();
        animateCrowd(view, t, delta);
        if (hidden) ink.lineStyle(2, 16770976, 0.9).strokeEllipse(x, y, 47, 16);
        if (path.length) ink.lineStyle(2, 16769952, 0.85).strokeEllipse(...path[path.length - 1], 32, 14);
        if (view.sipping >= 0) {
          const [a, b] = seats(view)[view.sipping];
          if (view.stage === 3 && view.treat) {
            const cx = (view.sipping ? 430 : 595) + (view.reversed ? 12 : -12), cy = view.sipping ? 429 : 505;
            ink.fillStyle(11723217).fillEllipse(cx, cy, 30, 12);
            for (const dx of [-8, 0, 8]) ink.fillStyle(16773841).fillRoundedRect(cx + dx - 4, cy - 8, 8, 9, 2);
          }
          const pulse = t % 550 / 550;
          ink.lineStyle(2, 16772533, 1 - pulse).strokeEllipse(a, b - 40, 56 + pulse * 45, 82 + pulse * 41);
          ink.fillStyle(16766580).fillCircle(a + 30, b - 85 - 12 * pulse, 8).fillStyle(10444831).fillRect(a + 28, b - 87 - 12 * pulse, 4, 4);
        }
        if (view.cake && dir < 5) {
          const a = x + [19, 14, 0, -14, -19][dir];
          ink.fillStyle(4748650).fillEllipse(a, y - 30, 35, 12).fillStyle(12771260).fillEllipse(a, y - 32, 34, 11);
          for (let i = -1; i <= 1; i++) {
            ink.fillStyle(16774872).fillRoundedRect(a + i * 9 - 5, y - 43 + Math.abs(i) * 3, 10, 10, 3);
            ink.fillStyle(14382403).fillCircle(a + i * 9, y - 41 + Math.abs(i) * 3, 1.7);
          }
        }
        if (view.stage === 3 && view.setup) {
          for (const a of view.steamer ? [738, 862] : [738]) {
            const u = t % 1500 / 1500;
            ink.fillStyle(16773083, 0.5 * Math.sin(Math.PI * u)).fillCircle(a + 4 * Math.sin(u * 6), (a === 738 ? 302 : 365) - u * 29, 3 + u * 3);
          }
        } else if (!view.shop && view.setup) {
          ink.fillStyle(16752696, 0.65 + 0.15 * Math.sin(t / 95)).fillEllipse(738, 351, 12, 3);
          if (!view.hand && !view.making) {
            const f = t % 1600 / 1600;
            ink.fillStyle(16773088, 0.52 * Math.sin(f * 3.14)).fillCircle(716 - 6 * f, 305 - f * 29, 3 + f * 3);
          }
        }
        if (!view.cake && (view.making || view.hand)) {
          const [a, b] = view.making ? view.shop ? [794, 512] : view.stage === 3 ? [738, 303] : [718, 305] : [x + [19, 12, 0, -12, -19, -10, 0, 10][dir], y - 48];
          for (let i = 0; i < 3; i++) {
            const u = (t / 1350 + i / 3) % 1;
            ink.fillStyle(16775646, 0.53 * Math.sin(Math.PI * u)).fillCircle(a + Math.sin(u * 7) * 5, b - u * 29, 2 + 3 * u);
          }
        }
      }
      new Phaser.Game({
        type: Phaser.CANVAS,
        parent: "map",
        width: W,
        height: H,
        banner: false,
        scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
        backgroundColor: "#152638",
        scene: { create, update },
        audio: { noAudio: true }
      });
    });
  }

  // main.ts
  var $ = (id) => document.getElementById(id);
  var trial = location.hash === "#inn-demo" ? 3 : Number(/^#stage-([1-4])$/.exec(location.hash)?.[1] ?? 0);
  var practice = location.hash === "#new-run";
  var key = practice ? "linan.phone.practice" : "linan.phone.v1";
  var s = initial();
  var saved = true;
  if (trial) {
    if (trial > 1) Object.assign(s, {
      stage: trial,
      day: [0, 1, 3, 4, 7][trial],
      phase: "sign",
      shop: trial === 4 ? 1 : 0,
      met: trial === 2 ? [1, 1, 1] : [3, 3, 2],
      tasted: [true, true, false],
      plan: trial === 3 ? 1 : 0,
      recipe: trial === 4,
      lesson: trial === 4
    });
  } else try {
    const raw = localStorage.getItem(key);
    if (raw) {
      s = restoreState(JSON.parse(raw));
      if (!s.orders.length && s.phase === "open") s.party = false;
    }
  } catch {
    saved = false;
  }
  if (s.stage === 1 && !s.bench && s.orders.length === 1 && !s.orders[0].phase) {
    s.orders[0].seat = 0;
    s.selected = 0;
  }
  if (s.stage === 1 && !s.bench && s.orders.length === 2 && !s.orders[0].phase) {
    const first = s.orders.find((x) => x.ready) || current(s);
    s.waiting = s.orders.find((x) => x !== first);
    s.orders = [first];
    first.seat = 0;
    s.selected = 0;
  }
  var seating = null;
  var handoff = false;
  function entry() {
    if (s.shop) return;
    const o = s.orders.at(-1);
    if (s.waiting) seating = s.stage === 2 ? { kind: "enter", seat: 2, id: s.waiting.n } : { kind: "wait", seat: 1, id: s.waiting.n };
    else if (o) seating = { kind: "enter", seat: o.seat, id: o.n };
  }
  var treat = false;
  var target = "";
  var nonce = 0;
  var arrive = null;
  var sipping = -1;
  var drinker = -1;
  var making = false;
  var atDesk = false;
  var modal = "";
  var preview = "";
  var warning = "";
  var scene;
  var busy = () => seating || !!target || making || sipping >= 0;
  var held = (o) => o.ready || o.picked;
  var val = (n) => n + " \u6587";
  var seatName = (i) => s.party ? ["\u697C\u4E0A\u5DE6\u5E2D", "\u697C\u4E0A\u53F3\u5E2D"][i] : s.stage === 2 || s.stage === 3 ? ["\u706F\u4E0B\u684C", "\u4E34\u6C34\u684C", "\u706F\u4E0B\u526F\u5E2D"][i] : s.shop ? ["\u4E34\u6C34\u5E2D", "\u5ECA\u4E0B\u5E2D"][i] : i && s.bench ? "\u6728\u957F\u51F3" : i ? "\u644A\u8FB9" : "\u4E34\u6E56\u5E2D";
  function save() {
    if (trial) return;
    try {
      localStorage.setItem(key, JSON.stringify(s));
      saved = true;
    } catch {
      saved = false;
    }
  }
  function btn(id, name, style = "gold", off = false) {
    return '<button class="btn ' + style + '" data-id="' + id + '" ' + (off ? "disabled" : "") + ">" + name + "</button>";
  }
  var row = (...items) => '<div class="row">' + items.join("") + "</div>";
  var pair = (l, r) => '<div class="line"><span>' + l + "</span><b>" + r + "</b></div>";
  var para = (t) => "<p>" + t + "</p>";
  function item(key2) {
    return furniture.find((f) => f[0] === key2);
  }
  var bought = (k) => k === "bench" || k === "tray" ? s[k] : s.journal.some(([l]) => l === item(k)[1]) || !!s["owns" + k];
  function nextSteps(o) {
    if (!o.taken) return "\u542C\u5BA2\u70B9\u8336";
    if (o.picked) return "\u9001\u7C73\u7CD5";
    if (o.teaPaid) return "\u53D6\u7C73\u7CD5";
    if (o.ready) return "\u5949\u8336";
    if (o.tea === 0) return "\u6CE1\u6E05\u8317";
    return o.tea === 1 ? "\u8F7B\u62C2 " + o.progress + "/3" : ["\u653E\u6A58\u76AE", "\u6CE8\u8336", "\u5408\u76D6"][o.progress];
  }
  function hint(o) {
    if (!o.taken) return people[o.n] + "\u62DB\u624B\u4E86\uFF0C\u70B9\u5BA2\u4EBA\u542C\u5355\u3002";
    if (o.picked) return "\u7C73\u7CD5\u5DF2\u88C5\u789F\uFF0C\u9001\u53BB" + seatName(o.seat) + "\u3002";
    if (o.teaPaid) return "\u8336\u94B1\u5DF2\u6536\uFF0C\u8FD8\u5DEE\u4E00\u789F\u7C73\u7CD5\u3002";
    if (o.ready && s.party) return "\u70B9" + seatName(o.seat) + "\uFF0C\u638C\u67DC\u4F1A\u5230\u697C\u68AF\u53E3\u4F20\u8336\u3002";
    if (o.ready) return "\u8336\u5DF2\u597D\uFF0C\u9001\u5230" + seatName(o.seat) + "\u3002";
    if (o.paint) return "\u6C88\u77E5\u767D\u300C\u5E26\u4E86\u7EB8\u7B14\u6765\uFF0C\u6E05\u8317\u4E00\u76CF\u5C31\u597D\u3002\u300D";
    if (o.booked && o.n === 2 && !s.tasted[o.tea]) return "\u963F\u674F\u300C\u638C\u67DC\uFF0C\u8BA9\u6211\u8BD5\u8BD5\u8FD9\u6B3E" + teas[o.tea] + "\uFF01\u300D";
    if (o.booked) return people[o.n] + "\u300C\u591A\u8C22\u638C\u67DC\u7559\u5EA7\uFF0C\u8FD8\u662F\u90A3\u76CF" + teas[o.tea] + "\u3002\u300D";
    return people[o.n] + "\u300C" + (s.met[o.n] ? "\u53C8\u89C1\u9762\u4E86\uFF0C\u6765\u4E00\u76CF" + teas[o.tea] + "\u3002" : ["\u8DD1\u4E86\u534A\u65E5\u8239\uFF0C\u52B3\u70E6\u4E00\u76CF\u6E05\u8317\u3002", "\u4E00\u76CF\u6E05\u8317\uFF0C\u6211\u6162\u6162\u559D\u3002", "\u6842\u82B1\u70B9\u8336\uFF0C\u8336\u6CAB\u8981\u539A\u4E00\u4E9B\u3002"][o.n]) + "\u300D";
  }
  function pin(id, txt, x, y) {
    $("pins").insertAdjacentHTML("beforeend", '<button data-id="' + id + '" style="left:' + x / 16.72 + "%;top:" + y / 9.41 + '%" class="pin gold">' + txt + "</button>");
  }
  prepare(s);
  var jobs = [];
  var active;
  var helper;
  var arrivalIn = 1500;
  var list = () => guests(s);
  var reserved = (g) => [active, helper, ...jobs].some((j) => j?.group.includes(g));
  var available = (kind) => list().filter((g) => g.phase === stages[kind] && !reserved(g));
  var ready = () => list().filter((g) => g.phase === "ready");
  function room() {
    return cups(s) - ready().length - [active, helper, ...jobs].reduce((n, j) => n + (j?.kind === 2 ? j.group.length : 0), 0);
  }
  var destination = (j) => j.kind === 2 ? "desk" : "seat" + j.group[0].seat;
  function run() {
    if (active || !jobs.length) return;
    const j = active = jobs.shift();
    walk(destination(j), () => {
      const done = () => {
        if (active !== j) return;
        for (const g of j.group) complete(s, g, j.kind);
        active = void 0;
        making = false;
        save();
        run();
        draw();
      };
      if (j.kind === 2) {
        making = true;
        draw();
        setTimeout(done, j.group.some((g) => g.tea) ? 1450 : 720);
      } else done();
    });
  }
  function schedule(kind, g) {
    const picks = g ? [g] : available(kind);
    if (kind === 2) {
      const batch = picks.slice(0, Math.max(0, room()));
      if (batch.length) jobs.push({ kind, group: batch });
      else warning = "\u6258\u76D8\u5DF2\u6EE1\uFF0C\u5148\u9001\u8336\u817E\u51FA\u7A7A\u4F4D\u3002";
    } else for (const guest of picks) jobs.push({ kind, group: [guest] });
    run();
    draw();
  }
  function startService() {
    s.phase = "open";
    s.last = "";
    arrivalIn = 1600;
    admit(s);
    save();
    draw();
  }
  function worker() {
    if (helper || !s.duty || !s.paid || s.stage !== 2) return false;
    const g = available(s.duty)[0];
    if (!g || s.duty === 2 && room() <= 0) return false;
    helper = { kind: s.duty, group: [g] };
    return true;
  }
  setInterval(() => {
    if (!scene || !serving(s) || modal || document.hidden) return;
    let changed = tick(s, 200);
    if (serving(s)) {
      arrivalIn -= 200;
      if (arrivalIn <= 0 && admit(s)) {
        arrivalIn = 1800;
        changed = true;
      }
      if (worker()) changed = true;
    }
    if (changed) {
      save();
      draw();
    }
  }, 200);
  var position = (i) => {
    if (s.stage === 1) return [[527, 421], [641, 421], [], [], [391, 435]][i];
    const coords = [[524, 421], [326, 319], [635, 421], [440, 319], [295, 458]];
    return coords[s.stageDay % 2 === 0 && i < 4 ? (i + 2) % 4 : i];
  };
  function crowdUI() {
    const all = list(), poured = ready(), wait = all.some((g) => g.seat === 4);
    const count = s.today.length - all.filter((g) => !["drink", "leave"].includes(g.phase)).length;
    const names = ["", "\u542C\u5355", "\u6CE1\u8336", "\u9001\u8336"];
    const orders = all.filter((g) => g.seat !== 4).sort((a, b) => a.seat - b.seat).map((g) => {
      const kind = stages.indexOf(g.phase), tag = helper?.group.includes(g) ? "\u963F\u6EE1" : reserved(g) ? "\u5DF2\u5B89\u6392" : "";
      const word = tag || ({ enter: "\u5165\u5E2D", advance: "\u5165\u5E2D", ask: "\u62DB\u624B", brew: teas[g.tea], ready: "\u5949\u8336", drink: "\u54C1\u8336", leave: "\u544A\u8F9E" }[g.phase] || "");
      const [a, b] = position(g.seat);
      if (!["enter", "advance", "leave"].includes(g.phase)) {
        $("pins").insertAdjacentHTML("beforeend", '<button class="pin ticket ' + g.phase + '" data-id="seat' + g.seat + '" style="left:' + a / 16.72 + "%;top:" + b / 9.41 + '%" ' + (tag || kind < 1 ? "disabled" : "") + ">" + word + "</button>");
      }
      return '<button class="order ' + (g.phase === "ready" ? "on" : "") + '" data-id="seat' + g.seat + '" ' + (tag || kind < 1 ? "disabled" : "") + "><em>" + (s.stage === 1 ? ["\u5C0F\u51F3", "\u957F\u51F3"][g.seat] : places[g.seat]) + "</em><span>" + g.name + "</span><b>" + word + "</b></button>";
    }).join("");
    const ask = available(1).length, brew = Math.min(room(), available(2).length), send = available(3).length;
    if (brew > 0) pin("desk", "\u6CE1\u8336 \xD7 " + brew, 738, 290);
    const q = all.find((g) => g.seat === 4);
    if (q?.phase === "wait") {
      const [a, b] = position(4);
      pin("waiting", "\u5019\u5EA7", a, b);
    }
    const work = active ? names[active.kind] + "\u4E2D" + (jobs.length ? " \xB7 \u540E\u7EED " + jobs.length + " \u9879" : "") : "\u5E2D\u95F4\u8336\u4E8B";
    const tasks = [ask && btn("batch:1", "\u542C\u5355 \xD7 " + ask, send || brew ? "minor" : "gold"), brew > 0 && btn("batch:2", "\u6CE1\u8336 \xD7 " + brew, send ? "minor" : "gold"), send && btn("batch:3", "\u9001\u8336 \xD7 " + send)].filter(Boolean);
    const staff = s.stage === 2 ? btn("staff", s.paid ? "\u963F\u6EE1 \xB7 " + duties[s.duty] : "\u62DB\u52DF\u4F19\u8BA1", "minor") : !s.bench ? btn("benchNow", "\u6DFB\u957F\u51F3 \xB7 12 \u6587", "minor", s.cash < 12) : "";
    $("side").innerHTML = "<small>\u5949\u8336 " + count + " / " + traffic(s) + "\u3000\u5165\u5E2D " + (all.length - Number(wait)) + "/" + capacity(s) + "</small><h2>" + work + "</h2>" + orders + (q ? "<small>" + q.name + " \xB7 " + (q.phase === "wait" ? "\u5019\u5EA7\u4E2D" : "\u6B63\u8D70\u6765") + "</small>" : "") + (tasks.length ? row(...tasks) : "") + row(staff, jobs.length ? btn("clearJobs", "\u64A4\u9500\u6392\u961F", "minor") : btn("stop", s.stopping ? "\u7EE7\u7EED\u8FCE\u5BA2" : "\u6682\u505C\u8FCE\u5BA2", "minor", s.today.length >= traffic(s)));
    $("tray").innerHTML = "<span>\u6258\u76D8</span>" + Array.from({ length: cups(s) }, (_, i) => {
      const g = poured[i];
      return g ? '<button data-id="seat' + g.seat + '" ' + (reserved(g) ? "disabled" : "") + ">" + teas[g.tea] + " \xB7 " + g.name + "</button>" : "<i>\u7A7A\u76CF</i>";
    }).join("");
    $("status").textContent = warning || (!saved ? "\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5B58\u6863" : s.stopping ? "\u9001\u5B8C\u5728\u5EA7\u548C\u5019\u5EA7\u5BA2\u4EBA\u7684\u8336\u540E\u6536\u644A" : making ? "\u8336\u9999\u6E10\u6D53\u2026" : active ? "\u6B63\u5728" + names[active.kind] + " \xB7 " + active.group.map((g) => g.name).join("\u3001") : send ? "\u70B9\u6258\u76D8\u6307\u5B9A\u9001\u8336\uFF0C\u6216\u9009\u300C\u9001\u8336\u300D\u9010\u5E2D\u5949\u4E0A" : ask ? "\u70B9\u62DB\u624B\u7684\u5BA2\u4EBA\u542C\u5355\uFF0C\u4E5F\u53EF\u4EE5\u4E00\u6B21\u542C\u591A\u5355" : brew ? "\u70B9\u8336\u58F6\uFF0C\u4E00\u8D9F\u5907\u597D\u51E0\u76CF\u8336" : s.last || "\u5BA2\u4EBA\u9646\u7EED\u5230\u8BBF \xB7 \u6EE1\u5EA7\u540E\u81EA\u52A8\u5019\u5EA7");
  }
  function draw() {
    const mid = s.stage === 2 || s.stage === 3, pending = s.upgrade || s.move, deal = quote(s);
    const shop = !!s.shop, o = current(s), closed = s.phase === "closed", limit = cap(s);
    const serving2 = s.orders.length, served = s.today.length - serving2 - Number(!!s.waiting);
    const guests2 = [-1, -1, -1];
    for (const x of s.orders) guests2[x.seat] = x.n;
    if (s.waiting) guests2[mid ? 2 : 1] = s.waiting.n;
    if (handoff && seating?.kind !== "advance") guests2[1] = s.orders[0].n;
    if (sipping >= 0) guests2[sipping] = drinker;
    if (seating?.kind === "leave") guests2[seating.seat] = seating.id;
    const lamp = preview === "lamp" ? 0 : preview === "flower" && s.lamp === 0 ? -1 : s.lamp, flower = preview === "flower" ? 0 : preview === "lamp" && s.flower === 0 ? -1 : s.flower;
    scene({ shop, crowd: serving(s) ? list().map((g) => ({ ...g })) : void 0, staff: s.stage === 2 && s.paid && !closed, task: helper, staffTarget: helper ? destination(helper) : "", snack: !!o?.teaPaid, party: s.party, reversed: mid && s.stageDay % 2 === 0, stage: s.stage, seating, signed: s.phase === "open", setup: s.phase !== "pack", bench: s.bench || preview === "bench", tray: s.tray || preview === "tray", lamp, flower, painting: s.painting, guests: guests2, cake: s.orders.some((x) => x.picked), steamer: (s.stage === 3 || s.shop > 1) && (s.plan || s.stock || s.orders.some((x) => x.cake)), treat, hand: serving(s) ? active?.kind === 3 : !making && s.orders.some(held), target, nonce, making, sipping });
    $("game").classList.toggle("shop", shop);
    $("game").classList.toggle("expanded", mid);
    $("top").innerHTML = '<div class="brand"><b>\u4E34\u5B89\u5C0F\u5750 <span class="seal">\u8336</span></b><br>\u7B2C ' + s.day + " \u65E5\u3000" + venues[s.stage] + (trial ? " \xB7 \u8BD5\u73A9" : practice ? " \xB7 \u8BD5\u73A9" : "") + '</div><button data-id="ledger" class="chip"><i class="coin"></i>' + val(s.cash) + '</button><button class="chip" data-id="notes">\u624B\u672D</button><button class="chip" data-id="levels">\u9009\u5173</button><button class="chip" data-id="help">\u8BF4\u660E</button>';
    $("pins").replaceChildren();
    $("tray").replaceChildren();
    $("game").classList.toggle("service", serving(s));
    if (serving(s)) {
      crowdUI();
      return;
    }
    const shut = shop || s.stage === 3 ? "\u6253\u70CA" : "\u6536\u644A";
    let title = "", content = "", msg = s.last, action = "", sub = "\u7B2C" + ["", "\u4E00", "\u4E8C", "\u4E09", "\u56DB"][s.stage] + "\u7A0B \xB7 " + venues[s.stage];
    if (s.phase === "pack") {
      title = s.day === 1 ? "\u521D\u5230\u4E34\u5B89" : "\u6E56\u8FB9\u53C8\u9022\u6625";
      content = para(s.day === 1 ? "\u7089\u8FB9\u6709\u6C34\uFF0C\u684C\u65C1\u6709\u4E00\u5F20\u5C0F\u51F3\u3002\u62DB\u5F85\u4E09\u4F4D\u8857\u574A\uFF0C\u6512\u94B1\u642D\u8D77\u4E24\u684C\u8336\u68DA\u3002" : "\u4ECA\u5929\u6709\u6E05\u8317\u548C\u6842\u82B1\u70B9\u8336\u3002\u8D81\u6E56\u4E0A\u6709\u5BA2\uFF0C\u518D\u6446\u4E00\u5929\u644A\u3002") + goal();
      action = btn("pack", "\u751F\u706B\u716E\u6C34");
      pin("pack", "\u751F\u706B\u716E\u6C34", 738, 300);
      msg = "\u70B9\u7089\u58F6\uFF0C\u638C\u67DC\u4F1A\u8D70\u8FC7\u53BB\u751F\u706B";
    } else if (s.phase === "sign") {
      title = shop ? s.first ? "\u4ECA\u65E5\u5F00\u5F20" : "\u65B0\u5E97\u5F00\u5F20" : "\u6302\u51FA\u8336\u724C";
      content = para(shop ? !s.first ? "\u95E8\u5916\u6765\u7684\u662F\u8001\u5BA2\u67F3\u5A18\u3002\u628A\u5F00\u697C\u7B2C\u4E00\u76CF\u6E05\u8317\u9001\u5230\u4E34\u6C34\u5E2D\u3002" : "\u9996\u5BA2 \xB7 " + people[lineup(s)[0]] + "\u3000\u62DB\u724C \xB7 " + teas[s.special] + "<br>\u7C73\u7CD5 \xB7 " + (s.plan ? s.plan + " \u789F" : "\u4ECA\u65E5\u4E0D\u5907") : "\u6E05\u8317\u300010 \u6587<br>\u6842\u82B1\u70B9\u8336\u300018 \u6587");
      if (mid) {
        title = s.stage === 2 ? "\u70B9\u706F\u8FCE\u5BA2" : "\u5C0F\u94FA\u5F00\u95E8";
        content = para((s.stageDay === 1 ? upgradeInfo[s.stage - 1] + "<br>" : "") + "\u9996\u5BA2 \xB7 " + people[lineup(s)[0]] + (s.stage === 3 ? "\u3000\u7C73\u7CD5 " + s.plan + " \u789F" : "\u3000\u4E24\u684C\u56DB\u5EA7"));
      }
      if (shop && s.party) content += para("\u697C\u4E0A\u5C0F\u805A \xB7 \u4E24\u4EBA\u540C\u684C\uFF0C\u5728\u697C\u68AF\u53E3\u4F20\u8336\u3002");
      if (s.stage === 2) content += row(btn("staff", s.paid ? "\u963F\u6EE1 \xB7 " + duties[s.duty] : "\u62DB\u52DF\u963F\u6EE1 \xB7 12 \u6587", "minor"));
      if (mid || shop && s.first) content += row(btn("plan", s.stage === 2 ? "\u7ED9\u719F\u5BA2\u7559\u5EA7" : "\u8C03\u6574\u8336\u724C", "minor"));
      action = btn("sign", mid ? title : shop ? "\u6302\u724C\u8FCE\u5BA2" : "\u6302\u8336\u724C");
      pin("sign", mid ? title : shop ? "\u6302\u724C\u8FCE\u5BA2" : "\u6302\u8336\u724C", shop ? 580 : s.stage === 3 ? 505 : 858, shop ? 698 : s.stage === 3 ? 580 : 302);
    } else if (closed) {
      title = pending ? "\u660E\u6668 \xB7 " + venues[s.move ? 4 : s.stage + 1] : shut + "\u5C0F\u8D26";
      sub = "\u6765\u5BA2 " + s.today.length + " \u4EBA \xB7 \u5949\u8336 " + served + " \u76CF";
      content = pair("\u4ECA\u65E5\u8FDB\u8D26", val(s.journal.reduce((a, [, v]) => a + Math.max(v, 0), 0))) + pair("\u4F59\u94B1", val(s.cash));
      if (s.paid) content += pair("\u963F\u6EE1\u5DE5\u94B1", "\u221212 \u6587") + pair("\u8425\u4E1A\u51C0\u6536", val(s.journal.reduce((a, [l, v]) => a + (v > 0 || l.includes("\u5DE5\u94B1") ? v : 0), 0)));
      if (pending) content += para(s.last);
      else if (!shop) content += goal();
      if (s.stock) content += para("\u4F59\u7CD5 " + s.stock + " \u789F\uFF0C\u660E\u65E5\u4E0D\u7559\u3002");
      content += row(btn("ledger", "\u770B\u660E\u7EC6", "minor"), !pending && (shop || s.stage === 1 && !s.bench) ? btn("store", shop ? "\u7F6E\u529E\u9648\u8BBE" : "\u6DFB\u957F\u51F3 \xB7 12 \u6587", "minor") : "");
      if (!pending && !shop) content += row(btn("move", deal.can ? upgradeNames[s.stage] + " \xB7 " + val(deal.cost) : "\u770B\u770B" + venues[s.stage + 1], deal.can ? "gold" : "minor"));
      if (!pending && (mid || shop)) {
        if (s.party) content += para("\u660E\u65E5 \xB7 \u4E8C\u697C\u5C0F\u805A");
        if (s.reserved >= 0) content += para("\u660E\u65E5\u7559\u5EA7 \xB7 " + people[s.reserved]);
        content += row(btn("plan", s.stage === 2 ? "\u660E\u65E5\u7559\u5EA7" : "\u660E\u65E5\u8336\u724C" + (!s.lesson && !s.plan ? " \xB7 \u8BD5\u84B8\u7C73\u7CD5" : ""), "minor"));
      }
      action = btn("sleep", pending ? "\u6B47\u5230\u660E\u65E9 \xB7 \u5F00\u5F20" : "\u6B47\u5230\u660E\u65E9", deal.can ? "minor" : "gold");
    } else {
      sub = "\u4ECA\u65E5\u5DF2\u5F85\u5BA2 " + served + " / " + limit + " \u5E2D" + (s.stage === 3 || s.shop > 1 ? "\u3000\u53EF\u552E\u7CD5 " + s.stock : "");
      if (!o) {
        title = !shop && s.day === 1 && served === 1 ? "\u7B2C\u4E00\u76CF \xB7 \u5165\u8D26\u5341\u6587" : "\u5E2D\u95F4\u5C0F\u6B47";
        content = para("\u4E0B\u4E00\u4F4D\u662F" + people[lineup(s)[s.today.length]] + "\u3002\u4E5F\u53EF\u4EE5\u5C31\u6B64" + shut + "\uFF0C\u660E\u65E5\u518D\u6765\u3002");
        if (!shop) content += goal();
        action = btn("invite", "\u8FCE\u4E0B\u4E00\u4F4D") + btn("close", shut + "\u770B\u8D26", "minor");
      } else {
        title = o.teaPaid ? "\u4F50\u8336\u7C73\u7CD5" : o.ready ? "\u8336\u5DF2\u5907\u597D" : "\u5BA2\u4EBA\u8336\u7B7E";
        content = s.orders.map((x) => '<button class="order ' + (x === o ? "on" : "") + '" data-id="seat' + x.seat + '"><span>' + people[x.n] + " \xB7 " + seatName(x.seat) + "<br><em>" + (x.taken ? teas[x.tea] + (x.cake ? " \uFF0B \u7C73\u7CD5" : "") : "\u70B9\u4E00\u4E0B\u542C\u5355") + "</em></span><b>" + nextSteps(x) + "</b></button>").join("");
        const next = nextSteps(o), id = !o.taken || held(o) ? "seat" + o.seat : "desk";
        content += para(hint(o));
        if (o.taken && !o.teaPaid && o.tea && !o.ready) content += '<div class="bar"><div style="width:' + o.progress * 33.33 + '%"></div></div>';
        action = btn(id, next);
        if (s.waiting && mid) {
          content += pair(people[s.waiting.n] + " \xB7 \u706F\u4E0B\u526F\u5E2D", "\u7B49\u8336\u7B7E\u817E\u7A7A");
          msg = "\u4E24\u5F20\u8336\u7B7E\u90FD\u5728\u7528\uFF0C\u5148\u5949\u4E00\u76CF\u518D\u542C\u4E0B\u4E00\u5355\u3002";
        } else if (s.waiting) {
          content += pair(people[s.waiting.n] + " \xB7 \u5019\u5EA7", "\u79BB\u5E2D\u540E\u81EA\u52A8\u5165\u5EA7");
          msg = o.ready ? "\u5148\u9001\u7ED9" + people[o.n] + "\uFF0C\u518D\u8BF7" + people[s.waiting.n] + "\u5165\u5E2D\u3002" : people[s.waiting.n] + "\u300C\u638C\u67DC\u5148\u5FD9\uFF0C\u6211\u5728\u8FD9\u513F\u7B49\u4E00\u4F1A\u513F\u3002\u300D";
          if (!busy()) pin("waiting", people[s.waiting.n] + " \xB7 \u5019\u5EA7", 401, 433);
        } else if (s.stage === 2 && serving2 === 2 && s.today.length < limit && !held(o)) {
          action += btn("invite", "\u8BF7\u5BA2\u5165\u5EA7\u7B49\u8336", "minor");
        } else if (s.day >= 2 && serving2 === 1 && !s.party && s.today.length < limit && !o.special && !held(o)) {
          action += btn("invite", s.stage === 1 && !s.bench ? "\u8FCE\u5BA2\u5019\u5EA7" : "\u518D\u63A5\u4E00\u5355", "minor");
        }
        if (!busy() && (shop || mid || !s.met.some(Boolean))) {
          if (id === "desk") pin(id, shop || s.stage === 3 ? "\u8336\u67DC \xB7 " + next : "\u5C0F\u7089 \xB7 " + next, shop ? 807 : s.stage === 3 && o.teaPaid ? 862 : 738, shop ? 454 : s.stage === 3 && o.teaPaid ? 351 : 298);
          else if (s.stage === 3) pin(id, people[o.n] + " \xB7 " + (o.taken ? next : "\u62DB\u624B"), (s.stageDay % 2 === 0 ? [646, 478] : [545, 380])[o.seat], [426, 350][o.seat]);
          else pin(id, people[o.n] + " \xB7 " + (o.taken ? next : "\u62DB\u624B"), s.party ? [768, 861][o.seat] : shop ? [450, 631][o.seat] : mid ? (s.stageDay % 2 === 0 ? [624, 429, 533] : [533, 337, 624])[o.seat] : [533, 630][o.seat], s.party ? [316, 338][o.seat] : shop ? [391, 451][o.seat] : mid ? [410, 310, 410][o.seat] : [412, 409][o.seat]);
        }
      }
    }
    if (making && !shop) {
      title = o?.teaPaid ? "\u88C5\u76D8\u4E2D" : "\u6B63\u5728\u6C8F\u8336";
      content = para(o?.teaPaid ? "\u7C73\u7CD5\u521A\u51FA\u7B3C\u3002" : "\u5019\u4E00\u5019\uFF0C\u8BA9\u8336\u9999\u6162\u6162\u6563\u5F00\u3002");
    }
    if (seating) {
      const name = people[seating.id], kind = seating.kind;
      title = name + (kind === "leave" ? "\u544A\u8F9E\u4E86" : kind === "advance" ? "\u5165\u5E2D" : "\u6765\u4E86");
      msg = kind === "leave" ? s.last : kind === "wait" ? "\u5C0F\u51F3\u4E0A\u6709\u5BA2\uFF0C" + name + "\u5728\u684C\u65C1\u7A0D\u5019\u3002" : kind === "advance" ? "\u5EA7\u4F4D\u7A7A\u51FA\u6765\u4E86\uFF0C\u8BF7" + name + "\u5165\u5EA7\u3002" : name + "\u6B63\u4ECE\u77F3\u9636\u8D70\u6765";
      content = para(msg);
    }
    if (sipping >= 0 && !shop) {
      title = "\u8BF7\u6162\u7528";
      content = para(s.last) + goal();
    }
    if (busy()) $("pins").replaceChildren();
    if (!shop && o && !busy() && !s.met.some(Boolean)) msg = !o.taken ? "\u70B9\u67F3\u5A18\uFF0C\u542C\u542C\u5979\u60F3\u559D\u4EC0\u4E48" : o.ready ? "\u6E05\u8317\u5DF2\u5907\u597D\uFF0C\u70B9\u67F3\u5A18\u6216\u5BA2\u684C\u5949\u8336" : "\u70B9\u5C0F\u7089\uFF0C\u7ED9\u67F3\u5A18\u6CE1\u4E00\u76CF\u6E05\u8317";
    if (busy()) action = btn("wait", seating ? seating.kind === "leave" ? "\u9001\u5BA2\u4E2D\u2026" : seating.kind === "wait" ? "\u5BA2\u4EBA\u5019\u5EA7\u4E2D\u2026" : "\u5BA2\u4EBA\u5165\u5EA7\u4E2D\u2026" : making ? "\u8336\u6C64\u6E10\u6D53\u2026" : sipping >= 0 ? "\u8BF7\u6162\u7528\u2026" : "\u638C\u67DC\u8D70\u8FD1\u4E2D\u2026", "minor", true);
    $("side").innerHTML = "<small>" + sub + "</small><h2>" + title + '</h2><div class="rule">\u2756</div>' + content + row(action);
    if (busy()) document.querySelectorAll("#side .order,#top button").forEach((button) => button.disabled = true);
    $("status").textContent = !saved ? "\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u4FDD\u5B58\uFF0C\u672C\u5C40\u4EC5\u5728\u5F53\u524D\u9875\u9762\u6709\u6548" : warning || msg || (s.move ? "\u8336\u67DC\u4E0E\u684C\u6905\u90FD\u5DF2\u5907\u59A5" : shop ? "\u70B9\u5730\u9762\u8D70\u52A8 \xB7 \u70B9\u53F3\u4E0A\u89D2\u94DC\u94B1\u67E5\u8D26" : upgradeNames[s.stage] + " \xB7 " + val(deal.cost) + "\u3000" + (deal.reason || "\u6536\u5E97\u65F6\u53EF\u5347\u7EA7"));
  }
  function goal() {
    if (s.stage === 4 || s.upgrade) return "";
    const { cost, reason } = quote(s);
    const credit = s.stage === 1 && s.bench ? " \xB7 \u5DF2\u62B5 12 \u6587" : "";
    return pair(upgradeNames[s.stage] + credit, val(s.cash) + " / " + val(cost)) + '<div class="bar"><div style="width:' + Math.min(100, s.cash * 100 / cost) + '%"></div></div><small>' + (reason || "\u6536\u5E97\u65F6\u53EF\u5347\u7EA7") + "</small>";
  }
  function sheet(name, body) {
    $("dialog").innerHTML = '<section role="dialog" aria-label="' + name + '" class="sheet"><button class="x" data-id="back" aria-label="\u5173\u95ED">\xD7</button><h2>' + name + "</h2>" + body + "</section>";
  }
  function restore() {
    $("dialog").className = "";
    modal = "";
    preview = "";
    $("dialog").replaceChildren();
    draw();
  }
  function popup(id) {
    modal = id;
    if (id === "staff") {
      sheet("\u8336\u68DA\u5E2E\u624B \xB7 \u963F\u6EE1", para(s.paid ? "\u4ECA\u65E5\u5DE5\u94B1\u5DF2\u4ED8\uFF0C\u6362\u5DE5\u4E0D\u52A0\u94B1\u3002\u624B\u91CC\u7684\u6D3B\u505A\u5B8C\u518D\u6362\u3002" : "\u4E00\u5929 12 \u6587\uFF0C\u5F53\u5929\u7ED3\u6E05\uFF0C\u660E\u65E9\u4E0D\u81EA\u52A8\u7EED\u96C7\u3002\u9009\u4E00\u9879\u5DEE\u4E8B\u5373\u53EF\u96C7\u7528\uFF0C\u4E5F\u53EF\u4EE5\u72EC\u81EA\u7ECF\u8425\u3002") + duties.map((name, i) => i || s.paid ? row(btn("duty:" + i, name + " \xB7 " + ["\u6682\u65F6\u4F11\u606F", "\u9010\u684C\u8BB0\u4E0B\u8336\u5355", "\u5728\u7089\u8FB9\u5907\u8336", "\u4ECE\u6258\u76D8\u53D6\u8336\u9001\u5BA2"][i], s.duty === i ? "gold" : "minor", !s.paid && s.cash < 12)) : "").join("") + (!s.paid && s.cash < 12 ? para("\u8FD8\u5DEE " + (12 - s.cash) + " \u6587\uFF0C\u53EF\u7B49\u8425\u4E1A\u540E\u518D\u8BF7\u3002") : "") + row(btn("back", s.paid ? "\u8FD4\u56DE" : "\u5148\u81EA\u5DF1\u6765", "minor")));
      $("dialog").querySelector("section").prepend(amanPortrait());
    } else if (id === "ledger") {
      sheet("\u7B2C " + s.day + " \u65E5 \xB7 \u5C0F\u8D26", pair("\u5F00\u5F20\u672C\u94B1", val(s.opening)) + s.journal.map(([name, v]) => pair(name, (v > 0 ? "\uFF0B" : "") + val(v))).join("") + pair("\u4F59\u94B1", val(s.cash)) + row(btn("back", "\u5408\u4E0A\u8D26\u672C", "")));
    } else if (id === "notes") {
      sheet("\u8857\u574A\u624B\u672D", people.map((p, i) => pair(p, s.met[i] ? ["\u8239\u5A18", "\u753B\u5E08", "\u82B1\u5A18"][i] + " \xB7 \u5DF2\u5F85\u5BA2 " + s.met[i] + " \u6B21" : "\u8FD8\u672A\u76F8\u8BC6")).join("") + para(s.notes.join("<br>") || "\u5C0F\u672C\u5B50\u8FD8\u662F\u7A7A\u7684\u3002\u8857\u574A\u7684\u6545\u4E8B\u4F1A\u8BB0\u5728\u8FD9\u91CC\u3002") + (s.shop ? '<div class="note">' + (!s.poem ? "\u7ED9\u6C88\u77E5\u767D\u7559\u4E00\u6B21\u4E34\u6C34\u5E2D\uFF0C\u542C\u542C\u4ED6\u5BF9\u6E56\u666F\u7684\u9898\u53E5\u3002" : s.painting ? "\u4E34\u6C34\u4E00\u5E2D\uFF0C\u674F\u82B1\u4E00\u679D\u3002" : s.paintDue ? "\u6C88\u5148\u751F\u660E\u65E9\u9001\u753B\u3002" : "\u6536\u5E97\u628A\u674F\u82B1\u7559\u5728\u4E34\u6C34\u5E2D\uFF0C\u8FC7\u591C\u540E\u8BF7\u6C88\u77E5\u767D\u6765\u4F5C\u753B\u3002") + "</div>" : "") + row(btn("back", "\u6536\u597D", "")));
    } else if (id === "levels") {
      const stages2 = venues.slice(1).map((name, i) => row(btn("stage:" + (i + 1), "\u7B2C" + "\u4E00\u4E8C\u4E09\u56DB"[i] + "\u5173 \xB7 " + name, i === 0 ? "gold" : "minor"))).join("");
      sheet("\u9009\u5173\u8BD5\u73A9", para("\u4ECE\u6240\u9009\u5173\u5361\u5F00\u5934\u5F00\u59CB\uFF0C\u4E0D\u4F1A\u8986\u76D6\u539F\u5B58\u6863\u3002\u5207\u6362\u5173\u5361\u6216\u5237\u65B0\u4F1A\u91CD\u7F6E\u8BD5\u73A9\u8FDB\u5EA6\u3002") + stages2 + row(trial ? btn("slot", "\u56DE\u5230\u539F\u5B58\u6863", "minor") : "", btn("back", "\u7EE7\u7EED\u7ECF\u8425", "minor")));
    } else if (id === "help") {
      const switchSlot = practice || trial ? "\u56DE\u5230\u539F\u5B58\u6863" : "\u72EC\u7ACB\u8BD5\u73A9\u56DB\u9636\u6BB5";
      sheet("\u638C\u67DC\u987B\u77E5", '<a class="btn gold" style="display:block;text-align:center;margin:14px 0;text-decoration:none" href="./tea.html" target="_blank" rel="noopener">体验手动泡茶 · 独立试玩</a>' + para("\u70B9\u573A\u666F\u4E2D\u7684\u91D1\u8272\u63D0\u793A\u6216\u53F3\u8FB9\u8336\u7B7E\uFF0C\u638C\u67DC\u4F1A\u8D70\u5230\u5BA2\u4EBA\u548C\u8336\u67DC\u65C1\u3002\u4E5F\u80FD\u70B9\u7A7A\u5730\u6216\u7528 WASD\u3001\u65B9\u5411\u952E\u8D70\u52A8\u3002") + para("\u8336\u644A\u9996\u65E5\u56DB\u5BA2\uFF0C\u5F80\u540E\u516D\u5BA2\u3002\u53EF\u82B1 12 \u6587\u6DFB\u957F\u51F3\u3002\u8336\u68DA\u4E24\u684C\u56DB\u5E2D\uFF0C\u6BCF\u65E5\u516B\u5BA2\uFF0C\u53EF\u6309\u65E5\u96C7\u963F\u6EE1\u3002\u70B9\u62DB\u624B\u542C\u5355\u3001\u8336\u7089\u5907\u8336\u3001\u6258\u76D8\u9001\u8336\uFF0C\u4E5F\u53EF\u6279\u91CF\u5B89\u6392\u3002\u6682\u505C\u8FCE\u5BA2\u540E\u9001\u5B8C\u624B\u5934\u7684\u5BA2\u4EBA\u81EA\u52A8\u6536\u644A\u3002\u6842\u82B1\u70B9\u8336\u5728\u5C0F\u8336\u574A\u548C\u5927\u8336\u697C\u9700\u8F7B\u62C2\u4E09\u6B21\u3002") + para("\u63A5\u5F85\u4E09\u4F4D\u8857\u574A\u540E\uFF0C36 \u6587\u642D\u68DA\uFF0C\u957F\u51F3\u62B5 12 \u6587\u3002\u8336\u68DA\u518D\u82B1 60 \u6587\u79DF\u94FA\uFF0C\u5C0F\u94FA\u6512\u591F 100 \u6587\u76D8\u697C\u3002\u6BCF\u5904\u81F3\u5C11\u5949\u8336\u4E00\u6B21\uFF0C\u6536\u5E97\u4ED8\u6B3E\uFF0C\u6B21\u6668\u5F00\u5F20\u3002") + para(trial ? "\u9009\u5173\u8BD5\u73A9\u4E0D\u5B58\u6863\uFF0C\u5237\u65B0\u540E\u4ECE\u6240\u9009\u5173\u5361\u7684\u5F00\u5934\u5F00\u59CB\u3002" : saved ? "\u8FDB\u5EA6\u81EA\u52A8\u4FDD\u5B58\u5728\u672C\u6D4F\u89C8\u5668\uFF0C\u6362\u8BBE\u5907\u6216\u79FB\u52A8\u6587\u4EF6\u53EF\u80FD\u65E0\u6CD5\u8BFB\u53D6\u3002" : "\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6301\u4E45\u4FDD\u5B58\u3002") + row(btn("levels", "\u9009\u5173\u8BD5\u73A9")) + row(btn("slot", switchSlot, "minor"), trial ? "" : btn("restart", "\u91CD\u65B0\u5F00\u59CB", "minor"), btn("back", "\u7EE7\u7EED\u7ECF\u8425", "")));
    } else if (id === "win") {
      sheet("\u7B2C\u4E00\u7AE0 \xB7 \u6E56\u7554\u5927\u8336\u697C\u5F00\u5F20\u4E86", para("\u4ECE\u4E00\u5F20\u5C0F\u684C\uFF0C\u5230\u4E34\u6C34\u4E00\u5E2D\u3002\u67F3\u5A18\u559D\u5230\u4E86\u5E97\u91CC\u7684\u7B2C\u4E00\u76CF\u6E05\u8317\u3002") + '<div class="note">' + s.last + "</div>" + para("\u6536\u5E97\u540E\u6253\u5F00\u300C\u660E\u65E5\u8336\u724C\u300D\u3002\u7559\u4E00\u5E2D\u7ED9\u8001\u670B\u53CB\uFF0C\u6216\u4E3A\u660E\u65E5\u5907\u4E9B\u7C73\u7CD5\u3002") + row(btn("back", "\u7EE7\u7EED\u5F53\u638C\u67DC", "")));
    } else if (id === "restart" || id === "move" || id === "close") {
      const move = id === "move";
      if (move) {
        const { cost, can, reason } = quote(s);
        const img = document.createElement("img");
        img.src = window.teaAssets[["", "clean", "inn", "lake"][s.stage]];
        img.alt = venues[s.stage + 1];
        img.className = "venue-preview";
        sheet(venues[s.stage + 1], para(upgradeInfo[s.stage]) + pair(upgradeNames[s.stage] + (s.stage === 1 && s.bench ? " \xB7 \u957F\u51F3\u5DF2\u62B5 12 \u6587" : ""), val(cost)) + para(can ? "\u4ED8\u6B3E\u540E\u4F59 " + val(s.cash - cost) + "\uFF0C\u6B21\u6668\u5F00\u5F20\u3002\u719F\u5BA2\u4E0E\u5BB6\u5F53\u90FD\u4F1A\u4FDD\u7559\u3002" : reason) + row(btn("back", "\u518D\u60F3\u60F3", "minor"), btn("okmove", "\u786E\u8BA4\u4ED8\u6B3E", "gold", !can)));
        $("dialog").querySelector("h2").after(img);
      } else sheet(id === "restart" ? "\u91CD\u65B0\u5F00\u59CB\uFF1F" : "\u4ECA\u5929\u5C31\u5230\u8FD9\u91CC\uFF1F", para(id === "restart" ? "\u5C06\u6E05\u9664\u672C Demo \u7684\u5B58\u6863\uFF0C\u56DE\u5230\u7B2C\u4E00\u5929\u3002" : "\u6536\u5165\u4E0E\u9648\u8BBE\u90FD\u4F1A\u4FDD\u7559\uFF0C\u4ECA\u5929\u4E0D\u518D\u63A5\u5355\u3002") + row(btn("back", "\u518D\u60F3\u60F3", "minor"), btn("ok" + id, id === "restart" ? "\u6E05\u7A7A\u672C\u5C40" : "\u786E\u8BA4\u6536\u5E97", "")));
    } else if (id === "store") {
      sheet("\u7269\u4EF6\u518C \xB7 " + val(s.cash), furniture.filter(([k]) => s.shop ? k !== "bench" : k === "bench").map(([k, name, cost, desc]) => {
        const owned = bought(k);
        return "<h3>" + name + "\u3000" + (owned ? "\u5DF2\u8D2D" : cost + " \u6587") + "</h3><small>" + desc + "</small>" + row(owned ? k === "lamp" || k === "flower" ? ["\u4E34\u6C34\u5E2D", "\u5ECA\u4E0B\u5E2D", "\u6536\u8D77"].map((word, i) => btn("set:" + k + ":" + (i === 2 ? -1 : i), word, s[k] === (i === 2 ? -1 : i) ? "" : "minor")).join("") : "" : btn("see:" + k, "\u9884\u89C8" + name, ""));
      }).join("") + row(btn("back", "\u8FD4\u56DE", "minor")));
    } else if (id === "plan") {
      const next = s.phase === "closed", list2 = lineup(next ? { ...s, today: [] } : s), info = list2.map((n, i) => people[n] + " \xB7 " + teas[n === 2 ? s.special : 0] + (wants(s, n, i, next) ? " \uFF0B \u60F3\u914D\u7CD5" : ""));
      const opts = (s.stage === 2 ? [0, 1, 2] : s.q).filter((n) => s.met[n]);
      if (s.stage === 2) {
        sheet(next ? "\u660E\u65E5\u7559\u5EA7" : "\u4ECA\u65E5\u7559\u5EA7", para("\u7559\u5EA7\u7684\u8857\u574A\u5C06\u7B2C\u4E00\u4E2A\u5165\u5E2D\u3002\u53E6\u4E00\u684C\u7167\u5E38\u8FCE\u5BA2\u3002") + row(btn("reserve:-1", "\u7167\u65E7", s.reserved === -1 ? "" : "minor"), ...opts.map((n) => btn("reserve:" + n, people[n], s.reserved === n ? "" : "minor"))) + para("\u524D\u4E09\u4F4D\u8857\u574A \xB7 " + list2.map((n) => people[n]).join("\u3001")) + row(btn("back", "\u6536\u597D\u8336\u724C", "")));
        return;
      }
      const upstairs = s.shop && s.first ? "<h3>\u697C\u4E0A\u5C0F\u805A</h3>" + row(btn("gather:0", "\u7167\u5E38\u5F00\u95E8", !s.party ? "" : "minor"), btn("gather:1", "\u9996\u4E24\u4F4D\u540C\u684C", s.party ? "" : "minor")) + para("\u4E24\u4F4D\u5BA2\u4EBA\u5404\u70B9\u4E00\u76CF\uFF0C\u5728\u697C\u68AF\u53E3\u4F20\u8336\u3002") : "";
      const flowers = s.poem && !s.painting && !s.paintDue;
      sheet(next ? "\u660E\u65E5\u8336\u724C" : "\u4ECA\u65E5\u8336\u724C", '<div class="note">' + info.join("<br>") + "</div><h3>\u7559\u4E00\u5E2D</h3>" + row(btn("reserve:-1", "\u7167\u65E7", s.reserved === -1 ? "" : "minor"), ...opts.map((n) => btn("reserve:" + n, people[n], s.reserved === n ? "" : "minor"))) + "<small>\u672C\u8F6E\u5DF2\u6765\u8FC7\u7684\u719F\u5BA2\uFF0C\u4E0B\u4E00\u8F6E\u53EF\u7EA6\u3002</small>" + (flowers ? para(s.flower !== 0 ? "\u4E34\u6C34\u5E2D\u7559\u679D\u674F\u82B1\uFF0C\u518D\u8BF7\u6C88\u5148\u751F\u6765\u3002" : !next && !s.flowerNight ? "\u674F\u82B1\u8FD8\u8981\u7559\u4E00\u591C\u3002" : s.reserved === 1 ? "\u6C88\u5148\u751F\u4F1A\u5E26\u7B14\u6765\u3002" : "\u4E0B\u6B21\u7ED9\u6C88\u5148\u751F\u7559\u5EA7\u53EF\u4F5C\u753B\u3002") : "") + upstairs + "<h3>\u62DB\u724C\u8336 \xB7 18 \u6587</h3>" + row(btn("spec:1", "\u6842\u82B1\u70B9\u8336", s.special === 1 ? "" : "minor"), btn("spec:2", "\u6A58\u9999\u8336", s.special === 2 ? "" : "minor", !s.recipe)) + "<h3>\u9884\u5907\u7C73\u7CD5 \xB7 \u552E 6 \u6587 / \u789F</h3>" + row(btn("plan:0", "\u4E0D\u5907", !s.plan ? "" : "minor"), s.lesson ? btn("plan:1", "\u4E00\u789F 4 \u6587", s.plan === 1 ? "" : "minor", s.cash < 4) : "", s.lesson ? btn("plan:3", "\u4E09\u789F 9 \u6587", s.plan === 3 ? "" : "minor", s.cash < 9) : btn("plan:1", "\u514D\u8D39\u8BD5\u84B8\u4E00\u789F", s.plan === 1 ? "" : "minor")) + "<small>" + (s.recipe ? "\u6302\u724C\u624D\u6263\u6599\u94B1\uFF0C\u4F59\u7CD5\u4E0D\u7559\u5230\u6B21\u65E5\u3002" : "\u5356\u51FA\u7B2C\u4E00\u789F\uFF0C\u5B66\u4F1A\u6A58\u9999\u8336\u3002\u6302\u724C\u624D\u5F00\u84B8\u3002") + "</small>" + row(btn("back", "\u6536\u597D\u8336\u724C", "")));
    }
  }
  function walk(id, done) {
    target = id;
    nonce++;
    arrive = done;
    draw();
  }
  function serve(o) {
    if (!s.orders.includes(o)) return;
    const wasFirst = s.first;
    handoff = s.stage === 1 && !!s.waiting;
    treat = o.teaPaid;
    drinker = o.n;
    sipping = o.seat;
    finish(s, o);
    save();
    draw();
    setTimeout(() => {
      if (!s.shop && !s.orders.includes(o)) seating = { kind: "leave", seat: o.seat, id: drinker };
      sipping = -1;
      if (s.party && !s.orders.length) {
        s.party = false;
        save();
      }
      draw();
      if (!wasFirst && s.first) popup("win");
    }, s.shop ? 680 : 1050);
  }
  function press(id) {
    if (id === "seated" && seating) {
      if (seating.kind === "leave" && handoff) {
        handoff = false;
        seating = { kind: "advance", seat: 0, id: s.orders[0].n };
      } else seating = null;
      draw();
      return;
    }
    if (id.startsWith("arrive")) {
      if (id !== "arrive" + nonce || !target) return;
      const f = arrive;
      atDesk = target === "desk";
      target = "";
      arrive = null;
      f?.();
      return;
    }
    if (id.startsWith("settled:")) {
      if (serving(s)) {
        settled(s, Number(id.split(":")[1]));
        tick(s, 0);
        save();
        draw();
      }
      return;
    }
    if (id === "staffDone") {
      if (helper) {
        complete(s, helper.group[0], helper.kind);
        helper = void 0;
        save();
        draw();
      }
      return;
    }
    if (busy() && !serving(s)) return;
    warning = "";
    const o = current(s), [k, v, num] = id.split(":");
    if (k === "stage" && modal === "levels" && /^[1-4]$/.test(v)) {
      location.hash = "stage-" + v;
      location.reload();
      return;
    }
    if (id === "slot" && (modal === "help" || modal === "levels")) {
      location.hash = practice || trial ? "" : "new-run";
      location.reload();
      return;
    }
    if (id === "back") {
      restore();
      return;
    }
    if (["levels", "staff", "help", "notes", "ledger", "restart", "store", "move", "close", "plan"].includes(id)) {
      popup(id);
      return;
    }
    if (k === "duty" && modal === "staff") {
      employ(s, Number(v));
      save();
      restore();
      return;
    }
    if (id === "okrestart") {
      jobs = [];
      active = helper = void 0;
      target = "";
      arrive = null;
      making = false;
      s = initial();
      atDesk = false;
      save();
      restore();
      return;
    }
    if (id === "okmove" && modal === "move" && upgrade(s)) {
      save();
      restore();
      return;
    }
    if (id === "okclose" && modal === "close") {
      closeDay(s);
      save();
      restore();
      return;
    }
    if (k === "see") {
      preview = v;
      draw();
      const [, name, cost, desc] = item(v);
      modal = "preview";
      $("dialog").className = "preview";
      sheet(name, para(desc) + para(s.cash < cost ? "\u8FD8\u5DEE " + val(cost - s.cash) : "\u82B1\u8D39 " + val(cost) + "\uFF0C\u786E\u8BA4\u540E\u4F59 " + val(s.cash - cost)) + row(btn("back", "\u53D6\u6D88", "minor"), btn("buy:" + v, "\u4E70\u4E0B\u5E76\u6446\u653E", "", s.cash < cost)));
      return;
    }
    if (k === "buy" && preview === v && !bought(v)) {
      const [, name, cost] = item(v);
      if (s.cash < cost) return;
      if (v === "bench") {
        if (!buyBench(s)) return;
      } else cash(s, name, -cost);
      if (v === "tray") s.tray = true;
      else if (v !== "bench") {
        s["owns" + v] = true;
        place(s, v, 0);
      }
      if (s.lesson && s.cash < (s.plan === 3 ? 9 : s.plan === 1 ? 4 : 0)) s.plan = 0;
      s.last = "\u5DF2\u6DFB\u7F6E" + name;
      save();
      restore();
      return;
    }
    if (k === "set") {
      place(s, v, Number(num));
      save();
      draw();
      popup("store");
      return;
    }
    if (k === "gather" && modal === "plan" && s.shop && s.first) {
      s.party = v === "1";
      save();
      draw();
      popup("plan");
      return;
    }
    if (["reserve", "spec", "plan"].includes(k) && v != null) {
      s[k === "reserve" ? "reserved" : k === "spec" ? "special" : "plan"] = Number(v);
      save();
      draw();
      popup("plan");
      return;
    }
    if (modal) return;
    if (serving(s)) {
      if (id === "benchNow" && s.stage === 1 && !s.bench && s.cash >= 12) {
        cash(s, "\u6728\u957F\u51F3", -12);
        s.bench = true;
        tick(s, 0);
      } else if (id === "stop") {
        s.stopping = !s.stopping;
        tick(s, 0);
      } else if (id === "clearJobs") jobs = [];
      else if (id === "waiting") warning = "\u7A7A\u51FA\u5EA7\u4F4D\u540E\uFF0C\u5019\u5EA7\u5BA2\u4EBA\u4F1A\u81EA\u52A8\u5165\u5E2D\u3002";
      else if (id === "desk" && !available(2).length) {
        warning = "\u5148\u542C\u5BA2\u4EBA\u70B9\u8336\uFF0C\u518D\u5230\u7089\u8FB9\u5907\u8336\u3002";
      } else if (id === "desk" || k === "batch") {
        schedule(id === "desk" ? 2 : Number(v));
        return;
      } else if (id.startsWith("seat")) {
        const g = list().find((x) => x.seat === Number(id.slice(4)));
        if (g && !reserved(g) && stages.indexOf(g.phase) > 0) {
          schedule(stages.indexOf(g.phase), g);
          return;
        }
      }
      save();
      draw();
      return;
    }
    if (id === "desk" && !s.shop && s.phase === "pack") id = "pack";
    if (id === "door") id = s.phase === "sign" ? "sign" : s.phase === "pack" ? "pack" : "";
    if (id === "pack" && s.phase === "pack") {
      walk("desk", () => {
        s.phase = "sign";
        s.last = "\u6C34\u5F00\u4E86\uFF0C\u6302\u4E0A\u8336\u724C\u8FCE\u5BA2\u5427\u3002";
        save();
        draw();
      });
      return;
    } else if (id === "sign" && s.phase === "sign") {
      if (!s.shop) {
        walk("door", () => {
          if (s.stage <= 2) {
            startService();
            return;
          }
          s.last = "";
          open(s);
          entry();
          save();
          draw();
        });
        return;
      }
      s.last = "";
      open(s);
    } else if (id === "invite") {
      if (!s.orders.length) s.party = false;
      s.justOpened = false;
      invite(s);
      entry();
    } else if (id === "sleep") {
      sleep(s);
      atDesk = false;
    } else if (id === "waiting" || id === "seat1" && s.waiting && s.stage === 1 || id === "seat2" && s.waiting) {
      warning = "\u8BF7\u5148\u7ED9" + people[o.n] + "\u5949\u8336\uFF0C\u7A7A\u5EA7\u540E\u81EA\u52A8\u8FCE\u5BA2\u3002";
      draw();
      return;
    } else if (id.startsWith("seat")) {
      const other = s.orders.find((x) => x.seat === Number(id.slice(-1)));
      if (!other) {
        warning = "\u8FD9\u91CC\u6682\u65F6\u6CA1\u6709\u5BA2\u5355\u3002";
        draw();
        return;
      }
      if (other !== o && o && held(o) && !held(other) && !s.tray) {
        warning = "\u5148\u628A\u8336\u9001\u5230" + seatName(o.seat);
        draw();
        return;
      }
      s.selected = other.seat;
      s.last = "";
      if (!other.taken || held(other)) {
        walk(id, () => {
          if (held(other)) serve(other);
          else {
            other.taken = true;
            save();
            draw();
          }
        });
        return;
      }
    } else if (id === "desk" && o && o.taken && !held(o)) {
      if (!s.tray && s.orders.some(held)) {
        warning = "\u624B\u4E0A\u8FD8\u6709\u4E00\u76CF\uFF0C\u8BF7\u5148\u9001\u8FBE\u3002";
        draw();
        return;
      }
      const brew = () => {
        making = true;
        if (o.teaPaid) o.picked = true;
        else {
          o.progress++;
          if (!o.tea || o.progress >= 3) o.ready = true;
        }
        save();
        draw();
        setTimeout(() => {
          making = false;
          draw();
        }, held(o) ? 720 : 165);
      };
      if (atDesk && o.progress > 0 && !o.teaPaid) brew();
      else walk("desk", brew);
      return;
    } else {
      warning = o ? hint(o) : "\u8BF7\u6309\u91D1\u8272\u63D0\u793A\u64CD\u4F5C";
      draw();
      return;
    }
    save();
    draw();
  }
  document.addEventListener("click", (e) => {
    if (modal && !$("dialog").contains(e.target)) return;
    const el = e.target.closest("button[data-id]");
    if (el && !el.disabled) press(el.dataset.id);
  });
  document.addEventListener("pointerdown", (e) => {
    if (e.target.tagName === "CANVAS") atDesk = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key.startsWith("Arrow") || ["a", "w", "s", "d"].includes(e.key)) atDesk = false;
    if (e.key === "Escape" && modal) restore();
  });
  boot(press).then((f) => {
    scene = f;
    draw();
    window.finishTea();
  }).catch((e) => {
    window.teaError(e.message);
    $("status").textContent = "\u70B9\u706F\u5931\u8D25 \xB7 " + e.message;
  });
})();
