from datetime import datetime
from zoneinfo import ZoneInfo
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

app = FastAPI()

# ✅ 先に API ルートを登録
@app.get("/api/time")
def get_time():
    tz = ZoneInfo("Asia/Tokyo")
    now = datetime.now(tz)
    return {
        "greeting": "ハロー",
        "time_iso": now.isoformat(),
        "time_jst": now.strftime("%Y-%m-%d %H:%M:%S"),
    }

# ✅ 最後に静的ファイルを / に mount（index.html を返す）
app.mount("/", StaticFiles(directory="static", html=True), name="static")
