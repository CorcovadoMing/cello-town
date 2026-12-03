# 弓弦小鎮 Next｜分層圖像素材

[素材清單](manifest.json)追蹤每個元件。以已核准的戶外構圖為錨點，先試一張高清純背景和一株獨立大葉植物，再把同一流程用到其他元件。名單可擴充；先讓首件對位和擺動通過，不把待做項目當作已完成。

- **一次一件**：背景保留固定的地形、道路、屋體和岸線，不烘焙角色、植物、天氣及會改變的影子。可動元件以獨立透明 PNG 保存；同一角色的方向組可以同屬一組素材。複合樹冠或花叢如需獨立擺動，須在移植前繼續拆成有穩定 ID 的部件，不以首張合成照取代元件。
- **檔案保存**：原始 PNG 不改採樣，放到清單的 `path`；原稿若重做留有版號的新檔，另外更新清單，不覆寫已採用稿。逐件記狀態、像素尺寸、SHA-256、錨點及驗收要點；透明稿保留原始 Alpha。生成排隊以外的瞬時狀態不為每次輪詢做 Git 提交。
- **狀態**：`queued` 尚無檔；`generated` 有獨立原稿及校驗資料，尚未通過對位與外觀驗收；`accepted` 驗收通過但未必進遊戲；`integrated` 已有遊戲接線與驗證。畫面的大改仍先給並排預覽、確認後才替換。
- **驗收**：同一鏡頭核對靜止構圖、關閉前景後的底圖、組回及動畫。實際檢查透明稿沒有烘焙地面或方形底色，不把放大插值當成較高原生解析度。標記 `accepted` 或 `integrated` 時加一條 `review` 說明；除非有實測，不宣稱一比一相符。
- 此目錄先保存原始素材，不會由 Pages 部署成遊戲畫面。已採用的播放用檔由遊戲的資源管線管理；不碰正式及舊實驗版。

整個小鎮納入重建：俯視遊玩、定點觀景、琴房、演奏取景、換裝，以及角色和可互動道具。獨立素材再組場景；風、陰影、倒影、雨和貓狗行為在執行時更新。先對照舊實驗版實際功能與存檔，逐項驗收後再切換，不拿畫面替代玩法。

## 替換尺寸

每個元件都有兩套像素尺寸，不能混用：

| 欄位 | 意義 |
| --- | --- |
| `targetPng` | 最終輸出 PNG 的固定寬高。角色與衣物以單一畫格為單位，比例或錨點不能每幀重新猜。 |
| `placement.boxPx` | 在場景基準上的顯示寬高，不是手機上的 CSS 像素，也不等於碰撞範圍。 |
| `placement.pivotInBoxPx` | 以顯示框左上角為原點的錨點；如樹根、葉柄、腳底或門軸。固定物另記場景位置，動態物由物件座標驅動。 |
| `sourceMinimumPx` | 特別要求原生高清時的下限。實際生成寬高另記，不以放大冒充原生尺寸。 |

例如純背景的替換輸出為 **1672 × 941 px**；首株右側大葉植物輸出 **620 × 418 px**，在場景占 **310 × 209 px**，葉柄錨點是場景的 **(1441, 654)**。有既有實作依據的規格標成 `fixed`；未進場或未核定構圖的尺寸標成 `draft`，先提供生成目標，不假裝已驗收。保留現有源檔的原生尺寸，輸出不同規格時另存。

[已生成圖庫](gallery.md)會在每批加入原檔時同步更新，可直接在 GitHub 點開查看。圖庫不列出不存在的預覽。

## 按物件查詢與抽換

在 GitHub 先開 [場景素材索引](scene-index.md)，再點選原檔。索引涵蓋這個目錄的 PNG、遊戲引用的內嵌 PNG、以及合成底圖與程式圖層。找「木屋」時，會分開看到門扇、室內門洞、外燈和燈後石牆，而不是只找到整張背景。原生 Atlas 的每格有自己的查詢 ID；資料包含取樣矩形、定位與原圖連結。

```sh
node art/next/scene-assets.mjs list lantern
node art/next/scene-assets.mjs show cottage-lantern-native
node art/next/scene-assets.mjs export cottage-lantern-native /tmp/lantern.png
node art/next/scene-assets.mjs export atlas:pond-lilies:bloom /tmp/bloom.png
node art/next/scene-assets.mjs replace cottage-lantern-native /tmp/edited.png
node art/next/scene-assets.mjs replace cottage-lantern-native /tmp/edited.png --write
node art/next/scene-assets.mjs write-index
```

- `show` 列出實際原檔的尺寸、SHA-256、放置位置、執行模組和引用處。`export` 複製獨立素材原始位元，或無重採樣裁出已註冊的圖集格，並另存 JSON。匯出不覆寫既有路徑。
- `replace` 預設預檢不寫入；`--write` 僅接受獨立、已接線且有固定定位的同尺寸透明 PNG，只更新該 PNG 及封裝它的程式檔，檢查封裝失敗會復原。先用獨立 Git 分支，實際走進場景驗收遮擋、邊緣和動態，再提交兩者。更換素材不會自動發布，也不代表已通過美術驗收。
- 合成地形、道路、房體和池底仍不能當作透明元件直接抽換。索引給出定位區域與存放底圖；需先分出獨立素材，清除原底圖留下的物件，再實拍開啟與隱藏圖層。圖集部件可抽查，不能以單張直接寫回；角色步態依自己的方向／畫格規格管理。影片和非 PNG 素材需用對應流程。

### Outdoor run poses

`source/actors/hero-run-authored.png` and `hero-run-authored.json` bank the hero's 8 direction-specific three-quarter/profile poses in rows: 8 standing frames followed by 8 genuine run phases for each heading (`s,se,e,ne,n,nw,w,sw` by column). Run is separately registered from walk; stage both files to replace the art and regenerate `rpg/target-authored-hero-run.js` with `node art/next/actor-sprites.mjs`. Use `--check` to verify generated assets and native bounds.

`source/actors/hero-idle-strap.png` and `hero-idle-strap.json` supply the optional southeast strap-adjustment sequence. The six cels share a root. Register them to the standing southeast cell in `hero-walk-remade.png`; only the hand, forearm and strap may differ inside the art mask, and cels 0/5 are exact standing copies. The extra transparent atlas space must never control the room shadow, light sampling or reflection scale. Rebuild `rpg/target-authored-hero-strap.js` with the same actor bundle command.

### Outdoor startup transport

Original images and their individual runtime modules remain the editable source.
The three `rpg/target-outdoor-pack-*.js` chunks only group identical image URIs
for the outdoor startup request. After updating any packed source module, run
`node rpg/scripts/pack-outdoor-art.mjs`; `--check` verifies reproducible generated
bytes and content-versioned imports. The individual scene-asset replacement CLI
regenerates this transport automatically. Never edit the generated chunks.
If a group cannot be loaded, the game uses the existing individual modules and
still waits for the complete first scene.
