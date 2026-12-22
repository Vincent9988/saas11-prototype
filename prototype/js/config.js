/* =========================================================
   无人机检测与风险分析 SaaS 平台 · 原型配置
   依据：《平台端一期需求文档 V1.6》（企业端、保险端为二期文档）
   页面与数据见 prototype-plan.md
   ========================================================= */
window.PROTO_CONFIG = {

  recordPattern: "(EP-20261201-0001)",

  product: {
    name: "无人机检测与风险分析多租户 SaaS 平台",
    shortName: "紫深智测",
    logoIcon: "shield",
    en: "UAS RISK ANALYSIS PLATFORM",
    version: "v1.1",
    date: "2026-12-08",
    basis: "《平台端一期需求文档 V1.6》",
    canvas: "PC Web 1440px · 三端浏览器演示",
    description: "一期只建设平台端：销售建档与登记需求、运营受理与复核、技术负责人上传与审核报告、线下交付登记；企业业务与保险业务分库管理。企业端、保险端按二期文档演示。"
  },

  ends: {
    admin: {
      name: "平台端", theme: "purple", layout: "admin", tenant: "杭州紫深智测技术有限公司",
      user: "林岚", role: "运营", users: "运营、销售、技术负责人、平台管理员、企业审计员、保险审计员", home: "PL-01",
      searchPlaceholder: "搜索项目号 / 报告编号 / 客户", noticeCount: 5
    },
    enterprise: {
      name: "企业端", theme: "blue", layout: "admin", tenant: "浙江云翼航空科技有限公司",
      user: "陈立", role: "企业管理员", users: "企业管理员、企业成员", home: "EN-01",
      searchPlaceholder: "搜索项目号 / 机型", noticeCount: 2
    },
    insurance: {
      name: "保险端", theme: "orange", layout: "admin", tenant: "太平科技保险股份有限公司",
      user: "周敏", role: "保险管理员", users: "保险管理员、保险成员", home: "IN-01",
      searchPlaceholder: "搜索需求编号 / 项目号 / 被保企业", noticeCount: 3
    },
    public: {
      name: "公共页面", theme: "indigo", layout: "none", users: "所有用户", home: "CM-01"
    }
  },

  pages: [
    { id: "CM-01", end: "public", name: "平台端登录", file: "cm-01-platform-login.html", p: "P0", desc: "企业邮箱 + 密码 + 二次验证；平台内部人员登录" },
    { id: "CM-02", end: "public", name: "企业端 / 保险端登录", file: "cm-02-tenant-login.html", p: "P0", desc: "USCC + 账号 + 密码 + 短信验证；区分企业 / 保险入口" },
    { id: "CM-03", end: "public", name: "注册", file: "cm-03-register.html", p: "P0", desc: "企业 / 保险机构注册，提交后待平台审核" },
    { id: "CM-04", end: "public", name: "账号激活", file: "cm-04-activate.html", p: "P0", desc: "企业联系人通过激活链接或短信验证码设置密码，激活企业端账号" },
    { id: "CM-05", end: "public", name: "报告验真", file: "cm-05-verify.html", p: "P1", desc: "输入报告编号与校验码，查询报告基本信息和有效状态" },

    { id: "PL-01", end: "admin", name: "工作台", file: "p-01-dashboard.html", p: "P0", desc: "按角色显示待办、统计与预警；待办标注企业 / 保险业务线" },
    { id: "PL-02", end: "admin", name: "客户管理", file: "p-02-customers.html", p: "P0", menu: "PL-02", desc: "企业客户与保险机构两套档案：列表、新建、详情、负责销售调整与停用" },
    { id: "PL-43", end: "admin", name: "需求列表", file: "p-25-requests.html", p: "P0", desc: "企业需求列表：状态、已建项目数、下次跟进日与登记入口" },
    { id: "PL-44", end: "admin", name: "新建需求", file: "p-26-request-new.html", p: "P0", parent: "PL-43", desc: "选择企业客户，填写意向服务（含待定）、多机型、用途与来源渠道" },
    { id: "PL-51", end: "admin", name: "需求详情", file: "p-51-request-detail.html", p: "P0", parent: "PL-43", desc: "企业需求信息、关联项目、联系记录、进展汇总与操作日志" },
    { id: "PL-45", end: "admin", name: "新建项目", file: "p-27-project-new.html", p: "P0", parent: "PL-04", desc: "基本信息 → 单机 → 资料清单 → 提交；提交后为待受理" },
    { id: "PL-04", end: "admin", name: "企业项目列表", file: "p-04-projects.html", p: "P0", desc: "按服务、状态、企业、负责销售、是否逾期筛选企业项目" },
    { id: "PL-05", end: "admin", name: "项目详情", file: "p-05-project-detail.html", p: "P0", parent: "PL-04", desc: "基本信息、单机、资料复核、补充待办、送样、联系记录、工作项、动态、工作量、报告与日志" },
    { id: "PL-46", end: "admin", name: "新建需求", file: "p-28-insurance-request-new.html", p: "P0", parent: "PL-08", desc: "保险机构、被保企业、需求说明、运行信息与授权书上传" },
    { id: "PL-08", end: "admin", name: "保险项目", file: "p-08-insurance-projects.html", p: "P0", desc: "保险需求列表与⑤项目列表；授权核对入口" },
    { id: "PL-47", end: "admin", name: "新建项目", file: "p-29-insurance-new.html", p: "P0", parent: "PL-08", desc: "被保企业与运行信息 → 多机型配置 → 资料与授权 → 提交，服务固定⑤" },
    { id: "PL-09", end: "admin", name: "项目详情", file: "p-09-insurance-detail.html", p: "P0", parent: "PL-08", desc: "项目概况、单机清单、授权书、联系记录、资料、进展、报告与操作日志" },
    { id: "PL-52", end: "admin", name: "需求详情", file: "p-52-insurance-request-detail.html", p: "P0", parent: "PL-08", desc: "保险需求信息、授权书、关联项目、资料、联系记录、进展汇总与操作日志" },
    { id: "PL-11", end: "admin", name: "机型管理", file: "p-11-aircraft.html", p: "P0", desc: "企业 / 保险两个页签；机型、配置版本、单机与关联项目" },
    { id: "PL-20", end: "admin", name: "报告中心", file: "p-20-reports.html", p: "P0", desc: "企业 / 保险两个页签；上传、审核、确认交付、交付登记与换版" },
    { id: "PL-03", end: "admin", name: "系统设置", file: "p-03-settings.html", p: "P1", desc: "服务目录（含工作项模板）、通知设置" },
    { id: "PL-24", end: "admin", name: "账号与审计", file: "p-24-accounts.html", p: "P1", desc: "内部账号与预置角色；系统审计日志与两条业务线审计日志" },
    { id: "PL-50", end: "admin", name: "动态审核", file: "p-32-post-audit.html", p: "P0", desc: "运营审核待发布的工作动态；通过、退回、免审设置" },
    { id: "PL-48", end: "admin", name: "消息中心", file: "p-30-messages.html", p: "P1", desc: "待办、提醒与系统消息；按类型、业务线、已读状态筛选" },
    { id: "PL-49", end: "admin", name: "个人中心", file: "p-31-profile.html", p: "P1", desc: "基本信息、修改密码、二次验证与通知偏好" },

    { id: "EN-01", end: "enterprise", name: "工作台", file: "e-01-dashboard.html", p: "P0", desc: "平台对接中、进行中、待补资料、待确认、本月已完成报告与待办" },
    { id: "EN-02", end: "enterprise", name: "机型管理", file: "e-02-aircraft.html", p: "P0", desc: "机型、配置版本、单机清单与资料附件" },
    { id: "EN-04", end: "enterprise", name: "新建项目", file: "e-04-create.html", p: "P0", desc: "三步填写意向服务、项目与机型、需求与附件；提交后由负责销售对接" },
    { id: "EN-08", end: "enterprise", name: "项目列表", file: "e-08-projects.html", p: "P0", desc: "项目编号、名称、意向服务、机型数、子项数、状态与提交方式" },
    { id: "EN-09", end: "enterprise", name: "项目详情", file: "e-09-project-detail.html", p: "P0", desc: "概况、子项进度、补充资料请求与本项目报告" },
    { id: "EN-10", end: "enterprise", name: "报告中心", file: "e-10-reports.html", p: "P0", desc: "仅显示已完成报告；预览、下载 PDF、导出 Excel / JSON" },
    { id: "EN-14", end: "enterprise", name: "企业设置", file: "e-14-settings.html", p: "P1", desc: "企业资料（含复用许可）、子账号与权限" },

    { id: "IN-01", end: "insurance", name: "工作台", file: "i-01-dashboard.html", p: "P0", desc: "评估统计、待补充资料、重新送样、API 到期提醒" },
    { id: "IN-02", end: "insurance", name: "新建评估", file: "i-02-create.html", p: "P0", desc: "三步向导：被保企业 → 机型 → 授权承诺 → 提交" },
    { id: "IN-03", end: "insurance", name: "评估列表", file: "i-03-assessments.html", p: "P0", desc: "评估进度、齐备度、报告状态" },
    { id: "IN-04", end: "insurance", name: "评估详情 · 进度", file: "i-04-assessment-detail.html", p: "P0", desc: "进度总览＋进度 / 工作动态 / 工作量 / 新建信息 / 联系记录 / 评估资料 / 补充资料请求 / 结果与报告" },
    { id: "IN-05", end: "insurance", name: "评估详情 · 结果与报告", file: "i-04-assessment-detail.html?state=tab=result", p: "P0", alias: true, desc: "指标卡、报告版本与下载、声明" },
    { id: "IN-09", end: "insurance", name: "评估详情 · 评估资料", file: "i-04-assessment-detail.html?state=tab=materials", p: "P0", alias: true, desc: "已录入资料、复核状态与退回原因；补充资料与异议" },
    { id: "IN-06", end: "insurance", name: "API 管理", file: "i-06-api.html", p: "P0", desc: "授权申请、我的授权、调用记录、接口文档" },
    { id: "IN-07", end: "insurance", name: "机构设置", file: "i-07-settings.html", p: "P1", desc: "机构资料、成员与可见评估范围" },
    { id: "IN-08", end: "insurance", name: "报告中心", file: "i-08-reports.html", p: "P1", desc: "本机构已签发⑤报告、筛选、预览下载" }
  ],

  menus: {
    admin: [
      { page: "PL-01", icon: "dashboard", label: "工作台" },
      { group: "客户管理" },
      { page: "PL-02", icon: "building", label: "企业客户 · 客户列表", query: "state=tab=cust-ent" },
      { page: "PL-02", icon: "plus", label: "企业客户 · 新建客户", query: "state=tab=cust-ent-new", sub: true },
      { page: "PL-02", icon: "file", label: "企业客户 · 客户详情", query: "state=tab=cust-ent-detail", sub: true },
      { page: "PL-02", icon: "shield", label: "保险机构 · 客户列表", query: "state=tab=cust-ins" },
      { page: "PL-02", icon: "plus", label: "保险机构 · 新建客户", query: "state=tab=cust-ins-new", sub: true },
      { page: "PL-02", icon: "file", label: "保险机构 · 客户详情", query: "state=tab=cust-ins-detail", sub: true },
      { group: "项目管理" },
      { page: "PL-44", icon: "plus", label: "企业项目 · 新建需求" },
      { page: "PL-43", icon: "list", label: "企业项目 · 需求列表", query: "state=tab=requests" },
      { page: "PL-51", icon: "file", label: "企业项目 · 需求详情", sub: true },
      { page: "PL-45", icon: "plus", label: "企业项目 · 新建项目", sub: true },
      { page: "PL-04", icon: "folder", label: "企业项目 · 项目列表", badge: 3 },
      { page: "PL-05", icon: "file", label: "企业项目 · 项目详情", sub: true },
      { page: "PL-46", icon: "plus", label: "保险项目 · 新建需求" },
      { page: "PL-08", icon: "scroll", label: "保险项目 · 需求列表", query: "state=tab=requests" },
      { page: "PL-52", icon: "file", label: "保险项目 · 需求详情", sub: true },
      { page: "PL-47", icon: "plus", label: "保险项目 · 新建项目", sub: true },
      { page: "PL-08", icon: "folder", label: "保险项目 · 项目列表", query: "state=tab=orders" },
      { page: "PL-09", icon: "file", label: "保险项目 · 项目详情", sub: true },
      { group: "数据资产" },
      { page: "PL-11", icon: "cpu", label: "机型管理" },
      { group: "报告中心" },
      { page: "PL-20", icon: "file", label: "报告管理", badge: 3 },
      { page: "PL-50", icon: "check-square", label: "动态审核", badge: 2 },
      { group: "系统设置" },
      { page: "PL-03", icon: "settings", label: "服务目录", query: "state=tab=services" },
      { page: "PL-03", icon: "bell", label: "通知设置", query: "state=tab=notices" },
      { page: "PL-24", icon: "users", label: "账号与角色", query: "state=tab=accounts" },
      { page: "PL-24", icon: "scroll", label: "审计日志", query: "state=tab=audit-sys" },
      { group: "个人" },
      { page: "PL-48", icon: "bell", label: "消息中心", badge: 5 },
      { page: "PL-49", icon: "user", label: "个人中心" }
    ],
    enterprise: [
      { page: "EN-01", icon: "dashboard", label: "工作台" },
      { group: "项目管理" },
      { page: "EN-04", icon: "plus", label: "新建项目" },
      { page: "EN-08", icon: "folder", label: "项目列表", badge: 2 },
      { page: "EN-09", icon: "file", label: "项目详情" },
      { group: "报告与机型" },
      { page: "EN-02", icon: "cpu", label: "机型管理" },
      { page: "EN-10", icon: "file", label: "报告中心" },
      { group: "企业设置" },
      { page: "EN-14", icon: "building", label: "企业资料", query: "state=tab=profile" },
      { page: "EN-14", icon: "users", label: "子账号管理", query: "state=tab=members" }
    ],
    insurance: [
      { page: "IN-01", icon: "dashboard", label: "工作台" },
      { group: "风险评估" },
      { page: "IN-02", icon: "plus", label: "新建评估" },
      { page: "IN-03", icon: "folder", label: "评估列表", badge: 2 },
      { page: "IN-04", icon: "file", label: "评估详情" },
      { group: "报告与接口" },
      { page: "IN-08", icon: "file", label: "报告中心" },
      { page: "IN-06", icon: "code", label: "API 管理" },
      { group: "设置" },
      { page: "IN-07", icon: "building", label: "机构资料", query: "state=tab=profile" },
      { page: "IN-07", icon: "users", label: "子账号管理", query: "state=tab=members" }
    ]
  },

  /* 平台端侧栏菜单树：由本文件末尾的增强脚本渲染，严格对齐需求文档第 10 章。
     客户管理 / 项目管理 的二级菜单（企业客户、保险机构、企业项目、保险项目）可展开收起；
     动态审核、消息中心、个人中心 不在侧栏，分别由工作台与顶栏进入。 */
  platformMenuTree: [
    { type: "page", page: "PL-01", icon: "dashboard", label: "工作台" },
    { type: "group", label: "客户管理" },
    { type: "folder", label: "企业客户", icon: "building", children: [
      { page: "PL-02", query: "state=tab=cust-ent-new", label: "新建客户" },
      { page: "PL-02", query: "state=tab=cust-ent", label: "客户列表" },
      { page: "PL-02", query: "state=tab=cust-ent-detail", label: "客户详情" }
    ]},
    { type: "folder", label: "保险机构", icon: "shield", children: [
      { page: "PL-02", query: "state=tab=cust-ins-new", label: "新建客户" },
      { page: "PL-02", query: "state=tab=cust-ins", label: "客户列表" },
      { page: "PL-02", query: "state=tab=cust-ins-detail", label: "客户详情" }
    ]},
    { type: "group", label: "项目管理" },
    { type: "folder", label: "企业项目", icon: "folder", children: [
      { page: "PL-44", label: "新建需求" },
      { page: "PL-43", query: "state=tab=requests", label: "需求列表" },
      { page: "PL-51", label: "需求详情" },
      { page: "PL-45", label: "新建项目" },
      { page: "PL-04", label: "项目列表", badge: 3 },
      { page: "PL-05", label: "项目详情" }
    ]},
    { type: "folder", label: "保险项目", icon: "scroll", children: [
      { page: "PL-46", label: "新建需求" },
      { page: "PL-08", query: "state=tab=requests", label: "需求列表" },
      { page: "PL-52", label: "需求详情" },
      { page: "PL-47", label: "新建项目" },
      { page: "PL-08", query: "state=tab=orders", label: "项目列表" },
      { page: "PL-09", label: "项目详情" }
    ]},
    { type: "group", label: "数据资产" },
    { type: "page", page: "PL-11", icon: "cpu", label: "机型管理" },
    { type: "group", label: "报告中心" },
    { type: "page", page: "PL-20", icon: "file", label: "报告管理", badge: 3 },
    { type: "folder", label: "系统设置", icon: "settings", children: [
      { page: "PL-03", query: "state=tab=services", label: "服务目录" },
      { page: "PL-03", query: "state=tab=notices", label: "通知设置" },
      { page: "PL-24", query: "state=tab=accounts", label: "账号与角色" },
      { page: "PL-24", query: "state=tab=audit-sys", label: "审计日志" }
    ]}
  ],

  flows: [
    { title: "企业项目：从需求到交付（一期主流程）", steps: [
      ["PL-02", "销售 / 运营建企业客户"],
      ["PL-44", "登记企业需求"],
      ["PL-45", "按机型配置建项目"],
      ["PL-05", "运营受理、资料复核"],
      ["PL-20", "上传报告并审核"],
      ["PL-20", "确认交付、登记交付"]
    ]},
    { title: "保险项目：授权核对后建⑤项目", steps: [
      ["PL-02", "建保险机构档案"],
      ["PL-46", "新建保险需求并上传授权书"],
      ["PL-08", "运营核对授权书", "state=tab=requests"],
      ["PL-52", "需求详情：查看需求与关联项目"],
      ["PL-47", "按配置生成⑤项目"],
      ["PL-09", "项目详情跟踪进展"],
      ["PL-20", "报告与交付"]
    ]},
    { title: "直接建项目（自动补需求记录）", steps: [
      ["PL-45", "销售 / 运营直接建项目"],
      ["PL-05", "项目详情补录资料与单机"],
      ["PL-20", "报告中心上传与审核"]
    ]},
    { title: "报告上传、审核与线下交付", steps: [
      ["PL-05", "项目详情进入报告"],
      ["PL-20", "技术负责人上传 PDF 与工作量"],
      ["PL-20", "另一名技术负责人审核"],
      ["PL-20", "运营确认交付条件"],
      ["PL-20", "线下交付并登记回执"]
    ]},
    { title: "项目进展记录（客户可见内容）", steps: [
      ["PL-05", "技术负责人更新工作项与工作量"],
      ["PL-05", "发布工作动态"],
      ["PL-50", "运营审核动态"],
      ["PL-05", "客户视角预览"]
    ]}
  ],

  legend: [
    ["orange", "待受理 / 待审核 / 待补充"],
    ["blue", "已受理 / 履约中 / 资料复核"],
    ["purple", "报告审核中 / 待确认交付"],
    ["green", "已完成 / 已交付 / 客户可见"],
    ["red", "已退回 / 逾期 / 授权退回"],
    ["gray", "草稿 / 已暂停 / 已关闭 / 已换版"]
  ]
};

/* =========================================================
   平台端菜单增强（不修改 app.js）
   - 用 menus.adminTree 重建侧栏：二级菜单可展开 / 收起
   - 动态审核从侧栏移除（仅工作台进入）
   - 消息中心、个人中心、退出移入顶栏
   ========================================================= */
(function () {
  "use strict";
  if (typeof document === "undefined") return;

  function pageId() { return document.body.getAttribute("data-page") || ""; }

  function currentTab() {
    var m = /[?&]state=([^&#]*)/.exec(location.search);
    var raw = m ? decodeURIComponent(m[1]) : (document.body.getAttribute("data-default-state") || "");
    var t = /(?:^|[;&])tab=([^;&]+)/.exec(raw);
    return t ? t[1] : "";
  }

  function isActive(item, id, tab) {
    if (item.page !== id) return false;
    var t = /(?:^|&)state=tab=([^&]+)/.exec(item.query || "");
    return t ? t[1] === tab : true;
  }

  function linkHtml(item, id, tab, cls) {
    var href = window.Proto.href(item.page, item.query);
    return '<a href="' + href + '" class="' + (cls || "") + (isActive(item, id, tab) ? " active" : "") + '">' +
      (item.icon ? window.Proto.icon(item.icon) : "") +
      "<span>" + window.Proto.esc(item.label) + "</span>" +
      (item.badge ? '<span class="badge">' + item.badge + "</span>" : "") + "</a>";
  }

  function enhanceTopbar() {
    var bar = document.querySelector(".topbar");
    if (!bar || !window.Proto) return;
    var bell = bar.querySelector(".icon-btn");
    if (bell && window.Proto.byId("PL-48")) {
      bell.outerHTML = '<a class="icon-btn" href="' + window.Proto.href("PL-48") + '" title="消息中心">' +
        window.Proto.icon("bell") + '<span class="dot">5</span></a>';
    }
    var user = bar.querySelector(".user-box");
    if (user && window.Proto.byId("PL-49")) {
      user.title = "个人中心";
      user.addEventListener("click", function () { location.href = window.Proto.href("PL-49"); });
    }
    if (!bar.querySelector("[data-logout]")) {
      var out = document.createElement("a");
      out.className = "btn btn-sm logout-btn";
      out.href = "#";
      out.setAttribute("data-logout", "");
      out.innerHTML = window.Proto.icon("logout") + "<span>退出</span>";
      out.addEventListener("click", function (e) {
        e.preventDefault();
        if (window.Proto.toast) window.Proto.toast("已退出登录（示意）");
      });
      bar.appendChild(out);
    }
  }

  function build() {
    if (!/^PL-/.test(pageId())) return;
    if (!window.Proto || !window.Proto.config) return;
    var menu = document.querySelector(".sider .menu");
    var tree = window.Proto.config.platformMenuTree;
    if (!menu || !tree) return;
    if (menu.hasAttribute("data-platform-menu")) return;

    var id = pageId(), tab = currentTab();

    var html = tree.map(function (node) {
      if (node.type === "group") return '<li class="menu-group">' + window.Proto.esc(node.label) + "</li>";
      if (node.type === "page") return "<li>" + linkHtml(node, id, tab, node.sub ? "sub" : "") + "</li>";
      var active = node.children.some(function (c) { return isActive(c, id, tab); });
      return '<li class="menu-fold' + (active ? " has-active" : " collapsed") + '">' +
        '<button type="button" class="menu-fold-head">' +
        (node.icon ? window.Proto.icon(node.icon) : "") +
        '<span>' + window.Proto.esc(node.label) + "</span>" +
        '<i class="chev">' + window.Proto.icon("chevron-right") + "</i></button>" +
        '<ul class="menu-sub">' + node.children.map(function (c) {
          return "<li>" + linkHtml(c, id, tab, "sub") + "</li>";
        }).join("") + "</ul></li>";
    }).join("");

    menu.innerHTML = html;
    menu.setAttribute("data-platform-menu", "");
    menu.querySelectorAll(".menu-fold-head").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var li = btn.parentNode;
        var opening = li.classList.contains("collapsed");
        if (opening) {
          menu.querySelectorAll(".menu-fold").forEach(function (other) {
            if (other !== li) other.classList.add("collapsed");
          });
        }
        li.classList.toggle("collapsed");
      });
    });
    enhanceTopbar();
  }

  function schedule() { setTimeout(build, 0); }

  /* app.js 的三端切换会重建侧栏（走 menus.admin 旧结构）。
     用 MutationObserver 在布局重建的同一轮任务里立即增强，
     避免浏览器先绘制旧菜单造成“跳一下”；marker 防止重复执行。 */
  function needsBuild() {
    var menu = document.querySelector(".sider .menu");
    return /^PL-/.test(pageId()) && menu && !menu.hasAttribute("data-platform-menu");
  }

  function watch() {
    if (!window.MutationObserver) { schedule(); return; }
    new MutationObserver(function () { if (needsBuild()) build(); })
      .observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { watch(); schedule(); });
  } else {
    watch();
    schedule();
  }
})();
