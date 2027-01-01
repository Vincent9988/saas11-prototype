/* =========================================================
   无人机检测与风险分析 SaaS 平台 · 原型配置
   依据：《平台端一期需求文档 V1.6》（企业端、保险端为二期文档）
   页面与数据见 prototype-plan.md
   ========================================================= */
window.PROTO_CONFIG = {

  recordPattern: "(EP-20261201-0007)",

  product: {
    name: "无人机检测与风险分析多租户 SaaS 平台",
    shortName: "紫深智测",
    logoIcon: "shield",
    en: "UAS RISK ANALYSIS PLATFORM",
    version: "v1.1",
    date: "2026-12-16",
    basis: "《平台端一期需求文档 V1.6》",
    canvas: "PC Web 1440px · 三端浏览器演示",
    description: "一期只建设平台端：销售建档与登记需求、运营受理与复核、报告上传与审核、线下交付登记；企业业务与保险业务分库管理。企业端、保险端按二期文档演示。"
  },

  ends: {
    admin: {
      name: "平台端", theme: "purple", layout: "admin", tenant: "杭州紫深智测技术有限公司",
      user: "赵启明", role: "超管", users: "销售、技术人员、超管", home: "PL-01",
      search: false, noticeCount: 5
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

    { id: "PL-01", end: "admin", name: "工作台", file: "p-01-dashboard.html", p: "P0", desc: "所有内部角色共用同一工作台；待办与统计合并企业库、保险库显示" },
    { id: "PL-02", end: "admin", name: "客户", file: "p-02-customers.html", p: "P0", menu: "PL-02", desc: "企业客户与保险机构档案：列表、新建、详情、负责销售调整与停用；业务线通过页签筛选" },
    { id: "PL-43", end: "admin", name: "需求列表", file: "p-25-requests.html", p: "P0", desc: "企业需求与保险需求统一列表：业务线页签、状态、已建项目数、下次跟进日与登记入口" },
    { id: "PL-44", end: "admin", name: "企业·新建需求", file: "p-26-request-new.html", p: "P0", parent: "PL-43", desc: "选择企业客户，填写意向服务（含待定）、多机型、用途与来源渠道" },
    { id: "PL-51", end: "admin", name: "企业·需求详情", file: "p-51-request-detail.html", p: "P0", parent: "PL-43", desc: "企业需求信息、关联项目、联系记录、进展汇总与操作日志" },
    { id: "PL-45", end: "admin", name: "企业·新建项目", file: "p-27-project-new.html", p: "P0", parent: "PL-04", desc: "基本信息 → 单机 → 资料清单 → 提交；提交后为待受理" },
    { id: "PL-04", end: "admin", name: "项目列表", file: "p-04-projects.html", p: "P0", desc: "企业项目与保险项目统一列表：业务线页签、服务、状态、客户、负责销售、是否逾期筛选" },
    { id: "PL-05", end: "admin", name: "企业·项目详情", file: "p-05-project-detail.html", p: "P0", parent: "PL-04", desc: "基本信息、单机、资料复核、补充待办、送样、联系记录、工作项、动态、工作量、报告与日志" },
    { id: "PL-46", end: "admin", name: "保险·新建需求", file: "p-28-insurance-request-new.html", p: "P0", parent: "PL-08", desc: "保险机构、被保企业、需求说明与运行信息" },
    { id: "PL-08", end: "admin", name: "保险·项目列表", file: "p-08-insurance-projects.html", p: "P0", desc: "保险需求列表与⑤项目列表；需求受理与建项目入口" },
    { id: "PL-47", end: "admin", name: "保险·新建项目", file: "p-29-insurance-new.html", p: "P0", parent: "PL-08", desc: "被保企业与运行信息 → 多机型配置 → 资料与授权 → 提交，服务固定⑤" },
    { id: "PL-09", end: "admin", name: "保险·项目详情", file: "p-09-insurance-detail.html", p: "P0", parent: "PL-08", desc: "项目概况、单机清单、联系记录、资料、进展、报告与操作日志" },
    { id: "PL-52", end: "admin", name: "保险·需求详情", file: "p-52-insurance-request-detail.html", p: "P0", parent: "PL-08", desc: "保险需求信息、关联项目、资料、联系记录、进展汇总与操作日志" },
    { id: "PL-11", end: "admin", name: "机型管理", file: "p-11-aircraft.html", p: "P0", desc: "企业 / 保险两个页签；机型、配置版本、单机与关联项目" },
    { id: "PL-20", end: "admin", name: "报告中心", file: "p-20-reports.html", p: "P0", desc: "企业 / 保险两个页签；上传、审核、登记交付与换版" },
    { id: "PL-21", end: "admin", name: "报告详情", file: "p-21-report-detail.html", p: "P0", parent: "PL-20", desc: "报告信息、PDF 预览、版本记录、交付记录与操作日志" },
    { id: "PL-03", end: "admin", name: "系统设置", file: "p-03-settings.html", p: "P1", desc: "服务目录（含工作项模板）、通知设置" },
    { id: "PL-62", end: "admin", name: "订阅", file: "p-33-subscription.html", p: "P1", desc: "套餐与配额、到期与续费提醒（建议新增，用于承载 SaaS 商业层）" },
    { id: "PL-24", end: "admin", name: "账号与审计", file: "p-24-accounts.html", p: "P1", desc: "内部账号与预置角色；系统审计日志与两条业务线审计日志" },
    { id: "PL-50", end: "admin", name: "动态审核", file: "p-32-post-audit.html", p: "P0", desc: "运营审核待发布的工作动态；通过、退回、免审设置" },
    { id: "PL-48", end: "admin", name: "消息中心", file: "p-30-messages.html", p: "P1", desc: "待办、提醒与系统消息；按类型、业务线、已读状态筛选" },
    { id: "PL-49", end: "admin", name: "个人中心", file: "p-31-profile.html", p: "P1", desc: "基本信息、修改密码、二次验证与通知偏好" },

    { id: "EN-01", end: "enterprise", name: "工作台", file: "e-01-dashboard.html", p: "P0", desc: "待处理、进行中、待补资料、待确认、本月已完成报告与待办" },
    { id: "EN-02", end: "enterprise", name: "机型管理", file: "e-02-aircraft.html", p: "P0", desc: "机型、配置版本、单机清单与资料附件" },
    { id: "EN-04", end: "enterprise", name: "新建需求", file: "e-04-create.html", p: "P0", desc: "三步填写意向服务、需求与机型、需求说明与附件；提交后由负责销售对接" },
    { id: "EN-08", end: "enterprise", name: "需求列表", file: "e-08-projects.html", p: "P0", desc: "需求编号、名称、意向服务、机型数、项目数、状态与提交方式" },
    { id: "EN-09", end: "enterprise", name: "需求详情", file: "e-09-project-detail.html", p: "P0", desc: "概况、子项（项目）进度、补充资料请求与本需求报告" },
    { id: "EN-10", end: "enterprise", name: "报告中心", file: "e-10-reports.html", p: "P0", desc: "仅显示已完成报告；预览、下载 PDF、导出 Excel / JSON" },
    { id: "EN-14", end: "enterprise", name: "企业设置", file: "e-14-settings.html", p: "P1", desc: "企业资料（含复用许可）、子账号与权限" },
    { id: "EN-15", end: "enterprise", name: "项目列表", file: "e-15-projects.html", p: "P0", desc: "平台按机型建立的子项（SO / EP）统一列表，按状态与机型筛选" },

    { id: "IN-01", end: "insurance", name: "工作台", file: "i-01-dashboard.html", p: "P0", desc: "评估统计、待补充资料、重新送样、API 到期提醒" },
    { id: "IN-02", end: "insurance", name: "新建评估", file: "i-02-create.html", p: "P0", desc: "三步向导：被保企业 → 机型 → 授权承诺 → 提交" },
    { id: "IN-03", end: "insurance", name: "评估列表", file: "i-03-assessments.html", p: "P0", desc: "评估进度、齐备度、报告状态" },
    { id: "IN-04", end: "insurance", name: "评估详情 · 进度", file: "i-04-assessment-detail.html", p: "P0", parent: "IN-03", desc: "进度总览＋进度 / 工作动态 / 工作量 / 新建信息 / 联系记录 / 评估资料 / 补充资料请求 / 结果与报告" },
    { id: "IN-05", end: "insurance", name: "评估详情 · 结果与报告", file: "i-04-assessment-detail.html?state=tab=result", p: "P0", alias: true, desc: "指标卡、报告版本与下载、声明" },
    { id: "IN-09", end: "insurance", name: "评估详情 · 评估资料", file: "i-04-assessment-detail.html?state=tab=materials", p: "P0", alias: true, desc: "已录入资料、复核状态与退回原因；补充资料与异议" },
    { id: "IN-06", end: "insurance", name: "API 管理", file: "i-06-api.html", p: "P0", desc: "授权申请、我的授权、调用记录、接口文档" },
    { id: "IN-07", end: "insurance", name: "机构设置", file: "i-07-settings.html", p: "P1", desc: "机构资料、成员与可见评估范围" },
    { id: "IN-08", end: "insurance", name: "报告中心", file: "i-08-reports.html", p: "P1", desc: "本机构已签发⑤报告、筛选、预览下载" }
  ],

  menus: {
    admin: [
      { page: "PL-01", icon: "dashboard", label: "工作台" },
      { group: "项目中心" },
      { page: "PL-43", icon: "list", label: "需求管理", query: "state=biz=ent;tab=requests" },
      { page: "PL-04", icon: "folder", label: "项目管理", query: "state=biz=ent" },
      { page: "PL-20", icon: "file", label: "报告管理", badge: 3 },
      { group: "数据资产" },
      { page: "PL-11", icon: "cpu", label: "机型管理", query: "state=tab=ent" },
      { group: "系统中心" },
      { page: "PL-02", icon: "building", label: "租户管理", query: "state=tab=cust-ent" },
      { group: "系统设置" },
      { page: "PL-03", icon: "settings", label: "服务目录", query: "state=tab=services" },
      { page: "PL-03", icon: "bell", label: "通知设置", query: "state=tab=notices" },
      { page: "PL-03", icon: "info", label: "公告管理", query: "state=tab=announcements" },
      { page: "PL-24", icon: "users", label: "组织权限", query: "state=tab=accounts" },
      { page: "PL-24", icon: "scroll", label: "系统日志", query: "state=tab=audit-sys" }
    ],
    enterprise: [
      { page: "EN-01", icon: "dashboard", label: "工作台" },
      { page: "EN-08", icon: "list", label: "需求列表", badge: 2 },
      { page: "EN-15", icon: "folder", label: "项目列表" },
      { page: "EN-02", icon: "cpu", label: "机型列表" },
      { page: "EN-10", icon: "file", label: "报告中心" },
      { group: "企业设置" },
      { page: "EN-14", icon: "building", label: "企业资料", query: "state=tab=profile" },
      { page: "EN-14", icon: "users", label: "子账号管理", query: "state=tab=members" }
    ],
    insurance: [
      { page: "IN-01", icon: "dashboard", label: "工作台" },
      { page: "IN-03", icon: "list", label: "评估列表", badge: 2 },
      { page: "IN-08", icon: "file", label: "报告中心" },
      { page: "IN-06", icon: "code", label: "API 管理" },
      { group: "机构设置" },
      { page: "IN-07", icon: "building", label: "机构资料", query: "state=tab=profile" },
      { page: "IN-07", icon: "users", label: "子账号管理", query: "state=tab=members" }
    ]
  },

  /* 平台端侧栏菜单树：由本文件末尾的增强脚本渲染。
     按统一对象模型收敛为：工作台 / 项目中心（需求、项目、报告）/ 数据资产 / 系统中心（客户）/ 系统设置；
     新建与详情不再挂在菜单上，由列表页按钮与行内入口进入。 */
  platformMenuTree: [
    { type: "page", page: "PL-01", icon: "dashboard", label: "工作台" },
    { type: "group", label: "项目中心" },
    { type: "page", page: "PL-43", icon: "list", label: "需求管理", query: "state=biz=ent;tab=requests" },
    { type: "page", page: "PL-04", icon: "folder", label: "项目管理", query: "state=biz=ent" },
    { type: "page", page: "PL-20", icon: "file", label: "报告管理", badge: 3 },
    { type: "group", label: "数据资产" },
    { type: "page", page: "PL-11", icon: "cpu", label: "机型管理", query: "state=tab=ent" },
    { type: "group", label: "系统中心" },
    { type: "page", page: "PL-02", icon: "building", label: "租户管理", query: "state=tab=cust-ent" },
    { type: "folder", label: "系统设置", icon: "settings", children: [
      { page: "PL-03", query: "state=tab=services", label: "服务目录" },
      { page: "PL-03", query: "state=tab=notices", label: "通知设置" },
      { page: "PL-03", query: "state=tab=announcements", label: "公告管理" },
      { page: "PL-24", query: "state=tab=accounts", label: "组织权限" },
      { page: "PL-24", query: "state=tab=audit-sys", label: "系统日志", matchTabs: ["audit-sys", "audit-ent", "audit-ins"] }
    ]}
  ],

  flows: [
    { title: "企业项目：从需求到交付（一期主流程）", steps: [
      ["PL-02", "销售建企业客户"],
      ["PL-44", "登记企业需求"],
      ["PL-45", "按机型配置建项目"],
      ["PL-05", "受理与资料复核"],
      ["PL-20", "上传报告并审核"],
      ["PL-20", "登记交付"]
    ]},
    { title: "保险项目：需求受理后建⑤项目", steps: [
      ["PL-02", "建保险机构档案"],
      ["PL-46", "新建保险需求"],
      ["PL-08", "销售受理保险需求", "state=tab=requests"],
      ["PL-52", "需求详情：查看需求与关联项目"],
      ["PL-47", "按配置生成⑤项目"],
      ["PL-09", "项目详情跟踪进展"],
      ["PL-20", "报告与交付"]
    ]},
    { title: "直接建项目（自动补需求记录）", steps: [
      ["PL-45", "销售直接建项目"],
      ["PL-05", "项目详情补录资料与单机"],
      ["PL-20", "报告中心上传与审核"]
    ]},
    { title: "报告上传、审核与线下交付", steps: [
      ["PL-05", "项目详情进入报告"],
      ["PL-20", "上传 PDF 与工作量"],
      ["PL-20", "另一名人员审核"],
      ["PL-20", "登记交付并回执"]
    ]},
    { title: "项目进展记录（客户可见内容）", steps: [
      ["PL-05", "更新工作项与工作量"],
      ["PL-05", "发布工作动态"],
      ["PL-50", "超管审核动态"],
      ["PL-05", "客户视角预览"]
    ]}
  ],

  legend: [
    ["orange", "待受理 / 待审核 / 待补充"],
    ["blue", "已受理 / 履约中 / 资料复核"],
    ["purple", "报告审核中 / 待交付"],
    ["green", "已完成 / 已交付 / 客户可见"],
    ["red", "已退回 / 逾期 / 已关闭"],
    ["gray", "草稿 / 已暂停 / 已关闭 / 已换版"]
  ]
};

/* =========================================================
   平台端菜单增强（不修改 app.js）
   - 用 platformMenuTree 重建侧栏：二级菜单可展开 / 收起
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
    if (!t) return true;
    if (item.matchTabs) return item.matchTabs.indexOf(tab) >= 0;
    return t[1] === tab;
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
    var isPL = /^PL-/.test(pageId());
    var bell = bar.querySelector(".icon-btn");
    if (isPL && bell && window.Proto.byId("PL-48")) {
      bell.outerHTML = '<a class="btn" href="' + window.Proto.href("PL-48") + '" title="消息中心">' +
        window.Proto.icon("bell") + '<span>消息中心</span><span class="dot">5</span></a>';
    }
    var user = bar.querySelector(".user-box");
    if (isPL && user && window.Proto.byId("PL-49")) {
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
        var id = pageId();
        var target = /^PL-/.test(id) ? window.Proto.href("CM-01")
          : /^IN-/.test(id) ? window.Proto.href("CM-02", "state=portal=insurance")
          : window.Proto.href("CM-02");
        if (window.Proto.toast) window.Proto.toast("已退出登录");
        setTimeout(function () { location.href = target; }, 300);
      });
      bar.appendChild(out);
    }
  }

  function buildPlatformMenu() {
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
  }

  function build() {
    if (!window.Proto || !window.Proto.config) return;
    if (/^PL-/.test(pageId())) buildPlatformMenu();
    enhanceTopbar();
  }

  function schedule() { setTimeout(build, 0); }

  /* app.js 的三端切换会重建侧栏（走 menus.admin 旧结构）。
     用 MutationObserver 在布局重建的同一轮任务里立即增强，
     避免浏览器先绘制旧菜单造成“跳一下”；marker 防止重复执行。 */
  function needsBuild() {
    var bar = document.querySelector(".topbar");
    if (!bar) return false;
    var id = pageId();
    if (/^PL-/.test(id)) {
      var menu = document.querySelector(".sider .menu");
      return !!(menu && !menu.hasAttribute("data-platform-menu")) || !bar.querySelector("[data-logout]");
    }
    return /^(EN|IN)-/.test(id) && !bar.querySelector("[data-logout]");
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
