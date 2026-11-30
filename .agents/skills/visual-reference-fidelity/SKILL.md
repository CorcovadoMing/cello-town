---
name: visual-reference-fidelity
description: Implement or review game and interface visuals when an approved reference is a fidelity target. Use for exact asset redraws and visual regression reviews, not when the reference is only a mood board.
---

1. 固定鏡頭、原生尺寸和動態時間點，擷取產品實際畫面；把參考圖和修改前後用同座標、同比例裁出當前物件。必要時關掉相鄰圖層，避免拿底圖或光影誤判物件。
2. 先比物件本身的輪廓、比例、內部細節、色澤和明暗，再比位置及遮擋。有明確保真要求時，按可見部分分層重做；有權使用原圖且適合時可保留原紋理。被遮住的部分單列未驗，不補猜成一致。
3. 未對上就重做同一物件。局部或全景像素數只用來定位差異，不能以整體分數、較像或位置正確當作物件驗收。靜態過關後逐層恢復動畫、光影和互動，確認物件仍正確、可獨立運作；不用整圖覆蓋掩飾差異。
4. 對外只貼這輪處理的物件對照，寫明哪裡通過或仍不同。候選、驗收與發布分開。
