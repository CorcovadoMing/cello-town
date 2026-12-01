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
