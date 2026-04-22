// ===== 題庫資料 =====
// 8 題：6 題 4 選項 + 2 題 3 選項
// 最高分 = 6×4 + 2×3 = 30, 最低分 = 8
// 6 個結果，區間寬度 = ceil((30-8)/6) = ceil(3.67) = 4
// Tier 1: 27-30 | Tier 2: 23-26 | Tier 3: 19-22
// Tier 4: 15-18 | Tier 5: 11-14 | Tier 6: 8-10

const questions = [
  {
    id: 1,
    question: "你剛在社群上看到一則超扯的假新聞，你的第一反應是？",
    options: [
      { text: "立刻寫一篇 3000 字打臉文，配上 20 個引用來源", score: 4 },
      { text: "轉發到群組，加一句「你們怎麼看？」帶起討論", score: 3 },
      { text: "默默按下檢舉，然後繼續滑手機", score: 2 },
      { text: "沒差啊，反正網路上什麼都有，看看就好", score: 1 }
    ]
  },
  {
    id: 2,
    question: "朋友標記你參加一個「年度社群影響力大賞」，你會？",
    options: [
      { text: "馬上開始拉票，發限動、丟群組、威逼利誘全來", score: 4 },
      { text: "害羞地回「不用啦」但偷偷看票數有沒有增加", score: 3 },
      { text: "已讀不回，假裝沒看到", score: 2 },
      { text: "封鎖那位朋友（開玩笑的...吧？）", score: 1 }
    ]
  },
  {
    id: 3,
    question: "你的貼文突然爆紅，留言湧進 500 則！你最先做什麼？",
    options: [
      { text: "一則則認真回覆，連酸民都要禮貌回應展現格局", score: 4 },
      { text: "截圖發限動，表演一下「天啊好意外」", score: 3 },
      { text: "默默看留言，笑一笑就關掉通知", score: 2 },
      { text: "被嚇到刪文，覺得太多人看到壓力好大", score: 1 }
    ]
  },
  {
    id: 4,
    question: "有品牌想找你業配一款商品，但你根本沒用過。你的態度？",
    options: [
      { text: "先試用再決定，品質不好寧可不接", score: 3 },
      { text: "二話不說接下！先賺了再說", score: 2 },
      { text: "什麼？有人想找我業配？你確定沒找錯人？", score: 1 }
    ]
  },
  {
    id: 5,
    question: "你跟網友筆戰時，對方丟出一個你回不了的神邏輯，你會？",
    options: [
      { text: "承認說得有理，並補充自己的觀點讓討論更完整", score: 4 },
      { text: "偷偷刪留言，假裝什麼都沒發生", score: 3 },
      { text: "回一句「你講得很好，下次不要再講了」", score: 2 },
      { text: "直接關掉手機，出門摸草觸地回血", score: 1 }
    ]
  },
  {
    id: 6,
    question: "如果讓你選一個社群超能力，你會選？",
    options: [
      { text: "每則貼文自帶 10 萬讚的「爆紅光環」", score: 4 },
      { text: "能看穿每個人按讚背後真實想法的「讀心術」", score: 3 },
      { text: "發文後可以讓特定的人看不到的「隱形斗篷」", score: 2 },
      { text: "直接關閉所有社群的「一鍵清淨」", score: 1 }
    ]
  },
  {
    id: 7,
    question: "你一週不發社群動態，朋友的反應是？",
    options: [
      { text: "馬上打電話來問你是不是出事了", score: 4 },
      { text: "傳私訊說「你怎麼最近都沒po文？」", score: 3 },
      { text: "他們大概三個月後才會發現...", score: 2 },
      { text: "朋友？我在網路上沒有朋友", score: 1 }
    ]
  },
  {
    id: 8,
    question: "你心目中「社群影響力」最重要的是什麼？",
    options: [
      { text: "能發起話題，讓大家一起討論重要的事", score: 3 },
      { text: "被很多人追蹤，走到哪都被認出來", score: 2 },
      { text: "安安靜靜地過自己的生活就好了", score: 1 }
    ]
  }
];

// ===== 結果對照表 =====
function getResult(score) {
  if (score >= 27) {
    return {
      title: "帶風向之神",
      subtitle: "社群影響力指數 98%",
      image: "images/tier1.png",
      description: "你就是社群宇宙的中心！一發文就能讓整個時間軸為你轉動，留言區永遠比菜市場還熱鬧。你不只帶風向，你就是風本人。小心別打噴嚏，不然全網都會跟著感冒。",
      tags: ["#意見領袖", "#一呼百應", "#流量密碼", "#風向製造機", "#社群之王"],
      gradient: "gradient-tier1"
    };
  } else if (score >= 23) {
    return {
      title: "話題引爆王",
      subtitle: "社群影響力指數 82%",
      image: "images/tier2.png",
      description: "你有種神奇的能力——隨便丟一個話題出去，大家就會開始吵成一團（的那種好的討論啦）。你是社群上的催化劑，總能在最好的時機點燃最有趣的火花，雖然有時候也會不小心燒到自己。",
      tags: ["#話題製造者", "#討論發起人", "#社群催化劑", "#熱度擔當", "#內容創作者"],
      gradient: "gradient-tier2"
    };
  } else if (score >= 19) {
    return {
      title: "佛系網紅",
      subtitle: "社群影響力指數 64%",
      image: "images/tier3.png",
      description: "你在社群上的存在感恰到好處——不會強到讓人想封鎖你，也不會弱到讓人忘記你。你是那種偶爾發一篇就能引起小迴響的人，走的是「不刻意經營但就是有粉」的佛系路線。",
      tags: ["#佛系經營", "#隨緣網紅", "#氣質路線", "#低調有料", "#自然流量"],
      gradient: "gradient-tier3"
    };
  } else if (score >= 15) {
    return {
      title: "精準狙擊手",
      subtitle: "社群影響力指數 47%",
      image: "images/tier4.png",
      description: "你不常發文，但每次出手都是精準打擊。你的留言總是能一針見血說到重點，讓人忍不住截圖分享。你屬於「沉默的力量型」選手，雖然聲量不大，但說出來的話份量十足。",
      tags: ["#精準留言", "#沉默的力量", "#一針見血", "#截圖王", "#低調實力派"],
      gradient: "gradient-tier4"
    };
  } else if (score >= 11) {
    return {
      title: "快樂按讚仙",
      subtitle: "社群影響力指數 28%",
      image: "images/tier5.png",
      description: "你是社群世界裡最溫暖的存在——永遠都在按讚、偶爾留個貼圖、從不筆戰。你的影響力體現在「讓發文者覺得被在乎」上，雖然沒有自己的流量，但你是每個創作者最愛的忠實粉絲。",
      tags: ["#按讚達人", "#暖心粉絲", "#貼圖大師", "#和平使者", "#默默支持"],
      gradient: "gradient-tier5"
    };
  } else {
    return {
      title: "深海潛水員",
      subtitle: "社群影響力指數 8%",
      image: "images/tier6.png",
      description: "如果社群是一片海洋，你就是在海溝最深處悠哉生活的深海魚。你的帳號可能一年更新一次大頭貼，朋友甚至懷疑你是不是已經搬到深山修行。但你很自在，因為你知道——沒有社群焦慮，就是最大的自由。",
      tags: ["#深海潛水員", "#佛到出家", "#社恐冠軍", "#已讀不回", "#離線快樂"],
      gradient: "gradient-tier6"
    };
  }
}

// ===== 狀態管理 =====
let currentQuestion = 0;
let scoreHistory = [];
let totalScore = 0;

// ===== 頁面切換 =====
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById(pageId);
  page.classList.add('active');
  window.scrollTo(0, 0);
}

// ===== 開始測驗 =====
function startQuiz() {
  currentQuestion = 0;
  scoreHistory = [];
  totalScore = 0;
  showPage('page-quiz');
  renderQuestion();
}

// ===== 渲染題目 =====
function renderQuestion() {
  const q = questions[currentQuestion];
  const total = questions.length;

  document.getElementById('progress-text').textContent = `${currentQuestion + 1} / ${total}`;
  document.getElementById('progress-bar-fill').style.width = `${((currentQuestion + 1) / total) * 100}%`;

  const backBtn = document.getElementById('btn-back');
  if (currentQuestion === 0) {
    backBtn.classList.add('hidden');
  } else {
    backBtn.classList.remove('hidden');
  }

  document.getElementById('question-text').textContent = q.question;

  const optionsList = document.getElementById('options-list');
  optionsList.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `
      <span class="option-letter">${letters[idx]}</span>
      <span class="option-text">${opt.text}</span>
    `;
    btn.addEventListener('click', () => selectAnswer(opt.score));
    optionsList.appendChild(btn);
  });

  // 小動畫
  const area = document.getElementById('question-area');
  area.style.animation = 'none';
  area.offsetHeight; // force reflow
  area.style.animation = 'fadeInUp 0.35s ease forwards';
}

// ===== 選擇答案 =====
function selectAnswer(score) {
  scoreHistory.push(score);
  totalScore += score;
  currentQuestion++;

  if (currentQuestion < questions.length) {
    renderQuestion();
  } else {
    showLoading();
  }
}

// ===== 回上一題 =====
function goBack() {
  if (currentQuestion <= 0) return;
  currentQuestion--;
  const lastScore = scoreHistory.pop();
  totalScore -= lastScore;
  renderQuestion();
}

// ===== 載入動畫 =====
function showLoading() {
  showPage('page-loading');
  const bar = document.getElementById('loading-bar-fill');
  bar.style.width = '0%';

  setTimeout(() => { bar.style.width = '30%'; }, 200);
  setTimeout(() => { bar.style.width = '65%'; }, 800);
  setTimeout(() => { bar.style.width = '90%'; }, 1400);
  setTimeout(() => {
    bar.style.width = '100%';
    setTimeout(() => showResult(), 300);
  }, 2000);
}

// ===== 顯示結果 =====
function showResult() {
  const result = getResult(totalScore);

  document.getElementById('result-title').textContent = result.title;
  document.getElementById('result-subtitle').textContent = result.subtitle;
  document.getElementById('result-image').src = result.image;
  document.getElementById('result-desc').textContent = result.description;

  const tagsEl = document.getElementById('result-tags');
  tagsEl.innerHTML = '';
  result.tags.forEach(tag => {
    const span = document.createElement('span');
    span.className = 'result-tag';
    span.textContent = tag;
    tagsEl.appendChild(span);
  });

  // 套用漸層 class
  const card = document.getElementById('result-card');
  card.className = 'result-card';

  showPage('page-result');

  // 3 秒後顯示蓋版廣告
  setTimeout(showOverlayAd, 3000);
}

// ===== 蓋版廣告 =====
function showOverlayAd() {
  const overlay = document.getElementById('overlay-ad');
  const btn = document.getElementById('overlay-close');
  const countdown = document.getElementById('overlay-countdown');
  overlay.classList.add('active');
  btn.disabled = true;

  let sec = 5;
  countdown.textContent = sec;
  const timer = setInterval(() => {
    sec--;
    countdown.textContent = sec;
    if (sec <= 0) {
      clearInterval(timer);
      btn.disabled = false;
      countdown.textContent = '✕';
      btn.onclick = () => overlay.classList.remove('active');
    }
  }, 1000);
}

// ===== 重新測驗 =====
function restartQuiz() {
  startQuiz();
}

// ===== 社群分享 =====

function isLineIAB() {
  return /Line/i.test(navigator.userAgent);
}

function isMobile() {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

function copyTextFallback(str) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(str).catch(() => execCopyFallback(str));
  }
  return execCopyFallback(str);
}

function execCopyFallback(str) {
  return new Promise((resolve) => {
    const ta = document.createElement('textarea');
    ta.value = str;
    ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;';
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try { document.execCommand('copy'); } catch(e) {}
    document.body.removeChild(ta);
    resolve();
  });
}

function openUrl(url) {
  window.open(url, '_blank');
}

// 不可加 async！
function shareTo(platform) {
  const url = window.location.href;
  const result = getResult(totalScore);
  const text = `我在「網路社群意見領袖」測驗中是【${result.title}】！${result.subtitle}。你也來測測看！🔥`;
  const fullText = encodeURIComponent(text + ' ' + url);

  if (platform === 'copy') {
    copyTextFallback(text + '\n' + url).then(() => {
      showShareToast('✅ 已複製到剪貼簿！');
    });
    return;
  }

  if (platform === 'ig') {
    copyTextFallback(text + ' ' + url).then(() => {
      showShareToast('📸 文字已複製！請到 IG 限動或貼文手動貼上');
      setTimeout(() => {
        if (isMobile()) { window.location.href = 'instagram://app'; }
        else { openUrl('https://www.instagram.com/'); }
      }, 600);
    });
    return;
  }

  let shareUrl = '';
  switch (platform) {
    case 'line':
      if (isMobile()) {
        shareUrl = `line://msg/text/${encodeURIComponent(text + '\n' + url)}`;
      } else if (isLineIAB()) {
        shareUrl = `https://line.me/R/share?text=${fullText}`;
      } else {
        shareUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
      }
      break;
    case 'threads':
      shareUrl = `https://www.threads.net/intent/post?text=${fullText}`;
      break;
    case 'fb':
      if (isMobile()) {
        window.location.href = `fb://share/?link=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`;
        setTimeout(() => {
          window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`, '_blank');
        }, 1500);
        return;
      }
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`;
      break;
  }
  if (shareUrl) {
    if (platform === 'line' && isMobile()) {
      window.location.href = shareUrl;
    } else {
      openUrl(shareUrl);
    }
  }
}

function showShareToast(msg) {
  const toast = document.getElementById('share-toast');
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 4000);
}

// ===== 結果圖截圖儲存 =====

function downloadCanvasImage(canvas, filename) {
  try {
    canvas.toBlob(function(blob) {
      if (!blob) { fallbackDataURLDownload(canvas, filename); return; }
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(blobUrl); }, 500);
    }, 'image/png');
  } catch(e) {
    fallbackDataURLDownload(canvas, filename);
  }
}

function fallbackDataURLDownload(canvas, filename) {
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { document.body.removeChild(a); }, 500);
}

function showImageOverlay(dataUrl) {
  const old = document.getElementById('img-overlay');
  if (old) old.remove();
  const overlay = document.createElement('div');
  overlay.id = 'img-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.92);z-index:10000;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;';
  overlay.innerHTML = `
    <img src="${dataUrl}" alt="結果圖" style="max-width:92%;max-height:70vh;border:3px solid #1a1a1a;box-shadow:6px 6px 0 #1a1a1a;">
    <p style="color:#ccc;margin-top:20px;font-size:15px;">📸 請長按圖片儲存</p>
    <button onclick="document.getElementById('img-overlay').remove()" style="margin-top:16px;color:#f59e0b;font-size:14px;background:#1a1a1a;border:2px solid #f59e0b;padding:12px 24px;cursor:pointer;font-weight:700;">← 返回</button>
  `;
  document.body.appendChild(overlay);
}

let _saving = false;
async function saveResultImage() {
  if (_saving) return;
  _saving = true;
  try {
    const card = document.getElementById('result-card');
    const canvas = await html2canvas(card, { backgroundColor: null, scale: 2 });

    if (isLineIAB()) {
      const dataUrl = canvas.toDataURL('image/png');
      showImageOverlay(dataUrl);
      _saving = false;
      return;
    }

    downloadCanvasImage(canvas, 'social-leader-result.png');
    showShareToast('✅ 結果圖已儲存！');
  } catch(e) {
    showShareToast('⚠️ 下載失敗，請手動截圖');
  } finally {
    _saving = false;
  }
}
