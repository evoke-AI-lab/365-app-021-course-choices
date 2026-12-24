// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的免費 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s free AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

// Classroom interface. Question data is in the activity folder.
export const classroomTexts: Record<string,Record<Locale,string>> = {
  "k66e559ab12b0": {
    "zh-HK": "關閉",
    "en": "Close"
  },
  "kdbf2f1a0fb32": {
    "zh-HK": "已建立工作檔，可在本作品重新開啟。",
    "en": "Open the saved file here to resume."
  },
  "k5902114c52bf": {
    "zh-HK": "載入工作檔",
    "en": "Open project"
  },
  "k636f4f38bd61": {
    "zh-HK": "載入後會取代目前的進度。如要保留，請先下載原有工作檔。",
    "en": "Opening this file replaces this session. Save your current work first if you want to keep it."
  },
  "k97dd8d6de73f": {
    "zh-HK": "先儲存",
    "en": "Save first"
  },
  "k1800e4dbf3b7": {
    "zh-HK": "取消",
    "en": "Cancel"
  },
  "k454e67ce328c": {
    "zh-HK": "載入",
    "en": "Open"
  },
  "k4caa36f5d05c": {
    "zh-HK": "已載入工作檔。",
    "en": "Project opened."
  },
  "kdf10c5d6c7b4": {
    "zh-HK": "這份檔案不適用。請選擇本作品匯出的工作檔。",
    "en": "Choose a valid file previously saved from this activity."
  },
  "kc65c933569a5": {
    "zh-HK": "作品與顯示",
    "en": "Work and display"
  },
  "k559de1991d13": {
    "zh-HK": "匯出圖卡",
    "en": "Export a card"
  },
  "k89fa1b6c7de2": {
    "zh-HK": "下載工作檔",
    "en": "Save project"
  },
  "kade0b2af36a6": {
    "zh-HK": "開啟工作檔",
    "en": "Open project"
  },
  "k9901af49ec96": {
    "zh-HK": "教師手記與資料來源",
    "en": "Teaching notes and sources"
  },
  "k8ab674115cc3": {
    "zh-HK": "退出全螢幕",
    "en": "Exit full screen"
  },
  "kf46fc0c3957d": {
    "zh-HK": "全螢幕",
    "en": "Full screen"
  },
  "kf5acf9a9eed1": {
    "zh-HK": "重新開始",
    "en": "Start over"
  },
  "ka09f973fdea4": {
    "zh-HK": "活動內容只在這一頁處理。離開前請另存工作檔，在共用裝置上使用後請關閉分頁。",
    "en": "All activity data stays on this page. Save before leaving. Close the tab on a shared device."
  },
  "k8f3710caaef7": {
    "zh-HK": "教師手記",
    "en": "Teaching notes"
  },
  "k1017c63cd0b2": {
    "zh-HK": "資料來源",
    "en": "References"
  },
  "kfede16efe167": {
    "zh-HK": "作品圖卡",
    "en": "Your card"
  },
  "k46f9544fda95": {
    "zh-HK": "下載圖卡",
    "en": "Save PNG"
  },
  "k62ad7f590e2b": {
    "zh-HK": "列印",
    "en": "Print"
  },
  "k52e42641d4e4": {
    "zh-HK": "分享",
    "en": "Share"
  },
  "k1ab23415058a": {
    "zh-HK": "工作檔",
    "en": "Project"
  },
  "kf380772ecfb4": {
    "zh-HK": "分享前請核對畫面及文字，避免包含個人資料。",
    "en": "Check the picture and text for personal details before sharing."
  },
  "kab10523f10ed": {
    "zh-HK": "可先下載，再傳送圖卡。",
    "en": "Download the card to share it."
  },
  "kfd22e67bd4fb": {
    "zh-HK": "暫時未能匯出，請再試一次。",
    "en": "Could not export. Please try again."
  },
  "kef8921a9b938": {
    "zh-HK": "教師手記",
    "en": "Notes"
  },
  "kabe77e262114": {
    "zh-HK": "活動",
    "en": "Activities"
  },
  "k003afa5c8d12": {
    "zh-HK": "匯出",
    "en": "Export"
  },
  "kdc927c5c41c8": {
    "zh-HK": "更多選項",
    "en": "More"
  },
  "k8955ba2df942": {
    "zh-HK": "此裝置未能切換全螢幕。",
    "en": "Full screen is unavailable."
  },
  "ke9a6c94317f8": {
    "zh-HK": "重新開始？",
    "en": "Start over?"
  },
  "kfe2b2612ed6d": {
    "zh-HK": "這次活動的紀錄將會清除。",
    "en": "This clears the current activity."
  },
  "ke41442dd21be": {
    "zh-HK": "待查",
    "en": "To check"
  },
  "k9677e48db11a": {
    "zh-HK": "學習量",
    "en": "Workload"
  },
  "k744bbd4645c7": {
    "zh-HK": "入學要求",
    "en": "Entry"
  },
  "k2c8f053da1b0": {
    "zh-HK": "登記日期",
    "en": "Dates"
  },
  "k6bb0c60fa52c": {
    "zh-HK": "學習安排與登記",
    "en": "Study & registration"
  },
  "k8d4dcb4a62b8": {
    "zh-HK": "申請條件",
    "en": "Entry route"
  },
  "k5ea1e17fa3f1": {
    "zh-HK": "課程特色",
    "en": "Course details"
  },
  "kf801aa0f4187": {
    "zh-HK": "待查",
    "en": "Pending"
  },
  "k8ee3e44438d6": {
    "zh-HK": "口頭回覆",
    "en": "Verbal"
  },
  "kcbe6bffe503c": {
    "zh-HK": "有書面出處",
    "en": "Documented"
  },
  "k1621ce92e2c6": {
    "zh-HK": "院校原頁",
    "en": "Provider page"
  },
  "kbc435c5fe5c1": {
    "zh-HK": "未有入學資料。",
    "en": "Entry requirements not supplied."
  },
  "kf6dbb222f17b": {
    "zh-HK": "文憑試五科達第二級或以上，包括中、英文。",
    "en": "HKDSE Level 2 or above in five subjects, including Chinese and English. "
  },
  "k039508c38784": {
    "zh-HK": "另須具備",
    "en": "Also requires "
  },
  "k38bc1e92c9ed": {
    "zh-HK": "年相關工作經驗。",
    "en": " year(s) of relevant work experience."
  },
  "k1c63974c828f": {
    "zh-HK": "另須通過入學面試。科目計算、替代資格和備註見院校原頁。",
    "en": "An admission interview is also required. Check subject rules, alternatives and footnotes with the provider."
  },
  "k1d3c1154623d": {
    "zh-HK": "資歷學分",
    "en": "QF credits"
  },
  "kfb0ac8c1edf7": {
    "zh-HK": "學時",
    "en": "Notional hours"
  },
  "k5216f7759e3a": {
    "zh-HK": "上課時數",
    "en": "Class hours"
  },
  "k005ec9899e95": {
    "zh-HK": "我的資料",
    "en": "My source"
  },
  "ka7053ea67084": {
    "zh-HK": "文憑試途徑摘要",
    "en": "One HKDSE route"
  },
  "k5768daadc4fa": {
    "zh-HK": "資歷名冊登記編號",
    "en": "QR registration number"
  },
  "k85f0873191f2": {
    "zh-HK": "請核對登記有效期。",
    "en": "Check the registration period."
  },
  "k3ff650c15ffc": {
    "zh-HK": "所列開課月份",
    "en": "Start listed"
  },
  "k18b6371ba2a7": {
    "zh-HK": "請查詢新一屆的登記資料。",
    "en": "Ask for records covering this intake."
  },
  "k7ed1930f6283": {
    "zh-HK": "修業期兩年，總學分另查。",
    "en": "Two years. Check total credits separately."
  },
  "k2db0eea3d93e": {
    "zh-HK": "缺少學分，未能計算學時。",
    "en": "Credits needed for this comparison."
  },
  "k6757959b00cd": {
    "zh-HK": "自訂",
    "en": "Own"
  },
  "k1e9a45058d0c": {
    "zh-HK": "選課程",
    "en": "Choose"
  },
  "k990f301ab521": {
    "zh-HK": "未填登記編號",
    "en": "No QR number"
  },
  "k69ccaa65616c": {
    "zh-HK": "一個途徑列明工作經驗，另一個列明面試。請確認你適用哪一條途徑。",
    "en": "One route specifies experience. The other specifies an interview. Check which route applies to you."
  },
  "ke3093f446fd8": {
    "zh-HK": "卡上只列一條途徑。達到最低條件後，還有哪些甄選程序？",
    "en": "Each card summarises one route. What selection steps follow the minimum requirements?"
  },
  "kd19896862a0c": {
    "zh-HK": "所列登記期間未涵蓋開課月份。請核對最新名冊，單憑這份資料無法判定是否續期。",
    "en": "The displayed period does not cover the start month. Check the current register before drawing a conclusion about renewal."
  },
  "k53c95d5b1324": {
    "zh-HK": "登記有效期、招生日期和修業期是三回事。請查閱資歷名冊的最新記錄。",
    "en": "Registration dates, application dates and duration are different. Check the current register entry."
  },
  "k128fc14361bf": {
    "zh-HK": "有課程未列總學分。修業年期相同，也不能直接比較總學習量。",
    "en": "Some credit totals are missing. Duration alone cannot establish learning volume."
  },
  "k1756e8a0ecec": {
    "zh-HK": "學習量相同，課堂、實習和自修時間也相同嗎？",
    "en": "Equal notional hours. Does this mean the same amount of class, placement or self-study time?"
  },
  "k2365cf725aa0": {
    "zh-HK": " 的整體學習量多 ",
    "en": " has "
  },
  "k2a6657513af8": {
    "zh-HK": " 學時。當中包括上課以外的學習。",
    "en": " more notional hours, including learning outside class."
  },
  "kbf67a4d9c6e2": {
    "zh-HK": "升學展　/　課程比較",
    "en": "Course fair  /  Compare"
  },
  "k0a0ae1c99995": {
    "zh-HK": "同級別，學習量也一樣嗎？",
    "en": "Same level, same workload?"
  },
  "k5127c5de7315": {
    "zh-HK": "哪一項條件容易被忽略？",
    "en": "What else does the course require?"
  },
  "k5fedc90636db": {
    "zh-HK": "這一屆的登記資料齊全嗎？",
    "en": "Does the record cover this intake?"
  },
  "kc7c05243390e": {
    "zh-HK": "每個資歷學分相當於十個學時。長條按兩個課程中較大的學分值等比例顯示。",
    "en": "One QF credit represents ten notional hours. Bars share the larger credit total as a scale."
  },
  "k03d08ccbd6c3": {
    "zh-HK": "先抄下登記編號和查閱日期，再向院校索取適用於入學年份的文件。",
    "en": "Record the QR number and access date. Ask for documents covering your intake year."
  },
  "kdd54f9bf4abf": {
    "zh-HK": "準備提問單",
    "en": "Prepare questions"
  },
  "kf82aa3b9a0bc": {
    "zh-HK": "遊戲與程式",
    "en": "Apps and games"
  },
  "kf20835a8cf5f": {
    "zh-HK": "兩種航空課程",
    "en": "Aviation"
  },
  "k0785038955fe": {
    "zh-HK": "音樂與影像",
    "en": "Music and film"
  },
  "kd61102da0696": {
    "zh-HK": "兩個專業文憑",
    "en": "Professional diplomas"
  },
  "kd9faac724e99": {
    "zh-HK": "院校網頁摘錄日期為 2026 年 12 月 24 日。插圖只代表主題。課程選例供練習，請以最新入學文件為準。",
    "en": "Provider pages checked 24 Dec 2026. Illustrations represent subjects. Examples are for practice. Check the latest admission documents."
  },
  "kdb3d82cf8711": {
    "zh-HK": "資歷名冊",
    "en": "Qualifications Register"
  },
  "kc9c407e667b3": {
    "zh-HK": "選擇課程 ",
    "en": "Select course "
  },
  "k364adce7a741": {
    "zh-HK": "輸入手上單張的資料",
    "en": "Use a leaflet I have"
  },
  "k1df571273b38": {
    "zh-HK": "若另一欄已選此課程，左右兩欄會交換。每個課程的提問紀錄會分開保留。",
    "en": "Selecting the other card swaps the two sides. Each course keeps its own notes."
  },
  "k4f2eda860487": {
    "zh-HK": "課程名稱",
    "en": "Course name"
  },
  "k33a1cdeea34f": {
    "zh-HK": "院校",
    "en": "Institution"
  },
  "kbf16c27cca22": {
    "zh-HK": "資歷級別",
    "en": "QF level"
  },
  "k0d15c7c40c95": {
    "zh-HK": "資歷名冊編號",
    "en": "QR number"
  },
  "kf7af03857a5a": {
    "zh-HK": "入學要求",
    "en": "Entry requirements"
  },
  "ke58f26529c50": {
    "zh-HK": "資料出處及日期",
    "en": "Source and date"
  },
  "kabac5637db5e": {
    "zh-HK": "我的課程 ",
    "en": "My course "
  },
  "k23f035632142": {
    "zh-HK": "請輸入課程和院校名稱。未知的數字留空。請勿輸入學生姓名、成績或聯絡資料。",
    "en": "Enter a course and institution. Leave unknown numbers blank. Omit personal details and grades."
  },
  "kaa729793766b": {
    "zh-HK": "更改這張自訂卡會清除該卡的提問紀錄。建議先下載工作檔。",
    "en": "Changing this custom card clears its question notes. Save the project first."
  },
  "k9a53205fd58c": {
    "zh-HK": "加入比較",
    "en": "Compare"
  },
  "ke8cb745668f4": {
    "zh-HK": "有資料支持",
    "en": "Supported"
  },
  "k0dd9f4f70aeb": {
    "zh-HK": "與資料不符",
    "en": "Contradicted"
  },
  "k460941e5e24f": {
    "zh-HK": "仍需核實",
    "en": "Unverified"
  },
  "k91d19ae2de7b": {
    "zh-HK": "攤位上的說法",
    "en": "At the booth"
  },
  "k2e2430929c10": {
    "zh-HK": "首次答對",
    "en": "First try"
  },
  "k1ed9d3a14a87": {
    "zh-HK": "第 ",
    "en": "Question "
  },
  "k4f856c3d4417": {
    "zh-HK": "再挑戰",
    "en": "Play again"
  },
  "k3c3c3deda02f": {
    "zh-HK": "下一題",
    "en": "Next"
  },
  "kea45246f67c4": {
    "zh-HK": "把這兩張帶到比較頁",
    "en": "Compare this pair"
  },
  "k1ef86add1ee5": {
    "zh-HK": "就這兩張提問",
    "en": "Ask about this pair"
  },
  "k70ef5550a3ad": {
    "zh-HK": "升學展　/　現場記錄",
    "en": "Course fair  /  Field notes"
  },
  "k0f78d6f1cb08": {
    "zh-HK": "帶三個問題到攤位",
    "en": "Three questions at the booth"
  },
  "kd2355615673b": {
    "zh-HK": "雙語提問單",
    "en": "Bilingual sheet"
  },
  "kc895f5a747ff": {
    "zh-HK": "書面回覆",
    "en": "Written"
  },
  "k5a5ce86a655a": {
    "zh-HK": "院校回覆或待追問事項",
    "en": "Reply or follow-up"
  },
  "kd1b6414c4a1c": {
    "zh-HK": "只記錄課程內容，毋須填寫人名或聯絡方式。",
    "en": "Only course details. Omit names and contact details."
  },
  "k48904a2e2247": {
    "zh-HK": "出處，例如單張頁碼",
    "en": "Source, e.g. leaflet page"
  },
  "k217a4f9c71f4": {
    "zh-HK": "查詢日期",
    "en": "Date"
  },
  "k18d29d0c8a9f": {
    "zh-HK": "下一個問題",
    "en": "Next question"
  },
  "k98e0430fd928": {
    "zh-HK": "前往攤位 B",
    "en": "Move to B"
  },
  "kea6c55f005af": {
    "zh-HK": "查看提問單",
    "en": "See sheet"
  },
  "k8cc389cd2d19": {
    "zh-HK": "儲存工作檔",
    "en": "Save project"
  },
  "kb5b932422362": {
    "zh-HK": "請填寫回覆和出處，才能標記為有書面出處。",
    "en": "Record the reply and source before marking it documented."
  },
  "kafb44f0d70ef": {
    "zh-HK": "已記下書面出處，請自行核對內容和適用年份。",
    "en": "Source recorded. Check its wording and the applicable year."
  },
  "k7621ebae5c9b": {
    "zh-HK": "口頭回覆可作線索。請索取書面資料再作決定。",
    "en": "A verbal answer is a lead. Ask for written terms before deciding."
  },
  "k1807c254038f": {
    "zh-HK": "可以先列出問題，於參觀後補回資料。",
    "en": "Prepare your questions now and complete the notes later."
  },
  "kff0df6cd442d": {
    "zh-HK": "從兩份真實課程資料找出一個值得到升學展追問的問題。適合中四至中六班主任課、生涯規劃及家長講座。",
    "en": "Compare two real course summaries and identify a question worth asking at an education fair. Designed for senior secondary guidance and family discussion."
  },
  "k0ed87ab388bd": {
    "zh-HK": "兩張資料卡 · 4 分鐘",
    "en": "Two cards · 4 min"
  },
  "kd9989f90b4aa": {
    "zh-HK": "比較同為第四級的兩個專業文憑。級別反映學習成果的深度和複雜程度，學分反映整體學習量。一個資歷學分相當於十個學時，包括上課、自修和評核等。",
    "en": "Compare the two Level 4 professional diplomas. Level describes complexity. Credits describe volume. A QF credit is ten notional hours including class, independent work and assessment."
  },
  "k4761b53adcd1": {
    "zh-HK": "攤位挑戰 · 5 分鐘",
    "en": "Claims · 5 min"
  },
  "kde99baa6636e": {
    "zh-HK": "一人讀出說法，另一人用兩張卡回應。區分「與資料不符」和「仍需核實」。請勿把另一條入學途徑的學分門檻當成課程總學分。",
    "en": "One pupil reads the claim. A partner checks the cards. Distinguish a contradiction from insufficient evidence. Entry credits for a different route are not the programme total."
  },
  "k3e09405a17dd": {
    "zh-HK": "走訪兩個攤位 · 8 分鐘",
    "en": "Two booths · 8 min"
  },
  "k1c5aeb443449": {
    "zh-HK": "學生先列印雙語提問單，再將院校口頭答覆和書面出處分開記錄。可使用兩個自訂位置輸入真實單張的數字。",
    "en": "Print the bilingual sheet. Separate verbal replies from documented ones. Two custom slots accept figures from other leaflets."
  },
  "k00deef5f62cb": {
    "zh-HK": "只選取兩所機構的九個教學例子，以院校原頁所載的其中一條入學途徑及註冊資料為準。非完整招生或升學建議。課程英文短名方便辨識。未列明的數字不代表零。登記期與開課月份有差距時請查核最新資歷名冊。",
    "en": "Nine examples from two providers. These snapshots summarise one application route. English labels are short descriptions. Missing figures do not mean zero. Verify current intake terms with the provider and register. This is a classroom exercise."
  },
  "k336a4ca3f52a": {
    "zh-HK": "院校資料查閱日期為 2026 年 12 月 24 日。插圖由人工智能輔助繪製，並非院校提供的照片或認可標誌。",
    "en": "Provider facts checked 24 December 2026. AI-assisted illustrations are thematic, without provider endorsement."
  },
  "ke5677e239e9a": {
    "zh-HK": " 資歷學分　/　",
    "en": " credits  /  "
  },
  "k517a1eff789f": {
    "zh-HK": " 學時　/　",
    "en": " notional hours  /  "
  },
  "k91a010caa510": {
    "zh-HK": " 上課時數",
    "en": " class hours"
  },
  "k7fc2da42f585": {
    "zh-HK": "入學摘要",
    "en": "Entry"
  },
  "k1708797f98b0": {
    "zh-HK": "資料來源",
    "en": "Evidence"
  },
  "ke7dc57fd4c9f": {
    "zh-HK": "開課月份",
    "en": "Intake"
  },
  "k0733eb49b8e1": {
    "zh-HK": "攤位挑戰紀錄",
    "en": "Booth challenge"
  },
  "k8ce948abe042": {
    "zh-HK": "兩份課程資料",
    "en": "Compare two courses"
  },
  "k80fa2d1c784c": {
    "zh-HK": "升學展雙語提問單",
    "en": "Bilingual questions for the fair"
  },
  "k1e834bdbb088": {
    "zh-HK": "沒有書面出處的答覆仍需核實。儲存工作檔後可在本工具繼續記錄。",
    "en": "Request written evidence for verbal replies. Save a project to continue later."
  },
  "k87eea7a770b4": {
    "zh-HK": "院校資料查閱日期　2026-12-24　/　入學前請核對最新文件。",
    "en": "Provider pages as of 24 Dec 2026  /  Verify the current intake."
  },
  "kb8548459461e": {
    "zh-HK": "機構名稱及資歷名冊編號見各欄。",
    "en": "See each card for provider and QR number."
  },
  "kffc680354419": {
    "zh-HK": "比較課程",
    "en": "Courses"
  },
  "k0271f8d532b4": {
    "zh-HK": "攤位挑戰",
    "en": "Claims"
  },
  "k679bf37acabd": {
    "zh-HK": "提問單",
    "en": "Questions"
  },
  "k65422b136433": {
    "zh-HK": "請填寫課程及院校名稱。級別為 1 至 7，學分為 1 至 2,000，時數為 1 至 20,000。未知可留空。",
    "en": "Enter a course and provider. Level 1–7, credits 1–2,000 and hours 1–20,000. Leave unknowns blank."
  }
}
