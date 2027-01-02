import type { KeptButton, KeptState } from './kept-work'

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
  aiPausedWhy: '本網站這個月的 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  aiCheck: 'AI 可能會出錯，使用前請先核對。',
  noCredit: '你現在沒有可用的 AI 額度',
  creditPage: '查看你的額度和原因',
  aiOff: '這裏尚未開通 AI。',
  answerUnusable: 'AI 的回應不完整或不合用，請再試一次。',
  checkInput: '請檢查你輸入的內容：可能沒有填寫，或者太長。',
  filesLabel: '附加檔案（可以不加）',
  filesKinds: '圖片、PDF、Word、PowerPoint 和 Excel（新舊版本）、RTF、OpenDocument、Pages、Keynote、Numbers、影片、文字檔，或整個資料夾。大小和數目不限。影片只看畫面，不聽聲音。',
  filesPrivacy: '檔案內容會傳送到 AI 服務。請先遮蓋學生的姓名和其他個人資料。',
  chooseFiles: '選擇檔案',
  chooseFolder: '選擇資料夾',
  dropFiles: '也可以把檔案或資料夾拖到這裏。',
  filesChosen: '已選 {count} 個檔案。AI 只知道編號，不知道檔案名稱，除非你在問題中寫出名稱。',
  removeFile: '移除 {name}',
  removeAllFiles: '全部移除',
  readingFiles: '正在讀第 {file} 個檔案，共 {files} 個。',
  notesOnFiles: '檔案較多，AI 會分開閱讀，已讀完 {notes} 部分。',
  filesUnreadable: '所選的檔案全部未能讀取，所以沒有問 AI。原因寫在每個檔案旁邊。',
  whyEmpty: '在這個檔案裏找不到可以讀取的文字或圖片。',
  whyUnsupported: '不支援這種檔案。如果是文件，請先存成 PDF；如果是壓縮檔，請先解壓，再加入裏面的檔案。',
  whyOldOffice: '這個檔案用了 1997 年之前的 Office 格式。請先用 Word、Excel 或 PowerPoint 開啟，再另存為新的格式或 PDF。',
  whyPassword: '這個檔案有密碼。請先移除密碼。',
  whyDamaged: '檔案損壞，或未能讀完。',
  whyPicture: '這個瀏覽器打不開這種圖片。請先存成 JPEG 或 PNG。',
  whyVideo: '這個瀏覽器播放不到這段影片。請先轉成 MP4（H.264）。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
  whyNoText: '在這個檔案裏找不到文字，而這種檔案裏的圖片不會讀。如果有圖片，請先存成 PDF。',
  whyOldIwork: '這個檔案用了 2013 年之前的 Pages、Keynote 或 Numbers 格式。請先用較新的版本開啟並儲存，或者存成 PDF。',
  whySound: '這是錄音或音樂。這裏的 AI 只會讀和看，不會聽。',
  whyGoogle: '這只是 Google 文件的連結，裏面沒有內容。請先在 Google 下載為 Word、Excel、PowerPoint 或 PDF。',
  whyGoogleLink: '這只是 Google 服務的連結，裏面沒有內容。請先在 Google 開啟，再把需要的內容存成 PDF 或截圖。',
  whyTooLong: '這個檔案的文字太多，未能讀完。請先分成幾個較小的檔案。',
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
  aiPausedWhy: 'This site\'s AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  aiCheck: 'AI can be wrong. Check the answer before you use it.',
  noCredit: 'You have no AI credit to use at the moment',
  creditPage: 'See your credit, and why',
  aiOff: 'AI is not switched on here yet.',
  answerUnusable: 'The AI\'s answer was incomplete or could not be used. Please try again.',
  checkInput: 'Please check what you entered: something is missing or too long.',
  filesLabel: 'Add files (optional)',
  filesKinds: 'Pictures, PDF, Word, PowerPoint and Excel (old and new), RTF, OpenDocument, Pages, Keynote, Numbers, videos, text files, or a whole folder. Any size and any number. A video is watched, not listened to.',
  filesPrivacy: 'What is in the files is sent to the AI service. Cover the names and other personal details of pupils first.',
  chooseFiles: 'Choose files',
  chooseFolder: 'Choose a folder',
  dropFiles: 'You can also drop files or a folder here.',
  filesChosen: 'Files chosen: {count}. The AI knows them by their numbers, and by name only if you write the name in your question.',
  removeFile: 'Remove {name}',
  removeAllFiles: 'Remove all',
  readingFiles: 'Reading file {file} of {files}.',
  notesOnFiles: 'There is a lot to read, so the AI reads it in parts. Parts read so far: {notes}.',
  filesUnreadable: 'None of the files could be read, so the AI was not asked. The reason is beside each file.',
  whyEmpty: 'No text or picture that can be read was found in this file.',
  whyUnsupported: 'This kind of file cannot be read. If it is a document, save it as a PDF first. If it is a zip or another archive, unpack it first and add the files in it.',
  whyOldOffice: 'This file is in a format of Office from before 1997. Open it in Word, Excel or PowerPoint first, and save it in the new format or as a PDF.',
  whyPassword: 'This file has a password. Remove the password first.',
  whyDamaged: 'The file is damaged, or could not be read to its end.',
  whyPicture: 'This browser cannot open this kind of picture. Save it as JPEG or PNG first.',
  whyVideo: 'This browser cannot play this video. Convert it to MP4 (H.264) first.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
  whyNoText: 'No text was found in this file, and pictures in this kind of file are not read. If it has some, save it as a PDF first.',
  whyOldIwork: 'This file is in a format of Pages, Keynote or Numbers from before 2013. Open and save it in a newer version first, or save it as a PDF.',
  whySound: 'This is a sound recording or music. The AI here reads and looks, but does not listen.',
  whyGoogle: 'This is only a link to a Google file, with nothing in it. Download it from Google as Word, Excel, PowerPoint or PDF first.',
  whyGoogleLink: 'This is only a link to something at Google, with nothing in it. Open it there first, and save what you need as a PDF or a screenshot.',
  whyTooLong: 'There is more text in this file than can be read. Split it into smaller files first.',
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

/**
 * What an app that keeps work (lib/kept-work.ts) says of it: each state, each button with what it asks first, and the two of the choice
 * in `two`. The button is the one that `button()` gives.
 */
export const keptWords: Record<KeptState | KeptButton | `${KeptButton}Ask` | 'elsewhereAsk' | 'chooseHere' | 'chooseAccount', Record<Locale, string>> = {
  off: { 'zh-HK': '作品只留在本頁。離開前請儲存作品檔。', en: 'Work stays on this page. Save a file before leaving.' },
  unseen: {
    'zh-HK': '你的 365 帳戶內有這個 App 的作品，但暫時未能載入，本頁會再嘗試。如已在本頁開始寫，請先儲存作品檔。',
    en: 'Your 365 account has work from this app, but it could not be loaded yet. This page will try again. If you have already started writing here, save a file first.',
  },
  left: {
    'zh-HK': '你的 365 帳戶內仍有這個 App 的作品。本頁之後的更改不再保留，離開前請儲存作品檔。',
    en: 'Your 365 account still has work from this app. Changes on this page are no longer kept. Save a file before leaving.',
  },
  saving: { 'zh-HK': '正在保留…', en: 'Keeping…' },
  kept: { 'zh-HK': '已保留在這部裝置。請不時儲存作品檔作備份。', en: 'Kept on this device. Save a file now and then as a backup.' },
  both: { 'zh-HK': '已保留在這部裝置和你的 365 帳戶。請不時儲存作品檔作備份。', en: 'Kept on this device and in your 365 account. Save a file now and then as a backup.' },
  account: { 'zh-HK': '已保留在你的 365 帳戶，這部裝置沒有副本。', en: 'Kept in your 365 account, with no copy on this device.' },
  two: {
    'zh-HK': '這裏的作品與 365 帳戶內的不同。請選擇繼續使用哪一份；另一份會被取代，請先儲存作品檔。',
    en: 'The work here and the work in your 365 account differ. Choose which one to go on with. It replaces the other, so save a file first.',
  },
  failed: { 'zh-HK': '未能保留。離開前請儲存作品檔。', en: 'Your work could not be kept. Save a file before leaving.' },
  elsewhere: {
    'zh-HK': '保留的作品已在另一個分頁改動，本頁不再自動保留。請儲存作品檔，或重新載入。',
    en: 'The kept work was changed in another tab, so this page keeps no more. Save a file, or reload.',
  },
  elsewhereAsk: {
    'zh-HK': '這個瀏覽器保留的可能是另一分頁較新的作品。要刪除那份作品嗎？請先儲存本頁的作品檔。',
    en: 'This browser may have newer work from another tab. Delete that copy? Save a file of this page first.',
  },
  unreadable: {
    'zh-HK': '未能讀取之前保留的作品。如要重新保留，請先刪除它。',
    en: 'The work that was kept cannot be read. To start again, delete it first.',
  },
  keep: { 'zh-HK': '在這部裝置保留', en: 'Keep on this device' },
  keepAsk: {
    'zh-HK': '請只在自己的裝置上保留。下次在這個瀏覽器開啟時，作品會自動出現。使用同一帳戶的人會看到它，這個網站的其他 App 亦可讀取，所以不要寫下私人資料。瀏覽器可能會清除作品，請另存作品檔作備份。',
    en: 'Only on your own device. Your work will be here the next time you open this page in this browser. Anyone who uses the same account will see it, and other apps on this website can read it, so write nothing private. The browser may clear it: save a file as a backup.',
  },
  keepBoth: { 'zh-HK': '在這部裝置及 365 帳戶保留', en: 'Keep here and in my 365 account' },
  keepBothAsk: {
    'zh-HK': '作品會保留在這部裝置，並存入你的 365 帳戶，讓你在其他裝置繼續。請只在自己的裝置上這樣做。使用同一帳戶的人會看到並可更改它，這個網站的其他 App 亦可讀取，營運 365 的人員技術上亦能讀取，所以不要寫下私人資料。作品會一直保留，直至你在這裏或 365 的「設定」刪除。請另存作品檔作備份。',
    en: 'Your work is kept on this device and in your 365 account, so that you can go on with it on another one. Only on your own device. Anyone who uses the same account can see and change it, other apps on this website can read it, and so can the people who run 365, so write nothing private. It stays until you delete it here or in the settings of 365. Save a file as a backup.',
  },
  forget: { 'zh-HK': '不再保留', en: 'Stop keeping' },
  forgetAsk: {
    'zh-HK': '要刪除這部裝置上保留的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work kept on this device? What is on this page stays. Save a file before leaving.',
  },
  forgetHere: { 'zh-HK': '從這部裝置移除', en: 'Remove from this device' },
  forgetHereAsk: {
    'zh-HK': '要移除這部裝置上的副本嗎？365 帳戶內的作品會保留。',
    en: 'Remove the copy on this device? The work in your 365 account stays.',
  },
  forgetAccount: { 'zh-HK': '從 365 帳戶刪除', en: 'Delete from my 365 account' },
  forgetAccountAsk: {
    'zh-HK': '要刪除 365 帳戶內的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work in your 365 account? What is on this page stays. Save a file before leaving.',
  },
  chooseHere: { 'zh-HK': '用這裏的作品', en: 'Use the work here' },
  chooseAccount: { 'zh-HK': '用 365 帳戶的作品', en: 'Use the one in my account' },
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

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    graphics: '繪圖方式',
    flat: '另開輕量版',
    depth: '另開立體版',
    alternate: '從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。',
    flatOn: '正在使用輕量繪圖。學習任務及計算方式維持不變。',
    chapters: '章節',
    back: '返回作品目錄',
    about: '作品資料',
    native: '顯示原有工具列',
    nativeOff: '收起原有工具列',
    home: '活動',
    common: '課堂工具',
    actions: '學科操作',
    undo: '復原',
    redo: '重做',
    restart: '另開一次活動',
    retry: '重新開始',
    retryBody: '另開一頁由示例開始，本頁的進度會保留至關閉為止。',
    fresh: '開啟新分頁',
    cancel: '取消',
    disabled: '目前沒有可以復原的步驟。',
    original: '原有工具',
    files: '檔案',
    desk: '教學',
    close: '關閉',
    return: '返回活動',
    done: '完成',
    lang: '切換課堂工具語言至英文',
    language: 'EN',
    frameOnly: '課堂工具已切換為繁體中文，原有教材保留原文。',
    fullLang: '已切換至繁體中文。',
    room: '教師桌',
    plan: '備課',
    send: '派題',
    review: '看回應',
    team1: '個人',
    team2: '二人一組',
    team3: '小組',
    length: '課堂時間',
    minutes: '分鐘',
    timed: '建議時間',
    step0: '想一想',
    step1: '動手做',
    step2: '說明發現',
    step: '步驟',
    next: '下一步',
    prev: '上一步',
    board: '投影題目',
    boardNow: '在本頁投影',
    second: '另開投影視窗',
    otherWindow: '投影視窗已開啟。請只分享題目視窗。',
    focus: '顯示投影視窗',
    end: '結束投影',
    hide: '遮蓋題目',
    reveal: '顯示題目',
    covered: '已暫停投影',
    free: '請看老師示範',
    start: '開始計時',
    pause: '暫停計時',
    clearTime: '重新計時',
    timeEnd: '時間到',
    pen: '畫筆',
    rubber: '清除筆畫',
    hideToolbar: '隱藏工具列',
    view: '檢視',
    question: '本節問題',
    penHint: '在題目上畫線，或點選起點和終點。切換步驟後可返回查看。',
    presentHint: '投影只顯示預設題目和課堂筆畫。請在返回教學頁前停止分享螢幕。',
    blocked: '視窗未能開啟。請選「在本頁投影」。',
    onPage: '結束後返回本頁活動。',
    showWork: '示範目前作品',
    showWorkHint: '這會顯示作品現有內容。請先檢查姓名、相片和答案。',
    nativeGuide: '原有教學指引',
    more: '教學提示與資料',
    expected: '學習成果',
    check: '課前留意',
    choose: '選擇開場步驟',
    handout: '下載任務紙',
    print: '列印或另存 PDF',
    assignBody: '學生開啟後會看見所選步驟，然後進入相同的活動示例。',
    link: '複製題目連結',
    qr: '學生題目二維碼',
    noLink: '這個版本只在本機使用。請投影題目或下載任務紙交給學生。',
    noState: '連結只包含預設步驟，不會傳送目前作品、姓名或答案。學生仍須有權使用學校入口。',
    copied: '已複製題目連結。',
    selectLink: '請複製已選取的網址。',
    openTask: '開始活動',
    safety: '不含作答資料',
    taskHint: '活動後，在「檔案」開啟「學習卡」，寫下自己的發現。',
    filesTitle: '作品與學習卡',
    work: '目前作品',
    continue: '繼續編輯',
    save: '下載工作檔',
    open: '開啟工作檔',
    solo: '課堂紀錄',
    card: '學習卡',
    cardHint: '寫下觀察，下載後交給老師。',
    fileHint: '工作檔和學習卡用途不同。離開前請另存所需檔案。',
    noFile: '目前畫面可另存學習卡。',
    tip: '只保留在這個分頁，不會自動交給老師。',
    safe: '毋須填寫姓名。請避免寫入個人資料。',
    a0: '我的想法',
    a1: '我做了甚麼',
    a2: '我的證據',
    ph0: '我原先認為……',
    ph1: '我改動了……',
    ph2: '我觀察到……因此……',
    openCard: '開啟學習卡',
    downloadCard: '下載學習卡',
    printCard: '列印學習卡',
    workCard: '交給老師的檔案為 .dd365card。原有作品請另存工作檔。',
    nothing: '請先寫下一項觀察。',
    wrong: '這份學習卡不適用。請核對作品編號、活動和檔案內容。',
    replace: '用檔案取代現有學習卡？',
    replaceHint: '目前這張學習卡的內容將會被取代，課堂作品維持不變。',
    confirm: '確認取代',
    ready: '已建立下載，請檢查下載資料夾。',
    opened: '已開啟本作品的學習卡。',
    reviewTitle: '比較同一題的回應',
    collect: '開啟學生學習卡',
    moreCards: '加入學習卡',
    how: '請學生從「檔案」下載學習卡，經學校原有渠道交回。可一次選取多份檔案，在本機並排閱讀。',
    accepts: '只讀取本活動的 .dd365card，每次課堂最多 50 份。關閉分頁後清除。',
    loaded: '已讀取',
    omit: '未能加入',
    badGroup: '只接受本活動的有效學習卡。請核對檔案、大小和數量。',
    clearGroup: '清除這批回應',
    areYouSure: '從本頁清除全部回應？',
    stillThere: '原來下載的檔案不會刪除。',
    clear: '清除',
    blank: '未填寫',
    side: '選兩份並排閱讀',
    response: '學習卡',
    prevCard: '上一份',
    nextCard: '下一份',
    error: '這個操作暫時未能使用，請查看原有工具。',
    challenge: '課堂任務紙',
    demo: '放大示範',
    stop: '停止',
    status: '投影中',
    notice: '資料只在本機處理',
    guide: '操作說明',
    shortcuts: '投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。',
    fileClass: '下載及分享',
    report: '學習卡摘要',
    take: '用此步驟開始',
    join: '學生預覽',
    manual: '返回教師桌',
    nativeTip: '學科工具可在原有工作區使用。',
    mode: '顯示選項',
    tag: '課堂',
  },
  en: {
    graphics: 'Rendering',
    flat: 'Open a lighter view',
    depth: 'Open the 3D view',
    alternate: 'The example opens in a new tab. The current tab stays open. 3D depends on device support.',
    flatOn: 'The lighter view keeps the same task and calculations.',
    chapters: 'Chapters',
    back: 'Back to the collection',
    about: 'About this activity',
    native: 'Show original toolbar',
    nativeOff: 'Hide original toolbar',
    home: 'Activity',
    common: 'Class tools',
    actions: 'Activity controls',
    undo: 'Undo',
    redo: 'Redo',
    restart: 'Open a fresh activity',
    retry: 'Start over',
    retryBody: 'A fresh example will open in a new tab. Work in this tab stays here until you close it.',
    fresh: 'Open in a new tab',
    cancel: 'Cancel',
    disabled: 'There is nothing to undo yet.',
    original: 'Original tools',
    files: 'Files',
    desk: 'Teach',
    close: 'Close',
    return: 'Back to activity',
    done: 'Done',
    lang: 'Switch class tools to Traditional Chinese',
    language: '繁',
    frameOnly: 'Class tools are now in English. The lesson retains its original language.',
    fullLang: 'Switched to English.',
    room: 'Teacher desk',
    plan: 'Plan',
    send: 'Assign',
    review: 'Review',
    team1: 'Individual',
    team2: 'Pairs',
    team3: 'Groups',
    length: 'Lesson time',
    minutes: 'min',
    timed: 'Suggested time',
    step0: 'Think',
    step1: 'Try',
    step2: 'Explain',
    step: 'Step',
    next: 'Next',
    prev: 'Back',
    board: 'Present',
    boardNow: 'Present here',
    second: 'Open board window',
    otherWindow: 'Board open. Share only the question window.',
    focus: 'Show board window',
    end: 'End presentation',
    hide: 'Cover',
    reveal: 'Reveal',
    covered: 'Screen covered',
    free: 'Watch the demonstration',
    start: 'Start timer',
    pause: 'Pause timer',
    clearTime: 'Restart timer',
    timeEnd: 'Time is up',
    pen: 'Pen',
    rubber: 'Clear marks',
    hideToolbar: 'Hide tools',
    view: 'View',
    question: 'Lesson question',
    penHint: 'Draw, or tap two endpoints. Your marks stay with this step.',
    presentHint: 'The board shows preset prompts and marks only. Stop sharing before you return to the desk.',
    blocked: 'Window unavailable. Choose Present here.',
    onPage: 'Return to this activity after presenting.',
    showWork: 'Show current work',
    showWorkHint: 'The current work will be visible. Check names, photos and answers first.',
    nativeGuide: 'Activity guide',
    more: 'Notes and sources',
    expected: 'Outcome',
    check: 'Before class',
    choose: 'Start at',
    handout: 'Save task sheet',
    print: 'Print or save PDF',
    assignBody: 'Students see the chosen prompt, then enter the same example.',
    link: 'Copy task link',
    qr: 'Student task QR code',
    noLink: 'This version is local. Present the prompt or give students the task sheet.',
    noState:
      'Links contain a preset step only. No session, names or answers are sent. Students need access to the site.',
    copied: 'Link copied.',
    selectLink: 'Copy the selected address.',
    openTask: 'Start activity',
    safety: 'No responses included',
    taskHint: 'After the activity, open Response card in Files to record a finding.',
    filesTitle: 'Work and responses',
    work: 'Current work',
    continue: 'Keep editing',
    save: 'Save project',
    open: 'Open project',
    solo: 'Class record',
    card: 'Response card',
    cardHint: 'Record a finding and give the file to your teacher.',
    fileHint: 'Projects and response cards are separate. Save what you need before leaving.',
    noFile: 'Save a response card for this activity.',
    tip: 'Kept in this tab only. Nothing is sent automatically.',
    safe: 'No name needed. Leave out personal details.',
    a0: 'My prediction',
    a1: 'What I tried',
    a2: 'My evidence',
    ph0: 'At first I thought…',
    ph1: 'I changed…',
    ph2: 'I noticed… so…',
    openCard: 'Open response',
    downloadCard: 'Save response',
    printCard: 'Print response',
    workCard: 'Give the .dd365card file to your teacher. Save the project separately.',
    nothing: 'Add one observation first.',
    wrong: 'This card cannot be used here. Check the activity and the file.',
    replace: 'Replace this response with the selected file?',
    replaceHint: 'Only the response card will be replaced. Your activity stays intact.',
    confirm: 'Replace',
    ready: 'Download started. Check your Downloads.',
    opened: 'Response card opened.',
    reviewTitle: 'Compare responses',
    collect: 'Open student cards',
    moreCards: 'Add cards',
    how: 'Students save a card in Files and hand it in through your existing channel. Select several files to compare them here.',
    accepts: 'Only .dd365card files for this activity. Up to 50 in this tab. Closing the tab clears the list.',
    loaded: 'Loaded',
    omit: 'Skipped',
    badGroup: 'Check the activity, file size and the 50-card limit.',
    clearGroup: 'Clear these cards',
    areYouSure: 'Remove all responses from this tab?',
    stillThere: 'Your downloaded files will be untouched.',
    clear: 'Clear',
    blank: 'No response',
    side: 'Choose two to compare',
    response: 'Response',
    prevCard: 'Previous card',
    nextCard: 'Next card',
    error: 'This action is unavailable. Check the original toolbar.',
    challenge: 'Task sheet',
    demo: 'Enlarge activity',
    stop: 'Stop',
    status: 'Presenting',
    notice: 'Processed on this device',
    guide: 'Controls',
    shortcuts: 'On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.',
    fileClass: 'Download and share',
    report: 'Response summary',
    take: 'Use this step',
    join: 'Preview as a student',
    manual: 'Return to desk',
    nativeTip: 'Use subject tools on the original stage.',
    mode: 'Display options',
    tag: 'Class',
  },
}
export const dd365Lessons = {
  main: {
    id: '021',
    view: 'main',
    slug: 'course-choices',
    area: 'decide',
    subject: {
      'zh-HK': '升學輔導',
      en: 'Pathways',
    },
    team: 2,
    doIt: {
      'zh-HK': '選兩個同級課程，依次核對學分、面授時間和入學要求。',
      en: 'Compare credits, contact hours and entry requirements for two courses at the same level.',
    },
    explain: {
      'zh-HK': '招生資料中哪一句仍有疑問？把它寫成向院校查詢的具體問題。',
      en: 'Which claim is still unclear? Turn it into a question you could ask the provider.',
    },
    expect: {
      'zh-HK': '一張課程比較表和一條跟進問題',
      en: 'A course comparison and a follow-up question',
    },
    limit: {
      'zh-HK': '申請前重查院校及資歷名冊的最新資料。示例不能保證取錄或認受性。',
      en: 'Check the provider and the Qualifications Register before applying. Examples do not guarantee entry or recognition.',
    },
    title: {
      'zh-HK': '課程有何不同？',
      en: 'Comparing Courses',
    },
    ask: {
      'zh-HK': '兩個課程級別相同，修讀時間也一樣嗎？',
      en: 'Do two courses at the same level mean the same workload?',
    },
    start: '',
    dark: false,
    accent: '#682e96',
    feature: false,
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '匯出圖卡與列印',
    en: 'Export or print a card',
  },
}

export const keepPanel = {
  title: { 'zh-HK': '保留作品', en: 'Keep work' },
  cancel: { 'zh-HK': '取消', en: 'Cancel' },
  restored: { 'zh-HK': '已取回上次保留的作品。', en: 'Restored your work from last time.' },
  scope: { 'zh-HK': "保留課程比較和查證筆記。請勿填寫個人資料。", en: "Keeps your course comparison and evidence notes. Leave out personal details." },
}
