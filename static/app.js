const $title = document.getElementById("title");
const $time = document.getElementById("time");
const $status = document.getElementById("status");
const $btn = document.getElementById("refresh");
const $auto = document.getElementById("auto");
let timer = null;

async function loadTime() {
  $status.textContent = "読み込み中…";
  try {
    const res = await fetch("/api/time", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    $title.textContent = data.greeting;      // "ハロー"
    $time.textContent = data.time_jst;       // 例: 2025-09-21 15:20:05
    $status.textContent = "最新のサーバー時刻を表示中";
  } catch (err) {
    console.error(err);
    $status.textContent = "取得に失敗しました。サーバーが起動しているか確認してください。";
  }
}

$btn.addEventListener("click", loadTime);
$auto.addEventListener("change", (e) => {
  if (e.target.checked) {
    timer = setInterval(loadTime, 5000);
    loadTime();
  } else {
    clearInterval(timer);
    timer = null;
  }
});

// 初回読み込み
loadTime();
