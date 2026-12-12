/*
 * KOCO LABS 사전신청 폼
 *
 * 랜딩 페이지에 이 두 줄만 넣습니다. data-kc-waitlist 값이 제품 코드입니다.
 *   <div data-kc-waitlist="exstack"></div>
 *   <script src="https://kocolabs.kr/waitlist/waitlist.js" defer></script>
 *
 * 제품 코드: exstack, igeonocal, dkcontest, snss, clubhouse (Code.gs의 PRODUCTS와 같아야 합니다)
 * 색을 바꾸려면 랜딩 CSS에서 --kcw-accent, --kcw-muted, --kcw-line을 덮어씁니다. 글자색은 감싼 요소를 따릅니다.
 */
(function () {
  // Apps Script 웹앱 주소(…/exec).
  // 비워 두면: 내 컴퓨터(localhost, 파일)에서는 저장 없이 화면만 보는 시험 모드,
  // 실제 주소에서는 폼 대신 "사전신청을 곧 엽니다"만 보여 줍니다. 신청을 받은 척하지 않습니다.
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycby6ExGVijlw8iNQIsXSd8yxvxK0pziy-GIBHZz0KSvpZPbBr10qsuH-i4VB8qZkrLEi/exec';
  var IS_LOCAL = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var PRIVACY_URL = 'https://kocolabs.kr/privacy.html';
  var PRODUCTS = ['exstack', 'igeonocal', 'dkcontest', 'snss', 'clubhouse'];
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var CSS = [
    '.kcw{--kcw-accent:#33925C;--kcw-muted:#8E8E88;--kcw-line:rgba(127,127,127,.35);max-width:480px;font:inherit}',
    '.kcw-row{display:flex;gap:8px}',
    '.kcw-row input{flex:1;min-width:0;height:48px;padding:0 14px;border:1px solid var(--kcw-line);border-radius:6px;background:transparent;color:inherit;font:inherit;font-size:16px}',
    '.kcw-row input:focus{outline:2px solid var(--kcw-accent);outline-offset:1px}',
    '.kcw-row button{height:48px;padding:0 20px;border:0;border-radius:6px;background:var(--kcw-accent);color:#fff;font:inherit;font-size:16px;font-weight:600;cursor:pointer;white-space:nowrap}',
    '.kcw-row button:disabled{opacity:.6;cursor:default}',
    '.kcw-consent{display:flex;gap:8px;align-items:flex-start;margin-top:12px;font-size:14px;line-height:1.6;color:var(--kcw-muted)}',
    '.kcw-consent input{margin-top:4px;accent-color:var(--kcw-accent)}',
    '.kcw-consent a{color:inherit}',
    '.kcw .kcw-msg{min-height:1.6em;margin:10px 0 0;font-size:14px;line-height:1.6;color:inherit}',
    '.kcw .kcw-msg.is-error{color:#E8341A}',
    '.kcw .kcw-done{margin:0;font-size:16px;line-height:1.7;color:inherit}',
    '.kcw-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;overflow:hidden}',
    '@media (max-width:480px){.kcw-row{flex-direction:column}.kcw-row button{width:100%}}'
  ].join('');

  function addStyle() {
    if (document.getElementById('kcw-style')) return;
    var s = document.createElement('style');
    s.id = 'kcw-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  // 어디서 왔는지: ?from=insta 또는 ?utm_source=… 를 먼저 보고, 없으면 이전 사이트 주소를 씁니다.
  function source() {
    try {
      var q = new URLSearchParams(location.search);
      var tag = q.get('from') || q.get('utm_source');
      if (tag) return tag;
      if (document.referrer) {
        var host = new URL(document.referrer).hostname;
        if (host && host !== location.hostname) return host;
      }
    } catch (e) {}
    return '직접';
  }

  var count = 0;

  function render(box) {
    var product = box.getAttribute('data-kc-waitlist');
    if (PRODUCTS.indexOf(product) === -1) {
      console.error('[사전신청] 알 수 없는 제품 코드: ' + product);
      return;
    }
    var id = 'kcw' + (++count);
    box.classList.add('kcw');
    if (!ENDPOINT && !IS_LOCAL) {
      box.innerHTML = '<p class="kcw-done">사전신청을 곧 엽니다.</p>';
      return;
    }
    box.innerHTML =
      '<form novalidate>' +
        '<label class="kcw-hp" aria-hidden="true">웹사이트<input name="website" tabindex="-1" autocomplete="off"></label>' +
        '<div class="kcw-row">' +
          '<label for="' + id + '-email" class="kcw-hp">이메일</label>' +
          '<input id="' + id + '-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="이메일 주소" required>' +
          '<button type="submit">사전신청</button>' +
        '</div>' +
        '<label class="kcw-consent"><input name="consent" type="checkbox" value="yes" required aria-label="개인정보 수집·이용 동의">' +
          '<span>출시 소식을 보내기 위해 이메일을 받습니다. 출시 후 1년 또는 삭제를 요청할 때까지 보관합니다. ' +
          '<a href="' + PRIVACY_URL + '" target="_blank" rel="noopener">개인정보처리방침</a>에 동의합니다.</span>' +
        '</label>' +
        '<p class="kcw-msg" role="status" aria-live="polite"></p>' +
      '</form>';

    var form = box.querySelector('form');
    var msg = box.querySelector('.kcw-msg');
    var button = form.querySelector('button');

    function say(text, isError) {
      msg.textContent = text;
      msg.classList.toggle('is-error', !!isError);
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var email = form.email.value.trim();
      if (!EMAIL_RE.test(email)) { say('이메일 주소를 확인해 주세요.', true); form.email.focus(); return; }
      if (!form.consent.checked) { say('개인정보 수집에 동의해야 신청할 수 있습니다.', true); form.consent.focus(); return; }

      button.disabled = true;
      say('보내는 중입니다.');

      var body = new URLSearchParams({
        product: product,
        email: email,
        consent: 'yes',
        website: form.website.value,
        source: source(),
        page: location.href.split('#')[0]
      });

      var done = function () {
        box.innerHTML = '<p class="kcw-done" role="status">신청했습니다. 출시되면 <b></b> 주소로 먼저 알려 드리겠습니다.</p>';
        box.querySelector('b').textContent = email;
      };

      if (!ENDPOINT) {
        console.info('[사전신청] 시험 모드: 시트로 보내지 않았습니다.', Object.fromEntries(body));
        done();
        return;
      }

      // Apps Script는 다른 주소라 응답을 읽을 수 없습니다(no-cors). 네트워크 오류만 실패로 봅니다.
      fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: body })
        .then(done)
        .catch(function () {
          button.disabled = false;
          say('보내지 못했습니다. 잠시 뒤 다시 눌러 주세요.', true);
        });
    });
  }

  function init() {
    addStyle();
    var boxes = document.querySelectorAll('[data-kc-waitlist]');
    for (var i = 0; i < boxes.length; i++) render(boxes[i]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
