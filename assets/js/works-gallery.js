/* ============================================================
   作品集内页 · 渲染与交互
   ============================================================ */
(function () {
  var D = window.WORKS_DATA;
  if (!D) return;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var state = { cat: "graphic", sub: "all" };
  var BLOCKS = {};      /* 块内作品列表，按渲染时生成的 key 索引 */
  var BSEQ = 0;

  var elTabs = $("#wgTabs");
  var elLine = $("#wgTabLine");
  var elSide = $("#wgSide");
  var elBody = $(".wg-body");
  var elMain = $("#wgMain");
  var elTop = $("#wgTop");

  /* ---------------- URL ---------------- */
  function readURL() {
    var p = new URLSearchParams(location.search);
    var cat = p.get("cat");
    var sub = p.get("sub") || "all";
    if (!D.cats[cat]) cat = "graphic";
    state.cat = cat;
    var catData = D.cats[cat];
    if (catData.noSide) sub = "all";
    else if (!catData.subs.some(function (s) { return s.id === sub; })) sub = "all";
    state.sub = sub;
  }
  function writeURL() {
    var p = new URLSearchParams(location.search);
    p.set("cat", state.cat);
    if (state.sub && state.sub !== "all") p.set("sub", state.sub); else p.delete("sub");
    history.replaceState(null, "", location.pathname + "?" + p.toString());
  }

  /* ---------------- 一级导航 ---------------- */
  function renderTabs() {
    elTabs.innerHTML = D.order.map(function (id) {
      var c = D.cats[id];
      return '<button class="wg-tab' + (id === state.cat ? " on" : "") + '" data-cat="' + id + '" type="button">' +
        '<span class="en">' + esc(c.label) + "</span>" +
        '<span class="cn">' + esc(c.cn) + "</span>" +
        "</button>";
    }).join("") + '<span class="wg-tab-line" id="wgTabLine"></span>';
    elLine = $("#wgTabLine");
    moveLine();
  }

  function moveLine() {
    var on = $(".wg-tab.on", elTabs);
    if (!on || !elLine) return;
    elLine.style.width = on.offsetWidth + "px";
    elLine.style.transform = "translateX(" + on.offsetLeft + "px)";
    elLine.classList.add("on");
  }

  /* ---------------- 二级导航 ---------------- */
  function renderSide() {
    var cat = D.cats[state.cat];
    var subs = cat.subs || [];
    if (cat.noSide || subs.length <= 1) {
      elSide.style.display = "none"; elSide.innerHTML = "";
      elBody.classList.add("no-side");
      return;
    }
    elSide.style.display = "";
    elBody.classList.remove("no-side");
    elSide.innerHTML = subs.map(function (s, i) {
      return '<button class="wg-side-item' + (s.id === state.sub ? " on" : "") + '" data-sub="' + s.id + '" type="button">' +
        esc(s.cn) + "</button>";
    }).join("");
  }

  /* ---------------- 作品块 ---------------- */
  function ph(item) {
    if (item.src) {
      return '<div class="wg-ph"><img src="' + esc(item.src) + '" alt="' + esc(item.name || "") + '" loading="lazy"></div>';
    }
    return '<div class="wg-ph"><i>' + esc(item.size || "") + "</i></div>";
  }

  function frame(item, styleAspect, mode) {
    var isImg = !!item.src;
    var forced = !!styleAspect;
    var crop = forced && mode !== "long";
    var style = (forced || (!isImg && styleAspect)) && styleAspect ? ' style="aspect-ratio:' + styleAspect + '"' : "";
    var cls = "wg-frame";
    if (isImg) cls += " wg-frame--img";
    if (crop) cls += " wg-frame--crop";
    if (mode === "long") cls += " wg-frame--long";
    return '<div class="' + cls + '"' + style + ">" + ph(item) + "</div>";
  }

  function tile(item, blockType, idx, blockRatio, bkey) {
    var aspect = item.ratio || blockRatio || ((blockType === "long" || item.src) ? "" : "1 / 1");
    var cap = '<div class="wg-cap"><span class="n">' + ("0" + (idx + 1)).slice(-2) + "</span>" +
      "<span>" + esc(item.name || "作品") + "</span>" +
      (item.groupN > 1 ? '<span class="more">' + item.groupN + " 张</span>" : "") + "</div>";
    return '<button class="wg-tile" type="button" data-block="' + blockType + '" data-b="' + (bkey || "") + '" data-idx="' + idx + '">' +
      frame(item, aspect, blockType === "long" ? "long" : "") + cap + "</button>";
  }

  function videoCard(it, i, bkey) {
    return '<button class="wg-vcard" type="button" data-vidx="' + i + '" data-b="' + (bkey || "") + '">' +
      '<div class="wg-vframe" data-ratio="' + (it.ratio || "9/16") + '">' +
      '<span class="ph"' + (it.poster ? ' style="background-image:url(' + esc(it.poster) + ');background-size:cover;background-position:center"' : "") + "></span>" +
      (it.poster ? "" : '<span class="tk">' + esc(it.ratio || "9/16") + "</span>") +
      '<span class="wg-vplay"><svg viewBox="0 0 24 24"><path d="M8 5.5l11 6.5-11 6.5z"/></svg></span>' +
      "</div>" +
      '<div class="wg-vinfo"><div class="t">' + esc(it.name || "视频") + "</div>" +
      (it.meta ? '<div class="m">' + esc(it.meta) + "</div>" : "") + "</div>" +
      "</button>";
  }

  function secHead(title, count) {
    if (!title) return "";
    return '<div class="wg-sec-h"><h3>' + esc(title) + "</h3>" +
      (count ? '<span class="cnt">' + count + "</span>" : "") + "</div>";
  }

  function noteHtml(b) {
    return b.note ? '<p class="wg-note">' + esc(b.note) + "</p>" : "";
  }

  function renderBlock(b) {
    var items = b.items || [];
    var bkey = "b" + (++BSEQ);
    BLOCKS[bkey] = items;
    var out = "";
    switch (b.type) {
      case "banner":
        out += secHead(b.title, "");
        out += '<div class="wg-banner">' + items.map(function (it, i) {
          return tile(it, "banner", i, null, bkey);
        }).join("") + "</div>";
        break;

      case "grid":
        out += secHead(b.title, "");
        if (b.layout === "masonry") {
          out += '<div class="wg-masonry">' + items.map(function (it, i) {
            return tile(it, "grid", i, null, bkey);
          }).join("") + "</div>";
        } else {
          out += '<div class="wg-grid" data-cols="' + (b.cols || 3) + '">' + items.map(function (it, i) {
            return tile(it, "grid", i, null, bkey);
          }).join("") + "</div>";
        }
        break;

      case "long":
        out += secHead(b.title, "");
        out += '<div class="wg-grid wg-grid--long' + (b.ratio ? " wg-grid--ar" : "") + '" data-cols="' + (b.cols || 3) + '">' + items.map(function (it, i) {
          return tile(it, "long", i, b.ratio, bkey);
        }).join("") + "</div>";
        break;

      case "single":
        out += secHead(b.title, "");
        out += '<div class="wg-single">' + items.map(function (it, i) {
          return tile(it, "single", i, null, bkey);
        }).join("") + "</div>";
        break;

      case "equalrow":
        out += secHead(b.title, "");
        out += '<div class="wg-eqrow" data-eqrow>' + items.map(function (it, i) {
          return tile(it, "equalrow", i, null, bkey);
        }).join("") + "</div>";
        break;

      case "figure":
        out += secHead(b.title, "");
        out += '<div class="wg-figure">' + items.map(function (it, i) {
          return tile(it, "figure", i, null, bkey);
        }).join("") + "</div>";
        break;

      case "spread":
        out += secHead(b.title, "");
        out += '<div class="wg-spread" data-spread>' + items.map(function (it, i) {
          return '<button class="wg-tile" type="button" data-block="spread" data-b="' + bkey + '" data-idx="' + i + '"' +
            (i === 0 ? "" : " hidden") + ">" + frame(it, "3 / 2") + "</button>";
        }).join("") +
          '<div class="wg-spread-tabs">' + items.map(function (it, i) {
            return '<button type="button" data-view="' + i + '"' + (i === 0 ? ' class="on"' : "") + ">" +
              esc((it.name || "").replace("三折页 · ", "")) + "</button>";
          }).join("") + "</div></div>";
        break;

      case "video":
        out += secHead(b.title, "");
        out += '<div class="wg-vgrid" data-cols="' + (b.cols || 4) + '">' +
          items.map(function (it, i) { return videoCard(it, i, bkey); }).join("") + "</div>";
        break;

      case "articles":
        out += secHead(b.title, "");
        out += '<div class="wg-articles">' + items.map(function (it, i) {
          return '<button class="wg-art" type="button" data-aidx="' + i + '" data-b="' + bkey + '">' +
            '<span class="no">' + esc(it.no || ("0" + (i + 1)).slice(-2)) + "</span>" +
            '<span class="kind">' + esc(it.kind || "") + "</span>" +
            '<span class="tt">' + esc(it.title || "标题待补充") + "</span>" +
            '<span class="go">阅读 →</span>' +
            "</button>";
        }).join("") + "</div>";
        break;
    }
    return out;
  }

  function renderSection(s) {
    return '<section class="wg-sec" data-sec="' + s.id + '">' +
      (s.blocks || []).map(function (b) {
        return '<div class="wg-blk">' + renderBlock(b) + noteHtml(b) + "</div>";
      }).join("") + "</section>";
  }

  function renderVideoRow(secs) {
    return '<div class="wg-row">' + secs.map(function (s) {
      var b = (s.blocks || [])[0] || {};
      var items = b.items || [];
      var bkey = "b" + (++BSEQ);
      BLOCKS[bkey] = items;
      return '<div class="wg-row-col" data-sec="' + s.id + '">' +
        '<div class="wg-sec-h"><h3>' + esc(b.title || "") + "</h3></div>" +
        '<div class="wg-vgrid" data-cols="1">' + items.map(function (it, i) { return videoCard(it, i, bkey); }).join("") + "</div>" +
        "</div>";
    }).join("") + "</div>";
  }

  function renderContent() {
    var cat = D.cats[state.cat];
    var secs = (cat.sections || []).filter(function (s) {
      return state.sub === "all" || s.id === state.sub;
    });
    if (!secs.length) { elMain.innerHTML = '<div class="wg-empty">该分类暂无作品</div>'; return; }

    var rowIds = (state.sub === "all" && cat.groupRow) ? cat.groupRow : [];
    var rowSecs = secs.filter(function (s) { return rowIds.indexOf(s.id) > -1; });
    var html = "", placed = false;

    secs.forEach(function (s) {
      if (rowIds.indexOf(s.id) > -1) {
        if (!placed) { html += renderVideoRow(rowSecs); placed = true; }
      } else {
        html += renderSection(s);
      }
    });
    elMain.innerHTML = html;
    setTimeout(sizeEqRows, 30);
  }

  /* ---------------- 切换 ---------------- */
  function switchTo(cat, sub) {
    var changedCat = cat !== state.cat;
    var wasScrolled = window.scrollY > 60;
    state.cat = cat;
    state.sub = sub || (changedCat ? "all" : state.sub);
    writeURL();
    renderTabs();
    renderSide();
    elMain.classList.add("is-fading");
    setTimeout(function () {
      renderContent();
      elMain.classList.remove("is-fading");
      if (wasScrolled) scrollToContent();
    }, 170);
  }

  function scrollToContent() {
    var top = elMain.getBoundingClientRect().top + window.scrollY - 108;
    window.scrollTo({ top: top > 0 ? top : 0, behavior: "smooth" });
  }

  /* ---------- 等高行：以容器宽度等比分配，高度一致 ---------- */
  function sizeEqRows() {
    $$("[data-eqrow]").forEach(function (row) {
      var tiles = $$(".wg-tile", row);
      if (window.innerWidth <= 900) {
        row.style.removeProperty("--h");
        tiles.forEach(function (t) { t.style.width = ""; });
        return;
      }
      var imgs = $$("img", row).filter(function (i) { return i.naturalWidth; });
      if (!imgs.length) return;
      var gap = parseFloat(getComputedStyle(row).columnGap) || 16;
      var avail = row.clientWidth - gap * (imgs.length - 1);
      var sum = imgs.reduce(function (a, i) { return a + i.naturalWidth / i.naturalHeight; }, 0);
      var h = Math.floor(avail / sum);
      row.style.setProperty("--h", h + "px");
      imgs.forEach(function (img) {
        var tile = img.closest(".wg-tile");
        if (tile) tile.style.width = Math.floor(h * (img.naturalWidth / img.naturalHeight)) + "px";
      });
    });
  }

  /* ---------------- 弹窗 ---------------- */
  var modal, stage, closeBtn;
  var lb = { list: [], i: 0, mode: null };

  function buildModal() {
    modal = document.createElement("div");
    modal.className = "wg-modal";
    modal.innerHTML =
      '<div class="wg-modal-box">' +
      '<button class="wg-mclose" type="button">关闭 <span aria-hidden="true">ESC</span></button>' +
      '<div class="wg-stage-slot"></div>' +
      "</div>";
    document.body.appendChild(modal);
    stage = $(".wg-stage-slot", modal);
    closeBtn = $(".wg-mclose", modal);

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") return closeModal();
      if (lb.mode === "image" && lb.list.length > 1) {
        if (e.key === "ArrowLeft") navImage(-1);
        if (e.key === "ArrowRight") navImage(1);
      }
    });
  }

  function lockScroll(on) {
    if (on) {
      var sb = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.paddingRight = sb > 0 ? sb + "px" : "";
      document.documentElement.classList.add("is-locked");
    } else {
      document.documentElement.classList.remove("is-locked");
      document.documentElement.style.paddingRight = "";
    }
  }

  function openModal() {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    lockScroll(true);
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    lockScroll(false);
    var v = $("video", modal);
    if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
    setTimeout(function () { if (!modal.classList.contains("open")) stage.innerHTML = ""; }, 320);
  }

  /* 图片 / 长图预览 */
  function openImage(list, idx) {
    lb.mode = "image"; lb.list = list; lb.i = idx;
    renderImage();
    openModal();
  }
  function navImage(d) {
    var n = lb.list.length;
    lb.i = (lb.i + d + n) % n;
    renderImage();
  }
  function renderImage() {
    var it = lb.list[lb.i] || {};
    var isLong = !!it.long;
    var inner;
    if (it.src) {
      inner = '<img src="' + esc(it.src) + '" alt="' + esc(it.name || "") + '">';
    } else {
      var h = isLong ? "1500px" : "560px";
      inner = '<div style="width:min(82vw,760px);height:' + h + ';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:linear-gradient(180deg,#FDFAF8,#F4EAEA);color:#B47D8B;">' +
        '<b style="font:500 15px/1.5 \'PingFang SC\',sans-serif;letter-spacing:.06em;">' + esc(it.name || "作品预览") + "</b>" +
        '<span style="font-size:11px;letter-spacing:.16em;">' + esc(it.size || "") + " · 素材待补充</span>" +
        (isLong ? '<span style="font-size:10.5px;letter-spacing:.16em;color:#C9A6AE;">长图 · 可向下滚动查看</span>' : "") +
        "</div>";
    }
    stage.innerHTML =
      '<div class="wg-mstage' + (isLong ? " is-long" : "") + '">' + inner + "</div>" +
      (lb.list.length > 1
        ? '<button class="wg-mnav wg-mnav--prev" type="button" aria-label="上一张"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>' +
          '<button class="wg-mnav wg-mnav--next" type="button" aria-label="下一张"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>' +
          '<div class="wg-mcount">' + ("0" + (lb.i + 1)).slice(-2) + " / " + ("0" + lb.list.length).slice(-2) + "</div>"
        : "");

    var p = $(".wg-mnav--prev", stage), n = $(".wg-mnav--next", stage);
    if (p) p.addEventListener("click", function () { navImage(-1); });
    if (n) n.addEventListener("click", function () { navImage(1); });
  }

  /* 视频 */
  function openVideo(it) {
    lb.mode = "video"; lb.list = []; lb.i = 0;
    if (it.video) {
      stage.innerHTML = '<div class="wg-mvideo"><video controls preload="metadata" playsinline src="' + esc(it.video) + '"></video></div>';
      var v = $("video", stage);
      v.play().catch(function () {});
    } else {
      var cover = it.poster
        ? ' style="background-image:url(' + esc(it.poster) + ');background-size:cover;background-position:center;position:relative"'
        : "";
      stage.innerHTML = '<div class="wg-mvideo"><div class="wg-vplaceholder"' + cover + ">" +
        (it.poster ? '<span style="position:absolute;inset:0;background:rgba(21,17,19,.72)"></span>' : "") +
        '<b style="position:relative">' + esc(it.name || "视频") + "</b>" +
        '<span style="position:relative">' + esc(it.ratio || "9/16") + " · 视频文件待接入</span>" +
        "</div></div>";
    }
    openModal();
  }

  /* 文章正文 */
  function bodyHtml(it) {
    if (it.body && it.body.length) {
      var t = (it.title || "").trim();
      var paras = it.body.filter(function (p) { return p.trim() !== t; });
      return paras.map(function (p, i) {
        return "<p" + (i === 0 ? ' class="lead"' : "") + ">" + esc(p) + "</p>";
      }).join("");
    }
    return "<p>正文待补充。</p>" +
      '<div class="ph-note">后续把真实文章按段落填入 <code>works-data.js</code> 的 <code>body</code> 字段即可自动套用标题层级、行高与阅读宽度。</div>';
  }

  /* 文章 */
  function openArticle(it) {
    lb.mode = "article"; lb.list = []; lb.i = 0;
    stage.innerHTML = '<div class="wg-marticle"><div class="wg-article-scroll">' +
      '<div class="kind">' + esc(it.kind || "") + "</div>" +
      "<h2>" + esc(it.title || "标题待补充") + "</h2>" +
      '<div class="meta">' + esc(it.meta || "文案作品") + "</div>" +
      '<div class="body">' + bodyHtml(it) + "</div></div></div>";
    var sc = $(".wg-article-scroll", stage);
    openModal();
    if (sc) sc.scrollTop = 0;
  }

  /* ---------------- 事件 ---------------- */
  function bind() {
    elTabs.addEventListener("click", function (e) {
      var t = e.target.closest(".wg-tab");
      if (!t || t.dataset.cat === state.cat) return;
      switchTo(t.dataset.cat, "all");
    });

    elSide.addEventListener("click", function (e) {
      var b = e.target.closest(".wg-side-item");
      if (!b || b.dataset.sub === state.sub) return;
      state.sub = b.dataset.sub;
      writeURL();
      renderSide();
      var wasScrolled2 = window.scrollY > 60;
      elMain.classList.add("is-fading");
      setTimeout(function () {
        renderContent();
        elMain.classList.remove("is-fading");
        if (wasScrolled2) scrollToContent();
      }, 170);
    });

    elMain.addEventListener("click", function (e) {
      var spreadBtn = e.target.closest("[data-view]");
      if (spreadBtn) {
        var wrap = spreadBtn.closest("[data-spread]");
        var vi2 = Number(spreadBtn.dataset.view);
        $$("[data-view]", wrap).forEach(function (b) { b.classList.toggle("on", b === spreadBtn); });
        $$(".wg-tile", wrap).forEach(function (t, i) { t.hidden = i !== vi2; });
        return;
      }

      var vcard = e.target.closest(".wg-vcard");
      if (vcard) {
        var vitems = BLOCKS[vcard.dataset.b] || [];
        openVideo(vitems[Number(vcard.dataset.vidx)] || {});
        return;
      }

      var art = e.target.closest(".wg-art");
      if (art) {
        var aitems = BLOCKS[art.dataset.b] || [];
        openArticle(aitems[Number(art.dataset.aidx)] || {});
        return;
      }

      var tl = e.target.closest(".wg-tile");
      if (tl) {
        var idx = Number(tl.dataset.idx);
        var all = (BLOCKS[tl.dataset.b] || []).slice();
        var cur = all[idx];
        if (cur && cur.group) {
          var grp = all.filter(function (x) { return x.group === cur.group; });
          /* 同组作品尚未逐张录入时，按 groupN 生成占位序列，保证切换逻辑可用 */
          if (grp.length === 1 && cur.groupN > 1) {
            grp = [];
            for (var k = 0; k < cur.groupN; k++) {
              grp.push({ name: (cur.name || "作品") + " · " + (k + 1), size: cur.size, src: cur.src, long: cur.long });
            }
          }
          all = grp; idx = 0;
        }
        openImage(all, idx);
      }
    });

    /* 长图：悬浮自动向下滚动 */
    elMain.addEventListener("mouseover", function (e) {
      var f = e.target.closest(".wg-frame--long");
      if (!f || f.contains(e.relatedTarget)) return;
      var box = $(".wg-ph", f);
      if (!box) return;
      var dist = box.scrollHeight - f.clientHeight;
      if (dist < 30) return;
      var dur = Math.min(26, Math.max(3, dist / 110));
      box.style.transition = "transform " + dur + "s linear";
      box.style.transform = "translateY(-" + dist + "px)";
    });
    elMain.addEventListener("mouseout", function (e) {
      var f = e.target.closest(".wg-frame--long");
      if (!f || f.contains(e.relatedTarget)) return;
      var box = $(".wg-ph", f);
      if (!box) return;
      box.style.transition = "transform .55s cubic-bezier(.22,1,.36,1)";
      box.style.transform = "translateY(0)";
    });

    window.addEventListener("resize", function () { moveLine(); sizeEqRows(); });
    elMain.addEventListener("load", sizeEqRows, true);
    window.addEventListener("scroll", function () {
      elTop.classList.toggle("is-stuck", window.scrollY > 4);
      /* 分类导航滚出视口后隐藏指示线，避免顶部残留一条粉线 */
      if (elLine) {
        var tb = elTabs.getBoundingClientRect().bottom;
        elLine.style.opacity = tb < elTop.offsetHeight + 6 ? "0" : "";
      }
    }, { passive: true });
  }

  /* ---------------- 启动 ---------------- */
  readURL();
  if (D.cats[state.cat].noSide && (new URLSearchParams(location.search)).get("sub")) writeURL();
  buildModal();
  renderTabs();
  renderSide();
  renderContent();
  bind();
  window.addEventListener("load", moveLine);
  setTimeout(moveLine, 120);
})();
