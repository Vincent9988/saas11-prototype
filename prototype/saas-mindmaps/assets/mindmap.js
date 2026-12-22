(function () {
  "use strict";

  var MAPS = {
    "mm-1": {
      root: { title: "三端 SaaS 商业模式", sub: "紫深智测 · 无人机检测与风险分析" },
      branches: [
        {
          id: "platform", side: "right", title: "平台端", tag: "交付运营中台", color: "--c-platform",
          items: [
            "角色：销售 / 运营 / 技术负责人 / 管理员",
            "链路：客户建档 → 需求受理 → 项目履约 → 报告交付",
            "收入：向企业 / 保险收取检测评估服务费",
            "指标：交付周期、逾期率、报告产出量"
          ]
        },
        {
          id: "enterprise", side: "right", title: "企业端", tag: "自助申报 + 看报告", color: "--c-enterprise",
          items: [
            "用户：企业管理员 / 企业成员",
            "价值：自助申报、机型档案、进度可视、报告下载",
            "付费：SaaS 订阅 + 配额（项目数 / 机型数）",
            "边界：仅见本企业数据，多租户隔离"
          ]
        },
        {
          id: "insurance", side: "right", title: "保险端", tag: "核保风控 + API", color: "--c-insurance",
          items: [
            "用户：保险管理员 / 保险成员",
            "价值：被保企业风险评估、进度跟踪、API 核保",
            "付费：评估次数 / API 调用 / 年度框架",
            "边界：保险机构提交需求，被保企业不建档"
          ]
        },
        {
          id: "relation", side: "right", title: "三端关系", tag: "业务流转", color: "--c-relation",
          items: [
            "企业线：企业端提交 → 平台受理交付 → 报告回企业端",
            "保险线：保险端发起 → 平台受理需求 → 建⑤项目 → 报告回传",
            "平台 = 交付与数据中枢；两端 = 入口与消费端",
            "数据资产（机型 / 报告 / 评估）沉淀在平台侧"
          ]
        },
        {
          id: "revenue", side: "left", title: "收入来源", tag: "向谁收钱", color: "--c-revenue",
          items: [
            "检测 / 评估服务费（主收入，按项目计）",
            "SaaS 订阅 + 席位费（按年 / 按租户）",
            "API 调用费 / 年度框架（保险端）",
            "报告验真 / 增值数据服务"
          ]
        },
        {
          id: "cost", side: "left", title: "成本结构", tag: "钱花在哪", color: "--c-cost",
          items: [
            "技术审核人力（报告上传、审核、换版）",
            "运营交付与客户跟进",
            "研发与多租户数据存储"
          ]
        },
        {
          id: "growth", side: "left", title: "增长飞轮", tag: "怎么变大", color: "--c-growth",
          items: [
            "企业端自助申报 → 降低获客与录入成本",
            "保险端渠道 / API → 批量导流评估需求",
            "数据资产反哺 → 定价、风控模型、行业报告"
          ]
        },
        {
          id: "decision", side: "left", title: "待领导拍板", tag: "三个关键问题", color: "--c-decision",
          items: [
            "谁付费：企业 / 保险 / 双方分摊",
            "怎么收费：纯订阅 / 按量 / 混合计费",
            "保险端为何来：核保效率 / 风控数据"
          ]
        }
      ]
    },

    "mm-2": {
      root: { title: "统一对象模型", sub: "五个对象 · 业务线只是属性" },
      branches: [
        {
          id: "customer", side: "right", title: "客户 Customer", tag: "1 个付费主体", color: "--c-customer",
          items: [
            "两类：企业客户 / 保险机构",
            "字段：名称、USCC、负责销售、联系人",
            "1 客户 → N 需求、N 订阅",
            "被保企业是项目属性，不单独建档"
          ]
        },
        {
          id: "request", side: "right", title: "需求 Request", tag: "意向 / 线索", color: "--c-request",
          items: [
            "客户意向，尚未立项",
            "字段：来源、意向服务、机型数、优先级",
            "1 需求 → N 项目（可分批次）",
            "企业端提交的“项目”统一落为需求"
          ]
        },
        {
          id: "project", side: "right", title: "项目 Project", tag: "履约 / 订单", color: "--c-project",
          items: [
            "平台受理后产生，承载交付",
            "字段：业务线、服务①-⑤、状态、交付日",
            "1 项目 → N 报告（换版）",
            "保险端对外叫“评估”，系统内同一对象"
          ]
        },
        {
          id: "report", side: "right", title: "报告 Report", tag: "交付物", color: "--c-report",
          items: [
            "PDF + 结构化数据，版本化",
            "字段：报告编号、版本、审核、交付状态",
            "对外验真：报告编号 + 校验码",
            "交付后回流企业端 / 保险端"
          ]
        },
        {
          id: "subscription", side: "left", title: "订阅 Subscription", tag: "商业层", color: "--c-subscription",
          items: [
            "套餐、配额、周期、到期提醒",
            "配额：项目数 / 机型数 / API 调用",
            "1 客户 → N 订阅（增购 / 续费）",
            "驱动用量账单与续费"
          ]
        },
        {
          id: "chain", side: "left", title: "对象关系链", tag: "主链路 + 闭环", color: "--c-chain",
          items: [
            "客户 → 需求 → 项目 → 报告（主链路）",
            "客户 → 订阅 → 配额校验（商业链路）",
            "报告 → 验真 / 续费 → 新需求（闭环）"
          ]
        },
        {
          id: "bizline", side: "left", title: "业务线属性", tag: "企业线 / 保险线", color: "--c-bizline",
          items: [
            "业务线是属性，不是两套系统",
            "企业线：自助申报、按项目 / 机型计费",
            "保险线：被保企业、固定⑤、API",
            "规则差异用字段与开关，不做平行菜单"
          ]
        },
        {
          id: "naming", side: "left", title: "命名统一", tag: "同一对象同一叫法", color: "--c-naming",
          items: [
            "企业端“新建项目” → 统一叫“需求”",
            "保险端“评估” = 平台“保险项目” → 统一“项目”",
            "对外话术可保留，系统内同一套状态"
          ]
        },
        {
          id: "trim", side: "left", title: "菜单与页面减法", tag: "41 页 → 约 18 页", color: "--c-trim",
          items: [
            "一级菜单：工作台 / 客户 / 需求 / 项目 / 报告 / 订阅",
            "“新建、详情”收进列表页，不再挂菜单",
            "企业线 / 保险线合并为业务线筛选",
            "先做 MVP：一条端到端主线跑通"
          ]
        }
      ]
    }
  };

  var NS = "http://www.w3.org/2000/svg";
  var G = { root: 54, leaf: 46, leafV: 8, branchV: 26, padX: 26, padY: 26 };

  function make(tag, cls) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    return d;
  }

  function setPos(node, x, y) {
    node.style.left = Math.round(x) + "px";
    node.style.top = Math.round(y) + "px";
  }

  function curvePath(x1, y1, x2, y2, side) {
    var dx = Math.max(26, Math.abs(x2 - x1) * 0.5);
    var c1 = side === "right" ? x1 + dx : x1 - dx;
    var c2 = side === "right" ? x2 - dx : x2 + dx;
    return "M " + x1 + " " + y1 + " C " + c1 + " " + y1 + ", " + c2 + " " + y2 + ", " + x2 + " " + y2;
  }

  function fit(canvas) {
    var m = canvas._mm;
    if (!m) return;
    var vp = canvas.parentElement;
    var vw = vp.clientWidth;
    if (!vw) return;
    var scale = Math.min(1, vw / m.w);
    scale = Math.max(scale, 0.55);
    var sw = m.w * scale;
    var sh = m.h * scale;
    canvas.style.width = sw + "px";
    canvas.style.height = sh + "px";
    canvas.style.transform = "scale(" + scale + ")";
    canvas.style.marginLeft = sw < vw ? ((vw - sw) / 2) + "px" : "0px";
    vp.style.height = Math.ceil(sh) + "px";
  }

  function render(canvas, data) {
    canvas.innerHTML = "";
    canvas.style.transform = "none";
    canvas.style.marginLeft = "0px";
    canvas.style.width = "auto";
    canvas.style.height = "auto";

    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "mm-svg");
    canvas.appendChild(svg);

    var root = make("div", "mm-node mm-root");
    root.innerHTML = '<div class="mm-root-title"></div><div class="mm-root-sub"></div>';
    root.firstChild.textContent = data.root.title;
    root.lastChild.textContent = data.root.sub;
    canvas.appendChild(root);

    var groups = data.branches.map(function (b) {
      var bn = make("div", "mm-node mm-branch");
      bn.style.setProperty("--c", "var(" + b.color + ")");
      bn.setAttribute("data-branch", b.id);
      bn.innerHTML = '<div class="mm-branch-title"></div><div class="mm-branch-tag"></div>';
      bn.firstChild.textContent = b.title;
      bn.lastChild.textContent = b.tag;
      canvas.appendChild(bn);

      var leaves = b.items.map(function (text) {
        var ln = make("div", "mm-node mm-leaf");
        ln.style.setProperty("--c", "var(" + b.color + ")");
        ln.setAttribute("data-branch", b.id);
        ln.textContent = text;
        canvas.appendChild(ln);
        return ln;
      });

      return { branch: b, node: bn, leaves: leaves };
    });

    var rootW = root.offsetWidth;
    var rootH = root.offsetHeight;
    var sides = { left: [], right: [] };
    groups.forEach(function (g) { sides[g.branch.side].push(g); });

    function metrics(list) {
      if (!list.length) return { list: [], maxBranchW: 0, maxLeafW: 0, height: 0 };
      var maxBranchW = 0;
      var maxLeafW = 0;
      list.forEach(function (g) {
        maxBranchW = Math.max(maxBranchW, g.node.offsetWidth);
        g.leafTotalH = 0;
        g.leaves.forEach(function (l, i) {
          maxLeafW = Math.max(maxLeafW, l.offsetWidth);
          g.leafTotalH += l.offsetHeight + (i ? G.leafV : 0);
        });
        g.groupH = Math.max(g.node.offsetHeight, g.leafTotalH);
      });
      var h = 0;
      list.forEach(function (g, i) { h += g.groupH + (i ? G.branchV : 0); });
      return { list: list, maxBranchW: maxBranchW, maxLeafW: maxLeafW, height: h };
    }

    var L = metrics(sides.left);
    var R = metrics(sides.right);
    var leftW = L.list.length ? G.root + L.maxBranchW + G.leaf + L.maxLeafW : 0;
    var rightW = R.list.length ? G.root + R.maxBranchW + G.leaf + R.maxLeafW : 0;
    var canvasW = G.padX * 2 + leftW + rootW + rightW;
    var contentH = Math.max(L.height, R.height);
    var canvasH = contentH + G.padY * 2;

    canvas.style.width = canvasW + "px";
    canvas.style.height = canvasH + "px";
    svg.setAttribute("width", canvasW);
    svg.setAttribute("height", canvasH);
    svg.setAttribute("viewBox", "0 0 " + canvasW + " " + canvasH);

    var rootLeft = G.padX + leftW;
    var rootTop = (canvasH - rootH) / 2;
    setPos(root, rootLeft, rootTop);
    var rootEdgeX = { right: rootLeft + rootW, left: rootLeft };
    var rootMidY = rootTop + rootH / 2;

    function addPath(d, color, branchId) {
      var p = document.createElementNS(NS, "path");
      p.setAttribute("d", d);
      p.setAttribute("class", "mm-link");
      p.setAttribute("data-branch", branchId);
      p.style.stroke = "var(" + color + ")";
      svg.appendChild(p);
    }

    function place(side, M) {
      var cursor = G.padY + (canvasH - G.padY * 2 - M.height) / 2;
      M.list.forEach(function (g) {
        var groupTop = cursor;
        var bw = g.node.offsetWidth;
        var bh = g.node.offsetHeight;
        var bTop = groupTop + (g.groupH - bh) / 2;
        var bLeft = side === "right"
          ? rootLeft + rootW + G.root
          : rootLeft - G.root - bw;
        setPos(g.node, bLeft, bTop);

        var bOuterX = side === "right" ? bLeft + bw : bLeft;
        var bMidY = bTop + bh / 2;
        addPath(curvePath(rootEdgeX[side], rootMidY, bOuterX, bMidY, side), g.branch.color, g.branch.id);

        var leafTop = groupTop + (g.groupH - g.leafTotalH) / 2;
        g.leaves.forEach(function (ln) {
          var lw = ln.offsetWidth;
          var lh = ln.offsetHeight;
          var lLeft = side === "right" ? canvasW - G.padX - lw : G.padX;
          setPos(ln, lLeft, leafTop);
          var lInnerX = side === "right" ? lLeft : lLeft + lw;
          addPath(curvePath(bOuterX, bMidY, lInnerX, leafTop + lh / 2, side), g.branch.color, g.branch.id);
          leafTop += lh + G.leafV;
        });

        cursor += g.groupH + G.branchV;
      });
    }
    place("left", L);
    place("right", R);

    canvas._mm = { w: canvasW, h: canvasH };
    fit(canvas);
  }

  function init() {
    var tabs = document.querySelectorAll(".tab");
    var panels = {
      "1": document.getElementById("panel-1"),
      "2": document.getElementById("panel-2")
    };
    var canvases = {
      "1": document.getElementById("mm-1"),
      "2": document.getElementById("mm-2")
    };
    var current = "1";

    function show(id) {
      current = id;
      tabs.forEach(function (t) {
        t.setAttribute("aria-selected", t.getAttribute("data-tab") === id ? "true" : "false");
      });
      Object.keys(panels).forEach(function (k) {
        panels[k].classList.toggle("active", k === id);
      });
      var c = canvases[id];
      if (c && MAPS[c.id]) render(c, MAPS[c.id]);
    }

    tabs.forEach(function (t) {
      t.addEventListener("click", function () { show(t.getAttribute("data-tab")); });
    });

    show("1");

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { show(current); });
    }

    var timer;
    window.addEventListener("resize", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var c = canvases[current];
        if (c && c._mm) fit(c);
      }, 120);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
