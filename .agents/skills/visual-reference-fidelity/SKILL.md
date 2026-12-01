---
name: visual-reference-fidelity
description: Implement or review game and interface visuals when an approved reference is a fidelity target. Use for exact asset redraws and visual regression reviews, not when the reference is only a mood board.
---

1. 固定鏡頭、原生尺寸和動態時間點，擷取產品實際畫面；把參考圖和修改前後用同座標、同比例裁出當前物件。重疊時先標出近景、背景和遮擋歸屬；必要時關掉前景診斷，不能把葉縫中露出的遠景當成近景的一部分。分層核對後再合看遮擋。
2. 先比整個物件的輪廓、比例、分枝或承重結構、接地、色澤及遮擋。結構已對、僅極小差異才局部修；否則生成或重建整件，分層修到對齊再替換，移除同件疊層。不要把被遮住的部分猜成一致。
3. 本體已高度相似就保留，只精修實際差異；若落差來自背景或遮擋，只改那一層。輪巡所有物件，未通過者留具體差異再回驗。局部或全景像素數只用來定位差異，不能以整體分數、較像或位置正確當作物件驗收。靜態過關後逐層恢復動畫、光影和互動，確認物件仍正確、可獨立運作；不用整圖覆蓋掩飾差異。
4. 對外只貼當輪部件對照，標示相似度的量測範圍、仍不同處及是否採用，不報全區完成率。候選、驗收與發布分開。
