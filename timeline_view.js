/*!
 * 活俠傳互動事件流程圖鑑 — 年月旬垂直時間軸視圖引擎 (timeline_view.js)
 * 由 .agents/skills/kzm-lom-flowchart/scripts/build_timeline_data.py 自動編譯
 */
(function () {
  'use strict';

  const TL_DATA = {"anytime": [{"kind": "short", "title": "《四師兄閒聊》＆《彈珠台》", "desc": "男弟子房買賣物品・挑戰全力胖子・全真天遁劍法・彈珠台四級獎品", "slug": "0-0-1-四師兄閒聊與彈珠台全集", "step": null, "where": "男弟子房", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-91"], "routine": ""}, {"kind": "short", "title": "《唐門例會》＆外圍設施贖回", "desc": "每月上旬固定會議：贖回外堡／藥鋪／茶肆／溫泉／義田與六大奇具提案", "slug": "0-0-2-唐門例會規模與外堡設施", "step": null, "where": "每月上旬例會", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "short", "title": "《唐家大院日常》＆《後山溫泉》", "desc": "伙房打飛石幫・男房鏡子自戀・憂鬱找樂子《逍遙遊腿法》・後山溫泉五大死法", "slug": "0-0-3-唐家大院日常與後山溫泉事件", "step": null, "where": "本院各設施", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-7", "be-4"], "routine": ""}, {"kind": "short", "title": "養成指令＆隨機事件速查庫", "desc": "查詢唐門、下山鬧市（李富貴／福韞6秘笈）、崆峒、青城、雪山完整機率與心相加成", "slug": "sys-03-養成指令收益與隨機事件速查圖", "step": null, "where": "全時期養成", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-8", "be-2", "be-9", "be-62", "be-86", "be-17", "be-88", "be-18", "be-69", "be-70", "be-14", "be-13", "be-106", "be-108", "be-16", "be-15", "be-121", "be-111", "be-122", "ach-2", "be-72", "be-66"], "routine": ""}], "y1": [{"tick": "1年 4月上", "year": 1, "pills": ["開局"], "events": [{"kind": "auto", "title": "《遊戲開局》＆《第一晚》", "desc": "開局初識唐陞、下山招生與第一晚照鏡子（解鎖 🏆 風雲史 05《自戀》）", "slug": "1-06-1-掌門的安排與無可救藥Demo線全集", "step": 0, "where": "", "span": "", "chain": "c-y1-start", "chainLabel": "🔗 開局主線 ①/4", "id": "y1-s0", "pairId": "", "collectibles": ["ach-5"], "routine": ""}, {"kind": "open", "title": "四師兄商店・第一期秘笈上架", "desc": "含商店獨賣 📖《八荒奪路逃》《龜息功》及《羅漢拳譜》《江湖鬼蜮錄》《阿摩搪牆拳》", "slug": "sys-02-四師兄商店限時秘笈與入手路線全集", "step": 0, "where": "男弟子房・四師兄商店", "span": "1年4月上 ～ 2年2月下截止", "chain": "win-shop-p1", "chainLabel": "", "id": "w-shop1-open", "pairId": "w-shop1-close", "collectibles": [], "routine": ""}, {"kind": "short", "title": "《開局初遇＆同門關懷》", "desc": "初識大師兄（找樂子領 📖《逍遙遊腿法》）、煉丹房初識唐錚（生死簿4）、練功場小師妹練操、伙房《同門關懷》（補心相+80）", "slug": "0-0-3-唐家大院日常與後山溫泉事件", "step": 0, "where": "本院各設施", "span": "1年4月上 ～ 5月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-4", "be-7"], "routine": ""}, {"kind": "short", "title": "《偷懶怪》唐門叛徒系列", "desc": "貢獻＜0 觸發偷懶 1（限 5月下前），一路壓低至＜-150 解鎖 📜 汗青書 04「唐門叛徒」", "slug": "1-04-1-開局條件觸發支線全集", "step": 0, "where": "貢獻壓低觸發", "span": "1年4月上 ～ 5月下（偷懶1截止）", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["end-4"], "routine": ""}, {"kind": "short", "title": "《龍湘霸王餐》", "desc": "大門外出「行商」累計觸發 2 次「賭博輸光」後觸發（認識龍湘可幫付帳賺好感+2）", "slug": "1-04-1-開局條件觸發支線全集", "step": 1, "where": "大門・行商（賭博輸光×2）", "span": "1年4月上 ～ 2年12月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "short", "title": "四師兄閒聊《賣色紙》＆開局閒聊", "desc": "1年5月下前於男弟子房點「這次有賣色紙嗎？」花 50 文得唐默鈴+1（勿先點「臭奸商」否則鎖死！）", "slug": "0-0-1-四師兄閒聊與彈珠台全集", "step": 0, "where": "男弟子房・四師兄", "span": "1年4月上 ～ 5月下截止", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-91"], "routine": ""}]}, {"tick": "1年 4月中", "year": 1, "pills": [], "events": [{"kind": "auto", "title": "《蒙面人開導》＆贈四書", "desc": "4月中結束必發：同門霸凌、暗器問答後依天運獲贈 📖《金鐘罩》《點蒼劍譜》《五毒秘錄》《歷戰血書》之一", "slug": "1-06-1-掌門的安排與無可救藥Demo線全集", "step": 1, "where": "", "span": "", "chain": "c-y1-start", "chainLabel": "🔗 開局主線 ②/4", "id": "y1-s1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "1年 4月下", "year": 1, "pills": [], "events": [{"kind": "open", "title": "《初遇葉氏兄妹》", "desc": "唐惟元≧15 下山外出隨機觸發；葉雲裳入住唐門＆青城留學唯一前置！", "slug": "1-04-3-初遇葉氏兄妹", "step": null, "where": "大門・外出", "span": "1年4月下 ～ 1年9月上截止", "chain": "win-ye-meet", "chainLabel": "", "id": "w-ye-open", "pairId": "w-ye-close", "collectibles": ["be-5", "be-1", "be-6"], "routine": ""}]}, {"tick": "1年 5月上", "year": 1, "pills": [], "events": [{"kind": "auto", "title": "《貢獻評點》", "desc": "5月上＆6月上先扣貢獻 -50，扣後＜0 且道德＜40 可觸發生死簿 10；同旬消費≧5000 開彈珠台", "slug": "1-06-1-掌門的安排與無可救藥Demo線全集", "step": 2, "where": "", "span": "", "chain": "c-y1-start", "chainLabel": "🔗 開局主線 ③/4", "id": "y1-s2", "pairId": "", "collectibles": ["be-10"], "routine": ""}, {"kind": "short", "title": "《運功療傷》", "desc": "練功場「團練」曾遇二師兄帶操後觸發（心相≧50 選自己運功可賺唐陞+1／唐中翎+1）", "slug": "1-04-1-開局條件觸發支線全集", "step": 2, "where": "練功場・團練（二師兄帶操）", "span": "1年5月上 ～ 2年11月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "1年 5月下", "year": 1, "pills": ["⚔️ 初次段考"], "events": [{"kind": "auto", "title": "《初次段考》", "desc": "戰勝加貢獻與向心，重傷不治入生死簿 10", "slug": "1-07-3-段考事件全集", "step": 0, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-10"], "routine": ""}]}, {"tick": "1年 6月上", "year": 1, "pills": [], "events": [{"kind": "auto", "title": "《掌門的安排》", "desc": "決定留在主線奮發圖強，或進入無可救藥番外長夢線（拿《失落的嵩山秘笈》前置）", "slug": "1-06-1-掌門的安排與無可救藥Demo線全集", "step": 3, "where": "", "span": "", "chain": "c-y1-start", "chainLabel": "🔗 開局主線 ④/4", "id": "y1-s3", "pairId": "", "collectibles": ["end-6", "ach-7"], "routine": ""}, {"kind": "auto", "title": "《燒字畫》＆《複方薄荷茶》前置", "desc": "決定下個月《呂翁討債》走薄荷茶安全線或假字畫滅口危機", "slug": "1-06-2-燒字畫與呂翁討債", "step": 0, "where": "", "span": "", "chain": "c-lvweng", "chainLabel": "🔗 呂翁討債 ①/3", "id": "y1-lw1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "1年 7月上", "year": 1, "pills": ["🏛️ 初次例會"], "events": [{"kind": "auto", "title": "《初次唐門例會》", "desc": "首次貢獻評點轉月度例會（此後每月貢獻只扣 30）：選「呃呵（心虛）」白賺向心+5、掌門+1、三師兄+1", "slug": "1-07-3-段考事件全集", "step": 5, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《初次例會》＆《呂翁提議》", "desc": "開啟每月上旬例會與外堡贖回系統；未燒字畫且處世知禮觸發呂翁求靈丹／提親小師妹", "slug": "1-06-2-燒字畫與呂翁討債", "step": 1, "where": "", "span": "", "chain": "c-lvweng", "chainLabel": "🔗 呂翁討債 ②/3", "id": "y1-lw2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《假字畫歧視＆滅口》", "desc": "上個月失手燒字畫必發：呂翁上門討債與危機分歧（敗入 💀 生死簿 08）", "slug": "1-06-2-燒字畫與呂翁討債", "step": 2, "where": "", "span": "", "chain": "c-lvweng", "chainLabel": "🔗 呂翁討債 ③/3", "id": "y1-lw3", "pairId": "", "collectibles": ["be-8"], "routine": ""}, {"kind": "open", "title": "《廣州軼聞》（晁和線入口 A）", "desc": "下山茶肆／鬧市聽聞唐門惡名，與 8月上《假字據》同為晁和線雙入口", "slug": "1-08-3-廣州軼聞與晁和入門支線", "step": 0, "where": "大門・茶肆／鬧市", "span": "1年7月上 ～ 8月中", "chain": "c-chaohe", "chainLabel": "🔗 晁和支線 ①/4", "id": "y1-ch1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "1年 7月下", "year": 1, "pills": ["⚔️ 段考"], "events": [{"kind": "auto", "title": "《唐門例行段考》", "desc": "二師兄／三師兄點評與同門切磋", "slug": "1-07-3-段考事件全集", "step": 1, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "1年 8月上", "year": 1, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《武穆王寶藏》＆《客棧突圍》", "desc": "曾觸發《初遇葉氏兄妹》自動推進：保護葉家兄妹入宿唐門", "slug": "1-08-1-葉氏留宿至唐芳歸來", "step": 0, "where": "", "span": "", "chain": "c-yeshi", "chainLabel": "🔗 葉氏留宿 ①/5", "id": "y1-ye1", "pairId": "", "collectibles": ["be-50", "be-51"], "routine": ""}, {"kind": "auto", "title": "《唐門財務改善》＆《上官螢送禮》", "desc": "唐門負債 ＞ -9000 自動觸發：四師兄轉盤贈禮・泡茶龍鳳團茶 vs 焚香制裁（生死簿49）", "slug": "1-08-2-唐門財務改善與上官螢送禮", "step": 0, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "short", "title": "《假字據》（晁和線入口 B）", "desc": "8月上～8月中點男弟子房或大門撞見晁和行騙", "slug": "1-08-3-廣州軼聞與晁和入門支線", "step": 0, "where": "男弟子房 ／ 大門", "span": "8月上～8月中", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "《葉氏留宿》・《葉雲裳衝擊》", "desc": "守唐門戰役後葉雲裳留宿期間，點男弟子房機率觸發加好感", "slug": "1-08-1-葉氏留宿至唐芳歸來", "step": 1, "where": "男弟子房", "span": "8月上 ～ 10月中", "chain": "c-yeshi", "chainLabel": "🔗 葉氏留宿 ②/5", "id": "y1-ye1b", "pairId": "", "collectibles": ["be-8"], "routine": ""}]}, {"tick": "1年 8月中", "year": 1, "pills": [], "events": [{"kind": "auto", "title": "《假趙活登場》", "desc": "審問晁和去留抉擇（連戰落敗入生死簿 61）", "slug": "1-08-3-廣州軼聞與晁和入門支線", "step": 1, "where": "", "span": "", "chain": "c-chaohe", "chainLabel": "🔗 晁和支線 ②/4", "id": "y1-ch2", "pairId": "", "collectibles": ["be-61"], "routine": ""}, {"kind": "open", "title": "《葉氏留宿》・《師妹交友》", "desc": "雲裳留宿期間點選後山機率觸發雙姝互動", "slug": "1-08-1-葉氏留宿至唐芳歸來", "step": 1, "where": "後山", "span": "8月中 ～ 10月上", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-8"], "routine": ""}]}, {"tick": "1年 8月下", "year": 1, "pills": [], "events": [{"kind": "auto", "title": "《唐錚診斷》", "desc": "二師兄診治雲裳寒症，預約 1 旬後唐芳歸來", "slug": "1-08-1-葉氏留宿至唐芳歸來", "step": 2, "where": "", "span": "", "chain": "c-yeshi", "chainLabel": "🔗 葉氏留宿 ③/5", "id": "y1-ye2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《晁和入門》", "desc": "收留晁和後於練功場／伙房觸發搞鬼事件（伙房中毒入生死簿 62）", "slug": "1-08-3-廣州軼聞與晁和入門支線", "step": 2, "where": "", "span": "", "chain": "c-chaohe", "chainLabel": "🔗 晁和支線 ③/4", "id": "y1-ch3", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "1年 9月上", "year": 1, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《唐芳歸來》", "desc": "骰≧70全找回可討【中藥蜜餞】或送雲裳好感+3", "slug": "1-08-1-葉氏留宿至唐芳歸來", "step": 3, "where": "", "span": "", "chain": "c-yeshi", "chainLabel": "🔗 葉氏留宿 ④/5", "id": "y1-ye3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《初識龍湘》＆《盲劍客》", "desc": "抓雞遇全真弟子（烤雞勝得《南宮風流扇》）並結識龍湘", "slug": "1-09-1-初識龍湘與入住外堡支線", "step": 0, "where": "", "span": "", "chain": "c-longxiang-y1", "chainLabel": "🔗 龍湘支線 ①/4", "id": "y1-lx1", "pairId": "", "collectibles": ["be-47", "be-48", "end-17"], "routine": ""}, {"kind": "close", "title": "《初遇葉氏兄妹》截止", "desc": "本旬結束未觸發則葉家兄妹線與青城留學線永久關閉", "slug": "1-04-3-初遇葉氏兄妹", "step": null, "where": "大門・外出", "span": "⤴ 自 1年4月下開啟", "chain": "win-ye-meet", "chainLabel": "", "id": "w-ye-close", "pairId": "w-ye-open", "collectibles": ["be-5", "be-1", "be-6"], "routine": ""}]}, {"tick": "1年 9月中", "year": 1, "pills": [], "events": [{"kind": "auto", "title": "《下山郊遊》＆《卡牌決鬥》", "desc": "唐芳歸來滿 1 旬觸發郊遊；另至 2年5月下換旬 1/3 機率觸發默鈴 vs 雲裳卡牌決鬥", "slug": "1-08-1-葉氏留宿至唐芳歸來", "step": 4, "where": "", "span": "", "chain": "c-yeshi", "chainLabel": "🔗 葉氏留宿 ⑤/5", "id": "y1-ye4", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "《四師兄抓公差》", "desc": "初識龍湘後點男弟子房觸發抓公差，開啟後續入住外堡支線", "slug": "1-09-1-初識龍湘與入住外堡支線", "step": 1, "where": "男弟子房", "span": "1年9月中 ～ 2年5月下截止", "chain": "c-longxiang-y1", "chainLabel": "🔗 龍湘支線 ②/4", "id": "y1-lx2", "pairId": "", "collectibles": ["be-53"], "routine": ""}, {"kind": "open", "title": "《龍湘遭竊》", "desc": "抓公差後點外堡觸發：可得【龍湘的碎銀】（賣四師兄換 5000 兩！）並邀入住外堡", "slug": "1-09-1-初識龍湘與入住外堡支線", "step": 2, "where": "外堡", "span": "1年9月中 ～ 2年5月下截止", "chain": "c-longxiang-y1", "chainLabel": "🔗 龍湘支線 ③/4", "id": "y1-lx3", "pairId": "", "collectibles": ["be-85"], "routine": ""}, {"kind": "open", "title": "《姜記肉包》", "desc": "龍湘入住外堡後點大門外出觸發的專屬買肉包互動事件", "slug": "1-09-1-初識龍湘與入住外堡支線", "step": 3, "where": "大門・外出", "span": "1年9月中 ～ 2年5月下截止", "chain": "c-longxiang-y1", "chainLabel": "🔗 龍湘支線 ④/4", "id": "y1-lx4", "pairId": "", "collectibles": ["be-86"], "routine": ""}, {"kind": "open", "title": "《丐幫嵩山打架》＆《初識富貴福韞》", "desc": "晁和在唐門時男房觸發勸架（顧爐得《唐門藥典》），隨後外出解鎖鬧市 6 大秘笈與《翻浪刀法》《海蛟奪命爪》！", "slug": "1-09-2-丐幫嵩山打架與初識富貴福韞", "step": 0, "where": "男弟子房 → 大門外出", "span": "1年9月中 ～ 2年4月下截止", "chain": "win-fugui", "chainLabel": "", "id": "w-fg-open", "pairId": "w-fg-close", "collectibles": ["be-53"], "routine": ""}, {"kind": "open", "title": "《晁和搞鬼》（假劈柴／假請客）", "desc": "晁和入門後點練功場或伙房觸發（伙房試毒敗入 💀 生死簿 62）", "slug": "1-08-3-廣州軼聞與晁和入門支線", "step": 3, "where": "練功場 ／ 伙房", "span": "1年9月中 ～ 2年4月下", "chain": "c-chaohe", "chainLabel": "🔗 晁和支線 ④/4", "id": "y1-ch4", "pairId": "", "collectibles": ["be-62"], "routine": ""}]}, {"tick": "1年 9月下", "year": 1, "pills": ["⚔️ 段考"], "events": [{"kind": "auto", "title": "《唐門例行段考》", "desc": "出發江陵壽宴前最後一次段考", "slug": "1-07-3-段考事件全集", "step": 1, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "1年 10月上", "year": 1, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《壽宴準備》＆《出發夔州》", "desc": "10月上準備壽禮、10月中出發夔州；選大師兄提議且二師兄≧3星無醫術可去千金方打工拿【醫術LV1】", "slug": "1-10-1-南宮壽宴全集", "step": 0, "where": "", "span": "", "chain": "c-bday", "chainLabel": "🔗 南宮壽宴 ①/3", "id": "y1-bd1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "1年 11月上", "year": 1, "pills": [], "events": [{"kind": "auto", "title": "《捉拿譚霸刀》＆《初到江陵》", "desc": "路途與江陵城外奇遇（戰敗含生死簿 01 / 11）", "slug": "1-10-1-南宮壽宴全集", "step": 1, "where": "", "span": "", "chain": "c-bday", "chainLabel": "🔗 南宮壽宴 ②/3", "id": "y1-bd2", "pairId": "", "collectibles": ["be-1", "be-11"], "routine": ""}]}, {"tick": "1年 12月上", "year": 1, "pills": ["年度壓軸"], "events": [{"kind": "auto", "title": "《南宮壽宴大典》", "desc": "影響南宮家（遠／深／淺）與上官家好感，大鬧壽宴可進 📜 汗青書 07", "slug": "1-10-1-南宮壽宴全集", "step": 2, "where": "", "span": "", "chain": "c-bday", "chainLabel": "🔗 南宮壽宴 ③/3", "id": "y1-bd3", "pairId": "", "collectibles": ["end-7"], "routine": ""}]}], "y2Pre": [{"tick": "2年 1月上", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "open", "title": "四師兄商店・第二期秘笈上架", "desc": "上架期間 2年1月～7月（留學崆峒亦可於無色市集補買）", "slug": "sys-02-四師兄商店限時秘笈與入手路線全集", "step": 0, "where": "四師兄商店", "span": "2年1月 ～ 7月下截止", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 1月下", "year": 2, "pills": ["⚔️ 段考"], "events": [{"kind": "auto", "title": "《唐門例行段考》", "desc": "留學分流前校閱", "slug": "1-07-3-段考事件全集", "step": 1, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 2月上", "year": 2, "pills": ["🔀 留學分流"], "events": [{"kind": "auto", "title": "《留學討論》", "desc": "第二年核心世界線分歧點！下方切換器可選擇各路線與崆峒四門視角", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 0, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 2月下", "year": 2, "pills": [], "events": [{"kind": "close", "title": "四師兄第一期秘笈下架截止", "desc": "留學出發前最後購買機會，3月上即全面下架", "slug": "sys-02-四師兄商店限時秘笈與入手路線全集", "step": 0, "where": "男弟子房・四師兄商店", "span": "⤴ 自 1年4月上開啟", "chain": "win-shop-p1", "chainLabel": "", "id": "w-shop1-close", "pairId": "w-shop1-open", "collectibles": [], "routine": ""}]}], "y2Routes": {"kongtong": {"feitian": [{"tick": "2年 3月上", "year": 2, "pills": ["入學分門"], "events": [{"kind": "auto", "title": "《崆峒入學抽籤》（飛天門）", "desc": "開啟「飛天殿」修練（輕功+1）與修仙（滿5次 🏆 風雲史02／大仙下凡 💀 生死簿15）", "slug": "2-03-1-崆峒留學與季試全集", "step": 0, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ①/3", "id": "kt-m1", "pairId": "", "collectibles": ["ach-2", "be-15"], "routine": ""}, {"kind": "open", "title": "《窩居衝突》＆《崆峒搶劫》", "desc": "窩居名聲＞40勝宋兵得 📖《楊家練兵操》；廣場逛街巧遇四師兄商店（《金剛腿》《龍吟功》等7月下絕版！）", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": null, "where": "窩居 ／ 無色廣場", "span": "2年3月上 ～ 7月下截止", "chain": "win-kt-pub", "chainLabel": "", "id": "w-ktp-open", "pairId": "w-ktp-close", "collectibles": ["be-14", "be-13", "be-120"], "routine": ""}, {"kind": "short", "title": "《初入鐵拳巷》＆《郁竹求學》", "desc": "首次點鐵拳巷觸發：選「介入」勝後骰＜30入 💀 生死簿 121「撞牆死」（飛天門3月下前切勿逛滿3次以免卡霸凌！）", "slug": "2-03-3-飛天霸凌大鐵鋪與鎮魂獄", "step": 1, "where": "鐵拳巷", "span": "首次／滿3次點擊觸發", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-16", "be-121"], "routine": ""}]}, {"tick": "2年 3月中", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《鶴手出遊》＆《小梅約跑》", "desc": "飛天門享小梅好感額外+2；解鎖小梅跑步與破門；戰崆峒戰隊撐過 8 回合獲勝開啟「初識瑞笙」（速勝會跳過瑞笙！）", "slug": "2-03-1-崆峒留學與季試全集", "step": 1, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ②/3", "id": "kt-m2", "pairId": "", "collectibles": ["be-12", "be-13"], "routine": ""}]}, {"tick": "2年 3月下", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《飛天門霸凌》＆《鎮魂獄羈押》", "desc": "3月下點飛天殿修練觸發（⚠️ 與大鐵鋪遭竊互斥！）；安全出獄或逃逸開啟「鶴崖」秘境", "slug": "2-03-3-飛天霸凌大鐵鋪與鎮魂獄", "step": 0, "where": "飛天殿・修練", "span": "2年3月下旬限定", "chain": "kt-crane", "chainLabel": "🔗 鶴崖線 ①/2", "id": "kt-cr1", "pairId": "", "collectibles": ["be-106"], "routine": ""}, {"kind": "open", "title": "《鶴崖》討教＆《小梅共舞》", "desc": "《向火閃電討教》落敗入 💀107；撐滿7回合平手至討教≧4＆小梅≧20得 📖《手抄仙鶴迷蹤拳》＋讀勢LV3！", "slug": "2-03-4-飛天門鶴崖與惡霸小梅", "step": 0, "where": "鶴崖", "span": "2年3月下 ～ 7月中截止", "chain": "kt-crane", "chainLabel": "🔗 鶴崖線 ②/2", "id": "kt-cr2", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 4月上", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《崆峒探險隊》成立", "desc": "梅≧20 ＆ 瑞≧7 ＆ 淺≧7 自動開啟四門共通「崆峒探險隊」指令；同期間 4月上《季試消息》、4月下《神秘人送錢》", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": 3, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-120"], "routine": ""}, {"kind": "open", "title": "《崆峒探險隊》秘境探索", "desc": "玄功藏經洞隨機贈《道藏》《孫子兵法》等秘笈；探險≥4次抽森林＜90團滅", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": 3, "where": "崆峒探險隊", "span": "2年4月上 ～ 7月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-120"], "routine": ""}, {"kind": "open", "title": "《郁竹返家省親》", "desc": "門派修練遇小梅（梅≧20）或點鐵拳巷（≧4次＆竹≧20）皆可觸發跨門同行支線", "slug": "2-04-1-郁竹返家省親全集", "step": null, "where": "門派修練 ／ 鐵拳巷", "span": "4月上～4月下 或 5月下～6月下截止", "chain": "win-kt-zhu", "chainLabel": "", "id": "w-zhu-open", "pairId": "w-zhu-close", "collectibles": ["be-108", "be-39", "be-109", "be-110"], "routine": ""}]}, {"tick": "2年 5月下", "year": 2, "pills": ["⚔️ 崆峒季試"], "events": [{"kind": "auto", "title": "《崆峒季試》", "desc": "飛天獎池：一勝《烈火禪》／二勝《仙鶴迷蹤拳》／全勝（梅≧20）頂級內功 📖《焚心火印》！", "slug": "2-03-1-崆峒留學與季試全集", "step": 2, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ③/3", "id": "kt-m3", "pairId": "", "collectibles": ["be-60", "ach-9"], "routine": ""}, {"kind": "open", "title": "《神兵會請帖》", "desc": "鐵拳巷≧4 ＆ 郁竹≧25 點鐵拳巷觸發（敗入 💀 生死簿 111）；勝後打鐵累積無視≧2次", "slug": "2-05-3-神兵帖系列事件全集", "step": 0, "where": "鐵拳巷", "span": "2年5月下 ～ 6月中", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ①/4", "id": "sb-1", "pairId": "", "collectibles": ["be-111"], "routine": ""}]}, {"tick": "2年 6月中", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《郁竹的煩惱》＆《崆峒神雷劍》", "desc": "打鐵無視≧2次後當旬點鐵拳巷改鑄劍形；若故意不去則隔旬觸發神雷劍（骰＜30 💀 生死簿 112）", "slug": "2-05-3-神兵帖系列事件全集", "step": 1, "where": "鐵拳巷（或隔旬自動）", "span": "2年6月上 ～ 7月上", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ②/4", "id": "sb-2", "pairId": "", "collectibles": ["be-112"], "routine": ""}]}, {"tick": "2年 6月下", "year": 2, "pills": [], "events": [{"kind": "close", "title": "《郁竹返家省親》截止", "desc": "逾期未觸發則無法進入郁竹結緣線與取得《湘妃折梅手》", "slug": "2-04-1-郁竹返家省親全集", "step": null, "where": "門派修練 ／ 鐵拳巷", "span": "⤴ 自 2年4月上開啟", "chain": "win-kt-zhu", "chainLabel": "", "id": "w-zhu-close", "pairId": "w-zhu-open", "collectibles": ["be-108", "be-39", "be-109", "be-110"], "routine": ""}]}, {"tick": "2年 7月中", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《惡霸虞小梅》", "desc": "飛天門 ＆ 小梅≧30 自動觸發：嘴力≧35選嘴攻連加小梅好感；落敗入 💀 生死簿 36", "slug": "2-03-4-飛天門鶴崖與惡霸小梅", "step": 2, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-36"], "routine": ""}]}, {"tick": "2年 7月下", "year": 2, "pills": ["留學尾聲"], "events": [{"kind": "close", "title": "崆峒養成＆第二期秘笈截止", "desc": "《小梅共舞》7月中截止；無色市集四師兄商店《點蒼劍譜》《金剛腿》《龍吟功》等 7月下全面絕版", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": null, "where": "崆峒全區", "span": "⤴ 自 2年3月上開啟", "chain": "win-kt-pub", "chainLabel": "", "id": "w-ktp-close", "pairId": "w-ktp-open", "collectibles": ["be-14", "be-13", "be-120"], "routine": ""}]}, {"tick": "2年 8月上", "year": 2, "pills": ["下山馳援"], "events": [{"kind": "auto", "title": "《神兵鍛成》", "desc": "需 🚩神兵帖進度=2或3 自動觸發，推進至進度=4；骰出虎戰車圖紙可於 9月中下旬江陵組裝", "slug": "2-05-3-神兵帖系列事件全集", "step": 2, "where": "", "span": "", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ③/4", "id": "sb-3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《馳援南宮》", "desc": "郁竹最高好感設郁竹送行，否則設虞小梅送行；神兵帖進度推進至《神兵鍛成》（骰壯士飛爪／虎戰車）", "slug": "2-08-0-馳援南宮與四師兄會合", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ①/6", "id": "jl-1", "pairId": "", "collectibles": ["be-1"], "routine": ""}]}, {"tick": "2年 9月上", "year": 2, "pills": ["🔥 江陵圍城"], "events": [{"kind": "auto", "title": "《四師兄會合》", "desc": "抵達荊州五選一：醫術≧1可跟樊嘯天求醫（樊<20要脅阿牛勝得《揍狗拳》）；戰術≧1可骰招天武門加入唐門", "slug": "2-08-0-馳援南宮與四師兄會合", "step": 1, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ②/6", "id": "jl-2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《江陵外圍戰》", "desc": "自由行動（sys-03#step=5）可找南宮遠切磋控血領南宮秘笈，並銜接後續南宮家夜遊", "slug": "2-08-1-江陵圍城與襄陽行", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ③/6", "id": "jl-3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《南宮家夜遊》＆《大師兄刺金》", "desc": "心相≧80自動觸發《南宮家夜遊》解鎖刺金前置；9月下大師兄刺金行前對話分歧", "slug": "2-08-1-江陵圍城與襄陽行", "step": 1, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ④/6", "id": "jl-3b", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 9月中", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《郁竹在江陵》＆《虎戰車》", "desc": "崆峒派抵江陵且郁竹≧30點「無所事事乘涼」觸發；持虎戰車圖紙可解鎖 🚩製作虎戰車（⚠️測試戰切忌打贏或自血≦50%毀車！）", "slug": "2-09-2-郁竹在江陵與虎戰車", "step": 0, "where": "無所事事乘涼", "span": "2年9月中 ～ 9月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月上", "year": 2, "pills": ["決戰／襄陽"], "events": [{"kind": "auto", "title": "《江陵決戰前夜》＆《江陵決戰》", "desc": "心上人魏菊替擋招療傷可得【鐵琵琶功】與 📖《焚心火印》；林中遇小梅選「我跟妳去」則分流進入獨立《襄陽行》", "slug": "2-08-1-江陵圍城與襄陽行", "step": 2, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ⑤/6", "id": "jl-4", "pairId": "", "collectibles": ["be-19"], "routine": ""}, {"kind": "short", "title": "《襄陽行》＆《宋金糾紛》", "desc": "心上人小梅限定分流：村落採買可拿天道好感+1、詢問孟仙謠領 📖《楊家練兵操》／金葉子、宋金糾紛敗胡嵩進 💀113", "slug": "2-10-1-襄陽行全集", "step": 0, "where": "決戰前夜分流", "span": "2年10月上 ～ 10月下", "chain": "c-xiangyang", "chainLabel": "🔗 襄陽行 ①～④/5", "id": "xy-1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "四師兄商店・黃金檔秘笈上架", "desc": "上架期間 2年10月～3年3月（含護心訣救大師兄必備《南宮心法》）", "slug": "sys-02-四師兄商店限時秘笈與入手路線全集", "step": 0, "where": "四師兄商店", "span": "2年10月上 ～ 3年3月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月中", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《返抵唐門》＆《雲裳重逢》", "desc": "江陵線返唐開啟郁竹拜師、唐錚≧35贈《唐門藥典》（性≦40可刷 💀4）、收留葉氏＆雲裳≧30觸發《雲裳重逢》", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ⑥/6", "id": "jl-5", "pairId": "", "collectibles": ["be-4"], "routine": ""}, {"kind": "short", "title": "《郁竹＆梅竹支線》", "desc": "平行支線：後山練武 60%《郁竹學武》設 🚩郁竹開始習武；10月下自動《梅竹重逢》；11月上自動《郁竹受歡迎》；11月上～12月上點大門《竹之心》設 🚩得知竹之心", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 2, "where": "後山練武 ／ 自動 ／ 大門", "span": "2年10月中 ～ 12月上", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ③/4", "id": "xm-tm2b", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月下", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《失戀歸途》", "desc": "襄陽線 10月下 結算返抵唐門：孟珙好感≧3 贈 📖《破金策》並接續小梅投靠", "slug": "2-10-1-襄陽行全集", "step": 4, "where": "襄陽線返唐", "span": "2年10月下", "chain": "c-xiangyang", "chainLabel": "🔗 襄陽行 ⑤/5", "id": "xy-2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《小梅投靠》", "desc": "經歷襄陽行選「不體面的誠實」設 🚩向小梅告白，決定是否收留虞小梅於唐門", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 1, "where": "", "span": "", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ②/4", "id": "xm-tm1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "short", "title": "《小梅唐門日常》", "desc": "收留小梅後可觸發：下藥／後山亂入／果子（一次性 3 件）及團練切磋／外出跑步（可重複 2 件）", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 3, "where": "後山 ／ 練功場 ／ 外出", "span": "2年10月下 ～ 12月下", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ④/4", "id": "xm-tm2", "pairId": "", "collectibles": [], "routine": ""}]}], "duopo": [{"tick": "2年 3月上", "year": 2, "pills": ["入學分門"], "events": [{"kind": "auto", "title": "《崆峒入學抽籤》（奪魄門）", "desc": "開啟「奪魄門」暗器修練；無 3月下霸凌衝突，可安心早逛鐵拳巷蹭遭竊事件！", "slug": "2-03-1-崆峒留學與季試全集", "step": 0, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ①/3", "id": "kt-m1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "《窩居衝突》＆《崆峒搶劫》", "desc": "窩居名聲＞40勝宋兵得 📖《楊家練兵操》；廣場逛街巧遇四師兄商店（《金剛腿》《龍吟功》等7月下絕版！）", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": null, "where": "窩居 ／ 無色廣場", "span": "2年3月上 ～ 7月下截止", "chain": "win-kt-pub", "chainLabel": "", "id": "w-ktp-open", "pairId": "w-ktp-close", "collectibles": ["be-14", "be-13", "be-120"], "routine": ""}, {"kind": "short", "title": "《初入鐵拳巷》＆《郁竹求學》", "desc": "首次點鐵拳巷觸發（介入勝後骰＜30入 💀121）；造訪≧3＆郁竹≧20可觸發《郁竹求學》", "slug": "2-03-3-飛天霸凌大鐵鋪與鎮魂獄", "step": 1, "where": "鐵拳巷", "span": "首次／滿3次點擊觸發", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-16", "be-121"], "routine": ""}]}, {"tick": "2年 3月中", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《鶴手出遊》＆《小梅約跑》", "desc": "解鎖小梅跑步與破門；戰崆峒戰隊撐過 8 回合獲勝開啟「初識瑞笙」（速勝會跳過瑞笙！）", "slug": "2-03-1-崆峒留學與季試全集", "step": 1, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ②/3", "id": "kt-m2", "pairId": "", "collectibles": ["be-12", "be-13"], "routine": ""}]}, {"tick": "2年 3月下", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《大鐵鋪遭竊》＆《鎮魂獄羈押》", "desc": "鐵拳巷逛滿 3 次於 3月下點擊觸發：左追男童拿「銅臭俠」／中追王五入獄刷瑞笙／右追南宮淺設神兵帖＆【六戒刀】前置！", "slug": "2-03-3-飛天霸凌大鐵鋪與鎮魂獄", "step": 1, "where": "鐵拳巷（滿3次）", "span": "2年3月下旬限定", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-16", "be-121"], "routine": ""}]}, {"tick": "2年 4月上", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《衣服遭竊》（拜師夏侯蘭）", "desc": "⚠️ 首戰防偷襲獲勝，第二戰務必「平手或落敗」並選「師禮」開啟奪魄森林！（選平輩禮得《白猿通臂拳》但斷蘭線）", "slug": "2-04-2-奪魄門衣服遭竊與奪魄森林", "step": 0, "where": "", "span": "", "chain": "kt-lan", "chainLabel": "🔗 夏侯蘭線 ①/2", "id": "kt-lan1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "《奪魄森林》修練事件鏈", "desc": "抽中2次不置可否觸發昔日同伴，再進森林當場領《登雲踏・望月》；助你收心可入汗青書23或睡樹屋領《雪山心法》", "slug": "2-04-2-奪魄門衣服遭竊與奪魄森林", "step": 1, "where": "奪魄森林", "span": "2年4月上 ～ 7月下", "chain": "kt-lan", "chainLabel": "🔗 夏侯蘭線 ②/2", "id": "kt-lan2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《崆峒探險隊》成立", "desc": "梅≧20 ＆ 瑞≧7 ＆ 淺≧7 自動開啟四門共通「崆峒探險隊」指令；同期間 4月上《季試消息》、4月下《神秘人送錢》", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": 3, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-120"], "routine": ""}, {"kind": "open", "title": "《崆峒探險隊》秘境探索", "desc": "玄功藏經洞隨機贈《道藏》《孫子兵法》等秘笈；探險≥4次抽森林＜90團滅", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": 3, "where": "崆峒探險隊", "span": "2年4月上 ～ 7月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-120"], "routine": ""}, {"kind": "open", "title": "《郁竹返家省親》", "desc": "門派修練遇小梅（梅≧20）或點鐵拳巷（≧4次＆竹≧20）皆可觸發跨門同行支線", "slug": "2-04-1-郁竹返家省親全集", "step": null, "where": "門派修練 ／ 鐵拳巷", "span": "4月上～4月下 或 5月下～6月下截止", "chain": "win-kt-zhu", "chainLabel": "", "id": "w-zhu-open", "pairId": "w-zhu-close", "collectibles": ["be-108", "be-39", "be-109", "be-110"], "routine": ""}]}, {"tick": "2年 5月下", "year": 2, "pills": ["⚔️ 崆峒季試"], "events": [{"kind": "auto", "title": "《崆峒季試》", "desc": "奪魄獎池：首敗師父特訓加圍／⚠️ 決戰輸瑞笙為第三年雪山習得絕學 📖《雪山飛鴻爪》必要前置／全勝【崆峒磨喝樂】！", "slug": "2-03-1-崆峒留學與季試全集", "step": 2, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ③/3", "id": "kt-m3", "pairId": "", "collectibles": ["be-60", "ach-9"], "routine": ""}, {"kind": "open", "title": "《神兵會請帖》", "desc": "鐵拳巷≧4 ＆ 郁竹≧25 點鐵拳巷觸發（敗入 💀 生死簿 111）；勝後打鐵累積無視≧2次", "slug": "2-05-3-神兵帖系列事件全集", "step": 0, "where": "鐵拳巷", "span": "2年5月下 ～ 6月中", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ①/4", "id": "sb-1", "pairId": "", "collectibles": ["be-111"], "routine": ""}]}, {"tick": "2年 6月中", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《郁竹的煩惱》＆《崆峒神雷劍》", "desc": "打鐵無視≧2次後當旬點鐵拳巷改鑄劍形；若故意不去則隔旬觸發神雷劍（骰＜30 💀 生死簿 112）", "slug": "2-05-3-神兵帖系列事件全集", "step": 1, "where": "鐵拳巷（或隔旬自動）", "span": "2年6月上 ～ 7月上", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ②/4", "id": "sb-2", "pairId": "", "collectibles": ["be-112"], "routine": ""}]}, {"tick": "2年 6月下", "year": 2, "pills": [], "events": [{"kind": "close", "title": "《郁竹返家省親》截止", "desc": "逾期未觸發則無法進入郁竹結緣線與取得《湘妃折梅手》", "slug": "2-04-1-郁竹返家省親全集", "step": null, "where": "門派修練 ／ 鐵拳巷", "span": "⤴ 自 2年4月上開啟", "chain": "win-kt-zhu", "chainLabel": "", "id": "w-zhu-close", "pairId": "w-zhu-open", "collectibles": ["be-108", "be-39", "be-109", "be-110"], "routine": ""}]}, {"tick": "2年 7月下", "year": 2, "pills": ["留學尾聲"], "events": [{"kind": "close", "title": "崆峒養成＆第二期秘笈截止", "desc": "《小梅共舞》7月中截止；無色市集四師兄商店《點蒼劍譜》《金剛腿》《龍吟功》等 7月下全面絕版", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": null, "where": "崆峒全區", "span": "⤴ 自 2年3月上開啟", "chain": "win-kt-pub", "chainLabel": "", "id": "w-ktp-close", "pairId": "w-ktp-open", "collectibles": ["be-14", "be-13", "be-120"], "routine": ""}]}, {"tick": "2年 8月上", "year": 2, "pills": ["下山馳援"], "events": [{"kind": "auto", "title": "《神兵鍛成》", "desc": "需 🚩神兵帖進度=2或3 自動觸發，推進至進度=4；骰出虎戰車圖紙可於 9月中下旬江陵組裝", "slug": "2-05-3-神兵帖系列事件全集", "step": 2, "where": "", "span": "", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ③/4", "id": "sb-3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《馳援南宮》", "desc": "拜師夏侯蘭觸發《入密傳音》送 2000 兩並約定回唐門續接蘭線！", "slug": "2-08-0-馳援南宮與四師兄會合", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ①/6", "id": "jl-1", "pairId": "", "collectibles": ["be-1"], "routine": ""}]}, {"tick": "2年 9月上", "year": 2, "pills": ["🔥 江陵圍城"], "events": [{"kind": "auto", "title": "《四師兄會合》", "desc": "抵達荊州五選一：醫術≧1可跟樊嘯天求醫（樊<20要脅阿牛勝得《揍狗拳》）；戰術≧1可骰招天武門加入唐門", "slug": "2-08-0-馳援南宮與四師兄會合", "step": 1, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ②/6", "id": "jl-2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《江陵外圍戰》", "desc": "自由行動（sys-03#step=5）可找南宮遠切磋控血領南宮秘笈，並銜接後續南宮家夜遊", "slug": "2-08-1-江陵圍城與襄陽行", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ③/6", "id": "jl-3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《南宮家夜遊》＆《大師兄刺金》", "desc": "心相≧80自動觸發《南宮家夜遊》解鎖刺金前置；9月下大師兄刺金行前對話分歧", "slug": "2-08-1-江陵圍城與襄陽行", "step": 1, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ④/6", "id": "jl-3b", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 9月中", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《郁竹在江陵》＆《虎戰車》", "desc": "崆峒派抵江陵且郁竹≧30點「無所事事乘涼」觸發；持虎戰車圖紙可解鎖 🚩製作虎戰車（⚠️測試戰切忌打贏或自血≦50%毀車！）", "slug": "2-09-2-郁竹在江陵與虎戰車", "step": 0, "where": "無所事事乘涼", "span": "2年9月中 ～ 9月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月上", "year": 2, "pills": ["決戰／襄陽"], "events": [{"kind": "auto", "title": "《江陵決戰前夜》＆《江陵決戰》", "desc": "心上人魏菊替擋招療傷可得【鐵琵琶功】與 📖《焚心火印》；林中遇小梅選「我跟妳去」則分流進入獨立《襄陽行》", "slug": "2-08-1-江陵圍城與襄陽行", "step": 2, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ⑤/6", "id": "jl-4", "pairId": "", "collectibles": ["be-19"], "routine": ""}, {"kind": "short", "title": "《襄陽行》＆《宋金糾紛》", "desc": "心上人小梅限定分流：村落採買可拿天道好感+1、詢問孟仙謠領 📖《楊家練兵操》／金葉子、宋金糾紛敗胡嵩進 💀113", "slug": "2-10-1-襄陽行全集", "step": 0, "where": "決戰前夜分流", "span": "2年10月上 ～ 10月下", "chain": "c-xiangyang", "chainLabel": "🔗 襄陽行 ①～④/5", "id": "xy-1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "四師兄商店・黃金檔秘笈上架", "desc": "上架期間 2年10月～3年3月（含護心訣救大師兄必備《南宮心法》）", "slug": "sys-02-四師兄商店限時秘笈與入手路線全集", "step": 0, "where": "四師兄商店", "span": "2年10月上 ～ 3年3月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月中", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《返抵唐門》＆《雲裳重逢》", "desc": "江陵線返唐開啟郁竹拜師、唐錚≧35贈《唐門藥典》（性≦40可刷 💀4）、收留葉氏＆雲裳≧30觸發《雲裳重逢》", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ⑥/6", "id": "jl-5", "pairId": "", "collectibles": ["be-4"], "routine": ""}, {"kind": "short", "title": "《郁竹＆梅竹支線》", "desc": "平行支線：後山練武 60%《郁竹學武》設 🚩郁竹開始習武；10月下自動《梅竹重逢》；11月上自動《郁竹受歡迎》；11月上～12月上點大門《竹之心》設 🚩得知竹之心", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 2, "where": "後山練武 ／ 自動 ／ 大門", "span": "2年10月中 ～ 12月上", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ③/4", "id": "xm-tm2b", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月下", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《失戀歸途》", "desc": "襄陽線 10月下 結算返抵唐門：孟珙好感≧3 贈 📖《破金策》並接續小梅投靠", "slug": "2-10-1-襄陽行全集", "step": 4, "where": "襄陽線返唐", "span": "2年10月下", "chain": "c-xiangyang", "chainLabel": "🔗 襄陽行 ⑤/5", "id": "xy-2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《小梅投靠》", "desc": "經歷襄陽行選「不體面的誠實」設 🚩向小梅告白，決定是否收留虞小梅於唐門", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 1, "where": "", "span": "", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ②/4", "id": "xm-tm1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "short", "title": "《小梅唐門日常》", "desc": "收留小梅後可觸發：下藥／後山亂入／果子（一次性 3 件）及團練切磋／外出跑步（可重複 2 件）", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 3, "where": "後山 ／ 練功場 ／ 外出", "span": "2年10月下 ～ 12月下", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ④/4", "id": "xm-tm2", "pairId": "", "collectibles": [], "routine": ""}]}], "tiequan": [{"tick": "2年 3月上", "year": 2, "pills": ["入學分門"], "events": [{"kind": "auto", "title": "《崆峒入學抽籤》（鐵拳門）", "desc": "練至 LV≧3 開「雜匠」（跌落秘境 💀 生死簿122）；LV≧7＋大師兄塗鴉合力打造【逆鱗寶衣】！", "slug": "2-03-1-崆峒留學與季試全集", "step": 0, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ①/3", "id": "kt-m1", "pairId": "", "collectibles": ["be-122"], "routine": ""}, {"kind": "open", "title": "《窩居衝突》＆《崆峒搶劫》", "desc": "窩居名聲＞40勝宋兵得 📖《楊家練兵操》；廣場逛街巧遇四師兄商店（《金剛腿》《龍吟功》等7月下絕版！）", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": null, "where": "窩居 ／ 無色廣場", "span": "2年3月上 ～ 7月下截止", "chain": "win-kt-pub", "chainLabel": "", "id": "w-ktp-open", "pairId": "w-ktp-close", "collectibles": ["be-14", "be-13", "be-120"], "routine": ""}, {"kind": "short", "title": "《初入鐵拳巷》＆《郁竹求學》", "desc": "首次點鐵拳巷觸發（介入勝後骰＜30入 💀121）；造訪≧3＆郁竹≧20可觸發《郁竹求學》", "slug": "2-03-3-飛天霸凌大鐵鋪與鎮魂獄", "step": 1, "where": "鐵拳巷", "span": "首次／滿3次點擊觸發", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-16", "be-121"], "routine": ""}]}, {"tick": "2年 3月中", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《鶴手出遊》＆《小梅約跑》", "desc": "解鎖小梅跑步與破門；戰崆峒戰隊撐過 8 回合獲勝開啟「初識瑞笙」（速勝會跳過瑞笙！）", "slug": "2-03-1-崆峒留學與季試全集", "step": 1, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ②/3", "id": "kt-m2", "pairId": "", "collectibles": ["be-12", "be-13"], "routine": ""}]}, {"tick": "2年 3月下", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《大鐵鋪遭竊》＆《鎮魂獄羈押》", "desc": "鐵拳巷逛滿 3 次於 3月下點擊觸發：左追男童拿「銅臭俠」／中追王五入獄刷瑞笙／右追南宮淺設神兵帖＆【六戒刀】前置！", "slug": "2-03-3-飛天霸凌大鐵鋪與鎮魂獄", "step": 1, "where": "鐵拳巷（滿3次）", "span": "2年3月下旬限定", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-16", "be-121"], "routine": ""}]}, {"tick": "2年 4月上", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《崆峒探險隊》成立", "desc": "梅≧20 ＆ 瑞≧7 ＆ 淺≧7 自動開啟四門共通「崆峒探險隊」指令；同期間 4月上《季試消息》、4月下《神秘人送錢》", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": 3, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-120"], "routine": ""}, {"kind": "open", "title": "《崆峒探險隊》秘境探索", "desc": "玄功藏經洞隨機贈《道藏》《孫子兵法》等秘笈；探險≥4次抽森林＜90團滅", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": 3, "where": "崆峒探險隊", "span": "2年4月上 ～ 7月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-120"], "routine": ""}, {"kind": "open", "title": "《郁竹返家省親》", "desc": "門派修練遇小梅（梅≧20）或點鐵拳巷（≧4次＆竹≧20）皆可觸發跨門同行支線", "slug": "2-04-1-郁竹返家省親全集", "step": null, "where": "門派修練 ／ 鐵拳巷", "span": "4月上～4月下 或 5月下～6月下截止", "chain": "win-kt-zhu", "chainLabel": "", "id": "w-zhu-open", "pairId": "w-zhu-close", "collectibles": ["be-108", "be-39", "be-109", "be-110"], "routine": ""}]}, {"tick": "2年 5月下", "year": 2, "pills": ["⚔️ 崆峒季試"], "events": [{"kind": "auto", "title": "《崆峒季試》", "desc": "鐵拳獎池：一勝《鐵臂神拳》／⚠️ 二勝（決戰敗或平）唯一拿 📖《崆峒玄兵鍛法》／全勝【小竹按摩券】！", "slug": "2-03-1-崆峒留學與季試全集", "step": 2, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ③/3", "id": "kt-m3", "pairId": "", "collectibles": ["be-60", "ach-9"], "routine": ""}, {"kind": "open", "title": "《神兵會請帖》", "desc": "鐵拳巷≧4 ＆ 郁竹≧25 點鐵拳巷觸發（敗入 💀 生死簿 111）；勝後打鐵累積無視≧2次", "slug": "2-05-3-神兵帖系列事件全集", "step": 0, "where": "鐵拳巷", "span": "2年5月下 ～ 6月中", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ①/4", "id": "sb-1", "pairId": "", "collectibles": ["be-111"], "routine": ""}]}, {"tick": "2年 6月中", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《郁竹的煩惱》＆《崆峒神雷劍》", "desc": "打鐵無視≧2次後當旬點鐵拳巷改鑄劍形；若故意不去則隔旬觸發神雷劍（骰＜30 💀 生死簿 112）", "slug": "2-05-3-神兵帖系列事件全集", "step": 1, "where": "鐵拳巷（或隔旬自動）", "span": "2年6月上 ～ 7月上", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ②/4", "id": "sb-2", "pairId": "", "collectibles": ["be-112"], "routine": ""}]}, {"tick": "2年 6月下", "year": 2, "pills": [], "events": [{"kind": "close", "title": "《郁竹返家省親》截止", "desc": "逾期未觸發則無法進入郁竹結緣線與取得《湘妃折梅手》", "slug": "2-04-1-郁竹返家省親全集", "step": null, "where": "門派修練 ／ 鐵拳巷", "span": "⤴ 自 2年4月上開啟", "chain": "win-kt-zhu", "chainLabel": "", "id": "w-zhu-close", "pairId": "w-zhu-open", "collectibles": ["be-108", "be-39", "be-109", "be-110"], "routine": ""}]}, {"tick": "2年 7月下", "year": 2, "pills": ["留學尾聲"], "events": [{"kind": "close", "title": "崆峒養成＆第二期秘笈截止", "desc": "《小梅共舞》7月中截止；無色市集四師兄商店《點蒼劍譜》《金剛腿》《龍吟功》等 7月下全面絕版", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": null, "where": "崆峒全區", "span": "⤴ 自 2年3月上開啟", "chain": "win-kt-pub", "chainLabel": "", "id": "w-ktp-close", "pairId": "w-ktp-open", "collectibles": ["be-14", "be-13", "be-120"], "routine": ""}]}, {"tick": "2年 8月上", "year": 2, "pills": ["下山馳援"], "events": [{"kind": "auto", "title": "《神兵鍛成》", "desc": "需 🚩神兵帖進度=2或3 自動觸發，推進至進度=4；骰出虎戰車圖紙可於 9月中下旬江陵組裝", "slug": "2-05-3-神兵帖系列事件全集", "step": 2, "where": "", "span": "", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ③/4", "id": "sb-3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《馳援南宮》", "desc": "郁竹最高好感設郁竹送行，否則設虞小梅送行；神兵帖進度推進至《神兵鍛成》（骰壯士飛爪／虎戰車）", "slug": "2-08-0-馳援南宮與四師兄會合", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ①/6", "id": "jl-1", "pairId": "", "collectibles": ["be-1"], "routine": ""}]}, {"tick": "2年 9月上", "year": 2, "pills": ["🔥 江陵圍城"], "events": [{"kind": "auto", "title": "《四師兄會合》", "desc": "抵達荊州五選一：醫術≧1可跟樊嘯天求醫（樊<20要脅阿牛勝得《揍狗拳》）；戰術≧1可骰招天武門加入唐門", "slug": "2-08-0-馳援南宮與四師兄會合", "step": 1, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ②/6", "id": "jl-2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《江陵外圍戰》", "desc": "自由行動（sys-03#step=5）可找南宮遠切磋控血領南宮秘笈，並銜接後續南宮家夜遊", "slug": "2-08-1-江陵圍城與襄陽行", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ③/6", "id": "jl-3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《南宮家夜遊》＆《大師兄刺金》", "desc": "心相≧80自動觸發《南宮家夜遊》解鎖刺金前置；9月下大師兄刺金行前對話分歧", "slug": "2-08-1-江陵圍城與襄陽行", "step": 1, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ④/6", "id": "jl-3b", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 9月中", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《郁竹在江陵》＆《虎戰車》", "desc": "崆峒派抵江陵且郁竹≧30點「無所事事乘涼」觸發；持虎戰車圖紙可解鎖 🚩製作虎戰車（⚠️測試戰切忌打贏或自血≦50%毀車！）", "slug": "2-09-2-郁竹在江陵與虎戰車", "step": 0, "where": "無所事事乘涼", "span": "2年9月中 ～ 9月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月上", "year": 2, "pills": ["決戰／襄陽"], "events": [{"kind": "auto", "title": "《江陵決戰前夜》＆《江陵決戰》", "desc": "心上人魏菊替擋招療傷可得【鐵琵琶功】與 📖《焚心火印》；林中遇小梅選「我跟妳去」則分流進入獨立《襄陽行》", "slug": "2-08-1-江陵圍城與襄陽行", "step": 2, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ⑤/6", "id": "jl-4", "pairId": "", "collectibles": ["be-19"], "routine": ""}, {"kind": "short", "title": "《襄陽行》＆《宋金糾紛》", "desc": "心上人小梅限定分流：村落採買可拿天道好感+1、詢問孟仙謠領 📖《楊家練兵操》／金葉子、宋金糾紛敗胡嵩進 💀113", "slug": "2-10-1-襄陽行全集", "step": 0, "where": "決戰前夜分流", "span": "2年10月上 ～ 10月下", "chain": "c-xiangyang", "chainLabel": "🔗 襄陽行 ①～④/5", "id": "xy-1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "四師兄商店・黃金檔秘笈上架", "desc": "上架期間 2年10月～3年3月（含護心訣救大師兄必備《南宮心法》）", "slug": "sys-02-四師兄商店限時秘笈與入手路線全集", "step": 0, "where": "四師兄商店", "span": "2年10月上 ～ 3年3月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月中", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《返抵唐門》＆《雲裳重逢》", "desc": "江陵線返唐開啟郁竹拜師、唐錚≧35贈《唐門藥典》（性≦40可刷 💀4）、收留葉氏＆雲裳≧30觸發《雲裳重逢》", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ⑥/6", "id": "jl-5", "pairId": "", "collectibles": ["be-4"], "routine": ""}, {"kind": "short", "title": "《郁竹＆梅竹支線》", "desc": "平行支線：後山練武 60%《郁竹學武》設 🚩郁竹開始習武；10月下自動《梅竹重逢》；11月上自動《郁竹受歡迎》；11月上～12月上點大門《竹之心》設 🚩得知竹之心", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 2, "where": "後山練武 ／ 自動 ／ 大門", "span": "2年10月中 ～ 12月上", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ③/4", "id": "xm-tm2b", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月下", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《失戀歸途》", "desc": "襄陽線 10月下 結算返抵唐門：孟珙好感≧3 贈 📖《破金策》並接續小梅投靠", "slug": "2-10-1-襄陽行全集", "step": 4, "where": "襄陽線返唐", "span": "2年10月下", "chain": "c-xiangyang", "chainLabel": "🔗 襄陽行 ⑤/5", "id": "xy-2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《小梅投靠》", "desc": "經歷襄陽行選「不體面的誠實」設 🚩向小梅告白，決定是否收留虞小梅於唐門", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 1, "where": "", "span": "", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ②/4", "id": "xm-tm1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "short", "title": "《小梅唐門日常》", "desc": "收留小梅後可觸發：下藥／後山亂入／果子（一次性 3 件）及團練切磋／外出跑步（可重複 2 件）", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 3, "where": "後山 ／ 練功場 ／ 外出", "span": "2年10月下 ～ 12月下", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ④/4", "id": "xm-tm2", "pairId": "", "collectibles": [], "routine": ""}]}], "xuangong": [{"tick": "2年 3月上", "year": 2, "pills": ["入學分門"], "events": [{"kind": "auto", "title": "《崆峒入學》・保送玄功門", "desc": "《飛天腳》《無影爪》《鐵臂神拳》擇一（建議3月中前先練至LV≧1！）並開玄功洞讀書", "slug": "2-03-1-崆峒留學與季試全集", "step": 0, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ①/3", "id": "kt-m1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "《窩居衝突》＆《崆峒搶劫》", "desc": "窩居名聲＞40勝宋兵得 📖《楊家練兵操》；廣場逛街巧遇四師兄商店（《金剛腿》《龍吟功》等7月下絕版！）", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": null, "where": "窩居 ／ 無色廣場", "span": "2年3月上 ～ 7月下截止", "chain": "win-kt-pub", "chainLabel": "", "id": "w-ktp-open", "pairId": "w-ktp-close", "collectibles": ["be-14", "be-13", "be-120"], "routine": ""}, {"kind": "short", "title": "《初入鐵拳巷》＆《郁竹求學》", "desc": "首次點鐵拳巷觸發（介入勝後骰＜30入 💀121）；造訪≧3＆郁竹≧20可觸發《郁竹求學》", "slug": "2-03-3-飛天霸凌大鐵鋪與鎮魂獄", "step": 1, "where": "鐵拳巷", "span": "首次／滿3次點擊觸發", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-16", "be-121"], "routine": ""}]}, {"tick": "2年 3月中", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《鶴手出遊》（玄功晨活／小梅約跑）", "desc": "選「到小菊身邊」且入門書LV≧1可多領第 2 本入門秘笈（代價：跳過小梅約跑）；選「別為我爭吵」走共通戰隊識瑞笙", "slug": "2-03-1-崆峒留學與季試全集", "step": 1, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ②/3", "id": "kt-m2", "pairId": "", "collectibles": ["be-12", "be-13"], "routine": ""}]}, {"tick": "2年 3月下", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《大鐵鋪遭竊》＆《鎮魂獄羈押》", "desc": "鐵拳巷逛滿 3 次於 3月下點擊觸發：左追男童拿「銅臭俠」／中追王五入獄刷瑞笙／右追南宮淺設神兵帖＆【六戒刀】前置！", "slug": "2-03-3-飛天霸凌大鐵鋪與鎮魂獄", "step": 1, "where": "鐵拳巷（滿3次）", "span": "2年3月下旬限定", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-16", "be-121"], "routine": ""}]}, {"tick": "2年 4月上", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《崆峒探險隊》成立", "desc": "梅≧20 ＆ 瑞≧7 ＆ 淺≧7 自動開啟四門共通「崆峒探險隊」指令；同期間 4月上《季試消息》、4月下《神秘人送錢》", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": 3, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-120"], "routine": ""}, {"kind": "open", "title": "《崆峒探險隊》秘境探索", "desc": "玄功藏經洞隨機贈《道藏》《孫子兵法》等秘笈；探險≥4次抽森林＜90團滅", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": 3, "where": "崆峒探險隊", "span": "2年4月上 ～ 7月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-120"], "routine": ""}, {"kind": "open", "title": "《郁竹返家省親》", "desc": "門派修練遇小梅（梅≧20）或點鐵拳巷（≧4次＆竹≧20）皆可觸發跨門同行支線", "slug": "2-04-1-郁竹返家省親全集", "step": null, "where": "門派修練 ／ 鐵拳巷", "span": "4月上～4月下 或 5月下～6月下截止", "chain": "win-kt-zhu", "chainLabel": "", "id": "w-zhu-open", "pairId": "w-zhu-close", "collectibles": ["be-108", "be-39", "be-109", "be-110"], "routine": ""}]}, {"tick": "2年 5月下", "year": 2, "pills": ["⚔️ 崆峒季試"], "events": [{"kind": "auto", "title": "《崆峒季試》", "desc": "玄功獎池：二勝或全勝選 📖《孔夫子劍》或 📖《宋詞選集》（⚠️ 決戰打贏上官螢會鎖死宋詞！賣螢暴賺 5000 兩）！", "slug": "2-03-1-崆峒留學與季試全集", "step": 2, "where": "", "span": "", "chain": "kt-main", "chainLabel": "🔗 崆峒主線 ③/3", "id": "kt-m3", "pairId": "", "collectibles": ["be-60", "ach-9"], "routine": ""}, {"kind": "open", "title": "《神兵會請帖》", "desc": "鐵拳巷≧4 ＆ 郁竹≧25 點鐵拳巷觸發（敗入 💀 生死簿 111）；勝後打鐵累積無視≧2次", "slug": "2-05-3-神兵帖系列事件全集", "step": 0, "where": "鐵拳巷", "span": "2年5月下 ～ 6月中", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ①/4", "id": "sb-1", "pairId": "", "collectibles": ["be-111"], "routine": ""}]}, {"tick": "2年 6月中", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《郁竹的煩惱》＆《崆峒神雷劍》", "desc": "打鐵無視≧2次後當旬點鐵拳巷改鑄劍形；若故意不去則隔旬觸發神雷劍（骰＜30 💀 生死簿 112）", "slug": "2-05-3-神兵帖系列事件全集", "step": 1, "where": "鐵拳巷（或隔旬自動）", "span": "2年6月上 ～ 7月上", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ②/4", "id": "sb-2", "pairId": "", "collectibles": ["be-112"], "routine": ""}]}, {"tick": "2年 6月下", "year": 2, "pills": [], "events": [{"kind": "close", "title": "《郁竹返家省親》截止", "desc": "逾期未觸發則無法進入郁竹結緣線與取得《湘妃折梅手》", "slug": "2-04-1-郁竹返家省親全集", "step": null, "where": "門派修練 ／ 鐵拳巷", "span": "⤴ 自 2年4月上開啟", "chain": "win-kt-zhu", "chainLabel": "", "id": "w-zhu-close", "pairId": "w-zhu-open", "collectibles": ["be-108", "be-39", "be-109", "be-110"], "routine": ""}]}, {"tick": "2年 7月下", "year": 2, "pills": ["留學尾聲"], "events": [{"kind": "close", "title": "崆峒養成＆第二期秘笈截止", "desc": "《小梅共舞》7月中截止；無色市集四師兄商店《點蒼劍譜》《金剛腿》《龍吟功》等 7月下全面絕版", "slug": "2-03-2-崆峒窩居衝突與賭場搶劫", "step": null, "where": "崆峒全區", "span": "⤴ 自 2年3月上開啟", "chain": "win-kt-pub", "chainLabel": "", "id": "w-ktp-close", "pairId": "w-ktp-open", "collectibles": ["be-14", "be-13", "be-120"], "routine": ""}]}, {"tick": "2年 8月上", "year": 2, "pills": ["下山馳援"], "events": [{"kind": "auto", "title": "《神兵鍛成》", "desc": "需 🚩神兵帖進度=2或3 自動觸發，推進至進度=4；骰出虎戰車圖紙可於 9月中下旬江陵組裝", "slug": "2-05-3-神兵帖系列事件全集", "step": 2, "where": "", "span": "", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ③/4", "id": "sb-3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《馳援南宮》", "desc": "郁竹最高好感設郁竹送行，否則設虞小梅送行；神兵帖進度推進至《神兵鍛成》（骰壯士飛爪／虎戰車）", "slug": "2-08-0-馳援南宮與四師兄會合", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ①/6", "id": "jl-1", "pairId": "", "collectibles": ["be-1"], "routine": ""}]}, {"tick": "2年 9月上", "year": 2, "pills": ["🔥 江陵圍城"], "events": [{"kind": "auto", "title": "《四師兄會合》", "desc": "抵達荊州五選一：醫術≧1可跟樊嘯天求醫（樊<20要脅阿牛勝得《揍狗拳》）；戰術≧1可骰招天武門加入唐門", "slug": "2-08-0-馳援南宮與四師兄會合", "step": 1, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ②/6", "id": "jl-2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《江陵外圍戰》", "desc": "自由行動（sys-03#step=5）可找南宮遠切磋控血領南宮秘笈，並銜接後續南宮家夜遊", "slug": "2-08-1-江陵圍城與襄陽行", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ③/6", "id": "jl-3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《南宮家夜遊》＆《大師兄刺金》", "desc": "心相≧80自動觸發《南宮家夜遊》解鎖刺金前置；9月下大師兄刺金行前對話分歧", "slug": "2-08-1-江陵圍城與襄陽行", "step": 1, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ④/6", "id": "jl-3b", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 9月中", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《郁竹在江陵》＆《虎戰車》", "desc": "崆峒派抵江陵且郁竹≧30點「無所事事乘涼」觸發；持虎戰車圖紙可解鎖 🚩製作虎戰車（⚠️測試戰切忌打贏或自血≦50%毀車！）", "slug": "2-09-2-郁竹在江陵與虎戰車", "step": 0, "where": "無所事事乘涼", "span": "2年9月中 ～ 9月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月上", "year": 2, "pills": ["決戰／襄陽"], "events": [{"kind": "auto", "title": "《江陵決戰前夜》＆《江陵決戰》", "desc": "心上人魏菊替擋招療傷可得【鐵琵琶功】與 📖《焚心火印》；林中遇小梅選「我跟妳去」則分流進入獨立《襄陽行》", "slug": "2-08-1-江陵圍城與襄陽行", "step": 2, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ⑤/6", "id": "jl-4", "pairId": "", "collectibles": ["be-19"], "routine": ""}, {"kind": "short", "title": "《襄陽行》＆《宋金糾紛》", "desc": "心上人小梅限定分流：村落採買可拿天道好感+1、詢問孟仙謠領 📖《楊家練兵操》／金葉子、宋金糾紛敗胡嵩進 💀113", "slug": "2-10-1-襄陽行全集", "step": 0, "where": "決戰前夜分流", "span": "2年10月上 ～ 10月下", "chain": "c-xiangyang", "chainLabel": "🔗 襄陽行 ①～④/5", "id": "xy-1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "四師兄商店・黃金檔秘笈上架", "desc": "上架期間 2年10月～3年3月（含護心訣救大師兄必備《南宮心法》）", "slug": "sys-02-四師兄商店限時秘笈與入手路線全集", "step": 0, "where": "四師兄商店", "span": "2年10月上 ～ 3年3月下", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月中", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《返抵唐門》＆《雲裳重逢》", "desc": "江陵線返唐開啟郁竹拜師、唐錚≧35贈《唐門藥典》（性≦40可刷 💀4）、收留葉氏＆雲裳≧30觸發《雲裳重逢》", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 0, "where": "", "span": "", "chain": "c-jiangling", "chainLabel": "🔗 江陵歸唐 ⑥/6", "id": "jl-5", "pairId": "", "collectibles": ["be-4"], "routine": ""}, {"kind": "short", "title": "《郁竹＆梅竹支線》", "desc": "平行支線：後山練武 60%《郁竹學武》設 🚩郁竹開始習武；10月下自動《梅竹重逢》；11月上自動《郁竹受歡迎》；11月上～12月上點大門《竹之心》設 🚩得知竹之心", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 2, "where": "後山練武 ／ 自動 ／ 大門", "span": "2年10月中 ～ 12月上", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ③/4", "id": "xm-tm2b", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月下", "year": 2, "pills": [], "events": [{"kind": "short", "title": "《失戀歸途》", "desc": "襄陽線 10月下 結算返抵唐門：孟珙好感≧3 贈 📖《破金策》並接續小梅投靠", "slug": "2-10-1-襄陽行全集", "step": 4, "where": "襄陽線返唐", "span": "2年10月下", "chain": "c-xiangyang", "chainLabel": "🔗 襄陽行 ⑤/5", "id": "xy-2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《小梅投靠》", "desc": "經歷襄陽行選「不體面的誠實」設 🚩向小梅告白，決定是否收留虞小梅於唐門", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 1, "where": "", "span": "", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ②/4", "id": "xm-tm1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "short", "title": "《小梅唐門日常》", "desc": "收留小梅後可觸發：下藥／後山亂入／果子（一次性 3 件）及團練切磋／外出跑步（可重複 2 件）", "slug": "2-10-2-江陵歸來與小梅投靠", "step": 3, "where": "後山 ／ 練功場 ／ 外出", "span": "2年10月下 ～ 12月下", "chain": "c-xiaomei-tm", "chainLabel": "🔗 歸唐日常 ④/4", "id": "xm-tm2", "pairId": "", "collectibles": [], "routine": ""}]}]}, "qingcheng": [{"tick": "2年 3月上", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《留學生來訪》＆《唐門鬧鬼》", "desc": "3月上接待各派留學生，3月下觸發《唐門鬧鬼》取得【壯士飛腕】與雲裳線道具", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 1, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 不留學主軸 ①/4", "id": "ns-m1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "《留學生衝突》", "desc": "2月上～5月下點練功場團練觸發", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 1, "where": "練功場・團練", "span": "2年2月上 ～ 5月下", "chain": "c-ns-conflict", "chainLabel": "🔗 不留學支線 ②/4", "id": "ns-cf1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 4月下", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "close", "title": "《丐幫嵩山打架》＆《晁和搞鬼》截止", "desc": "第一年未解完之唐門外院支線於 4月下關閉", "slug": "1-09-2-丐幫嵩山打架與初識富貴福韞", "step": null, "where": "男弟子房 ／ 大門", "span": "⤴ 自 1年9月中開啟", "chain": "win-fugui", "chainLabel": "", "id": "w-fg-close", "pairId": "w-fg-open", "collectibles": ["be-53", "be-87"], "routine": ""}]}, {"tick": "2年 5月上", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《多人拜師》", "desc": "唐門招收新血，後續影響唐衫下山與峨嵋說服線", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 3, "where": "", "span": "", "chain": "c-ns-conflict", "chainLabel": "🔗 不留學支線 ④/4", "id": "ns-cf3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "short", "title": "《峨嵋狄傲》＆《溪邊玩水》", "desc": "5月上～5月下限定視窗（先前團練滿2次觸發狄傲，敗或退可入 📜 汗青書 50）", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 2, "where": "練功場・團練", "span": "2年5月上～5月下限定", "chain": "c-ns-conflict", "chainLabel": "🔗 不留學支線 ③/4", "id": "ns-cf2", "pairId": "", "collectibles": ["end-50"], "routine": ""}]}, {"tick": "2年 5月下", "year": 2, "pills": [], "events": [{"kind": "close", "title": "《龍湘入住外堡支線》截止", "desc": "離家出走前最後觸發機會", "slug": "1-09-1-初識龍湘與入住外堡支線", "step": null, "where": "男弟子房 ／ 外堡", "span": "⤴ 自 1年9月中開啟", "chain": "c-longxiang-y1", "chainLabel": "⏰ 龍湘支線截止", "id": "y1-lx3", "pairId": "", "collectibles": ["be-47", "be-48", "end-17", "be-53", "be-85", "be-86"], "routine": ""}]}, {"tick": "2年 6月上", "year": 2, "pills": ["離家住破廟"], "events": [{"kind": "auto", "title": "《離家出走》＆《重回外堡》", "desc": "6月上選住破廟，7月上《重回外堡》（雲裳好感+3~+4）；唐陞≧25獲贈盤纏 2000 兩並開啟破廟打工與閒遊養成", "slug": "2-06-1-離家出走與破廟迎敵", "step": 0, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 不留學主軸 ②/4", "id": "ns-m2", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 8月中", "year": 2, "pills": ["⚔️ 唐門迎敵"], "events": [{"kind": "auto", "title": "《破廟密謀》＆《唐門報信》", "desc": "鍛冶場拿 📖《火炎山鍛譜》／講經堂拿 📖《摺紙集》；戰後雲裳在唐門＆心上人雲裳重傷送往青城留學！", "slug": "2-06-1-離家出走與破廟迎敵", "step": 1, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 不留學主軸 ③/4", "id": "ns-m3", "pairId": "", "collectibles": ["be-19", "be-30", "be-43", "be-85", "be-92", "be-93", "end-4", "end-21", "be-11", "be-72", "be-73", "be-76", "be-94", "end-51", "end-52"], "routine": ""}]}, {"tick": "2年 8月下", "year": 2, "pills": ["☯️ 青城入學"], "events": [{"kind": "auto", "title": "《青城醒轉》", "desc": "道＜40翻箱倒櫃骰 📖《八門鎖金刀》／金錢劍；初入常風觀得 📖《當世詞選》", "slug": "2-08-3-青城留學主線全集", "step": 0, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 青城主線 ④/4", "id": "ns-m4", "pairId": "", "collectibles": ["be-95", "end-53"], "routine": ""}, {"kind": "open", "title": "《青城排擠》", "desc": "雲裳≧35贈《雪球教戰守則》；骰≧50拿 📖《三五斬妖劍》（後續《五氣朝元劍氣》與《陰陽奪》唯一前置！）", "slug": "2-08-3-青城留學主線全集", "step": 1, "where": "常風觀・修練", "span": "2年8月下 ～ 9月下截止！", "chain": "win-qc-paiji", "chainLabel": "", "id": "w-qc-open", "pairId": "w-qc-close", "collectibles": ["end-20"], "routine": ""}, {"kind": "open", "title": "《道長地位》", "desc": "8月下起散步隨機觸發一次性劇情", "slug": "2-09-2-青城常風觀散步與申屠龍支線", "step": 0, "where": "常風觀・散步", "span": "2年8月下 ～ 11月中", "chain": "c-qc-walk", "chainLabel": "🔗 常風散步 ①/2", "id": "qc-w1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 9月上", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《雲裳逗留》＆《雲裳秘笈》", "desc": "先前排擠若拿點蒼棒法，此處骰《盤古開天破》或《斬天黑翼雙龍劍》", "slug": "2-08-3-青城留學主線全集", "step": 1, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["end-20"], "routine": ""}]}, {"tick": "2年 9月下", "year": 2, "pills": [], "events": [{"kind": "open", "title": "《申屠遇襲》", "desc": "9月下起申屠龍≧10 散步觸發，可刷申屠好感與護衛分歧", "slug": "2-09-2-青城常風觀散步與申屠龍支線", "step": 1, "where": "常風觀・散步", "span": "2年9月下 ～ 11月中", "chain": "c-qc-walk", "chainLabel": "🔗 常風散步 ②/2", "id": "qc-w2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "short", "title": "《鄒博嘉勉》", "desc": "三五斬妖劍練滿＋申屠≧15切磋另自動觸發《申屠贈禮》領 📖《五氣朝元劍氣》！", "slug": "2-08-3-青城留學主線全集", "step": 1, "where": "上清宮 ／ 常風觀", "span": "9月下 ～ 11月中", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["end-20"], "routine": ""}, {"kind": "close", "title": "《青城排擠》截止", "desc": "9月下前未在常風觀修練滿 3 次將永久錯過《三五斬妖劍》與《陰陽奪》", "slug": "2-08-3-青城留學主線全集", "step": 1, "where": "常風觀・修練", "span": "⤴ 自 2年8月下開啟", "chain": "win-qc-paiji", "chainLabel": "", "id": "w-qc-close", "pairId": "w-qc-open", "collectibles": ["end-20"], "routine": ""}]}, {"tick": "2年 10月上", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《四師兄訪青城》＆《遭遇段智秀》", "desc": "10月上四師兄訪青城（惟元≧30開店）、10月中遭遇段智秀與雲裳商議", "slug": "2-10-3-青城段智秀與葉雲舟歸來", "step": 0, "where": "", "span": "", "chain": "c-qc-late", "chainLabel": "🔗 枯榮傳承 ①/4", "id": "qc-l1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 10月中", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《投餵雲裳》＆《指指點點》", "desc": "青城線接續雲裳商議：通關密語＋銀兩投餵（最高雲裳+4）；10月中／11月中下自動觸發《指指點點》性情與低心相檢定", "slug": "2-10-3-青城段智秀與葉雲舟歸來", "step": 1, "where": "", "span": "", "chain": "c-qc-late", "chainLabel": "🔗 枯榮傳承 ②/4", "id": "qc-l1b", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 11月上", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《雲裳倒地》", "desc": "煉藥總點數＞60 先問【那封信】再問【幕後主使】拿玄冥無上書（順序不可顛倒！）", "slug": "2-10-3-青城段智秀與葉雲舟歸來", "step": 2, "where": "", "span": "", "chain": "c-qc-late", "chainLabel": "🔗 枯榮傳承 ③/4", "id": "qc-l2", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 11月下", "year": 2, "pills": ["⚔️ 青城段考"], "events": [{"kind": "auto", "title": "《青城段考》", "desc": "青城留學專屬段考分歧（完整對決與點評詳見段考事件全集 ⑤）", "slug": "1-07-3-段考事件全集", "step": 4, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-96"], "routine": ""}, {"kind": "auto", "title": "《趙逵上山》＆《逃離青城》", "desc": "幫忙青城且道＞40最多+2地獄道好感；曾獲三五斬妖劍＆申屠≧20贈《陰陽奪》", "slug": "2-08-3-青城留學主線全集", "step": 2, "where": "", "span": "", "chain": "c-qc-late", "chainLabel": "🔗 枯榮傳承 ④/4", "id": "qc-l3", "pairId": "", "collectibles": ["be-5", "be-13", "be-53", "be-72", "be-96", "be-97", "be-98"], "routine": ""}]}], "inn": [{"tick": "2年 3月上", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《留學生來訪》＆《唐門鬧鬼》", "desc": "3月上接待各派留學生，3月下觸發《唐門鬧鬼》取得【壯士飛腕】與雲裳線道具", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 1, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 不留學主軸 ①/4", "id": "ns-m1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "《留學生衝突》", "desc": "2月上～5月下點練功場團練觸發", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 1, "where": "練功場・團練", "span": "2年2月上 ～ 5月下", "chain": "c-ns-conflict", "chainLabel": "🔗 不留學支線 ②/4", "id": "ns-cf1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 4月下", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "close", "title": "《丐幫嵩山打架》＆《晁和搞鬼》截止", "desc": "第一年未解完之唐門外院支線於 4月下關閉", "slug": "1-09-2-丐幫嵩山打架與初識富貴福韞", "step": null, "where": "男弟子房 ／ 大門", "span": "⤴ 自 1年9月中開啟", "chain": "win-fugui", "chainLabel": "", "id": "w-fg-close", "pairId": "w-fg-open", "collectibles": ["be-53", "be-87"], "routine": ""}]}, {"tick": "2年 5月上", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《多人拜師》", "desc": "唐門招收新血，後續影響唐衫下山與峨嵋說服線", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 3, "where": "", "span": "", "chain": "c-ns-conflict", "chainLabel": "🔗 不留學支線 ④/4", "id": "ns-cf3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "short", "title": "《峨嵋狄傲》＆《溪邊玩水》", "desc": "5月上～5月下限定視窗（先前團練滿2次觸發狄傲，敗或退可入 📜 汗青書 50）", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 2, "where": "練功場・團練", "span": "2年5月上～5月下限定", "chain": "c-ns-conflict", "chainLabel": "🔗 不留學支線 ③/4", "id": "ns-cf2", "pairId": "", "collectibles": ["end-50"], "routine": ""}]}, {"tick": "2年 5月下", "year": 2, "pills": [], "events": [{"kind": "close", "title": "《龍湘入住外堡支線》截止", "desc": "離家出走前最後觸發機會", "slug": "1-09-1-初識龍湘與入住外堡支線", "step": null, "where": "男弟子房 ／ 外堡", "span": "⤴ 自 1年9月中開啟", "chain": "c-longxiang-y1", "chainLabel": "⏰ 龍湘支線截止", "id": "y1-lx3", "pairId": "", "collectibles": ["be-47", "be-48", "end-17", "be-53", "be-85", "be-86"], "routine": ""}]}, {"tick": "2年 6月上", "year": 2, "pills": ["🏨 住客棧"], "events": [{"kind": "auto", "title": "《離家出走》（住客棧線）", "desc": "⚠️ 若葉雲裳在唐門且好感≧30 會被通緝強制趕去住破廟；8月上自動觸發《江陵傳聞》", "slug": "2-06-1-離家出走與破廟迎敵", "step": 0, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 客棧龍淵線 ②/4", "id": "ns-m2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "《客棧打工＆城鎮閒遊》養成池", "desc": "6月上～8月中專屬打工賺錢與鍛鍊", "slug": "sys-03-養成指令收益與隨機事件速查圖", "step": 4, "where": "客棧各指令", "span": "2年6月上 ～ 8月中", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 8月下", "year": 2, "pills": ["巧遇龍淵"], "events": [{"kind": "auto", "title": "《巧遇龍淵》", "desc": "請吃飯誇龍湘英姿颯爽湊龍淵≧4領 📖《玄玄如意指》（或選《混元童子炁》《苦惱拳》／九泉丹方）", "slug": "2-08-2-客棧巧遇龍淵與回歸唐門", "step": 0, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 客棧龍淵線 ③/4", "id": "ns-m3", "pairId": "", "collectibles": ["be-52", "be-53", "ach-8"], "routine": ""}]}, {"tick": "2年 10月上", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《回歸唐門》＆《門人辭別》", "desc": "選永遠離開唐門可分流刷汗青書 19《流浪漢》／21《退隱》與生死簿 58 / 59；留下則回唐門主線", "slug": "2-08-2-客棧巧遇龍淵與回歸唐門", "step": 1, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 客棧龍淵線 ④/4", "id": "ns-m4", "pairId": "", "collectibles": ["be-54", "be-58", "be-59", "end-19", "end-20", "end-21"], "routine": ""}]}], "temple": [{"tick": "2年 3月上", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《留學生來訪》＆《唐門鬧鬼》", "desc": "3月上接待各派留學生，3月下觸發《唐門鬧鬼》取得【壯士飛腕】與雲裳線道具", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 1, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 不留學主軸 ①/4", "id": "ns-m1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "《留學生衝突》", "desc": "2月上～5月下點練功場團練觸發", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 1, "where": "練功場・團練", "span": "2年2月上 ～ 5月下", "chain": "c-ns-conflict", "chainLabel": "🔗 不留學支線 ②/4", "id": "ns-cf1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 4月下", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "close", "title": "《丐幫嵩山打架》＆《晁和搞鬼》截止", "desc": "第一年未解完之唐門外院支線於 4月下關閉", "slug": "1-09-2-丐幫嵩山打架與初識富貴福韞", "step": null, "where": "男弟子房 ／ 大門", "span": "⤴ 自 1年9月中開啟", "chain": "win-fugui", "chainLabel": "", "id": "w-fg-close", "pairId": "w-fg-open", "collectibles": ["be-53", "be-87"], "routine": ""}]}, {"tick": "2年 5月上", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《多人拜師》", "desc": "唐門招收新血，後續影響唐衫下山與峨嵋說服線", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 3, "where": "", "span": "", "chain": "c-ns-conflict", "chainLabel": "🔗 不留學支線 ④/4", "id": "ns-cf3", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "short", "title": "《峨嵋狄傲》＆《溪邊玩水》", "desc": "5月上～5月下限定視窗（先前團練滿2次觸發狄傲，敗或退可入 📜 汗青書 50）", "slug": "2-02-1-留學討論與不留學唐門支線全集", "step": 2, "where": "練功場・團練", "span": "2年5月上～5月下限定", "chain": "c-ns-conflict", "chainLabel": "🔗 不留學支線 ③/4", "id": "ns-cf2", "pairId": "", "collectibles": ["end-50"], "routine": ""}]}, {"tick": "2年 5月下", "year": 2, "pills": [], "events": [{"kind": "close", "title": "《龍湘入住外堡支線》截止", "desc": "離家出走前最後觸發機會", "slug": "1-09-1-初識龍湘與入住外堡支線", "step": null, "where": "男弟子房 ／ 外堡", "span": "⤴ 自 1年9月中開啟", "chain": "c-longxiang-y1", "chainLabel": "⏰ 龍湘支線截止", "id": "y1-lx3", "pairId": "", "collectibles": ["be-47", "be-48", "end-17", "be-53", "be-85", "be-86"], "routine": ""}]}, {"tick": "2年 6月上", "year": 2, "pills": ["離家住破廟"], "events": [{"kind": "auto", "title": "《離家出走》（住破廟線）", "desc": "唐陞≧25獲贈盤纏 2000 兩；開啟破廟打工與閒遊養成，待 8月中觸發破廟密謀", "slug": "2-06-1-離家出走與破廟迎敵", "step": 0, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 破廟留守線 ②/4", "id": "ns-m2a", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "2年 8月中", "year": 2, "pills": ["🏚️ 破廟迎敵"], "events": [{"kind": "auto", "title": "《破廟密謀》＆《唐門報信》", "desc": "鍛冶場拿 📖《火炎山鍛譜》／講經堂拿 📖《摺紙集》；因心上人非葉雲裳（或雲裳不在唐門），戰後留在唐門本院！", "slug": "2-06-1-離家出走與破廟迎敵", "step": 2, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 破廟留守線 ③/4", "id": "ns-m2", "pairId": "", "collectibles": ["be-11", "be-68", "be-72", "be-73", "be-76", "be-94", "end-51", "end-52", "be-19", "be-30", "be-43", "be-85", "be-92", "be-93", "end-4", "end-21"], "routine": ""}]}, {"tick": "2年 9月上", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《拷問南宮己》", "desc": "破廟留守線獨佔事件（含 💀 生死簿 99 / 100 / 101）；9～11月享完整唐門本院自由養成時間！", "slug": "2-09-1-拷問南宮己全分支", "step": 0, "where": "", "span": "", "chain": "ns-main", "chainLabel": "🔗 破廟留守線 ④/4", "id": "ns-m3", "pairId": "", "collectibles": ["be-101", "be-99", "be-100"], "routine": ""}]}]}, "mergeY2Y3": [{"tick": "2年 12月上", "year": 2, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《葉雲舟歸來》＆《葉雲舟還錢》", "desc": "獨立支線：破廟線且雲裳在唐門觸發《葉雲舟歸來》（青城線設 🚩聽說寂滅三摩地）；12月上剩2行動自動《葉雲舟還錢》", "slug": "2-12-1-葉雲舟歸來與葉氏離去", "step": 0, "where": "", "span": "", "chain": "c-yeshi-late", "chainLabel": "🔗 葉氏歸來離去 ①/2", "id": "ye-late1", "pairId": "", "collectibles": ["be-102"], "routine": ""}]}, {"tick": "2年 12月中", "year": 2, "pills": [], "events": [{"kind": "auto", "title": "《門派宣戰》＆《掌門議事》", "desc": "12月中《門派宣戰》表態 → 12月下《掌門議事》（下山召集門人拿 📖《鴛鴦拳劍譜》／顧爐火）", "slug": "2-12-2-門派宣戰與唐門內戰", "step": 0, "where": "", "span": "", "chain": "c-civilwar", "chainLabel": "🔗 唐門內戰 ①/3", "id": "cw-1", "pairId": "", "collectibles": ["be-27", "be-28", "be-29"], "routine": ""}]}, {"tick": "2年 12月下", "year": 2, "pills": ["🔥 唐門內戰"], "events": [{"kind": "auto", "title": "《唐門內戰》＆《唐守鴻處置》", "desc": "12月下內戰爆發（敗入 💀30／叛出 📜08），處置唐守鴻影響來年 1月上《唐衫拜門》對話", "slug": "2-12-2-門派宣戰與唐門內戰", "step": 1, "where": "", "span": "", "chain": "c-civilwar", "chainLabel": "🔗 唐門內戰 ②/3", "id": "cw-1b", "pairId": "", "collectibles": ["be-30", "end-8"], "routine": ""}]}, {"tick": "3年 1月上", "year": 3, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《葉氏兄妹離去》", "desc": "挽留雲裳且達青城前置由唐芳贈救命神書《九轉殘篇》！【寂滅三摩地】", "slug": "2-12-1-葉雲舟歸來與葉氏離去", "step": 1, "where": "", "span": "", "chain": "c-yeshi-late", "chainLabel": "🔗 葉氏歸來離去 ②/2", "id": "ye-late2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《唐衫拜門》", "desc": "三師兄決定是否收留唐衫（有 🚩捉住唐守鴻 有對話差分）；骰≧50趕走時花貢獻20求情可收留並設 🚩替唐衫求情", "slug": "2-12-2-門派宣戰與唐門內戰", "step": 2, "where": "", "span": "", "chain": "c-civilwar", "chainLabel": "🔗 唐門內戰 ③/3", "id": "cw-2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《大師兄回歸》＆《大師兄負傷》", "desc": "1月上自動觸發《大師兄回歸》日後方針；進入煉丹房觸發《大師兄負傷》可設 🚩大師兄痊癒（下山必拿 📖《無形箭》前置！）", "slug": "3-01-2-臥雲崗大師兄生死劫", "step": 0, "where": "", "span": "", "chain": "c-woyungang", "chainLabel": "🔗 臥雲崗生死劫 ①/5", "id": "wy-1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "3年 1月中", "year": 3, "pills": ["⚔️ 臥雲崗生死劫"], "events": [{"kind": "auto", "title": "《臥雲崗分流》＆《下山圍觀》", "desc": "決定跟隨大師兄下山（可拿 📖《無形箭》／切磋龍湘）或留守唐門", "slug": "3-01-2-臥雲崗大師兄生死劫", "step": 1, "where": "", "span": "", "chain": "c-woyungang", "chainLabel": "🔗 臥雲崗生死劫 ②/5", "id": "wy-2", "pairId": "", "collectibles": ["be-31", "be-32", "be-33"], "routine": ""}, {"kind": "short", "title": "《兵器裝檢》＆《劍閣到訪》", "desc": "臥雲崗留守＋郁竹在唐門時，鍛冶《幫助同門》骰≧80「不眠不休」即可於劍閣到訪領 📖《醉拳》；戰鐵飛龍落敗進 💀12「一刀兩斷」", "slug": "2-05-3-神兵帖系列事件全集", "step": 3, "where": "鍛冶場", "span": "3年1月中", "chain": "c-shenbing", "chainLabel": "🔗 神兵帖 ④/4", "id": "sb-4", "pairId": "", "collectibles": ["be-12"], "routine": ""}]}, {"tick": "3年 1月下", "year": 3, "pills": [], "events": [{"kind": "auto", "title": "下山線《回程遇刺》", "desc": "地圖遇攔 → 晁和下藥 → 🎲 你的對手（金烏／女賊／小梅倒戈或孤島）→ 申屠龍／瑞杏保活結算", "slug": "3-01-2-臥雲崗大師兄生死劫", "step": 2, "where": "", "span": "", "chain": "c-woyungang", "chainLabel": "🔗 臥雲崗生死劫 ③/5", "id": "wy-3", "pairId": "", "collectibles": ["be-34", "be-35", "be-36", "be-37", "be-38", "end-9", "end-10", "end-11", "ach-3", "ach-11"], "routine": ""}, {"kind": "auto", "title": "留守線《大師兄重傷救治》", "desc": "泥教子弟避難 → 丹房休憩 → 迴光返照運功救治 → 千面人魔小梅／千燈樓客迎戰金烏", "slug": "3-01-2-臥雲崗大師兄生死劫", "step": 3, "where": "", "span": "", "chain": "c-woyungang", "chainLabel": "🔗 臥雲崗生死劫 ④/5", "id": "wy-4", "pairId": "", "collectibles": ["be-12", "be-39", "end-9", "end-10", "end-11"], "routine": ""}]}, {"tick": "3年 2月上", "year": 3, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《一波暫平》（龍湘辭別＆福韞安危）", "desc": "臥雲崗下山旅伴結算：龍湘辭別加好感後暫離唐門；福韞中毒≧10將死亡（嵩山-8），中毒≦0觸發「放下屠刀」", "slug": "3-01-2-臥雲崗大師兄生死劫", "step": 4, "where": "", "span": "", "chain": "c-woyungang", "chainLabel": "🔗 臥雲崗生死劫 ⑤/5", "id": "wy-5", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《梅竹辭別》", "desc": "崆峒線梅竹辭別（小梅贈刀、郁竹三話題告白＆烏蠶寶衣）；2月中若身負經脈閉塞／失魂落魄觸發《正心修身》", "slug": "3-02-1-梅竹辭別", "step": 0, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《雲裳關心》", "desc": "青城留學留住葉氏且心上人雲裳限定：骰≧90進《雲裳的安慰》狂回心相且不增加 🚩葉雲裳病情", "slug": "3-02-1-雲裳關心", "step": 0, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "3年 3月上", "year": 3, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《飛石幫解戰》", "desc": "和解飛石幫前置；四師兄商店 3月底下架黃金檔 9 本秘笈", "slug": "3-03-1-飛石幫解戰與和解助拳支線", "step": 0, "where": "", "span": "", "chain": "c-feishi", "chainLabel": "🔗 飛石和解 ①/2", "id": "fs-1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "《四師兄離去・西域行商》", "desc": "跟隨四師兄遠赴西域可直接達成 5 大行商結局（汗青書 12～15、55）！", "slug": "3-03-2-四師兄離去與西域行商全結局", "step": null, "where": "後山 ／ 練功場（滿5次）", "span": "3年3月上 ～ 5月上截止", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["end-12", "end-13", "end-14", "end-15", "end-55"], "routine": ""}, {"kind": "short", "title": "《後山尋獲猴兒酒》", "desc": "雪山夏侯蘭線額外對飲劇情道具", "slug": "3-06-1-夏侯蘭雪山行與雪山之約", "step": 0, "where": "後山", "span": "3年3月上起", "chain": "c-snow", "chainLabel": "🔗 雪山結緣 ①/6", "id": "sn-0a", "pairId": "", "collectibles": ["be-2"], "routine": ""}]}, {"tick": "3年 4月上", "year": 3, "pills": ["🏛️ 例會"], "events": [{"kind": "auto", "title": "《唐門議婚》", "desc": "心上人唐默鈴限定前置表態（保持沉默 vs 抗議戰三師兄），銜接 5月上《小師妹比武招親》", "slug": "3-05-1-小師妹比武招親與對決金烏", "step": 0, "where": "", "span": "", "chain": "c-zhaoqin", "chainLabel": "🔗 招親主線 ①/5", "id": "zq-1", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "open", "title": "四師兄商店・終盤 7 神書上架", "desc": "4月上新開 📖《流星劍譜》《五毒秘錄》《歷戰血書》《君子論劍》等終盤秘笈", "slug": "sys-02-四師兄商店限時秘笈與入手路線全集", "step": 0, "where": "四師兄商店", "span": "3年4月上起", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "3年 4月中", "year": 3, "pills": [], "events": [{"kind": "auto", "title": "《雲裳心事》", "desc": "青城線葉雲裳在唐門自動觸發：醫術≧5 解鎖專屬插圖、貢獻+20 與雲裳／雲舟好感", "slug": "3-02-1-雲裳關心", "step": 1, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "3年 5月上", "year": 3, "pills": ["💍 比武招親開幕"], "events": [{"kind": "auto", "title": "《招親文試》＆《武試前夜》", "desc": "全線共用起點：比武招親開幕文試與前夜互動；拜師夏侯蘭去後山祭拜可得 📖《很是用力踢》《雷神腳》", "slug": "3-05-1-小師妹比武招親與對決金烏", "step": 1, "where": "", "span": "", "chain": "c-zhaoqin", "chainLabel": "🔗 招親主線 ②/5", "id": "zq-2", "pairId": "", "collectibles": ["be-40"], "routine": ""}]}], "y3May": {"zhaoqin": [{"tick": "3年 5月上", "year": 3, "pills": ["💍 師妹歸宿線"], "events": [{"kind": "auto", "title": "《招親武試》＆《金烏鬧事》", "desc": "擂台武試連戰群雄，隨後金烏上人闖場鬧事引爆衝突", "slug": "3-05-1-小師妹比武招親與對決金烏", "step": 2, "where": "", "span": "", "chain": "c-zhaoqin", "chainLabel": "🔗 招親主線 ③/5", "id": "zq-3", "pairId": "", "collectibles": ["be-5", "be-41", "be-42", "be-43", "be-44", "be-45", "be-67", "end-16", "end-22"], "routine": ""}, {"kind": "auto", "title": "《單挑金烏》＆《擊殺判定》", "desc": "單挑金烏上人與擊殺／敲頭失魂落魄判定；未救雲裳則 5月中觸發《雲裳之死》", "slug": "3-05-1-小師妹比武招親與對決金烏", "step": 3, "where": "", "span": "", "chain": "c-zhaoqin", "chainLabel": "🔗 招親主線 ④/5", "id": "zq-4", "pairId": "", "collectibles": ["be-46", "ach-1"], "routine": ""}, {"kind": "auto", "title": "《師妹歸宿》＆《搶親結緣》", "desc": "心上人唐默鈴可搶親完成結緣（領取【小師妹的香囊】解鎖 🏆 風雲史13）", "slug": "3-05-1-小師妹比武招親與對決金烏", "step": 4, "where": "", "span": "", "chain": "c-zhaoqin", "chainLabel": "🔗 招親主線 ⑤/5", "id": "zq-5", "pairId": "", "collectibles": ["be-63", "ach-1", "ach-13"], "routine": ""}]}], "kongtong_war": [{"tick": "3年 5月上", "year": 3, "pills": ["⛰️ 崆峒爭奪戰"], "events": [{"kind": "auto", "title": "《招親武試》＆《金烏鬧事》", "desc": "前置分流：擂台武試連戰群雄 → 金烏上人闖場鬧事", "slug": "3-05-1-小師妹比武招親與對決金烏", "step": 2, "where": "", "span": "", "chain": "c-zhaoqin", "chainLabel": "🔗 招親主線 ③/5", "id": "zq-3k", "pairId": "", "collectibles": ["be-5", "be-41", "be-42", "be-43", "be-44", "be-45", "be-67", "end-16", "end-22"], "routine": ""}, {"kind": "auto", "title": "《單挑金烏》＆《郁城的請求》", "desc": "單挑勝金烏並避開偷襲（小師妹與瑞笙皆不在場）→ 郁城求助選 👉「我得去」正式切入崆峒遠征！", "slug": "3-05-1-小師妹比武招親與對決金烏", "step": 3, "where": "", "span": "", "chain": "c-zhaoqin", "chainLabel": "🔗 招親主線 ④/5", "id": "zq-4k", "pairId": "", "collectibles": ["be-46", "ach-1"], "routine": ""}, {"kind": "auto", "title": "《前往崆峒》＆《火邊風刀火劍》", "desc": "刺客逼供 → 火邊閒談（丹霞子≧30 贈 📖《風刀火劍》）→ 去程隨機×3（敗入 💀 生死簿 116）", "slug": "3-05-1-前往崆峒爭奪戰", "step": 0, "where": "", "span": "", "chain": "c-kongtong-war", "chainLabel": "🔗 崆峒爭奪戰 ①/6", "id": "kw-1", "pairId": "", "collectibles": ["be-116"], "routine": ""}, {"kind": "auto", "title": "《獄中梅竹》＆《劫鎮魂獄》", "desc": "抵達崆峒進陣骰（敗入 💀 117）→ 會合魏菊＆鎮魂獄訪客天命／勾魂叟勸誘 → 劫獄戰荊紅（敗入 💀 118）", "slug": "3-05-1-前往崆峒爭奪戰", "step": 1, "where": "", "span": "", "chain": "c-kongtong-war", "chainLabel": "🔗 崆峒爭奪戰 ②/6", "id": "kw-2", "pairId": "", "collectibles": ["be-117", "be-118"], "routine": ""}, {"kind": "auto", "title": "《鐵鋪私聊》＆《戰局惡化》", "desc": "炒米茶（默默喝茶心+15）、梅／竹私聊 → 戰局惡化（竹線逃跑入 📜 汗青書 56 vs 迎戰童大蟲）", "slug": "3-05-1-前往崆峒爭奪戰", "step": 2, "where": "", "span": "", "chain": "c-kongtong-war", "chainLabel": "🔗 崆峒爭奪戰 ③/6", "id": "kw-3", "pairId": "", "collectibles": ["end-56"], "routine": ""}, {"kind": "auto", "title": "《崆峒神威》（梅線／竹線決戰）", "desc": "梅線嘴攻喚醒≧4次（否則 📜 57／58）；竹線郁竹救援破甲斬金烏（敗或15回平入 💀 119）", "slug": "3-05-1-前往崆峒爭奪戰", "step": 3, "where": "", "span": "", "chain": "c-kongtong-war", "chainLabel": "🔗 崆峒爭奪戰 ④/6", "id": "kw-4", "pairId": "", "collectibles": ["be-119", "end-57", "end-58"], "routine": ""}, {"kind": "auto", "title": "《戰後商議》＆《探望眾人》", "desc": "昏睡多久天命骰（晚上設 🚩各掌門人先行）→ 探望郁竹／虞小梅（存檔可順刷 📜 汗青書 59／60）", "slug": "3-05-1-前往崆峒爭奪戰", "step": 4, "where": "", "span": "", "chain": "c-kongtong-war", "chainLabel": "🔗 崆峒爭奪戰 ⑤/6", "id": "kw-5", "pairId": "", "collectibles": ["end-59", "end-60"], "routine": ""}, {"kind": "auto", "title": "《辭別崆峒》＆《稟告師兄領信物》（跳至 7月中返唐）", "desc": "接任掌派入 📜 汗青書 61；執意不受直接跳至 3年7月中返唐領結緣信物（手帕／髮帶）並立下 🚩成為崆峒掌派人！", "slug": "3-05-1-前往崆峒爭奪戰", "step": 5, "where": "", "span": "", "chain": "c-kongtong-war", "chainLabel": "🔗 崆峒爭奪戰 ⑥/6", "id": "kw-6", "pairId": "", "collectibles": ["end-61"], "routine": ""}]}], "yunshang_valley": [{"tick": "3年 5月上", "year": 3, "pills": ["💊 雲裳谷底求生"], "events": [{"kind": "auto", "title": "《雲裳訣別》＆《谷底十日求生》", "desc": "招親武試開場插隊觸發：連選 3 次軟性對策＋《九轉殘篇》10 級 → 谷底十日＆幻境四連戰習得【九轉輪迴】／【偕老誓】！", "slug": "3-05-2-雲裳訣別與谷底十日求生", "step": null, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-103", "be-20", "end-7", "be-104", "end-54", "ach-18"], "routine": ""}]}]}, "mergeY3MayLate": [{"tick": "3年 5月下", "year": 3, "pills": [], "events": [{"kind": "auto", "title": "《建造樹屋》", "desc": "拜師夏侯蘭且好感≧40 自動觸發：🎲(80+向心) 建造普通／高級樹屋，立下 🚩雪山行前置（開啟 6月上雪山行）", "slug": "3-06-1-夏侯蘭雪山行與雪山之約", "step": 1, "where": "", "span": "", "chain": "c-snow", "chainLabel": "🔗 雪山結緣 ②/6", "id": "sn-0b", "pairId": "", "collectibles": [], "routine": ""}]}], "y3Summer": {"snow": [{"tick": "3年 6月上", "year": 3, "pills": ["❄️ 啟程雪山"], "events": [{"kind": "auto", "title": "《夏侯蘭雪山行》", "desc": "6月上月會啟程雪山 → 途中 6 隨機戰 → 6月下抵達雪山；季試勝贈 📖《奪魄幽靈爪》、輸瑞笙贈 📖《雪山飛鴻爪》", "slug": "3-06-1-夏侯蘭雪山行與雪山之約", "step": 2, "where": "", "span": "", "chain": "c-snow", "chainLabel": "🔗 雪山結緣 ③/6", "id": "sn-1", "pairId": "", "collectibles": ["be-71", "be-72"], "routine": ""}]}, {"tick": "3年 6月下", "year": 3, "pills": [], "events": [{"kind": "open", "title": "《雪山築屋＆修練》養成池", "desc": "6月下～7月上雪山專屬師徒互動養成", "slug": "sys-03-養成指令收益與隨機事件速查圖", "step": 7, "where": "雪山各指令", "span": "3年6月下 ～ 7月上", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "3年 7月上", "year": 3, "pills": [], "events": [{"kind": "auto", "title": "《夏侯蘭的回憶》", "desc": "雪山行自動觸發：泡茶休息（廚藝>30 蘭+2）→ 崆峒秘辛 → 夏侯蘭的過去（最高蘭+6，心上人蘭心相-100）", "slug": "3-06-1-夏侯蘭雪山行與雪山之約", "step": 3, "where": "", "span": "", "chain": "c-snow", "chainLabel": "🔗 雪山結緣 ④/6", "id": "sn-1b", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "3年 7月中", "year": 3, "pills": ["❄️ 雪山之約"], "events": [{"kind": "auto", "title": "《決戰第三香》", "desc": "主動請纓代打第三香（敗入 💀 生死簿 73）；處置第三香解鎖 🛡️【密密縫】或放生骰 📖《千刀萬剮殺》／【菊花酒】", "slug": "3-06-1-夏侯蘭雪山行與雪山之約", "step": 4, "where": "", "span": "", "chain": "c-snow", "chainLabel": "🔗 雪山結緣 ⑤/6", "id": "sn-2a", "pairId": "", "collectibles": ["be-73"], "routine": ""}, {"kind": "auto", "title": "《雪山之約》", "desc": "出浴飲酒＆傳功 3 輪抵抗＋第 4 次骰 =99 逆天救活師父完成夏侯蘭結緣（領髮帶 🏆 風雲史12）並攜手返唐！", "slug": "3-06-1-夏侯蘭雪山行與雪山之約", "step": 5, "where": "", "span": "", "chain": "c-snow", "chainLabel": "🔗 雪山結緣 ⑥/6", "id": "sn-2", "pairId": "", "collectibles": ["be-74", "end-31", "end-34", "end-43", "ach-12"], "routine": ""}]}], "tangmen_summer": [{"tick": "3年 6月上", "year": 3, "pills": ["🏛️ 例會"], "events": [{"kind": "short", "title": "四師兄閒聊《我的實力》＆夏侯蘭稱呼", "desc": "四師兄在唐門時於男弟子房閒聊「我的實力」（初戰勝金烏連付 1300 文＋結緣夏侯蘭獨處稱呼差分）", "slug": "0-0-1-四師兄閒聊與彈珠台全集", "step": 0, "where": "男弟子房・四師兄", "span": "3年6月上起", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-91"], "routine": ""}]}, {"tick": "3年 7月上", "year": 3, "pills": [], "events": [{"kind": "auto", "title": "《金烏掌崆峒》", "desc": "金烏未死且趙活在唐門自動觸發：立下 🚩金烏成為掌派人；若曾留學崆峒且心上人為小梅／郁竹直接心相-100", "slug": "3-05-1-小師妹比武招親與對決金烏", "step": 3, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-46", "ach-1"], "routine": ""}]}, {"tick": "3年 7月下", "year": 3, "pills": [], "events": [{"kind": "auto", "title": "《兄妹對決》", "desc": "已與葉雲裳結緣且葉雲舟≧40 自動觸發：修養≦40且處世≧60 觸發二選一，共同獎勵心相+20", "slug": "girl2-葉雲裳結緣攻略", "step": 4, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-104", "end-54", "ach-18"], "routine": ""}]}]}, "mergeY3Aut": [{"tick": "3年 8月上", "year": 3, "pills": ["唐門月會"], "events": [{"kind": "auto", "title": "《四師兄遠遊經商》", "desc": "8月上月會務必選「故意提出難辦要求」骰 ≧70 設 🚩要土產，四師兄才會在 11 月歸來！", "slug": "3-08-1-四師兄遠遊與武林大會邀約", "step": 0, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "3年 8月中", "year": 3, "pills": ["武林大會前夕"], "events": [{"kind": "auto", "title": "《武林大會請帖》＆伴侶邀約", "desc": "宋悲送帖＆小師妹同行判定；8月中～下養成期間手動邀約葉雲舟／雲裳／小梅／郁竹，8月下大門邀夏侯蘭可補拿 🛡️【密密縫】", "slug": "3-09-1-前往武林大會與錦香宮", "step": 0, "where": "", "span": "", "chain": "c-wulin", "chainLabel": "🔗 武林大會 ①/6", "id": "wl-1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "3年 9月上", "year": 3, "pills": ["啟程赴會"], "events": [{"kind": "auto", "title": "《前往武林大會》路途遭遇＆那由它劫指", "desc": "9月上啟程赴會（福韞≧40同行贈 📖《那由它劫指》）、路途遭遇崆峒派／丐幫／青城／茶肆傳聞", "slug": "3-09-1-前往武林大會與錦香宮", "step": 1, "where": "", "span": "", "chain": "c-wulin", "chainLabel": "🔗 武林大會 ②/6", "id": "wl-2", "pairId": "", "collectibles": ["be-51", "be-65", "be-66"], "routine": ""}]}, {"tick": "3年 9月下", "year": 3, "pills": ["🌸 錦香宮"], "events": [{"kind": "auto", "title": "《抵達錦香宮》＆《自由行動學琴》", "desc": "9月下抵達錦香宮（畫中仙夜遊／龍湘夜遊／房內互動）與錦香宮自由行動（華音閣學琴）", "slug": "3-09-1-前往武林大會與錦香宮", "step": 2, "where": "", "span": "", "chain": "c-wulin", "chainLabel": "🔗 武林大會 ③/6", "id": "wl-3", "pairId": "", "collectibles": ["be-77"], "routine": ""}]}, {"tick": "3年 10月上", "year": 3, "pills": ["🌸 錦香宮"], "events": [{"kind": "auto", "title": "《溫夫人託付》＆《幕後瑞杏》", "desc": "錦香宮告別前夕：溫夫人託付、龍湘身世與幕後瑞杏佈局（無縫銜接武林大會）", "slug": "3-09-1-前往武林大會與錦香宮", "step": 4, "where": "", "span": "", "chain": "c-wulin", "chainLabel": "🔗 武林大會 ④/6", "id": "wl-4", "pairId": "", "collectibles": ["be-76", "ach-4"], "routine": ""}]}, {"tick": "3年 10月中", "year": 3, "pills": ["⚔️ 武林大會"], "events": [{"kind": "auto", "title": "《武林大會》＆《客棧歸途》", "desc": "南宮淺若滿足鐵拳門貴客贈【六戒刀】；公審轉盤關係第四年西武林各派結盟難度！", "slug": "3-10-2-武林大會", "step": null, "where": "", "span": "", "chain": "c-wulin", "chainLabel": "🔗 武林大會 ⑤/6", "id": "wl-5", "pairId": "", "collectibles": ["be-78", "be-79", "ach-7", "be-80", "be-81", "ach-19"], "routine": ""}]}, {"tick": "3年 11月上", "year": 3, "pills": ["返抵唐門"], "events": [{"kind": "auto", "title": "《武林大會返唐》＆《四師兄歸來》", "desc": "11月上返唐（昏迷線接失魂醒轉）、門人辭別＆四師兄歸來（伙房接風／男房花 5000 兩領 📖《酩酊玄劍掌》）", "slug": "3-11-1-武林大會返唐與告別唐門退隱全集", "step": 0, "where": "", "span": "", "chain": "c-wulin", "chainLabel": "🔗 武林大會 ⑥/6", "id": "wl-6", "pairId": "", "collectibles": ["end-6"], "routine": ""}, {"kind": "short", "title": "四師兄閒聊《以前托你打聽的事》", "desc": "四師兄在唐門時於男弟子房花 3000 文聽打聽結果：小師妹近況 或 解鎖【睡丹】＋惟元≧50再花 2000 文購 📖《全真天遁劍法》", "slug": "0-0-1-四師兄閒聊與彈珠台全集", "step": 0, "where": "男弟子房・四師兄", "span": "3年11月上起", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-91"], "routine": ""}]}, {"tick": "3年 11月中", "year": 3, "pills": [], "events": [{"kind": "short", "title": "《龍湘心事》", "desc": "11月中旬起於後山挑柴抽《龍湘練劍》觸發告白前置（需武林大會收留龍湘且心上人龍湘）", "slug": "3-11-1-武林大會返唐與告別唐門退隱全集", "step": 1, "where": "後山挑柴", "span": "3年11月中起", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "3年 12月上", "year": 3, "pills": ["⚔️ 特訓段考", "📜 終章總分歧"], "events": [{"kind": "auto", "title": "《特訓段考》", "desc": "全路線共通終章備戰特訓段考，高機率大幅提升門人血量與武學", "slug": "1-07-3-段考事件全集", "step": 3, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《武林盟對策》（集思廣益＆終章路線分歧）", "desc": "全路線共通總分歧：訪問同伴領 📖《同舟劍譜》／🚩完竟劍，決定進入【西武林盟】、【頑抗到底】或【遣散退隱】", "slug": "3-12-1-武林盟對策與終章分歧", "step": 0, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《蘭師講武》", "desc": "拜師夏侯蘭且進入西武林盟或頑抗到底線後自動觸發（含 💀 生死簿 114 / 115）", "slug": "4-01-1-蘭師講武與小師妹瑞笙回訪", "step": 0, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-114", "be-115"], "routine": ""}, {"kind": "short", "title": "四師兄閒聊《後路》", "desc": "武林盟宣戰立下 🚩武林公敵 後於男弟子房閒聊「後路」：固定惟元+1，依有／無結緣對象觸發專屬選項", "slug": "0-0-1-四師兄閒聊與彈珠台全集", "step": 0, "where": "男弟子房・四師兄", "span": "3年12月上起（武林公敵）", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-91"], "routine": ""}]}], "finale": {"west": [{"tick": "3年 12月中", "year": 3, "pills": ["🚩 西武林成立"], "events": [{"kind": "auto", "title": "《西武林盟成立》＆《四師兄／丐幫使者》", "desc": "12月中成立西武林盟（向心+50）；養成期務必點練功場找李富貴＆正心堂派四師兄出使", "slug": "3-12-2-西武林盟成立與各派結盟", "step": 0, "where": "", "span": "", "chain": "c-west", "chainLabel": "🔗 西武林終章 ①/7", "id": "w4-1", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "3年 12月下", "year": 3, "pills": [], "events": [{"kind": "auto", "title": "《出使峨嵋＆掌門令備戰》", "desc": "12月下～1月上派遣峨嵋使者（福韞必成／唐衫領 📖《雷神腳》／三師兄掌門令牌特訓）", "slug": "3-12-2-西武林盟成立與各派結盟", "step": 1, "where": "", "span": "", "chain": "c-west", "chainLabel": "🔗 西武林終章 ②/7", "id": "w4-1b", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "4年 1月中", "year": 4, "pills": ["丐幫・峨嵋回音"], "events": [{"kind": "auto", "title": "《丐幫＆峨嵋回音》", "desc": "結算丐幫新派與峨嵋支援態度（福韞歸來／三師兄持掌門令歸來）", "slug": "3-12-2-西武林盟成立與各派結盟", "step": 1, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "4年 1月下", "year": 4, "pills": ["各派總結算"], "events": [{"kind": "auto", "title": "《青城・崆峒＆中小門派回音》", "desc": "青城／崆峒／中小門派回音與四大派總結算（錦香宮支援含畫中仙贈 📖《赤腳神通》；四派任一支援即進《東西武林盟會戰》！）", "slug": "3-12-2-西武林盟成立與各派結盟", "step": 2, "where": "", "span": "", "chain": "c-west", "chainLabel": "🔗 西武林終章 ③/7", "id": "w4-2", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《龍湘結緣》", "desc": "西武林線於 4年1月下觸發後山《龍湘結緣》（領 📖《酩酊玄劍掌》《龍淵七絕》＋【戰術誘導】）", "slug": "3-11-1-武林大會返唐與告別唐門退隱全集", "step": 1, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["ach-14"], "routine": ""}, {"kind": "auto", "title": "《飛石來訪》", "desc": "曾於 3年3月上 和解飛石幫即由石幫主登門助拳並免費建外堡", "slug": "3-03-1-飛石幫解戰與和解助拳支線", "step": 1, "where": "", "span": "", "chain": "c-feishi", "chainLabel": "🔗 飛石和解 ②/2", "id": "fs-2w", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "4年 2月上", "year": 4, "pills": ["決戰前哨"], "events": [{"kind": "auto", "title": "《小師妹回訪》＆《瑞笙來訪》", "desc": "未結緣默鈴自動觸發小師妹回訪；瑞笙≧40依序閒聊獲贈 📖《太白仙跡》＆締結🚩生活雙俠", "slug": "4-01-1-蘭師講武與小師妹瑞笙回訪", "step": 1, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "4年 2月中", "year": 4, "pills": ["⚔️ 東西武林會戰"], "events": [{"kind": "auto", "title": "《大戰前夕》・《劈腿修羅場》＆《伴侶之約》", "desc": "西武林線會戰前夕與結緣伴侶道別（劈腿觸發修羅場 💀 生死簿 82）", "slug": "4-01-2-大戰前夕與唐門圍攻戰", "step": 0, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}, {"kind": "auto", "title": "《東西武林盟會戰》", "desc": "迎戰東西武林盟各路高手（大院總戰役／向無憂／上官隼／南宮深）", "slug": "4-02-2-東西武林盟會戰", "step": null, "where": "", "span": "", "chain": "c-west", "chainLabel": "🔗 西武林終章 ④/7", "id": "w4-3", "pairId": "", "collectibles": ["be-83", "be-105", "end-32", "end-35", "end-49", "be-68", "be-84", "end-33", "end-34", "end-66", "ach-17", "end-46"], "routine": ""}, {"kind": "auto", "title": "《會戰特殊分歧》", "desc": "東西武林盟會戰期間結緣伴侶特殊分歧與結局（殉情／青山仍在）", "slug": "4-02-3-西武林終章與眉山決戰全集", "step": 0, "where": "", "span": "", "chain": "c-west", "chainLabel": "🔗 西武林終章 ⑤/7", "id": "w4-3b", "pairId": "", "collectibles": ["be-83", "end-32", "end-66"], "routine": ""}, {"kind": "auto", "title": "《飛俠歸來》生存點結算＆會戰歸來", "desc": "滿足臥雲崗生還與生存點條件，大師兄於東西武林盟會戰中壓軸復活歸來助陣", "slug": "4-02-2-飛俠歸來", "step": 4, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["be-39", "end-9", "end-10", "end-11", "end-46", "ach-17"], "routine": ""}]}, {"tick": "4年 2月下", "year": 4, "pills": [], "events": [{"kind": "auto", "title": "《戰後修兵器＆劍聖傳承》", "desc": "會戰結束後整備兵器與《劍聖傳承》劇情，銜接 3月上眉山決戰", "slug": "4-02-3-西武林終章與眉山決戰全集", "step": 1, "where": "", "span": "", "chain": "c-west", "chainLabel": "🔗 西武林終章 ⑥/7", "id": "w4-4", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "4年 3月上", "year": 4, "pills": ["👑 眉山終局決戰"], "events": [{"kind": "auto", "title": "《眉山決戰》", "desc": "達成武林傳奇與各女角專屬真結局成就", "slug": "4-02-3-西武林終章與眉山決戰全集", "step": 2, "where": "", "span": "", "chain": "c-west", "chainLabel": "🔗 西武林終章 ⑦/7", "id": "w4-5", "pairId": "", "collectibles": ["end-47", "end-48", "ach-0", "ach-12", "ach-13", "ach-14", "ach-16", "ach-18", "ach-20", "ach-21"], "routine": ""}]}], "siege": [{"tick": "3年 12月上", "year": 3, "pills": ["🔥 頑抗到底"], "events": [{"kind": "auto", "title": "《武林盟對策》投票頑抗到底", "desc": "無法成立西武林且投票「戰他娘親」勝出，進入滅門圍攻線（節奏比西武林提早整整一個月！）", "slug": "3-12-1-武林盟對策與終章分歧", "step": 1, "where": "", "span": "", "chain": "c-siege", "chainLabel": "🔗 滅門圍攻線 ①/3", "id": "sg-1", "pairId": "", "collectibles": ["end-24", "end-64", "end-65", "ach-0"], "routine": ""}]}, {"tick": "3年 12月下", "year": 3, "pills": [], "events": [{"kind": "auto", "title": "《龍湘結緣》", "desc": "⚠️ 滅門線於 12月下即提早結算龍湘後山結緣（領 📖《酩酊玄劍掌》《龍淵七絕》＋【戰術誘導】）", "slug": "3-11-1-武林大會返唐與告別唐門退隱全集", "step": 1, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["ach-14"], "routine": ""}, {"kind": "auto", "title": "《飛石來訪》", "desc": "曾於 3年3月上 和解飛石幫即由石幫主提早於 12月下 登門助拳並免費建外堡", "slug": "3-03-1-飛石幫解戰與和解助拳支線", "step": 1, "where": "", "span": "", "chain": "c-feishi", "chainLabel": "🔗 飛石和解 ②/2", "id": "fs-2s", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "4年 1月上", "year": 4, "pills": ["決戰前哨"], "events": [{"kind": "auto", "title": "《小師妹回訪》＆《瑞笙來訪》", "desc": "滅門線於 4年1月上即迎來小師妹與瑞笙最後探訪（瑞笙≧40贈 📖《太白仙跡》）", "slug": "4-01-1-蘭師講武與小師妹瑞笙回訪", "step": 1, "where": "", "span": "", "chain": "c-siege", "chainLabel": "🔗 滅門圍攻線 ②/3", "id": "sg-2", "pairId": "", "collectibles": [], "routine": ""}]}, {"tick": "4年 1月中", "year": 4, "pills": ["🔥 唐門圍攻戰"], "events": [{"kind": "auto", "title": "《大戰前夕》＆《唐門圍攻戰》", "desc": "含修羅場（💀82）、最後的暗器（🏆 風雲史15）、這是我家（🏆 風雲史10）與各伴侶悲壯／突圍結局群", "slug": "4-01-2-大戰前夕與唐門圍攻戰", "step": null, "where": "", "span": "", "chain": "c-siege", "chainLabel": "🔗 滅門圍攻線 ③/3", "id": "sg-3", "pairId": "", "collectibles": ["be-82", "end-34", "end-35", "end-32", "ach-10", "end-36", "end-37", "end-39", "end-42", "end-38", "end-40", "end-41", "end-43", "end-44", "end-46", "end-45", "ach-15", "ach-0"], "routine": ""}]}], "retire": [{"tick": "3年 12月上", "year": 3, "pills": ["🍃 遣散歸隱"], "events": [{"kind": "auto", "title": "《武林盟對策》投票遣散＆設施巡禮", "desc": "投票「退隱江湖」進入《告別唐門》，進大門前先逛伙房／鍛冶場／後山可改寫特殊汗青書（24、64、65）", "slug": "3-12-1-武林盟對策與終章分歧", "step": 1, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["end-24", "end-64", "end-65", "ach-0"], "routine": ""}, {"kind": "auto", "title": "《告別唐門》退隱全結局", "desc": "12月上旬點選「大門」溫馨收束全劇（含汗青書 25～29、31、63～65 與 🏆 風雲史 00・06）", "slug": "3-12-1-武林盟對策與終章分歧", "step": 2, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": ["end-25", "end-26", "end-27", "end-28", "end-31", "end-63", "end-64", "end-65", "ach-0", "ach-6"], "routine": ""}]}], "demo": [{"tick": "3年 11月上", "year": 4, "pills": ["🧪 無可救藥番外"], "events": [{"kind": "auto", "title": "《無可救藥 Demo 長夢線》", "desc": "由第一年 6月上《掌門的安排》進入之平行舊版番外篇（跨 3年11月上～4年1月中，結算汗青書 05）", "slug": "3-11-0-無可救藥Demo長夢線全集", "step": 0, "where": "", "span": "", "chain": "", "chainLabel": "", "id": "", "pairId": "", "collectibles": [], "routine": ""}]}]}};
  const TL_STATE_KEY = 'lom_timeline_state_v1';

  function loadTlState() {
    const def = {
      view: 'cards',
      y2Route: 'kongtong',
      ktSect: 'feitian',
      noStudySub: 'inn',
      y3May: 'zhaoqin',
      y3Summer: 'snow',
      finale: 'west',
      alwaysLines: true,
    };
    try {
      const raw = localStorage.getItem(TL_STATE_KEY);
      if (raw) Object.assign(def, JSON.parse(raw) || {});
      if (def.y2Route === 'inn' || def.y2Route === 'temple') {
        def.noStudySub = def.y2Route;
        def.y2Route = 'nostudy';
      }
      const hash = (location.hash || '').replace(/^#/, '');
      if (hash && hash.includes('view=')) {
        const p = new URLSearchParams(hash);
        if (p.get('view') === 'timeline' || p.get('view') === 'cards') def.view = p.get('view');
      }
    } catch (_) {}
    return def;
  }

  const tlState = loadTlState();
  let hoveredChain = null;
  let pinnedChain = null;

  function saveTlState() {
    try { localStorage.setItem(TL_STATE_KEY, JSON.stringify(tlState)); } catch (_) {}
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function injectTimelineStyles() {
    if (document.getElementById('lom-tl-styles')) return;
    const st = document.createElement('style');
    st.id = 'lom-tl-styles';
    st.textContent = `
      .lom-tl-card {
        position: relative;
        display: block;
        border-radius: 0.65rem;
        padding: 0.58rem 0.82rem;
        background: var(--card);
        transition: transform 0.14s ease, opacity 0.18s ease, background-color 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
        text-decoration: none;
        color: var(--foreground);
      }
      .lom-tl-card:hover {
        transform: translateY(-1px);
      }
      .lom-tl-auto {
        border: 1.5px solid var(--card-border);
        border-left: 4px solid var(--primary);
      }
      .lom-tl-auto:hover {
        background: color-mix(in srgb, var(--primary) 15%, var(--card));
        border-color: var(--primary) !important;
        box-shadow: 0 4px 14px color-mix(in srgb, var(--primary) 20%, transparent);
      }
      .lom-tl-open {
        border: 1.5px dashed color-mix(in srgb, var(--success) 62%, var(--card-border));
        background: color-mix(in srgb, var(--success) 5%, var(--card));
        border-left: 4px solid var(--success);
      }
      .lom-tl-open:hover {
        background: color-mix(in srgb, var(--success) 16%, var(--card));
        border-color: var(--success) !important;
        box-shadow: 0 4px 14px color-mix(in srgb, var(--success) 20%, transparent);
      }
      .lom-tl-close {
        border: 1.5px dashed color-mix(in srgb, var(--error) 68%, var(--card-border));
        background: color-mix(in srgb, var(--error) 7%, var(--card));
        border-left: 4px solid var(--error);
        padding: 0.42rem 0.78rem;
      }
      .lom-tl-close:hover {
        background: color-mix(in srgb, var(--error) 17%, var(--card));
        border-color: var(--error) !important;
        box-shadow: 0 4px 14px color-mix(in srgb, var(--error) 22%, transparent);
      }
      .lom-tl-short {
        border: 1.5px dashed color-mix(in srgb, var(--warning) 62%, var(--card-border));
        background: color-mix(in srgb, var(--warning) 5%, var(--card));
        border-left: 4px solid var(--warning);
      }
      .lom-tl-short:hover {
        background: color-mix(in srgb, var(--warning) 16%, var(--card));
        border-color: var(--warning) !important;
        box-shadow: 0 4px 14px color-mix(in srgb, var(--warning) 20%, transparent);
      }
      .lom-tl-dimmed { opacity: 0.24 !important; }
      .lom-tl-active {
        background: color-mix(in srgb, var(--primary) 13%, var(--card));
        border-color: var(--primary) !important;
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary) 38%, transparent), 0 6px 16px rgba(0, 0, 0, 0.28);
        z-index: 20;
      }
      .lom-tl-badge {
        display: inline-flex; align-items: center; gap: 3px;
        padding: 1px 6.5px; border-radius: 5px; font-size: 12px; font-weight: 700;
      }
      .lom-tl-b-auto {
        background: color-mix(in srgb, var(--primary) 16%, var(--card));
        color: var(--primary);
        border: 1px solid color-mix(in srgb, var(--primary) 42%, var(--card-border));
      }
      .lom-tl-b-open {
        background: color-mix(in srgb, var(--success) 17%, var(--card));
        color: var(--success);
        border: 1px solid color-mix(in srgb, var(--success) 48%, var(--card-border));
      }
      .lom-tl-b-close {
        background: color-mix(in srgb, var(--error) 18%, var(--card));
        color: var(--error);
        border: 1px solid color-mix(in srgb, var(--error) 52%, var(--card-border));
      }
      .lom-tl-b-short {
        background: color-mix(in srgb, var(--warning) 17%, var(--card));
        color: var(--warning);
        border: 1px solid color-mix(in srgb, var(--warning) 48%, var(--card-border));
      }
      .lom-tl-b-chain {
        display: inline-flex; align-items: center; gap: 3px;
        padding: 1px 7px; border-radius: 9999px; font-size: 11.8px; font-weight: 600;
        background: color-mix(in srgb, var(--primary) 12%, var(--card));
        color: var(--primary);
        border: 1px solid color-mix(in srgb, var(--primary) 40%, var(--card-border));
      }
      .lom-tl-tick {
        position: relative;
        align-self: stretch;
        padding: 0.62rem 0.85rem 0.62rem 0.25rem;
        text-align: right;
      }
      .lom-tl-tick::before {
        content: '';
        position: absolute;
        right: -1px;
        top: -5px;
        bottom: -5px;
        width: 2px;
        background: color-mix(in srgb, var(--primary) 38%, var(--card-border));
      }
      .lom-tl-dot {
        position: absolute;
        right: -5px;
        top: 1.05rem;
        width: 10px;
        height: 10px;
        border-radius: 9999px;
        background: var(--primary);
        border: 2px solid var(--background);
        z-index: 2;
      }
      #lom-tl-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 15;
        overflow: visible;
      }
      @keyframes lomTlDash {
        to { stroke-dashoffset: -18; }
      }
      .lom-tl-conn-hi {
        animation: lomTlDash 0.75s linear infinite;
      }
      #tl-sec-y1, #tl-sec-y2, #tl-sec-y3, #tl-sec-y4,
      #tl-fork-y2, #tl-fork-y3may, #tl-fork-y3snow, #tl-fork-finale {
        scroll-margin-top: 118px;
      }
      .lom-tl-branch-box {
        border: 1px solid color-mix(in srgb, var(--primary) 38%, var(--card-border));
        border-left: 4px solid var(--primary);
        background: color-mix(in srgb, var(--primary) 4.5%, var(--card));
        border-radius: 0.85rem;
        margin: 0.5rem 0;
        overflow: visible;
      }
      .lom-tl-branch-head {
        position: sticky;
        top: var(--lom-toolbar-h, 108px);
        z-index: 25;
        padding: 0.7rem 0.95rem;
        border-radius: 0.65rem 0.8rem 0 0;
        background: color-mix(in srgb, var(--primary) 13%, var(--card));
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border-bottom: 1px dashed color-mix(in srgb, var(--primary) 38%, var(--card-border));
        box-shadow: 0 6px 14px -10px rgba(0, 0, 0, 0.5);
      }
      .lom-tl-branch-body {
        padding: 0.5rem 0.75rem 0.5rem 0.55rem;
      }
      .lom-tl-branch-foot {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem;
        padding: 0.55rem 0.95rem;
        border-radius: 0 0 0.8rem 0.65rem;
        font-size: 12.5px;
        background: color-mix(in srgb, var(--success) 8%, var(--card));
        border-top: 1px dashed color-mix(in srgb, var(--success) 40%, var(--card-border));
      }
    `;
    document.head.appendChild(st);
  }

  function eventMatchesFilter(ev, kw, onlyTodo, tracker) {
    if (onlyTodo && tracker) {
      const info = tracker.getChartBadgeInfo(ev.collectibles || []);
      if (!info || info.todoCount === 0) return false;
    }
    if (kw) {
      const hay = (ev.title + ' ' + ev.desc + ' ' + ev.where + ' ' + ev.slug + ' ' + ev.chainLabel).toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  }

  function renderCollectibleBadge(ev, tracker) {
    if (!tracker || !ev.collectibles || !ev.collectibles.length) return '';
    const info = tracker.getChartBadgeInfo(ev.collectibles);
    if (!info) return '';
    if (info.todoCount === 0) {
      return `<span class="px-2 py-0.5 rounded-full text-[11.5px] font-semibold bg-[color-mix(in_srgb,var(--success)_15%,var(--card))] text-[var(--success)] border border-[color-mix(in_srgb,var(--success)_45%,var(--card-border))] shrink-0">✅ 制霸 ${info.total}/${info.total}</span>`;
    }
    return `<span class="px-2 py-0.5 rounded-full text-[11.5px] font-semibold bg-[color-mix(in_srgb,var(--warning)_20%,var(--card))] text-[var(--warning)] border border-[var(--warning)] shrink-0" title="待刷：${esc(info.todoLabels.join('、'))}">🎯 未刷 ${info.todoCount}</span>`;
  }

  function renderEventCard(ev, tracker) {
    const cls = ev.kind === 'auto' ? 'lom-tl-auto'
      : (ev.kind === 'open' ? 'lom-tl-open' : (ev.kind === 'close' ? 'lom-tl-close' : 'lom-tl-short'));

    let typeBadge = '';
    if (ev.kind === 'auto') {
      typeBadge = `<span class="lom-tl-badge lom-tl-b-auto">⏰ 自動觸發</span>`;
    } else if (ev.kind === 'open') {
      typeBadge = `<span class="lom-tl-badge lom-tl-b-open">🟢 視窗開啟｜📍 點【${esc(ev.where)}】</span>`;
    } else if (ev.kind === 'close') {
      typeBadge = `<span class="lom-tl-badge lom-tl-b-close">🔴 視窗關閉死線｜📍【${esc(ev.where)}】</span>`;
    } else {
      typeBadge = `<span class="lom-tl-badge lom-tl-b-short">📍 點【${esc(ev.where)}】</span>`;
    }

    const href = ev.slug ? `${ev.slug}.html${ev.step !== null && ev.step !== undefined ? '#step=' + ev.step : ''}` : '#';
    const chainAttr = ev.chain ? `data-chain="${esc(ev.chain)}"` : '';
    const idAttr = ev.id ? `id="tl-node-${esc(ev.id)}" data-node-id="${esc(ev.id)}"` : '';

    const jumpPairBtn = ev.pairId
      ? `<button type="button" data-jump-pair="tl-node-${esc(ev.pairId)}" class="px-1.5 py-0.5 rounded text-[11.5px] font-semibold border border-[var(--card-border)] bg-[var(--background)] hover:border-[var(--primary)] text-[var(--foreground)] cursor-pointer" title="捲動至配對的開啟／截止時間點">${ev.kind === 'open' ? '⤵ 跳至截止旬' : '⤴ 跳回開啟旬'}</button>`
      : '';

    const spanHtml = ev.span
      ? `<span class="text-[12px] font-semibold ${ev.kind === 'close' ? 'text-[var(--error)]' : 'text-[var(--success)]'}">⏳ ${esc(ev.span)}</span>`
      : '';

    const chainPill = ev.chainLabel
      ? `<span class="lom-tl-b-chain">${esc(ev.chainLabel)}</span>`
      : '';

    const colBadge = renderCollectibleBadge(ev, tracker);

    if (ev.kind === 'auto') {
      return `
        <a href="${href}" class="lom-tl-card ${cls}" ${chainAttr} ${idAttr}>
          <div class="flex items-start justify-between gap-2">
            <div class="font-bold text-[14.2px] leading-snug min-w-0">${esc(ev.title)}</div>
            ${(colBadge || chainPill) ? `<div class="flex items-center gap-1.5 flex-wrap shrink-0">${colBadge}${chainPill}</div>` : ''}
          </div>
          ${ev.desc ? `<div class="text-[12.6px] text-[var(--muted-foreground)] mt-1 leading-relaxed">${esc(ev.desc)}</div>` : ''}
        </a>
      `;
    }

    return `
      <a href="${href}" class="lom-tl-card ${cls}" ${chainAttr} ${idAttr}>
        <div class="flex items-center justify-between gap-1.5 flex-wrap">
          <div class="flex items-center gap-1.5 flex-wrap">
            ${typeBadge}
            ${spanHtml}
          </div>
          <div class="flex items-center gap-1.5 flex-wrap">
            ${jumpPairBtn}
            ${colBadge}
            ${chainPill}
          </div>
        </div>
        <div class="font-bold text-[14.2px] mt-1 leading-snug">${esc(ev.title)}</div>
        ${ev.desc ? `<div class="text-[12.6px] text-[var(--muted-foreground)] mt-0.5 leading-relaxed">${esc(ev.desc)}</div>` : ''}
      </a>
    `;
  }

  function renderRowsBlock(rows, kw, onlyTodo, yearFilter, tracker) {
    let html = '';
    let renderedCount = 0;

    rows.forEach(r => {
      if (yearFilter && r.year !== yearFilter) return;
      const matched = r.events.filter(e => eventMatchesFilter(e, kw, onlyTodo, tracker));
      if (!matched.length) return;
      renderedCount += matched.length;

      const autos = matched.filter(e => e.kind === 'auto');
      const scenes = matched.filter(e => e.kind !== 'auto');

      const pillsHtml = (r.pills || []).map(p =>
        `<div class="mt-1 inline-block px-1.5 py-0.5 rounded text-[11.5px] font-medium bg-[var(--card)] border border-[var(--card-border)] text-[var(--muted-foreground)] ml-1">${esc(p)}</div>`
      ).join('');

      const autoCol = autos.length
        ? autos.map(a => renderEventCard(a, tracker)).join('')
        : `<div class="text-[12.2px] text-[var(--muted-foreground)] opacity-60 italic pt-2.5">— 無強制換旬主線 —</div>`;

      const sceneCol = scenes.length
        ? scenes.map(s => renderEventCard(s, tracker)).join('')
        : `<div class="text-[12.2px] text-[var(--muted-foreground)] opacity-60 italic pt-2.5">— 無新開／截止場景事件 —</div>`;

      html += `
        <div class="lom-tl-tick">
          <span class="lom-tl-dot"></span>
          <div class="text-[13px] font-bold">${esc(r.tick)}</div>
          <div>${pillsHtml}</div>
        </div>
        <div class="py-1 space-y-2 min-w-0">${autoCol}</div>
        <div class="py-1 space-y-2 min-w-0">${sceneCol}</div>
      `;
    });

    return { html, count: renderedCount };
  }

  function renderForkBanner(id, title, subtitle, options, activeVal, stateProp, subRowHtml) {
    const btns = options.map(opt => {
      const on = opt.val === activeVal;
      const style = on
        ? 'background:var(--primary);color:var(--primary-foreground);border-color:var(--primary);'
        : 'background:var(--background);color:var(--foreground);';
      return `<button type="button" data-tl-prop="${stateProp}" data-tl-val="${opt.val}" style="${style}" class="px-3.5 py-1.5 rounded-full text-[13px] font-bold border border-[var(--card-border)] hover:border-[var(--primary)] transition-colors cursor-pointer">${opt.label}</button>`;
    }).join('');

    return `
      <div id="${id}" class="lom-tl-branch-head space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <div class="text-[13.5px] font-bold text-[var(--primary)]">${title}</div>
            <div class="text-[12px] text-[var(--muted-foreground)]">${subtitle}</div>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">${btns}</div>
        </div>
        ${subRowHtml || ''}
      </div>
    `;
  }

  function renderBranchBox(headHtml, bodyHtml, footBadge, footDesc) {
    return `
      <div class="col-span-1 md:col-span-3 lom-tl-branch-box">
        ${headHtml}
        <div class="lom-tl-branch-body grid grid-cols-1 md:grid-cols-[111px_minmax(0,1fr)_minmax(0,1fr)] gap-x-4 gap-y-2 items-start">
          ${bodyHtml}
        </div>
        <div class="lom-tl-branch-foot">
          <span class="font-bold text-[var(--success)]">${footBadge}</span>
          <span class="text-[var(--muted-foreground)]">${footDesc}</span>
        </div>
      </div>
    `;
  }

  function renderTimelineView(opts) {
    injectTimelineStyles();
    const host = document.getElementById('lom-timeline-root');
    if (!host) return;

    const kw = String((opts && opts.kw) || '').trim().toLowerCase();
    const onlyTodo = !!(opts && opts.onlyTodo);
    const activeCat = (opts && opts.activeCat) || 'all';
    const tracker = window.LOM_Tracker;

    // Timeline mode always renders all 4 years so cross-year SVG lines remain intact;
    // clicking y1~y4 in the sticky toolbar smoothly scrolls to that year section.
    const yearFilter = null;

    let totalRendered = 0;
    let gridBody = '';

    // Table Header
    const gridHeader = `
      <div class="hidden md:block text-right pr-3 py-2 text-[12.5px] font-bold text-[var(--muted-foreground)] border-b border-[var(--card-border)]">年月旬刻度</div>
      <div class="hidden md:flex items-center gap-2 px-2 py-2 text-[13px] font-bold border-b border-[var(--card-border)]">
        <span class="lom-tl-badge lom-tl-b-auto">⏰ 時間到自動觸發</span>
        <span class="text-[12px] font-normal text-[var(--muted-foreground)]">換旬強制推進之主支線</span>
      </div>
      <div class="hidden md:flex items-center gap-2 px-2 py-2 text-[13px] font-bold border-b border-[var(--card-border)]">
        <span class="lom-tl-badge lom-tl-b-open">🖱️ 點擊場景觸發</span>
        <span class="text-[12px] font-normal text-[var(--muted-foreground)]">🟢 視窗開啟｜📍 短期場景｜🔴 最後截止防漏</span>
      </div>
    `;

    // 1. Year 1
    if (!yearFilter || yearFilter === 1) {
      const b1 = renderRowsBlock(TL_DATA.y1, kw, onlyTodo, yearFilter, tracker);
      if (b1.count > 0) {
        totalRendered += b1.count;
        gridBody += `
          <div id="tl-sec-y1" class="col-span-1 md:col-span-3 pt-2 pb-1">
            <div class="px-3.5 py-2 rounded-lg bg-[color-mix(in_srgb,var(--primary)_11%,var(--card))] border border-[color-mix(in_srgb,var(--primary)_35%,var(--card-border))] font-bold text-[14px]">
              📅 第一年（4月上旬 ～ 12月上旬：唐門基礎・葉氏留宿・龍湘富貴・南宮壽宴）
            </div>
          </div>
          ${b1.html}
        `;
      }
    }

    // 2. Year 2 Pre + Fork Banner + Selected Route
    if (!yearFilter || yearFilter === 2) {
      const b2Pre = renderRowsBlock(TL_DATA.y2Pre, kw, onlyTodo, yearFilter, tracker);
      const y2RowsRaw = tlState.y2Route === 'kongtong'
        ? (TL_DATA.y2Routes.kongtong[tlState.ktSect] || TL_DATA.y2Routes.kongtong.feitian)
        : tlState.y2Route === 'nostudy'
          ? (TL_DATA.y2Routes[tlState.noStudySub] || TL_DATA.y2Routes.inn)
          : (TL_DATA.y2Routes.qingcheng);
      const b2Main = renderRowsBlock(y2RowsRaw, kw, onlyTodo, yearFilter, tracker);
      const b2Dec = renderRowsBlock(TL_DATA.mergeY2Y3.filter(x => x.year === 2), kw, onlyTodo, yearFilter, tracker);

      if (b2Pre.count + b2Main.count + b2Dec.count > 0) {
        totalRendered += b2Pre.count + b2Main.count + b2Dec.count;
        const ktSubHtml = tlState.y2Route === 'kongtong' ? `
          <div class="pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
            <span class="text-[12.5px] font-semibold text-[var(--muted-foreground)]">⛰️ 選擇崆峒入學門派視角（自動過濾本門專屬事件與獎池）：</span>
            <div class="flex flex-wrap items-center gap-1.5">
              ${[
                { val: 'feitian', label: '🦅 飛天門' },
                { val: 'duopo', label: '🌲 奪魄門' },
                { val: 'tiequan', label: '🔨 鐵拳門' },
                { val: 'xuangong', label: '📚 玄功門' },
              ].map(s => {
                const on = s.val === tlState.ktSect;
                const st = on
                  ? 'background:var(--success);color:#fff;border-color:var(--success);'
                  : 'background:var(--background);color:var(--foreground);';
                return `<button type="button" data-tl-prop="ktSect" data-tl-val="${s.val}" style="${st}" class="px-3 py-1 rounded-full text-[12.5px] font-bold border border-[var(--card-border)] hover:border-[var(--success)] cursor-pointer">${s.label}</button>`;
              }).join('')}
            </div>
          </div>
        ` : '';

        const noStudySubHtml = tlState.y2Route === 'nostudy' ? `
          <div class="pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2">
            <span class="text-[12.5px] font-semibold text-[var(--muted-foreground)]">🏯 選擇不留學離家出走落腳處（客棧觸發龍湘線／破廟轉青城或留守）：</span>
            <div class="flex flex-wrap items-center gap-1.5">
              ${[
                { val: 'inn', label: '🏨 客棧' },
                { val: 'temple', label: '🏯 破廟' },
              ].map(s => {
                const on = s.val === tlState.noStudySub;
                const st = on
                  ? 'background:var(--success);color:#fff;border-color:var(--success);'
                  : 'background:var(--background);color:var(--foreground);';
                return `<button type="button" data-tl-prop="noStudySub" data-tl-val="${s.val}" style="${st}" class="px-3 py-1 rounded-full text-[12.5px] font-bold border border-[var(--card-border)] hover:border-[var(--success)] cursor-pointer">${s.label}</button>`;
              }).join('')}
            </div>
          </div>
        ` : '';

        const y2RouteLabel = tlState.y2Route === 'kongtong'
          ? '⛰️ 崆峒留學'
          : tlState.y2Route === 'qingcheng'
            ? '☯️ 青城留學'
            : (tlState.noStudySub === 'temple' ? '🏯 不留學・破廟' : '🏨 不留學・客棧');
        const forkY2 = renderForkBanner(
          'tl-fork-y2',
          '⑂ 第二年 3月～11月 留學與離家出走路線（互斥區間）',
          '捲動此區間時切換列自動吸頂，離開至 12月上匯合時自動推走',
          [
            { val: 'kongtong', label: '⛰️ 崆峒留學' },
            { val: 'qingcheng', label: '☯️ 青城留學' },
            { val: 'nostudy', label: '🏯 不留學' },
          ],
          tlState.y2Route,
          'y2Route',
          ktSubHtml || noStudySubHtml
        );
        const y2BranchHtml = renderBranchBox(
          forkY2,
          b2Main.html,
          '🔀 路線匯合',
          `以上為「${y2RouteLabel}」專屬（2年3月上～11月下），下方 <b>2年12月上</b> 起全路線匯合`
        );

        gridBody += `
          <div id="tl-sec-y2" class="col-span-1 md:col-span-3 pt-4 pb-1">
            <div class="px-3.5 py-2 rounded-lg bg-[color-mix(in_srgb,var(--primary)_11%,var(--card))] border border-[color-mix(in_srgb,var(--primary)_35%,var(--card-border))] font-bold text-[14px]">
              📅 第二年（1月上旬 ～ 12月下旬：留學分流・江陵圍城／青城／龍淵・唐門內戰）
            </div>
          </div>
          ${b2Pre.html}
          ${y2BranchHtml}
          ${b2Dec.html}
        `;
      }
    }

    // 3. Year 3 (Jan-Apr Common + May 3-way + Jun-Jul Snow + Aug-Nov Wulin)
    if (!yearFilter || yearFilter === 3) {
      const b3JanApr = renderRowsBlock(TL_DATA.mergeY2Y3.filter(x => x.year === 3), kw, onlyTodo, yearFilter, tracker);
      const b3May = renderRowsBlock(TL_DATA.y3May[tlState.y3May] || TL_DATA.y3May.zhaoqin, kw, onlyTodo, yearFilter, tracker);
      const b3MayLate = renderRowsBlock(TL_DATA.mergeY3MayLate, kw, onlyTodo, yearFilter, tracker);
      const b3Sum = renderRowsBlock(TL_DATA.y3Summer[tlState.y3Summer] || TL_DATA.y3Summer.snow, kw, onlyTodo, yearFilter, tracker);
      const b3Aut = renderRowsBlock(TL_DATA.mergeY3Aut, kw, onlyTodo, yearFilter, tracker);
      const b3Dec = renderRowsBlock((TL_DATA.finale[tlState.finale] || TL_DATA.finale.west).filter(x => x.year === 3), kw, onlyTodo, yearFilter, tracker);

      if (b3JanApr.count + b3May.count + b3MayLate.count + b3Sum.count + b3Aut.count + b3Dec.count > 0) {
        totalRendered += b3JanApr.count + b3May.count + b3MayLate.count + b3Sum.count + b3Aut.count + b3Dec.count;

        const y3MayLabels = {
          zhaoqin: '🏯 小師妹比武招親',
          kongtong_war: '⛰️ 前往崆峒爭奪戰',
          yunshang_valley: '💊 雲裳谷底十日求生',
        };
        const forkMay = renderForkBanner(
          'tl-fork-y3may',
          '⑂ 第三年 5月上 招親後三大互斥分流',
          '全線必先經上方《招親文試》＆《武試前夜》，再依伴侶條件三選一分流',
          [
            { val: 'zhaoqin', label: '🏯 師妹歸宿線' },
            { val: 'kongtong_war', label: '⛰️ 前往崆峒爭奪戰' },
            { val: 'yunshang_valley', label: '💊 雲裳谷底十日求生' },
          ],
          tlState.y3May,
          'y3May'
        );
        const y3MayBranchHtml = renderBranchBox(
          forkMay,
          b3May.html,
          '🔀 路線匯合',
          `以上為「${y3MayLabels[tlState.y3May] || '當前路線'}」專屬（3年5月上～5月中），下方 <b>3年5月下</b> 起匯合`
        );

        const y3SumLabels = {
          snow: '❄️ 雪山行',
          tangmen_summer: '🏯 留守唐門',
        };
        const forkSnow = renderForkBanner(
          'tl-fork-y3snow',
          '⑂ 第三年 6月上～7月下 雪山行區段（互斥區間）',
          '雪山之約結束後於 8月上旬返抵唐門，無縫銜接武林大會',
          [
            { val: 'snow', label: '❄️ 雪山行' },
            { val: 'tangmen_summer', label: '🏯 留守唐門' },
          ],
          tlState.y3Summer,
          'y3Summer'
        );
        const y3SnowBranchHtml = renderBranchBox(
          forkSnow,
          b3Sum.html,
          '🔀 路線匯合',
          `以上為「${y3SumLabels[tlState.y3Summer] || '當前路線'}」專屬（3年6月上～7月下），下方 <b>3年8月上</b> 起全路線匯合`
        );

        const finaleLabels = {
          west: '🚩 西武林盟線',
          siege: '🔥 滅門線',
          retire: '🍃 歸隱線',
          demo: '🧪 Demo番外',
        };
        const forkFinale = renderForkBanner(
          'tl-fork-finale',
          '⑂ 第三年 12月中 ～ 第四年 3月上 終章大路線（互斥終局）',
          '武林盟對策決定最終走向（滅門線比西武林盟線提早一個月決戰）',
          [
            { val: 'west', label: '🚩 西武林盟線' },
            { val: 'siege', label: '🔥 滅門線' },
            { val: 'retire', label: '🍃 歸隱線' },
            { val: 'demo', label: '🧪 Demo番外' },
          ],
          tlState.finale,
          'finale'
        );

        const finRows4 = (TL_DATA.finale[tlState.finale] || TL_DATA.finale.west).filter(x => x.year === 4);
        const b4 = renderRowsBlock(finRows4, kw, onlyTodo, yearFilter, tracker);
        totalRendered += b4.count;

        const y4SecHeader = `
          <div id="tl-sec-y4" class="col-span-1 md:col-span-3 pt-2 pb-1">
            <div class="px-3.5 py-2 rounded-lg bg-[color-mix(in_srgb,var(--primary)_11%,var(--card))] border border-[color-mix(in_srgb,var(--primary)_35%,var(--card-border))] font-bold text-[14px]">
              📅 第四年（1月上旬 ～ 3月上旬：各派回音・龍湘結緣・東西武林會戰／唐門圍攻戰・眉山決戰）
            </div>
          </div>
        `;
        const finaleBodyHtml = `
          ${b3Dec.html}
          ${y4SecHeader}
          ${b4.html || `<div class="col-span-1 md:col-span-3 py-5 text-center text-[13.5px] text-[var(--muted-foreground)]">（遣散歸隱線已於第三年十二月上旬《告別唐門》完結；可點上方切換西武林盟線或頑抗滅門線查看第四年戰役）</div>`}
        `;
        const finaleBranchHtml = renderBranchBox(
          forkFinale,
          finaleBodyHtml,
          '🏁 終章路線結尾',
          `以上為「${finaleLabels[tlState.finale] || '當前終章線'}」專屬終局，可切換上方路線查看其他結局`
        );

        gridBody += `
          <div id="tl-sec-y3" class="col-span-1 md:col-span-3 pt-4 pb-1">
            <div class="px-3.5 py-2 rounded-lg bg-[color-mix(in_srgb,var(--primary)_11%,var(--card))] border border-[color-mix(in_srgb,var(--primary)_35%,var(--card-border))] font-bold text-[14px]">
              📅 第三年（1月上旬 ～ 12月下旬：臥雲崗生死劫・招親／崆峒／谷底・雪山行・武林大會）
            </div>
          </div>
          ${b3JanApr.html}
          ${y3MayBranchHtml}
          ${b3MayLate.html}
          ${y3SnowBranchHtml}
          ${b3Aut.html}
          ${finaleBranchHtml}
        `;
      }
    }

    // 4. Year 4 is now wrapped inside finaleBranchHtml above so the finale switcher stays sticky across Y3 Dec ~ Y4 Mar!

    host.innerHTML = `
      <div class="space-y-4 relative" id="lom-tl-canvas">
        <!-- 圖例與控制列 -->
        ${totalRendered === 0
          ? `<div class="py-12 px-4 rounded-xl border border-dashed border-[var(--card-border)] text-center text-[14px] text-[var(--muted-foreground)]">🎉 目前路線或篩選條件下沒有待刷項目（可切換上方路線膠囊或取消勾選「只顯示未刷」查看完整時間軸）</div>`
          : `<div class="relative" id="lom-tl-grid-wrap">
               <svg id="lom-tl-svg" aria-hidden="true"></svg>
               <div class="grid grid-cols-1 md:grid-cols-[124px_minmax(0,1fr)_minmax(0,1fr)] gap-x-4 gap-y-2 items-start">
                 ${gridHeader}
                 ${gridBody}
               </div>
             </div>`
        }
      </div>
    `;

    // Update count badge on index.html if in timeline mode
    const cntEl = document.getElementById('count-num');
    if (cntEl && tlState.view === 'timeline') {
      cntEl.textContent = totalRendered;
    }

    bindTimelineInteractions(opts);
    // Sync sticky toolbar height so .lom-tl-branch-head docks flush right beneath #lom-sticky-toolbar
    const tb = document.getElementById('lom-sticky-toolbar');
    if (tb) {
      let _lastTbH = -1;
      const syncH = () => {
        const h = tb.offsetHeight + 4;
        if (h === _lastTbH) return;
        _lastTbH = h;
        document.documentElement.style.setProperty('--lom-toolbar-h', h + 'px');
      };
      syncH();
      if (!window.__lomTbObs && typeof ResizeObserver !== 'undefined') {
        window.__lomTbObs = new ResizeObserver(syncH);
        window.__lomTbObs.observe(tb);
      }
    }
    scheduleDrawConnectors();
  }

  function bindTimelineInteractions(opts) {
    const host = document.getElementById('lom-timeline-root');
    if (!host) return;

    host.querySelectorAll('[data-tl-prop]').forEach(btn => {
      btn.addEventListener('click', () => {
        const prop = btn.getAttribute('data-tl-prop');
        const val = btn.getAttribute('data-tl-val');
        tlState[prop] = val;
        saveTlState();
        renderTimelineView(opts);
      });
    });

    host.querySelectorAll('[data-jump-pair]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        const targetId = btn.getAttribute('data-jump-pair');
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const c = targetEl.getAttribute('data-chain');
          if (c) {
            hoveredChain = c;
            syncSpotlight();
            setTimeout(() => { hoveredChain = null; syncSpotlight(); }, 1800);
          }
        }
      });
    });

    const chk = document.getElementById('lom-tl-always-lines');
    if (chk) {
      chk.checked = !!tlState.alwaysLines;
      if (!chk.dataset.bound) {
        chk.dataset.bound = '1';
        chk.addEventListener('change', () => {
          tlState.alwaysLines = chk.checked;
          saveTlState();
          scheduleDrawConnectors();
        });
      }
    }

    host.querySelectorAll('.lom-tl-card[data-chain]').forEach(card => {
      card.addEventListener('mouseenter', () => {
        hoveredChain = card.getAttribute('data-chain');
        syncSpotlight();
      });
      card.addEventListener('mouseleave', () => {
        hoveredChain = null;
        syncSpotlight();
      });
    });

    if (typeof window.LOM_LinkifyBooks === 'function') {
      window.LOM_LinkifyBooks(host);
    }
  }

  function syncSpotlight() {
    const act = pinnedChain || hoveredChain;
    document.querySelectorAll('#lom-timeline-root .lom-tl-card').forEach(el => {
      const c = el.getAttribute('data-chain');
      if (!act) {
        el.classList.remove('lom-tl-dimmed', 'lom-tl-active');
      } else if (c === act) {
        el.classList.remove('lom-tl-dimmed');
        el.classList.add('lom-tl-active');
      } else {
        el.classList.remove('lom-tl-active');
        el.classList.add('lom-tl-dimmed');
      }
    });
    scheduleDrawConnectors();
  }

  let _tlDrawRaf = 0;
  function scheduleDrawConnectors() {
    if (_tlDrawRaf) return;
    _tlDrawRaf = requestAnimationFrame(() => {
      _tlDrawRaf = 0;
      drawTimelineConnectors();
    });
  }

  function drawTimelineConnectors() {
    const svg = document.getElementById('lom-tl-svg');
    const wrap = document.getElementById('lom-tl-grid-wrap');
    if (!svg || !wrap) return;
    svg.textContent = '';
    const cRect = wrap.getBoundingClientRect();
    if (cRect.width === 0) return;

    const frag = document.createDocumentFragment();

    const act = pinnedChain || hoveredChain;
    const showIdle = tlState.alwaysLines;

    // Group visible nodes in DOM order by data-chain
    const groups = new Map();
    wrap.querySelectorAll('.lom-tl-card[data-chain]').forEach(el => {
      const cid = el.getAttribute('data-chain');
      if (!groups.has(cid)) groups.set(cid, []);
      groups.get(cid).push(el);
    });

    groups.forEach((nodes, cid) => {
      if (nodes.length < 2) return;
      const isHi = act === cid;
      if (!isHi && (act || !showIdle)) return;

      const isWinPair = cid.startsWith('win-');
      const stroke = isWinPair ? 'var(--error)' : 'var(--primary)';

      for (let i = 0; i < nodes.length - 1; i++) {
        const r1 = nodes[i].getBoundingClientRect();
        const r2 = nodes[i + 1].getBoundingClientRect();
        if (r1.width === 0 || r2.width === 0) continue;

        const x1 = isWinPair ? (r1.right - 16 - cRect.left) : (r1.left + 26 - cRect.left);
        const y1 = r1.bottom - cRect.top;
        const x2 = isWinPair ? (r2.right - 16 - cRect.left) : (r2.left + 26 - cRect.left);
        const y2 = r2.top - cRect.top;
        if (y2 <= y1) continue;

        const curveOut = isWinPair ? 24 : 0;
        const dy = Math.max(20, Math.min(90, (y2 - y1) * 0.35));
        const d = `M ${x1} ${y1} C ${x1 + curveOut} ${y1 + dy}, ${x2 + curveOut} ${y2 - dy}, ${x2} ${y2 - 5}`;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', stroke);
        path.setAttribute('stroke-width', isHi ? '2.6' : '1.5');
        path.setAttribute('stroke-dasharray', isHi ? '7 3' : '4 4');
        if (isHi) path.classList.add('lom-tl-conn-hi');
        path.style.opacity = isHi ? '0.98' : '0.26';
        frag.appendChild(path);

        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('cx', x1);
        dot.setAttribute('cy', y1);
        dot.setAttribute('r', isHi ? '4' : '2.5');
        dot.setAttribute('fill', stroke);
        dot.style.opacity = isHi ? '1' : '0.42';
        frag.appendChild(dot);

        const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        arrow.setAttribute('points', `${x2},${y2} ${x2 - 4.2},${y2 - 7} ${x2 + 4.2},${y2 - 7}`);
        arrow.setAttribute('fill', stroke);
        arrow.style.opacity = isHi ? '1' : '0.42';
        frag.appendChild(arrow);
      }
    });
    svg.appendChild(frag);
  }

  window.addEventListener('resize', () => {
    if (tlState.view === 'timeline') scheduleDrawConnectors();
  });

  window.LOM_Timeline = {
    getViewMode: () => tlState.view,
    setViewMode: (mode) => {
      tlState.view = mode === 'timeline' ? 'timeline' : 'cards';
      saveTlState();
    },
    syncCapsuleToTimeline: (catId) => {
      if (catId === 'all') return 'TOP';
      if (catId === 'y1') return 'tl-sec-y1';
      if (catId === 'y2') return 'tl-sec-y2';
      if (catId === 'y3') return 'tl-sec-y3';
      if (catId === 'y4') return 'tl-sec-y4';
      if (catId === 'kongtong') {
        tlState.y2Route = 'kongtong';
        saveTlState();
        return 'tl-fork-y2';
      }
      if (catId === 'qingcheng') {
        tlState.y2Route = 'qingcheng';
        saveTlState();
        return 'tl-fork-y2';
      }
      if (catId === 'nostudy') {
        tlState.y2Route = 'nostudy';
        saveTlState();
        return 'tl-fork-y2';
      }
      if (catId === 'snow') {
        tlState.y3Summer = 'snow';
        saveTlState();
        return 'tl-fork-y3snow';
      }
      if (catId === 'west') {
        tlState.finale = 'west';
        saveTlState();
        return 'tl-fork-finale';
      }
      if (catId === 'siege') {
        tlState.finale = 'siege';
        saveTlState();
        return 'tl-fork-finale';
      }
      if (catId === 'retire') {
        tlState.finale = 'retire';
        saveTlState();
        return 'tl-fork-finale';
      }
      return null;
    },
    render: renderTimelineView,
    redrawLines: scheduleDrawConnectors,
  };
})();
