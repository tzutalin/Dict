/* EN / 中文 (Simplified) switch for the landing page. English is read from the DOM; only Chinese lives here. */
(function () {
  "use strict";

  var ZH = {
    "skip": "跳到正文",
    "nav.features": "功能",
    "nav.how": "使用方式",
    "nav.screens": "截图",
    "nav.faq": "常见问题",
    "nav.support": "支持",
    "nav.privacy": "隐私",
    "hero.title": "中英词典，<br>没有网络也能查",
    "hero.sub": "字典是一款免费的离线词典和单词学习 App，支持 iPhone、Mac 和 Android。中英双向查词，备考练习，所有数据只留在你的手机上。",
    "store.apple": "在 App Store 下载",
    "store.mac": "在 Mac App Store 下载",
    "store.play": "在 Google Play 获取",
    "store.soon": "即将上线",
    "proof.offline": "离线可用",
    "proof.private": "无账号、无广告、无追踪",
    "proof.free": "免费",
    "alt.decks": "字典的闪卡卡组列表",
    "alt.search": "字典的搜索页，输入时显示自动补全",
    "alt.practice": "字典的拼写练习页",
    "alt.icon": "字典 App 图标",
    "benefits.eyebrow": "为什么选字典",
    "benefits.title": "安静好用的词典，不打扰你",
    "benefits.sub": "打开快，查得快，也帮你把单词记住。",
    "b1.t": "没有信号也能用",
    "b1.p": "查词、发音和练习都在手机上完成。飞机上、地铁里、出国在外，都能照常使用。",
    "b2.t": "边输入边出结果",
    "b2.p": "输入时就会出现自动补全和拼写建议，搜索设计目标是在约 2 毫秒内完成。",
    "b3.t": "双向查词，简繁皆可",
    "b3.p": "可以搜英文或中文，简体或繁体都行，结果按你习惯的字形显示。",
    "b4.t": "例句能听",
    "b4.p": "每个词条都有例句、词形变化、同义词，还能用美式或英式发音朗读。",
    "b5.t": "查过的词，顺手学会",
    "b5.p": "把单词加入卡组，按间隔重复复习；也可以做拼写、听写和选义练习，直到真正掌握。",
    "b6.t": "隐私从设计开始",
    "b6.p": "没有账号、广告和统计。历史记录与学习进度不会离开设备，点一下就能清除。",
    "how.eyebrow": "使用方式",
    "how.title": "从第一个字母，到记住一个词",
    "s1.t": "用任何语言输入",
    "s1.p": "输入英文、简体或繁体中文都可以，联想和拼写纠正会立刻出现；习语即使说法略有不同也能找到。",
    "s2.t": "阅读完整词条",
    "s2.p": "查看中文释义、英文释义、词形变化、同义词和例句，点喇叭就能听发音，还可以写下自己的笔记。",
    "s3.t": "收藏并练习",
    "s3.p": "加星标、放进卡组或直接练习。字典会安排复习时间，难记的词会更早出现。",
    "exam.title": "为你要考的考试备词",
    "exam.p": "直接练习某一份考试词库，做错的词会自动收进错题本。同一个词连续答对三次，就算掌握。",
    "exam.zk": "中考",
    "exam.gk": "高考",
    "exam.cet4": "四级",
    "exam.cet6": "六级",
    "exam.ky": "考研",
    "screens.eyebrow": "截图",
    "screens.title": "看看实际界面",
    "aria.prev": "上一组截图",
    "aria.next": "下一组截图",
    "aria.gallery": "应用截图",
    "g1.alt": "带自动补全的搜索页", "g1.t": "查词", "g1.p": "输入时提供自动补全和拼写建议。",
    "g2.alt": "带释义和例句的词条页", "g2.t": "词条", "g2.p": "释义、词形变化、例句、发音和你的笔记。",
    "g3.alt": "输入中文并查到英文结果", "g3.t": "中文查英文", "g3.p": "用简体或繁体输入中文，找到对应的英文单词。",
    "g4.alt": "拼写练习", "g4.t": "练习", "g4.p": "拼写、听写和选义练习。",
    "g5.alt": "闪卡卡组列表", "g5.t": "卡组", "g5.p": "按间隔重复安排的闪卡。",
    "g6.alt": "设置页，包含界面语言、中文字形、发音和隐私", "g6.t": "设置", "g6.p": "界面语言、中文字形、口音和隐私。",
    "tagline": "词典不该要信号、要账号，更不该靠广告才肯帮你。字典把每个词、每份词库、每张卡片都留在你的手机里，想到就能查。",
    "faq.eyebrow": "常见问题",
    "faq.title": "你可能想问的",
    "q1": "字典需要联网吗？",
    "a1": "不需要。词典、搜索、发音和练习都能离线使用。唯一可能用到网络的是 Android 上的翻译模型，只有在你主动选择下载时才会联网。",
    "q2": "字典会收集我的数据吗？",
    "a2": "不会。字典没有账号、广告、统计或追踪。历史、收藏、卡组和进度只保存在你的设备上，也可以随时在设置中清除。详情请看<a href=\"privacy.html\">隐私政策</a>。",
    "q3": "支持哪些语言？",
    "a3": "支持英译中和中译英。可以输入英文、简体中文或繁体中文，结果按你偏好的字形显示。应用界面提供 English、简体中文和繁體中文。",
    "q4": "包含哪些考试词库？",
    "a4": "中考、高考、四级、六级、考研、托福、雅思和 GRE。",
    "q5": "练习和闪卡怎么用？",
    "a5": "练习分为拼写、听写和选义三种。同一个词连续答对三次，就算掌握。闪卡卡组采用基于 SM 2 的间隔重复，难记的卡片会更早回来。",
    "q6": "句子翻译是怎么做到的？",
    "a6": "在 iPhone 上，字典使用 Apple 的本机翻译，系统可能会下载一次语言模型。在 Android 上，你可以选择下载离线翻译模型，之后文本都在设备上翻译。",
    "q7": "字典免费吗？",
    "a7": "是的，字典免费。",
    "q8": "词典数据从哪里来？",
    "a8": "字典基于开放数据集构建：ECDICT、CC CEDICT、Tatoeba、WordNet、OpenCC、Wiktionary 和 CMUdict。完整的署名与许可见<a href=\"licenses.html\">数据来源页</a>。",
    "q9": "支持哪些设备？",
    "a9": "字典有适用于 iOS 17 及以上 iPhone 和 iPad 的原生应用、适用于 macOS 14 及以上（Apple 芯片和 Intel）的原生 Mac 应用，以及适用于 Android 8.0 及以上的原生应用。",
    "q10": "什么时候可以下载？",
    "a10": "字典已在 App Store 上架，支持 iPhone 和 iPad。Mac 版正在 App Store 审核中，上架后会出现在同一个 App Store 页面。Google Play 的上架页面还没有开放，开放后本页的按钮会立刻变为可点击。",
    "q11": "能把收藏转移到另一台设备吗？",
    "a11": "可以。在“收藏”中选择“导出到剪贴板”，再通过隔空投送或消息把列表发到另一台设备，在那里选择“导入收藏”并粘贴即可。列表是每行一个词的纯文本，所以 iPhone、Mac 和 Android 之间都能互传。",
    "final.title": "把字典装进手机",
    "final.p": "免费、离线、注重隐私。几秒钟就能查第一个词。",
    "footer.about": "适用于 iPhone、Mac 和 Android 的离线中英词典与单词学习 App。",
    "footer.links": "链接",
    "footer.sources": "数据来源",
    "footer.issues": "GitHub 问题反馈",
    "footer.attr": "词典数据来自 ECDICT、CC CEDICT、Tatoeba、WordNet、OpenCC、Wiktionary 和 CMUdict。许可信息见<a class=\"inline\" href=\"licenses.html\">数据来源</a>。",
    "footer.tm": "Apple、Apple 标志、App Store、iPhone 和 Mac 是 Apple Inc. 的商标。Google Play 和 Android 是 Google LLC 的商标。"
  };

  var META = {
    en: {
      title: "Dict 字典: offline English and Chinese dictionary for iPhone, Mac and Android",
      desc: "Dict is a free offline English and Chinese dictionary and vocabulary app. Look up words in both directions, practice for exams, and keep everything private on your phone."
    },
    zh: {
      title: "字典 Dict：iPhone、Mac 和 Android 离线中英词典",
      desc: "字典是一款免费的离线中英词典和单词学习 App。中英双向查词，备考练习，所有数据只留在你的手机上。"
    }
  };

  var cache = new WeakMap();
  var current = "en";

  function store(el, key, get) {
    var c = cache.get(el) || {};
    if (!(key in c)) { c[key] = get(); cache.set(el, c); }
    return c[key];
  }

  function apply(lang) {
    current = lang;
    var zh = lang === "zh";
    document.documentElement.lang = zh ? "zh-Hans" : "en";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var en = store(el, "html", function () { return el.innerHTML; });
      if (k === "tagline") {
        el.setAttribute("data-text", zh ? ZH[k] : store(el, "text", function () { return el.getAttribute("data-text"); }));
        return;
      }
      el.innerHTML = zh && ZH[k] != null ? ZH[k] : en;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var en = store(el, "alt", function () { return el.getAttribute("alt"); });
      var k = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", zh && ZH[k] ? ZH[k] : en);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var en = store(el, "aria", function () { return el.getAttribute("aria-label"); });
      var k = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", zh && ZH[k] ? ZH[k] : en);
    });
    document.querySelectorAll("img[data-shot]").forEach(function (img) {
      img.setAttribute("src", "assets/screens/" + (zh ? "zh" : "en") + "-" + img.getAttribute("data-shot") + ".png");
    });

    var m = META[lang];
    document.title = m.title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", m.desc);

    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    if (window.dictBuildTagline) window.dictBuildTagline();
    try { localStorage.setItem("dict-lang", lang); } catch (e) {}
  }

  document.querySelectorAll(".lang-toggle button").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); });
  });

  var initial = "en";
  try {
    var q = new URLSearchParams(location.search).get("lang");
    var saved = localStorage.getItem("dict-lang");
    initial = q === "zh" || q === "en" ? q : saved === "zh" ? "zh" : /^zh/i.test(navigator.language || "") && !saved ? "zh" : "en";
  } catch (e) {}
  if (initial === "zh") apply("zh");
})();
