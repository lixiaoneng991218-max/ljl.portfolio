/* ============================================================
   项目案例详情页 · 渲染与交互
   ------------------------------------------------------------
   路由：case.html#project-01 / #project-02
   依赖：window.CASE_DATA（assets/js/case-data.js）
   ============================================================ */
(function () {
  "use strict";

  var D = window.CASE_DATA || { order: [], projects: {} };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 工具 ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  /* 文案里 [[...]] 渲染为加粗，文字本身不变 */
  function rich(s) {
    return esc(s).replace(/\[\[([^\]]+)\]\]/g, "<strong>$1</strong>");
  }

  /* ---------- 图标 ---------- */
  var NOTE_ICONS = {
    pen: '<path d="M17 3l4 4L8 20l-4 1 1-4L18 4z"/><path d="M15 5l4 4"/>',
    chat: '<path d="M21 12a8 8 0 0 1-8 8H5l2-3a8 8 0 1 1 14-5z"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 15l3-4 3 2 5-7"/><path d="M15 6h3v3"/>'
  };
  var VALUE_ICONS = {
    link: '<path d="M9.5 14.5l5-5"/><path d="M11 6.8l1.6-1.6a3.6 3.6 0 015.1 5.1l-1.6 1.6"/><path d="M13 17.2l-1.6 1.6a3.6 3.6 0 01-5.1-5.1l1.6-1.6"/>',
    people: '<circle cx="9" cy="8.5" r="2.9"/><path d="M3.8 19.2c0-2.9 2.3-4.6 5.2-4.6s5.2 1.7 5.2 4.6"/><path d="M16.2 6.2a2.6 2.6 0 010 4.9"/><path d="M17.6 14.9c1.6.5 2.6 1.8 2.6 3.6"/>',
    trend: '<path d="M4 16.5l5-5 3.2 2.8 6.3-7"/><path d="M14.6 7.3h4.1v4.1"/>'
  };
  function svgWrap(inner, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + inner + "</svg>";
  }

  /* ---------- 档案拼贴（复用选择页组件） ---------- */
  function archiveHTML(p) {
    var a = p.archive || {};
    var holes = "";
    for (var i = 0; i < 5; i++) holes += "<i></i>";

    var metrics = (a.metrics || []).map(function (m) {
      return '<div class="cp-metric"><div class="val">' + esc(m.k) + '</div>' +
        '<div class="lbl">' + esc(m.v) + "</div></div>";
    }).join("");

    var extra = "";
    if (a.note) {
      extra = '<div class="cp-note"><div class="cp-note-items">' +
        a.note.map(function (n) {
          return '<div class="cp-note-item"><span class="ni-ico">' +
            svgWrap(NOTE_ICONS[n.icon] || NOTE_ICONS.pen) + "</span>" + esc(n.t) + "</div>";
        }).join("") + "</div></div>";
    } else if (a.photo) {
      var inner = a.photoSrc
        ? '<img src="' + esc(a.photoSrc) + '" alt="">'
        : esc(a.photo);
      extra = '<div class="cp-photo"><div class="cp-photo-inner">' + inner + "</div></div>";
    }

    return '<div class="cp-archive">' +
        '<span class="cp-clip"><img src="clip.png" alt=""></span>' +
        '<div class="cp-layer cp-base-1"></div>' +
        '<div class="cp-layer cp-base-2 cp-base-grid"></div>' +
        '<div class="cp-layer cp-base-3"></div>' +
        '<div class="cp-cover"><div class="cp-cover-inner">' +
          '<span class="cp-holes">' + holes + "</span>" +
          '<div class="cp-no">' + esc(a.label || p.no) + "</div>" +
          '<div class="cp-h-title">' + esc(a.heading || "") +
            '<i>' + esc(a.headingCn || "") + "</i></div>" +
          '<div class="cp-divider"></div>' +
          '<div class="cp-metrics">' + metrics + "</div>" +
        "</div></div>" +
        extra +
      "</div>";
  }

  /* ---------- 章节渲染 ---------- */
  function secOverview(s) {
    var shot = s.shot
      ? '<figure class="ov-shot"><img src="' + esc(s.shot.src) + '" alt="' + esc(s.shot.cap || "") + '" loading="lazy">' +
        (s.shot.cap ? "<figcaption>" + esc(s.shot.cap) + "</figcaption>" : "") + "</figure>"
      : "";

    var blocks = (s.blocks || []).map(function (b) {
      return '<div class="ov-block"><h4>' + esc(b.h) + "</h4><p>" + esc(b.t) + "</p></div>";
    }).join("");

    var duties = (s.duties || []).map(function (d) {
      return '<div class="ov-duty"><span class="dno">' + esc(d.no) + "</span>" +
        "<h5>" + esc(d.h) + "</h5><p>" + esc(d.t) + "</p></div>";
    }).join("");

    var dutyBlock = s.duties && s.duties.length
      ? '<div class="ov-duty-head"><h4>' + esc(s.dutyTitle || "我的职责") + '</h4></div>' +
        '<div class="ov-duties">' + duties + "</div>"
      : "";

    return '<div class="ov-split">' + shot +
      '<div class="ov-body"><div class="ov-blocks">' + blocks + "</div>" + dutyBlock + "</div>" +
      "</div>";
  }

  function secResult(s) {
    var cells = (s.cards || []).map(function (c) {
      var hl = c.hl ? " hl" : "";
      return '<div class="rs-cell' + hl + '"><div class="v">' + esc(c.k) + '</div><div class="l">' + esc(c.v) + "</div></div>";
    }).join("");

    var values = (s.values || []).map(function (v) {
      return '<div class="rs-v"><span class="ic">' + svgWrap(VALUE_ICONS[v.icon] || VALUE_ICONS.link) + "</span>" +
        "<div><h5>" + esc(v.h) + "</h5><p>" + esc(v.t) + "</p></div></div>";
    }).join("");

    var valueBlock = s.values && s.values.length
      ? '<div class="rs-value"><h4>' + esc(s.valueTitle || "为业务带来的价值") + '</h4><div class="rs-values">' + values + "</div></div>"
      : "";

    return (s.period ? '<p class="rs-period">' + esc(s.period) + "</p>" : "") +
      '<div class="rs-grid">' + cells + "</div>" + valueBlock;
  }

  function secExec(s) {
    var rows = (s.items || []).map(function (x) {
      var media = x.img
        ? '<figure class="ex-media"><div class="ex-media-box"><img src="' + esc(x.img) + '" alt="' + esc(x.cap || x.h) + '"' +
          (x.imgFull ? ' data-full="' + esc(x.imgFull) + '"' : "") + ' loading="lazy"></div>' +
          (x.cap ? "<figcaption>" + esc(x.cap) + "</figcaption>" : "") + "</figure>"
        : "";
      return '<article class="ex-row">' + media +
        '<div class="ex-text"><span class="ex-no">' + esc(x.no) + "</span>" +
        "<h4>" + esc(x.h) + "</h4><p>" + esc(x.t) + "</p></div></article>";
    }).join("");
    return '<div class="ex-list">' + rows + "</div>";
  }

  function secHighlights(s) {
    var stats = (s.stats || []).map(function (x) {
      return '<div class="hl-stat"><div class="v">' + esc(x.k) + '</div><div class="l">' + esc(x.v) + "</div></div>";
    }).join("");

    var points = (s.points || []).map(function (x) {
      return '<div class="hl-point"><h5>' + esc(x.h) + "</h5><p>" + rich(x.t) + "</p></div>";
    }).join("");

    var shots = (s.shots || []).map(function (x) {
      return '<figure class="hl-shot">' +
        (x.label ? '<span class="lb">' + esc(x.label) + "</span>" : "") +
        '<img src="' + esc(x.src) + '" alt="' + esc(x.label || "") + '" loading="lazy">' +
        "</figure>";
    }).join("");

    return '<div class="hl-stats">' + stats + "</div>" +
      '<div class="hl-main"><div class="hl-points">' + points + "</div>" +
      '<div class="hl-shots">' + shots + "</div></div>";
  }

  function secNotes(s) {
    var cards = (s.notes || []).map(function (n) {
      return '<figure class="nt-card"><img src="' + esc(n.src) + '" alt="' + esc(n.tag) + '" loading="lazy">' +
        '<div class="nt-meta"><span class="nt-tag">' + esc(n.tag) + "</span><p>" + esc(n.t) + "</p></div></figure>";
    }).join("");
    return '<div class="nt-grid">' + cards + "</div>";
  }

  function secReview(s) {
    var p1 = s.part1 || {};
    var p2 = s.part2 || {};

    var cols = (p1.cols || []).map(function (c) {
      return '<div class="th-col"><h5>' + esc(c.h) + "</h5>" +
        (c.ps || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>";
    }).join("");

    var qas = (p2.items || []).map(function (x, i) {
      var open = i === 0;
      return '<div class="qa-item' + (open ? " open" : "") + '">' +
        '<button type="button" class="qa-q" aria-expanded="' + (open ? "true" : "false") + '">' +
          '<span class="qa-qt">' + esc(x.q) + "</span>" +
          '<span class="qa-ic" aria-hidden="true"></span>' +
        "</button>" +
        '<div class="qa-a"><div><div class="qa-inner">' +
          (x.a || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
        "</div></div></div></div>";
    }).join("");

    return '<div class="th-part1">' +
        '<div class="th-head"><span class="th-kicker">' + esc(p1.kicker || "") + "</span>" +
        '<h4 class="th-title">' + esc(p1.title || "") + "</h4></div>" +
        '<div class="th-cols">' + cols + "</div>" +
      "</div>" +
      '<div class="th-part2">' +
        '<div class="th-head"><span class="th-kicker">' + esc(p2.kicker || "") + "</span>" +
        '<h4 class="th-title">' + esc(p2.title || "") + "</h4></div>" +
        '<div class="qa-list">' + qas + "</div>" +
      "</div>";
  }

  /* 章节占位：内容待补充 */
  function secPending(s) {
    return '<div class="cs-sec-pending">' +
        '<span class="sp-k">Content in Progress</span>' +
        "<p>" + esc(s.note || "本章节内容整理中，将在后续补充。") + "</p>" +
      "</div>";
  }

  /* ---------- PROJECT 02 · 项目概述 ---------- */
  var P2_ICONS = {
    search: '<circle cx="11" cy="11" r="6.2"/><path d="M15.6 15.6L20 20"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v5.2l-4.4 7.9A2 2 0 0 0 7.3 19h9.4a2 2 0 0 0 1.7-2.9L14 8.2V3"/><path d="M7.4 14h9.2"/>',
    link: '<path d="M9.5 14.5l5-5"/><path d="M11 6.8l1.6-1.6a3.6 3.6 0 015.1 5.1l-1.6 1.6"/><path d="M13 17.2l-1.6 1.6a3.6 3.6 0 01-5.1-5.1l1.6-1.6"/>',
    store: '<path d="M4.5 9.6V19h15V9.6"/><path d="M3.4 9.6l1.5-4.2h14.2l1.5 4.2a2 2 0 01-3.9.7 2 2 0 01-3.9 0 2 2 0 01-3.9 0 2 2 0 01-3.9 0 2 2 0 01-3.7-.7z"/>',
    chart: '<path d="M4 19.4V4.6"/><path d="M4 19.4h16"/><path d="M7.4 15.8l3.4-3.9 2.9 2.2 4.4-5.8"/>',
    flow: '<circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M8.4 6h7.2"/><path d="M7.2 8.2l3.6 7.6"/><path d="M16.8 8.2l-3.6 7.6"/>'
  };

  function p2h(t) {
    return '<h4 class="p2-h">' + esc(t) + "</h4>";
  }

  /* 品牌简介：品牌信息 → 品牌视觉图 → 品牌理念 → 创作说明 */
  function secP2Brand(s) {
    var brand = "";
    if (s.brand) {
      brand = '<div class="p2-brand">' +
          '<div class="p2-logo"><img src="' + esc(s.brand.logo) + '" alt="' + esc(s.brand.name) + '" loading="lazy"></div>' +
          '<div class="p2-brand-tx">' +
            '<h4 class="p2-brand-name">' + esc(s.brand.name) + "</h4>" +
            (s.brand.desc ? '<div class="p2-brand-type">' + esc(s.brand.desc) + "</div>" : "") +
          "</div>" +
        "</div>";
    }

    var visual = s.visual
      ? '<figure class="p2-visual"><img src="' + esc(s.visual.src) + '" alt="' +
          esc(s.visual.cap || "品牌视觉宣传物料") + '" loading="lazy">' +
          (s.visual.cap ? "<figcaption>" + esc(s.visual.cap) + "</figcaption>" : "") + "</figure>"
      : "";

    /* 模块三：品牌理念 */
    var philo = "";
    if (s.philosophy) {
      var ph = s.philosophy;
      var body = (ph.body || []).map(function (t) {
        var isEm = ph.emphasis && t === ph.emphasis;
        return "<p" + (isEm ? ' class="em"' : "") + ">" + esc(t).replace(/\n/g, "<br>") + "</p>";
      }).join("");

      philo = p2h(ph.title || "品牌理念") +
        '<div class="p2-philo">' +
          '<div class="p2-philo-left">' +
            '<div class="p2-philo-en">' + esc(ph.en1 || "") +
              "<i>" + esc(ph.en2 || "") + "</i></div>" +
            (ph.cn ? '<div class="p2-philo-cn">' + esc(ph.cn) + "</div>" : "") +
          "</div>" +
          '<div class="p2-philo-right"><div class="p2-philo-body">' + body + "</div></div>" +
        "</div>" +
        '<div class="p2-concept">' +
          '<h5 class="p2-concept-title">' + esc(ph.conceptTitle || "创作说明") + "</h5>" +
          '<p class="p2-concept-text">' + esc(ph.concept || "") + "</p>" +
          '<p class="p2-concept-out"><span class="lbl">' + esc(ph.outputLabel || "个人产出：") + "</span>" +
            esc(ph.output || "") + "</p>" +
        "</div>";
    }

    /* 品牌定位 */
    var pos = "";
    var pz = s.positioning || {};
    if (pz.items && pz.items.length) {
      pos = p2h(pz.title || "品牌定位") +
        '<ul class="p2-mk-list">' +
          pz.items.map(function (it) {
            return "<li><b>" + esc(it.k) + "：</b>" + esc(it.t) + "</li>";
          }).join("") +
        "</ul>";
    }

    return brand + visual + philo + pos;
  }

  /* 项目概述：辅助描述 → 基本信息卡片 → 项目背景 → 核心工作与产出 → 时间线 */
  function secP2Overview(s) {
    var lead = s.lead ? '<p class="p2-lead">' + esc(s.lead) + "</p>" : "";

    var facts = (s.facts || []).map(function (f) {
      return '<div class="p2-fact">' +
          '<div class="v">' + esc(f.k) + '</div><div class="l">' + esc(f.v) + "</div></div>";
    }).join("");

    /* 项目背景 */
    var bg = s.background && s.background.length
      ? p2h(s.bgTitle || "项目背景") +
        '<div class="p2-bg">' + s.background.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>"
      : "";

    /* 核心工作与产出 */
    var duties = (s.duties || []).map(function (d) {
      return '<div class="p2-duty">' +
          '<span class="p2-duty-ic" aria-hidden="true">' + svgWrap(P2_ICONS[d.icon] || P2_ICONS.search) + "</span>" +
          "<h5>" + esc(d.h) + "</h5>" +
          "<p>" + esc(d.t) + "</p>" +
        "</div>";
    }).join("");

    /* 项目发展时间线 */
    var tl = (s.timeline || []).map(function (x) {
      return '<div class="p2-tl-item">' +
          '<span class="p2-tl-dot" aria-hidden="true"></span>' +
          '<div class="p2-tl-time">' + esc(x.time) + "</div>" +
          "<h5>" + esc(x.h) + "</h5>" +
          "<p>" + esc(x.t) + "</p>" +
        "</div>";
    }).join("");

    return lead +
      (facts ? '<div class="p2-facts">' + facts + "</div>" : "") +
      bg +
      (duties ? p2h(s.dutyTitle || "核心工作与产出") + '<div class="p2-duties">' + duties + "</div>" : "") +
      (tl ? p2h(s.tlTitle || "项目发展时间线") + '<div class="p2-timeline">' + tl + "</div>" : "");
  }

  /* 产品开发：产品矩阵 → 开发流程 → 开发过程与产出 */
  function secP2Product(s) {
    /* 模块一：产品矩阵 */
    var m = s.matrix || {};
    var sub = m.sub || ((m.count || "") + " " + (m.countUnit || "") + "开发成果");
    var head = '<div class="p2-mx-head" role="button" tabindex="0" aria-expanded="false">' +
        '<div class="p2-mx-title">' +
          '<h4 class="p2-h">' + esc(m.title || "产品矩阵") + "</h4>" +
          '<span class="p2-mx-sub">' + esc(sub) + "</span>" +
        "</div>" +
        '<span class="p2-mx-toggle">' +
          '<span class="p2-mx-act">展开查看</span>' +
          '<span class="p2-mx-arw" aria-hidden="true">' +
            svgWrap('<path d="M6 9.5l6 6 6-6"/>') + "</span>" +
        "</span>" +
      "</div>";

    var matrix = '<div class="p2-matrix">' + (m.items || []).map(function (it) {
      var cn = it.cn || it.name || "";
      var media = it.src
        ? '<img src="' + esc(it.src) + '" alt="' + esc(cn + (it.en ? " " + it.en : "")) + '" loading="lazy">'
        : '<span class="p2-ph-tx">产品图</span>';
      var sku = (it.sku != null && it.sku !== "")
        ? '<span class="p2-sku">' + svgWrap('<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0l-7.2-7.2a2 2 0 0 1-.6-1.4V4.6a1.6 1.6 0 0 1 1.6-1.6h7.4a2 2 0 0 1 1.4.6l7.4 7.4a2 2 0 0 1 0 2.8z"/><circle cx="8" cy="8" r="1.2"/>') +
            esc(it.sku) + " SKU</span>"
        : "";
      return '<figure class="p2-prod">' +
          '<div class="p2-prod-box' + (it.src ? " has-img" : "") + '">' + media + sku + "</div>" +
          "<figcaption>" +
            '<span class="cn">' + esc(cn) + "</span>" +
            (it.en ? '<span class="en">' + esc(it.en) + "</span>" : "") +
          "</figcaption>" +
        "</figure>";
    }).join("") + "</div>";

    /* 模块二：开发过程与产出 */
    var cases = (s.cases && s.cases.length)
      ? p2h(s.casesTitle || "开发过程与产出") +
        '<div class="p2-cases">' + s.cases.map(function (c) {
          if (c.shots && c.shots.length) {
            var gridCls = "p2-shots" + (c.cols === 3 ? " p2-shots--3" : "") +
              (c.cols === 4 ? " p2-shots--4" : "") + (c.square ? " p2-shots--square" : "");
            var steps = c.steps
              ? '<div class="p2-pack-steps">' + c.shots.map(function (_, i) {
                  return '<div class="p2-pack-step"><span>' + ("0" + (i + 1)).slice(-2) + "</span></div>";
                }).join("") + "</div>"
              : "";
            return '<article class="p2-case-rich">' +
                '<div class="p2-case-head">' +
                  "<h5>" + (c.no ? '<span class="p2-case-no">' + esc(c.no) + "</span>" : "") +
                    esc(c.h) + "</h5>" +
                  (c.desc ? "<p>" + esc(c.desc) + "</p>" : "") +
                "</div>" +
                steps +
                '<div class="' + gridCls + '">' + c.shots.map(function (sh) {
                  return '<figure class="p2-shot">' +
                      '<div class="p2-shot-box"><img src="' + esc(sh.src) + '" alt="' + esc(sh.cap || "") +
                        '" data-full="' + esc(sh.src) + '" loading="lazy"></div>' +
                      "<figcaption>" + esc(sh.cap || "") + "</figcaption>" +
                    "</figure>";
                }).join("") + "</div>" +
              "</article>";
          }
          var media = c.src
            ? '<img src="' + esc(c.src) + '" alt="' + esc(c.h) + '" loading="lazy">'
            : '<span class="p2-ph-tx">图片待补充</span>';
          return '<article class="p2-case">' +
              '<div class="p2-case-media">' + media + "</div>" +
              '<div class="p2-case-tx"><h5>' + esc(c.h) + "</h5>" +
                "<p>" + esc(c.note || "待补充") + "</p></div>" +
            "</article>";
        }).join("") + "</div>"
      : "";

    return '<div class="p2-mx" data-open="false">' + head +
      '<div class="p2-mx-body">' + matrix + "</div></div>" + cases;
  }

  /* 通用树状结构（SOP / 营销渠道共用） */
  function treeBlock(t, mod) {
    t = t || {};
    return '<div class="p2-tree' + (mod ? " " + mod : "") + '">' +
        '<div class="p2-tree-root">' + esc(t.root || "") + "</div>" +
        '<div class="p2-tree-branches">' +
          (t.branches || []).map(function (b) {
            return '<div class="p2-tree-col">' +
                '<div class="p2-tree-node">' + esc(b.h) + "</div>" +
                '<ul class="p2-tree-list">' +
                  (b.items || []).map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") +
                "</ul>" +
              "</div>";
          }).join("") +
        "</div>" +
      "</div>";
  }

  /* SOP 建设：体系结构 + 流程建设价值 */
  var SOP_ICONS = {
    flow: '<rect x="3.6" y="3.6" width="6" height="6" rx="1.2"/><rect x="14.4" y="14.4" width="6" height="6" rx="1.2"/>' +
      '<path d="M9.6 6.6h4.2a2 2 0 0 1 2 2v5.8"/>',
    users: '<circle cx="9" cy="8.2" r="2.8"/><path d="M3.9 19c0-2.8 2.3-4.5 5.1-4.5s5.1 1.7 5.1 4.5"/>' +
      '<path d="M16.1 6.1a2.5 2.5 0 0 1 0 4.7"/><path d="M17.5 14.7c1.5.5 2.5 1.8 2.5 3.5"/>',
    check: '<path d="M9 4.6h6v2.2H9z"/><path d="M15 5.7h2.4A1.6 1.6 0 0 1 19 7.3v11.1a1.6 1.6 0 0 1-1.6 1.6H6.6A1.6 1.6 0 0 1 5 18.4V7.3a1.6 1.6 0 0 1 1.6-1.6H9"/>' +
      '<path d="M8.6 13l2 2 4.4-4.4"/>'
  };

  function secP2Sop(s) {
    var f = s.framework || {};
    var v = s.values || {};

    /* 模块一：SOP 体系建设 */
    var head1 = '<div class="p2-sop-head">' +
        '<h4 class="p2-h">' + esc(f.title || "SOP体系建设") + "</h4>" +
      "</div>" +
      (f.desc ? '<p class="p2-sop-desc">' + esc(f.desc) + "</p>" : "");

    var tree = treeBlock(f.tree);

    var subHead = (f.shots && f.shots.length)
      ? '<div class="p2-sop-sub"><h4 class="p2-h">' + esc(f.shotsTitle || "SOP建设成果") + "</h4></div>"
      : "";

    var docs = (f.shots && f.shots.length)
      ? '<div class="p2-docs">' + f.shots.map(function (sh) {
          return '<figure class="p2-doc"><div class="p2-doc-box"><img src="' + esc(sh.src) + '" alt="' +
            esc(sh.cap || "") + '" loading="lazy"></div>' +
            "<figcaption>" + esc(sh.cap || "") + "</figcaption></figure>";
        }).join("") + "</div>"
      : "";
    var note = f.note ? '<p class="p2-docs-note">' + esc(f.note) + "</p>" : "";

    /* 模块二：流程建设价值 */
    var head2 = '<div class="p2-sop-head p2-sop-head--gap">' +
        '<h4 class="p2-h">' + esc(v.title || "流程建设价值") + "</h4>" +
      "</div>";

    var vals = '<div class="p2-values">' + (v.items || []).map(function (it) {
      return '<article class="p2-value">' +
          '<div class="p2-value-top">' +
            '<span class="p2-value-ic" aria-hidden="true">' + svgWrap(SOP_ICONS[it.icon] || SOP_ICONS.flow) + "</span>" +
            '<span class="p2-value-no">' + esc(it.no) + "</span>" +
          "</div>" +
          "<h5>" + esc(it.h) + "</h5>" +
          "<p>" + esc(it.t) + "</p>" +
        "</article>";
    }).join("") + "</div>";

    return head1 + tree + subHead + docs + note + head2 + vals;
  }

  /* 营销实践：产品卖点提炼与商品视觉策划 */
  function secP2Marketing(s) {
    var m = s.module || {};
    var cols = m.cols || [];
    var points = m.points || [];
    var shots = m.shots || [];
    var doc = m.doc || {};

    var channels = s.channels
      ? p2h(s.channels.title || "营销渠道布局") + treeBlock(s.channels.tree, "p2-tree--5")
      : "";

    /* 营销工作概述 */
    var ov = s.overview || {};
    var overview = ov.items
      ? p2h(ov.title || "营销工作概述") +
        (ov.lead ? '<p class="p2-mk-lead">' + esc(ov.lead) + "</p>" : "") +
        '<ul class="p2-mk-list">' + ov.items.map(function (it) {
          return "<li><b>" + esc(it.k) + "：</b>" + esc(it.t) + "</li>";
        }).join("") + "</ul>"
      : "";

    var head = p2h(m.title || "产品卖点提炼与商品视觉策划") +
      (m.desc ? '<p class="p2-mk-desc">' + esc(m.desc) + "</p>" : "") +
      (m.caseLabel ? '<p class="p2-mk-case">' + esc(m.caseLabel) + "</p>" : "");

    var colH = function (i) {
      return '<div class="p2-sp-col-h">' + esc(cols[i] || "") + "</div>";
    };

    var docCol = '<section class="p2-sp-col">' + colH(0) +
        '<div class="p2-sp-main"><div class="p2-sp-docbox">' +
          '<img src="' + esc(doc.src || "") + '" alt="' + esc(doc.cap || "") + '" loading="lazy">' +
        "</div></div>" +
        '<div class="p2-sp-foot"><span class="p2-sp-cap">' + esc(doc.cap || "") + "</span></div>" +
      "</section>";

    var cardCol = '<section class="p2-sp-col">' + colH(1) +
        '<div class="p2-sp-main"><div class="p2-sp-cards">' + points.map(function (p, i) {
          return '<button type="button" class="p2-sp-card' + (i === 0 ? " on" : "") + '" data-i="' + i + '">' +
              "<h5>" + esc(p.h) + "</h5><p>" + esc(p.t) + "</p></button>";
        }).join("") + "</div></div>" +
        '<div class="p2-sp-foot" aria-hidden="true"></div>' +
      "</section>";

    var slides = shots.map(function (sh, i) {
      return '<img class="p2-sp-slide' + (i === 0 ? " on" : "") + '" src="' + esc(sh.src) +
        '" data-full="' + esc(sh.src) + '" alt="卖点视觉化呈现 ' + (i + 1) + '" loading="lazy">';
    }).join("");

    var viewCol = '<section class="p2-sp-col">' + colH(2) +
        '<div class="p2-sp-main"><div class="p2-sp-stage">' + slides + "</div></div>" +
        '<div class="p2-sp-foot"><div class="p2-sp-bar">' +
          '<button type="button" class="p2-sp-arrow is-off" data-dir="-1" aria-label="上一张">' +
            svgWrap('<path d="M14.5 5.5L8 12l6.5 6.5"/>') + "</button>" +
          '<span class="p2-sp-count"><b>01</b> / ' + ("0" + shots.length).slice(-2) + "</span>" +
          '<button type="button" class="p2-sp-arrow" data-dir="1" aria-label="下一张">' +
            svgWrap('<path d="M9.5 5.5L16 12l-6.5 6.5"/>') + "</button>" +
        "</div></div>" +
      "</section>";

    var note = m.note ? '<p class="p2-mk-note">' + esc(m.note) + "</p>" : "";

    /* 产品卖点模块可按数据开关整体隐藏（hidden:true），代码与样式保留 */
    var product = m.hidden
      ? ""
      : head + '<div class="p2-sp" data-active="0">' + docCol + cardCol + viewCol + "</div>" + note;

    return channels + overview + product;
  }

  /* 项目总结：编辑式收尾（通栏产出 → 能力网格 → 经验迁移） */
  function secP2Summary(s) {
    var m = s.summary || {};
    var o = m.output || {};
    var sk = m.skills || {};
    var ot = m.outro || {};

    var stats = (o.stats && o.stats.length)
      ? '<div class="p2-band-stats">' + o.stats.map(function (x) {
          return '<div class="p2-stat"><b>' + esc(x.k) + "</b><span>" + esc(x.v) + "</span></div>";
        }).join("") + "</div>"
      : "";

    var band = p2h(o.label || "项目产出") +
      '<section class="p2-band">' +
        (o.title ? '<h5 class="p2-band-title">' + esc(o.title) + "</h5>" : "") +
        (o.text ? '<p class="p2-band-txt">' + esc(o.text) + "</p>" : "") +
        stats +
      "</section>";

    var skills = (sk.items && sk.items.length)
      ? p2h(sk.label || "核心能力沉淀") +
        '<div class="p2-ab-grid">' + sk.items.map(function (it) {
          return '<article class="p2-ab">' +
              '<div class="p2-ab-row">' +
                '<span class="p2-ab-no">' + esc(it.no) + "</span>" +
                '<div class="p2-ab-main">' +
                  "<h6>" + esc(it.h) + "</h6>" +
                  "<p>" + esc(it.t) + "</p>" +
                "</div>" +
              "</div>" +
            "</article>";
        }).join("") + "</div>"
      : "";

    var outro = p2h(ot.label || "经验迁移") +
      '<section class="p2-outro">' +
        (ot.title ? '<h5 class="p2-outro-title">' + esc(ot.title) + "</h5>" : "") +
        (ot.text ? "<p>" + esc(ot.text) + "</p>" : "") +
      "</section>";

    return band + skills + outro;
  }

  var BUILDERS = {
    overview: secOverview,
    result: secResult,
    exec: secExec,
    highlights: secHighlights,
    notes: secNotes,
    review: secReview,
    pending: secPending,
    p2brand: secP2Brand,
    p2overview: secP2Overview,
    p2product: secP2Product,
    p2sop: secP2Sop,
    p2marketing: secP2Marketing,
    p2summary: secP2Summary
  };

  /* ---------- 渲染整页 ---------- */
  var els = {
    tabs: $("#csTabs"),
    hero: $("#csHero"),
    metaTag: $("#csMetaTag"),
    sub: $("#csSub"),
    content: $("#csContent"),
    next: $("#csNext"),
    lb: $("#csLb"),
    lbImg: $("#csLbImg"),
    lbClose: $("#csLbClose")
  };

  var currentId = null;
  var sections = [];

  function renderTabs(id) {
    els.tabs.innerHTML = (D.order || []).map(function (pid) {
      var p = D.projects[pid];
      if (!p) return "";
      var active = pid === id;
      return '<button class="cs-tab' + (active ? " active" : "") + '" type="button" role="tab" ' +
        'aria-selected="' + (active ? "true" : "false") + '" data-id="' + esc(pid) + '" ' +
        'style="--tab-bg:' + (active ? "var(--t-light)" : "transparent") + '">' +
        '<span class="no">' + esc(p.no) + "</span>" +
        '<span class="nm">' + esc(p.titlePlain) + "</span>" +
        "</button>";
    }).join("");
  }

  function renderHero(p) {
    var period = p.period ? '<p class="cs-hero-period">' + esc(p.period) + "</p>" : "";
    els.hero.innerHTML =
      '<div class="cs-shell"><div class="cs-hero-inner">' +
        "<div>" +
          '<div class="cs-hero-kicker">' + esc(p.no) + " / Case Study</div>" +
          '<h1 class="cs-hero-title">' + esc(p.title[0]) + "<br><i>" + esc(p.title[1]) +
            '<span class="dot">.</span></i></h1>' +
          '<p class="cs-hero-sub">' + esc(p.subtitle) + "</p>" +
          '<p class="cs-hero-en">' + esc(p.enTitle) + "</p>" +
          period +
        "</div>" +
        '<div class="cs-hero-archive">' + archiveHTML(p) + "</div>" +
      "</div></div>";
  }

  function renderSub(list) {
    if (!list.length) {
      els.sub.innerHTML = "";
      els.sub.parentNode.style.display = "none";
      return;
    }
    els.sub.parentNode.style.display = "";
    els.sub.innerHTML = list.map(function (s, i) {
      return '<li><button class="cs-sub-btn' + (i === 0 ? " active" : "") + '" type="button" ' +
        'data-target="sec-' + esc(s.id) + '">' +
        '<span class="idx">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<span class="nm">' + esc(s.name) + "</span></button></li>";
    }).join("");
  }

  function renderContent(p) {
    if (!p.sections || !p.sections.length) {
      var pend = p.pending || {};
      els.content.innerHTML =
        '<div class="cs-pending">' +
          '<span class="pn-k">Content in Progress</span>' +
          "<h4>" + esc(pend.title || "内容整理中") + "</h4>" +
          "<p>" + esc(pend.desc || "") + "</p>" +
        "</div>";
      return;
    }
    els.content.innerHTML = p.sections.map(function (s) {
      var build = BUILDERS[s.type];
      var body = build ? build(s) : "";
      return '<section class="cs-sec" id="sec-' + esc(s.id) + '" data-sec="' + esc(s.id) + '">' +
          '<div class="cs-sec-kicker">' + esc(s.kicker || "") + "</div>" +
          '<h3 class="cs-sec-title">' + esc(s.name) + "</h3>" +
          body +
        "</section>";
    }).join("");
  }

  function renderNext(id) {
    var idx = (D.order || []).indexOf(id);
    var nextId = D.order[(idx + 1) % D.order.length];
    if (nextId === id) { els.next.innerHTML = ""; return; }
    var np = D.projects[nextId];
    if (!np) { els.next.innerHTML = ""; return; }
    els.next.innerHTML =
      '<a href="#' + esc(nextId) + '">' +
        "<div>" +
          '<span class="k">Next Project / <b>下一个项目</b></span>' +
          '<span class="t">' + esc(np.titlePlain) + "</span>" +
        "</div>" +
        '<span class="ar" aria-hidden="true">↗</span>' +
      "</a>";
  }

  /* ---------- 主题 ---------- */
  function applyTheme(theme) {
    document.body.setAttribute("data-theme", theme === "pink" ? "pink" : "blue");
  }

  /* ---------- 滚动高亮 ---------- */
  function syncTabsHeight() {
    var wrap = $(".cs-tabs-wrap");
    if (!wrap) return;
    document.documentElement.style.setProperty("--tabs-h", wrap.offsetHeight + "px");
  }

  function sectionOffset() {
    var tabs = $(".cs-tabs-wrap");
    var th = tabs ? tabs.offsetHeight : 56;
    return th + 36;
  }

  function onScroll() {
    if (!sections.length) return;
    var y = window.scrollY + sectionOffset() + 8;
    var activeId = sections[0].id;
    for (var i = 0; i < sections.length; i++) {
      var sec = sections[i];
      var top = sec.getBoundingClientRect().top + window.scrollY;
      if (top <= y) activeId = sec.id;
    }
    // 触底时高亮最后一节
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      activeId = sections[sections.length - 1].id;
    }
    $$(".cs-sub-btn", els.sub).forEach(function (b) {
      b.classList.toggle("active", b.dataset.target === activeId);
    });
  }

  var scrollTick = false;
  window.addEventListener("scroll", function () {
    if (scrollTick) return;
    scrollTick = true;
    window.requestAnimationFrame(function () {
      scrollTick = false;
      onScroll();
    });
  }, { passive: true });

  var resizeTick = false;
  window.addEventListener("resize", function () {
    if (resizeTick) return;
    resizeTick = true;
    window.requestAnimationFrame(function () {
      resizeTick = false;
      syncTabsHeight();
      onScroll();
    });
  });

  /* ---------- 章节点击 ---------- */
  els.sub.addEventListener("click", function (e) {
    var btn = e.target.closest(".cs-sub-btn");
    if (!btn) return;
    var sec = document.getElementById(btn.dataset.target);
    if (!sec) return;
    var top = sec.getBoundingClientRect().top + window.scrollY - sectionOffset();
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
    $$(".cs-sub-btn", els.sub).forEach(function (b) { b.classList.toggle("active", b === btn); });
  });

  /* ---------- 项目切换 ---------- */
  els.tabs.addEventListener("click", function (e) {
    var btn = e.target.closest(".cs-tab");
    if (!btn || btn.dataset.id === currentId) return;
    location.hash = "#" + btn.dataset.id;
  });

  /* ---------- Q&A 手风琴 ---------- */
  els.content.addEventListener("click", function (e) {
    var btn = e.target.closest(".qa-q");
    if (!btn) return;
    var item = btn.closest(".qa-item");
    var isOpen = item.classList.contains("open");
    $$(".qa-item.open", els.content).forEach(function (x) {
      x.classList.remove("open");
      var q = $(".qa-q", x);
      if (q) q.setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
  });

  /* ---------- 灯箱 ---------- */
  function openLb(src) {
    if (!src) return;
    els.lbImg.src = src;
    els.lb.classList.add("open");
    els.lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLb() {
    els.lb.classList.remove("open");
    els.lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  els.content.addEventListener("click", function (e) {
    var img = e.target.closest(".ex-media img, .hl-shot img, .nt-card img, .ov-shot img, .p2-shot img, .p2-sp-slide");
    if (!img) return;
    openLb(img.getAttribute("data-full") || img.getAttribute("src"));
  });
  els.lbClose.addEventListener("click", closeLb);
  els.lb.addEventListener("click", function (e) {
    if (e.target === els.lb) closeLb();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && els.lb.classList.contains("open")) closeLb();
  });

  /* ---------- 卖点卡片与视觉轮播联动 ---------- */
  els.content.addEventListener("click", function (e) {
    var wrap = e.target.closest(".p2-sp");
    if (!wrap) return;
    var card = e.target.closest(".p2-sp-card");
    var arrow = e.target.closest(".p2-sp-arrow");
    if (!card && !arrow) return;

    var cards = wrap.querySelectorAll(".p2-sp-card");
    var slides = wrap.querySelectorAll(".p2-sp-slide");
    var n = cards.length;
    if (!n) return;

    var cur = parseInt(wrap.getAttribute("data-active"), 10) || 0;
    var next = card
      ? parseInt(card.getAttribute("data-i"), 10)
      : cur + parseInt(arrow.getAttribute("data-dir"), 10);
    if (isNaN(next) || next < 0 || next >= n) return;

    wrap.setAttribute("data-active", next);
    for (var i = 0; i < n; i++) {
      cards[i].classList.toggle("on", i === next);
      if (slides[i]) slides[i].classList.toggle("on", i === next);
    }
    var num = wrap.querySelector(".p2-sp-count b");
    if (num) num.textContent = ("0" + (next + 1)).slice(-2);
    wrap.querySelectorAll(".p2-sp-arrow").forEach(function (b) {
      var d = parseInt(b.getAttribute("data-dir"), 10);
      b.classList.toggle("is-off", (d < 0 && next === 0) || (d > 0 && next === n - 1));
    });
  });

  /* ---------- 产品矩阵折叠 ---------- */
  function toggleMatrix(head) {
    var wrap = head.closest(".p2-mx");
    if (!wrap) return;
    var open = wrap.getAttribute("data-open") === "true";
    wrap.setAttribute("data-open", open ? "false" : "true");
    head.setAttribute("aria-expanded", open ? "false" : "true");
    var act = head.querySelector(".p2-mx-act");
    if (act) act.textContent = open ? "展开查看" : "收起";
  }
  els.content.addEventListener("click", function (e) {
    var head = e.target.closest(".p2-mx-head");
    if (head) toggleMatrix(head);
  });
  els.content.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var head = e.target.closest(".p2-mx-head");
    if (!head) return;
    e.preventDefault();
    toggleMatrix(head);
  });

  /* ---------- 路由 ---------- */
  function normalizeHash() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    if (D.projects[h]) return h;
    return (D.order && D.order[0]) || null;
  }

  function applyProject(id, animate) {
    var p = D.projects[id];
    if (!p) return;
    currentId = id;

    applyTheme(p.theme);
    renderTabs(id);
    renderHero(p);
    els.metaTag.textContent = p.archiveTagline || "";
    syncTabsHeight();
    renderSub(p.sections || []);
    renderContent(p);
    renderNext(id);

    sections = $$(".cs-sec", els.content);

    // 重置滚动位置与章节选中态，避免继承上一个项目的滚动进度
    window.scrollTo(0, 0);
    $$(".cs-sub-btn", els.sub).forEach(function (b, i) {
      b.classList.toggle("active", i === 0);
    });

    document.title = p.titlePlain + " — 项目案例 · 李嘉琳";

    if (animate) {
      var main = $("#csMain");
      main.classList.remove("cs-fade");
      void main.offsetWidth;
      main.classList.add("cs-fade");
    }
  }

  function route(animate) {
    var id = normalizeHash();
    if (!id || id === currentId) return false;
    applyProject(id, animate);
    return true;
  }

  window.addEventListener("hashchange", function () {
    var id = normalizeHash();
    if (id === currentId) return;
    applyProject(id, true);
  });

  /* ---------- 初始化 ---------- */
  var initial = normalizeHash();
  if (initial) {
    // 规范化 URL，保证刷新/直接访问都有合法 hash
    if (("#" + initial) !== location.hash) {
      history.replaceState(null, "", "#" + initial);
    }
    applyProject(initial, false);
  }
})();
