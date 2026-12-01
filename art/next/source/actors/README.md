# 角色與寵物素材

這裡保存目前 Next 可重建的透明圖集與裁切／接地錨點。主角與橘白貓都是八向待機，方向依序 S、SE、E、NE、N、NW、W、SW。目前的舊步行圖集每方向兩張，遊戲另外變形補足動作；這 **不是** 新一版逐格步行。

- `hero-idle`、`cat-idle`：八向待機。
- `hero-walk-legacy`、`cat-walk-legacy`：舊的兩影格步行，按方向成對排列。
- `cat-stretch`：非步行伸展。
- 各 `.json` 與同名 WebP 配對；`rect=[x,y,w,h]` 是原圖裁切，`foot` 是裁切內相對左側的接地 x。底緣是 y 錨點。
- 原檔從現有已發佈圖集抽出，執行 `node art/next/actor-sprites.mjs --check` 可驗證圖集、所有影格範圍與打包位元。換圖要連同錨點檢查；執行 `node art/next/actor-sprites.mjs` 打包，不能只改內嵌模組。
- 後續角色與寵物不共用方向圖或用鏡射冒充新圖。每個方向要有獨立待機、落腳／移步影格，依原視角和比例檢查整組循環、接地、轉向及實際地圖步行，合格才替換舊圖。貓的伸展和坐姿屬獨立動作。

## 逐格候選

`hero-walk-original.png` 與 `cat-walk-original.png` 是獨立生成的原始透明圖集。各 8 個待機姿勢、32 個步行影格。用 `swift art/next/normalize-actor-sprites.swift hero|cat ORIGINAL OUTPUT_PREFIX` 重建對應的 `*-walk-authored.png` 與錨點；每方向沿用同一縮放比例。重新打包後 Next 使用逐格資產，不再用半身變形補步態；舊圖集保留給舊檔及載入故障時使用。地圖走動、跟隨、坐姿和伸展仍分開。

### 步伐校準

依 [Cornell 遊戲設計課的 traversal step](https://www.cs.cornell.edu/courses/cs5152/2025sp/labs/design1/#part-ii-the-traversal-step)，比對同一隻支撐腳從落地到移步在畫格裡退了幾個像素，再用角色實際走過的距離決定換格，而不是用固定時間或統一每格距離。水平向的接地錨點由目前原圖量出，斜向與正面仍是依透視給的起點。轉向只換朝向，不跳到另一隻腳的相位；縮放依場景深度換算。不要移動碰撞點或靠拉伸素材掩飾。若原畫兩格的落腳本身錯誤，改原圖，不擴大時間／距離矯正。

### 橘白貓坐姿洗臉（逐格素材）

`cat-face-groom-authored.png` 含就坐、舔濕前爪、順著同側臉頰擦拭、放爪後繼續坐著，以及有移動或呼喚意圖才走的起身影格。原始東南向站姿於首尾逐像素保留；中間使用一次完整繪製的貓咪姿勢稿，以整個身體接觸點校準，頭、肩、前爪及臀部共同移動，固定原爪的地面錨點 x=22、y=51。影片只用來觀察動作，沒有取用其任何像素。

行為參考：[Learnerktm, Cat behaviour – self-grooming（CC BY 4.0）](https://commons.wikimedia.org/wiki/File:Cat_behaviour_-_self-grooming.webm)。17.6–17.8 秒舔彎曲的爪子，18.0 秒頭向下，18.2–18.6 秒前爪由同側臉頰擦過，之後放低爪子，臀部與另一隻腳維持支撐。32–34 秒回到坐直，沒有立刻起身。另照 [tracy 的姿勢照片（CC BY 2.0）](https://commons.wikimedia.org/wiki/File:Cat_washing_-_by_tracy.jpg) 確認支撐點與前爪關節；素材不是描摹影片或照片。

2D 分格參考：[Elthen 的 32px 貓咪](https://elthen.itch.io/2d-pixel-art-cat-sprites)。作者 GIF 中兩種清潔各以 100ms 短格表達，嘴舌接觸和向上擦各有清楚關鍵格，臀部與另一隻爪留在地線。我們只參考節奏及剪影可讀性，沒有引用其像素。原片逐時確認 17.6–17.8 秒以靠鏡頭的同一隻前爪承接嘴部；18.2–18.6 秒轉到同側臉頰，另一側前腳仍支撐。新版每格手調同一個肩、前肘與腕部的接觸控制點，保留已確認的坐姿與起身來源。

後續動作校準參考 [Just Make Animation 影片](https://www.youtube.com/watch?v=mjmVBVQS0F0) 的創作者影格預覽：3:50–4:10 室內側視、4:20–4:30 草地斜視、6:30–7:00 橘貓戶外及局部特寫。預覽每 10 秒一格，只用於確認角度與支撐，不拿來量擦臉速度。[Veikk0.ma 的橘貓影片（CC BY-SA 4.0）](https://commons.wikimedia.org/wiki/File:Red-white_tabby_cat_washing_itself_in_the_evening_sun.webm) 10.0–12.2 秒顯示頭肩一同移動、收回前腿時不完全反走原路；牠是半躺，故不採用其支撐姿勢。節奏仍以實拍 Learnerktm 密集取樣及原創者 Elthen 的像素示範交叉觀察；沒有取用任何第三方像素。

這一版有三種速度和輪廓都不同的動作：短擦嘴鼻、同側擦臉頰、更高地往耳後擦。較高的擦拭有頭肩旋轉，接觸才短暫瞇眼；回收有不同路徑，另一隻腳仍留在原位。

洗臉有多組舔爪與擦拭，動作本身超過 15 秒。動作用的同一隻前爪只抬起一次，停頓時也懸在胸前，另一爪與臀部維持支撐；只有洗完或中斷才把爪子放回地面。可對照上述 Learnerktm 17.6–19.2 秒的舔爪到擦拭段，與 32–34 秒收尾坐姿。

重建：`python3 art/next/draw-cat-groom.py`，保留的坐下與起身姿勢稿存於 `cat-seated-acting-guide.png`。檢查 PNG、接地錨點和內嵌模組是否可重建：`python3 art/next/draw-cat-groom.py --check`，可加 `--contact /tmp/cat-groom-frames.png` 輸出編號接觸表。

`cat-standing-stretch-authored.png` 的東南向伸腰是另一個 13 格的站立待機動作。從該方向的現行站姿原稿開始及結束；先把重量移向後腳，前爪前伸，胸肩隨頭降低，短暫停留後再站回來。貓的地面錨點不動。開發參考為現有小鎮四格伸腰稿及 [Iluvkitties 的實拍伸腰照片](https://commons.wikimedia.org/wiki/File:Observe,_The_Cat%27s_Stretch.jpg)，未使用照片的任何像素。重建：`python3 art/next/draw-cat-stretch.py`。

`cat-alert-authored.png` 使用同一東南向原稿做 13 格聽聲動作。先轉耳，再以頭頸小幅轉向兩側，肩膀稍後才跟上；腳底與普通站姿相同。首尾直接用原稿，伸腰、洗臉與移動仍由各自的動作負責。重建：`python3 art/next/draw-cat-alert.py`。

`cat-loaf-authored.png` 是東南向 21 格伏坐：完整洗臉結束後保留原有就坐，前腕一前一後收到胸腹下，尾部放低，吐納只影響肩腹與頭的細微起伏。短歇約 11–13 秒後自然站起；呼喚或移動也可從當下姿勢收尾，前腳先承重，臀部再分段抬高才起身，沒有改動洗臉影格。前爪收到身下的姿勢參考 [Kafun 的實拍三花貓](https://commons.wikimedia.org/wiki/File:Calico_Cat_Loafing_On_A_Cat_House.jpg) 和 [Loaf Cat](https://commons.wikimedia.org/wiki/File:Loaf_Cat.jpg)，只用於觀察，未取用任何影像像素。重建：`python3 art/next/draw-cat-loaf.py`。

琴房沿用這套伏坐影格，先播放原有的站姿到坐姿，再接伏坐、呼吸和分段起身；不另下載第二套角色素材。只有東南向、地面和人物前景都清楚、且不會映入需要其他朝向的鏡面時才開始。呼喚與走路優先，人物不等貓起身；貓先以原位置完成短起身才追上。

琴房待機也可沿用完整洗臉段落：同一隻前爪舔濕並擦拭，持續超過 15 秒，另一爪維持支撐；結束仍坐著，可直接轉入伏坐，不插入站姿。也保留獨立的短坐／伏坐選擇。室內沿用既有解碼影格及鏡面、家具、人物的可視區限制；接到移動、離開或呼喚時走既有的安全收爪路徑。
