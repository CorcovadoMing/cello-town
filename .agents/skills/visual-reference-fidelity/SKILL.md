---
name: visual-reference-fidelity
description: Implement or review game and interface visuals when an approved reference is a fidelity target. Use for exact asset redraws and visual regression reviews, not when the reference is only a mood board.
---

1. 固定鏡頭、原生尺寸和動態時間點，擷取產品實際畫面；把參考圖和修改前後用同座標、同比例裁出當前物件。重疊時先標出近景、背景和遮擋歸屬；必要時關掉前景診斷，不能把葉縫中露出的遠景當成近景的一部分。分層核對後再合看遮擋。
2. 先比物件本身的輪廓、比例、內部細節、色澤和明暗，再比位置及遮擋。有明確保真要求時，按可見部分分層重做；有權使用原圖且適合時可保留原紋理。被遮住的部分單列未驗，不補猜成一致。
3. 未對上就保留待驗與差異，後續重新驗；可以輪替區域，不把尚未通過的物件算完成。局部或全景像素數只用來定位差異，不能以整體分數、較像或位置正確當作物件驗收。靜態過關後逐層恢復動畫、光影和互動，確認物件仍正確、可獨立運作；不用整圖覆蓋掩飾差異。
4. 對外只貼這輪處理的物件對照，寫明哪裡通過或仍不同。候選、驗收與發布分開。
