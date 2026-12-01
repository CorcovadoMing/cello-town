# 弓弦小鎮 Next｜素材圖庫

這裡按批次提供已生成的原稿。正式輸出尺寸、錨點、驗收與採用狀態見[素材清單](manifest.json)。

## 第一批 · 右側大葉植物

[開啟 1527 × 1030 PNG 原稿](source/vegetation/hosta-east.png)

![右側大葉植物候選](source/vegetation/hosta-east.png)

來源檔保留真透明背景。這是生成候選，不是已驗收、可替換的 620 × 418 px 遊戲輸出；仍須與原構圖對位、檢查葉片邊緣並分件試動。戶外底圖的後續試稿見下方。

## 原圖對照 · 未採用的生成稿

這些是逐件保存的原始輸出，未調整尺寸、未替換遊戲資源。

- [outdoor-backplate-test.png](source/drafts/outdoor-backplate-test.png) · 1674 × 940 px。未採用：屋體、道路透視與原畫不同。
- [hosta-leaf-alpha-test.png](source/drafts/hosta-leaf-alpha-test.png) · 1254 × 1254 px。透明測試樣件：單片葉，不是可替換的整叢素材。
- [outdoor-backplate-reference-pass.png](source/drafts/outdoor-backplate-reference-pass.png) · 1672 × 941 px。未驗收：烘有花圃與水生植栽，路緣與原圖未精確對位。
- [hosta-east-reference-pass.png](source/drafts/hosta-east-reference-pass.png) · 1536 × 1024 px。未驗收：輪廓偏高，透明邊緣有淡綠暈，未分葉。

## 第一批 · 可玩預覽用

- [戶外底圖](source/preview-01/outdoor-backplate.png) · 1672 × 941 px。
- [獨立右側玉簪](source/preview-01/hosta-east.png) · 1536 × 1024 px，PNG 有透明像素；保留原生抗鋸齒與半透明邊緣。

這兩張都以使用者選定的戶外圖為直接參考，已組在獨立的 Next 首批素材試玩頁。底圖補回拔掉植栽的地方；尚未重建的樹與花不是功能退步的正式發布。現行版與正式版均不改素材。試玩頁已換上三個獨立生成的 [庭院桌椅部件](source/furniture-trial-01/)，和 Ref pass／低矮版玉簪切換。

### 分層風動及對照
- 左橡樹：[樹幹及根](source/wind-trial-01/oak-trunk.png)、[帶葉細枝](source/wind-trial-01/oak-spray.png)、[獨立透明葉片](source/wind-trial-01/oak-leaf.png)。
- 右玉簪：[風動畫面用獨立葉片](source/wind-trial-01/hosta-leaf.png)；同一試玩場景保留 Ref pass 和低矮版供比較。
- 枝葉、地面投影同步，樹幹根部固定。這是第一批試玩版，不取代現行 Next 入口。

### Ref pass 分葉及橡樹對位 · Next 107
- 玉簪使用 [Ref pass 原稿](source/drafts/hosta-east-reference-pass.png) 本身的 21 個葉面，固定葉柄，逐葉彎動。原稿對照與動畫零姿態使用相同外形與座標。
- 原始構圖校準後的橡樹： [木質主幹、根與分岔](source/wind-trial-02/oak-trunk-registered.png)、[左枝葉](source/wind-trial-02/oak-spray-left.png)、[右枝葉](source/wind-trial-02/oak-spray-right.png)、[獨立卵形葉片](source/wind-trial-02/oak-leaf-registered.png)。

Next 107 在主樹分岔前加了較低的獨立葉簇，玉簪葉冠不縮放，根部及接地影隨植株向花圃內移 15 像素。

### 池塘分件 · Next 108
- [粉色睡蓮](source/shoreline-trial-01/pink-lily.png) 和 [橄欖綠浮葉](source/shoreline-trial-01/round-pad.png) 分開生成；花和承托的葉共用浮動，不在圖片中畫漣漪。
- [岸石間長葉草](source/shoreline-trial-01/shore-reed.png) 和 [白色小花](source/shoreline-trial-01/shore-daisies.png) 按參考圖的位置重組，固定根點，葉尖分段擺動。

### 遠樹分層 · Next 109
- [無遠樹純背景候選](source/far-woodland-01/outdoor-no-far-trees.png) 只接入上方和院外區域，保留舊版前景。
- [遠樹 A](source/far-woodland-01/far-tree-a.png) 和 [遠樹 B](source/far-woodland-01/far-tree-b.png) 分件生成，在柵欄後各自移動；試玩頁可關閉遠樹層對照。

### 離屏下午陽光 · Next 110
同一個位於左上方的離屏光源照射 2.5D 植物面：以它們正在顯示的姿態和透明輪廓投出地影；水面反射射線映回植栽並隨細波改變，效果僅畫在水域。空氣微粒只有直射路徑未被屋頂或枝葉遮住時才顯亮。可用 `?sun=off` 對照。這是即時的直接射線與平面反射，不是全場 3D 路徑追蹤。

Next 111 保留倒影、魚和浮葉，試玩水面不另疊手畫的漂浮亮線。

同版整理樹的前後遮擋：人物經過時，樹幹與前景樹冠按各自順序渲染；遠景僅局部葉尖微動。

### 遠林輪廓與庭院配置 · Next 112
- 以原圖的光色分布重排五種遠樹，新增 [偏暖寬冠](source/far-woodland-02/far-warm-low.png)、[偏冷雙峰高冠](source/far-woodland-02/far-cool-tall.png)、[帶赭紅邊緣的矮冠](source/far-woodland-02/far-amber-loma.png)。保留各自的局部風動與乾淨底圖。
- 原桌椅移至後方草地，陰影、碰撞、點擊、座位與進出點一起移，不佔舊小徑。

### 戶外花草分件 · Next 113 候選素材（未發布到試玩頁）
- 花圃原始素材：[粉花](source/registered-outdoors-01/garden-pink.png)、[黃花](source/registered-outdoors-01/garden-gold.png)、[白雛菊](source/registered-outdoors-01/garden-daisy.png)、[低矮闊葉](source/registered-outdoors-01/garden-leaf.png)。依原圖的高低、顏色分布和花叢相互遮擋重組；柵欄外的白花與粉花、樹根旁和路緣的小花各自定位。
- 花圃前緣：[低矮西側黃花原稿](source/registered-outdoors-01/garden-gold-west.png)與[網頁用縮檔](export/registered-outdoors-01/garden-gold-west.png)保留為獨立分件，與後排黃花使用不同畫稿和擺動。
- 石屋：[藍繡球](source/registered-outdoors-01/blue-hydrangea.png)、[紫花穗](source/registered-outdoors-01/lupin.png)、[窗邊粉花盆](source/registered-outdoors-01/window-flower.png)，保留原來的木桶、門與窗台；各組的柔擺不會帶動容器。
- 庭院邊緣：[右樹幹](source/registered-outdoors-01/right-trunk.png)、[右樹枝葉](source/registered-outdoors-01/right-leaves.png)、[前景邊緣闊葉](source/registered-outdoors-01/edge-plant.png)。樹幹與枝葉分件，以枝葉當下的姿態投影。
- [素材清單](manifest.json) 記錄原始與遊戲用檔案的實際尺寸及校驗碼。PNG 原稿與網頁用縮檔分開保留。這是可玩場景的重組，並非與原圖逐像素相同。
- 花圃粉花右緣：[獨立原稿](source/registered-outdoors-01/garden-pink-tail.png)與[網頁用縮檔](export/registered-outdoors-01/garden-pink-tail.png)。在右緣補低矮花瓣，維持現有闊葉與粉花的前後關係。
- 花圃白花前緣：[獨立原稿](source/registered-outdoors-01/garden-daisy-front.png)與[網頁用縮檔](export/registered-outdoors-01/garden-daisy-front.png)。補原圖白花斜帶轉向闊葉的低矮邊緣，沒有加一層固定花影。
- 花圃後側粉花：[獨立原稿](source/registered-outdoors-01/garden-pink-bank.png)與[網頁用縮檔](export/registered-outdoors-01/garden-pink-bank.png)。替換右後方重複花叢，保留中央與右緣各自的葉片和枝條。
- 花圃白花中後層：[獨立原稿](source/registered-outdoors-01/garden-daisy-middle.png)與[網頁用縮檔](export/registered-outdoors-01/garden-daisy-middle.png)。參考原圖補白花斜帶中後層的枝葉與小花，縮回東側過寬的輪廓。
- 邊緣植栽按原圖分件，左側是[樹下的灌草與小花](source/registered-outdoors-01/edge-oak-understory.png)，右下是[深色地被](source/registered-outdoors-01/edge-corner-groundcover.png)。兩株各有根部、動態形狀與影子；不再沿用原共用素材。
- 柵欄後的 [珊瑚小花灌木](source/registered-outdoors-01/fence-coral-understory.png)及 [白色星花灌木](source/registered-outdoors-01/fence-star-understory.png) 各自生成、紋理與動態分開，不再把前景的花壓進遠景。
- 原圖左樹叉的[寬葉枝](source/registered-outdoors-01/oak-fork-west-large.png)與右側的[下垂闊葉](source/registered-outdoors-01/oak-edge-east-large.png)分別重畫，保留木材接點與葉隙；草地陰影使用當下枝葉遮擋，而不是在葉隙加深。
- 花圃前緣保留原有花叢，再把 [低矮黃花](source/registered-outdoors-01/garden-gold-rim.png)種進左前側的缺口；高度與相鄰白花、粉花分開。
- [前景粉色波斯菊](source/registered-outdoors-01/garden-cosmos.png)獨立生成，安排在花圃斜向粉花帶較低的前排，以較大的花瓣襯出後方細小花冠和葉片層次。
- [柵欄中段的常春藤](source/registered-outdoors-01/fence-ivy.png)分件生長於木欄前，根部固定；木材中間色與屋簷旁的背景小接縫單獨整理。
- 草地改用 [戶外厚板木桌](source/registered-outdoors-01/patio-table-rustic.png) 和 [單人短凳](source/registered-outdoors-01/patio-seat-rustic.png)，外觀比照屋旁長凳的木色和刮痕，桌凳同組左移，碰撞與坐下位置隨組移動。
- [花圃左下弧的單株粉花](source/registered-outdoors-01/garden-single-cosmos.png)按原圖補到黃花旁；單根、獨立擺動，旁邊花叢後退留出落點。

## 左右樹下植栽重畫

- [左側紫花與闊葉原稿](source/understory-redraw-01/edge-left-thicket-redrawn.png) · 1536 × 1024 RGBA。
- [右側厚實闊葉原稿](source/understory-redraw-01/edge-right-thicket-redrawn.png) · 1672 × 941 RGBA。

兩種植栽各自依原圖重畫，保留原稿與縮放過的透明遊戲輸出；實際遊戲落點、輸出尺寸與來源雜湊見素材清單。

- [左橡樹的新樹幹及根原稿](source/trunk-redraw-01/oak-trunk-redrawn.png)。
- [右側樹的新樹幹原稿](source/trunk-redraw-01/right-trunk-redrawn.png)。

兩根樹幹分開重畫，不從舊立繪拉伸或重用同一本樹根；繼續接原樹冠與風動、真實投影。

- [右樹再畫：斜伸的側枝與彎曲樹幹](source/trunk-redraw-01/right-trunk-forked.png) · 1024 × 1536 RGBA。保留前一批原稿作對照。

### Next 123 · Reference water lilies

- [Veined olive pad](source/lilies-reference-01/pad-veined.png) · [480 × 200 runtime PNG](export/lilies-reference-01/pad-veined.png)
- [Pale pink star blossom](source/lilies-reference-01/petal-star.png) · [480 × 310 runtime PNG](export/lilies-reference-01/petal-star.png)

Independent transparent artwork, registered and colored against the lower-left pond in the approved reference. The pad carrying the flower and the petals share exactly the same motion.

[依物件搜尋、抽出與替換](scene-index.md)
