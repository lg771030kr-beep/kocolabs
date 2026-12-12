/**
 * KOCO LABS 사전신청 수집 (Google Apps Script)
 *
 * 구글 시트 → 확장 프로그램 → Apps Script에 이 파일 내용을 그대로 붙여 넣습니다.
 * 처음 한 번 setup()을 실행하면 탭이 만들어집니다. 자세한 순서는 waitlist/README.md에 있습니다.
 *
 * - 신청은 '전체' 탭에만 한 줄씩 저장합니다.
 * - 제품별 탭은 '전체' 탭을 FILTER 수식으로 보여 주기만 합니다. 직접 고치지 않습니다.
 * - 같은 이메일이 같은 제품에 다시 신청하면 새 줄을 만들지 않습니다.
 */

var ALL_TAB = '전체';

// 시트와 따로 만든 Apps Script 프로젝트라면 시트 주소의 /d/ 와 /edit 사이 값을 넣습니다.
// 시트의 확장 프로그램 → Apps Script에서 만들었다면 비워 둡니다.
var SHEET_ID = '';

function book_() {
  return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
}

// 랜딩의 data-kc-waitlist 값 → 탭 이름. 제품을 추가하면 여기 한 줄 넣고 setup()을 다시 실행합니다.
var PRODUCTS = {
  exstack: '경험스택',
  igeonocal: '이거노!!! 캘린더',
  dkcontest: '딸깍공모전',
  snss: 'SNS Studio',
  clubhouse: 'Clubhouse'
};

var HEADERS = ['신청 시각', '이메일', '제품 코드', '제품', '유입경로', '신청 페이지', '동의'];
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function doPost(e) {
  var p = (e && e.parameter) || {};

  // 봇이 채우는 숨은 칸. 채워져 있으면 저장하지 않고 성공처럼 응답합니다.
  if (p.website) return reply_('ok');

  var product = String(p.product || '').trim();
  var email = String(p.email || '').trim().toLowerCase();

  if (!PRODUCTS.hasOwnProperty(product)) return reply_('bad_product');
  if (email.length > 254 || !EMAIL_RE.test(email)) return reply_('bad_email');
  if (p.consent !== 'yes') return reply_('no_consent');

  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (err) {
    return reply_('busy');
  }

  try {
    var sheet = allSheet_();
    if (isDuplicate_(sheet, email, product)) return reply_('ok');
    sheet.appendRow([
      new Date(),
      safe_(email, 254),
      product,
      PRODUCTS[product],
      safe_(p.source, 100),
      safe_(p.page, 300),
      '동의'
    ]);
    return reply_('ok');
  } finally {
    lock.releaseLock();
  }
}

// 웹앱 주소를 브라우저로 열었을 때 살아 있는지만 확인합니다.
function doGet() {
  return reply_('alive');
}

/** 처음 한 번, 그리고 제품을 추가했을 때 실행합니다. 이미 있는 탭과 데이터는 건드리지 않습니다. */
function setup() {
  var ss = book_();
  ss.setSpreadsheetTimeZone('Asia/Seoul');

  var all = ss.getSheetByName(ALL_TAB) || ss.insertSheet(ALL_TAB, 0);
  all.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
  all.setFrozenRows(1);
  all.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');

  var lastCol = columnLetter_(HEADERS.length);
  Object.keys(PRODUCTS).forEach(function (code) {
    var name = PRODUCTS[code];
    var tab = ss.getSheetByName(name) || ss.insertSheet(name);
    tab.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    tab.setFrozenRows(1);
    tab.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
    tab.getRange('A2').setFormula(
      "=IFERROR(FILTER('" + ALL_TAB + "'!A2:" + lastCol + ", '" + ALL_TAB + "'!C2:C=\"" + code + "\"), \"\")"
    );
    // 수식 칸을 실수로 지우지 않게 경고를 띄웁니다.
    var protections = tab.getProtections(SpreadsheetApp.ProtectionType.SHEET);
    if (protections.length === 0) {
      tab.protect().setDescription('전체 탭에서 자동으로 채워집니다').setWarningOnly(true);
    }
  });

  // 기본으로 생기는 빈 '시트1'은 지웁니다.
  var blank = ss.getSheetByName('시트1') || ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(blank);
}

/** 배포 전에 Apps Script 편집기에서 실행해 보는 시험용 함수입니다. '전체' 탭에 시험 줄이 하나 생깁니다. */
function testSubmit() {
  var out = doPost({ parameter: {
    product: 'exstack', email: 'test@example.com', consent: 'yes',
    source: '테스트', page: 'Apps Script 편집기'
  }});
  Logger.log(out.getContent());
}

function allSheet_() {
  var sheet = book_().getSheetByName(ALL_TAB);
  if (!sheet) throw new Error("'" + ALL_TAB + "' 탭이 없습니다. setup()을 먼저 실행하세요.");
  return sheet;
}

function isDuplicate_(sheet, email, product) {
  var rows = sheet.getLastRow() - 1;
  if (rows < 1) return false;
  var values = sheet.getRange(2, 2, rows, 2).getValues(); // 이메일, 제품 코드
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]).replace(/^'/, '') === email && values[i][1] === product) return true;
  }
  return false;
}

// 줄바꿈을 없애고 길이를 자르고, =, +, -, @로 시작하는 값은 수식으로 실행되지 않게 막습니다.
function safe_(value, max) {
  var s = String(value || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function columnLetter_(n) {
  var s = '';
  while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
  return s;
}

function reply_(status) {
  return ContentService.createTextOutput(JSON.stringify({ status: status }))
    .setMimeType(ContentService.MimeType.JSON);
}
