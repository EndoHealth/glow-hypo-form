// /hypo input form for Claude. Built by tools/hypo_sheet.py claude-bundle from the
// private EndoHealth/endo-claude repo. Do not edit here; edit the source and rebuild.
(() => {
  const mount = document.getElementById("hypo-mount");
  const style = document.createElement("style");
  style.textContent = "  #hypo-form-root .hypo-q { margin-block: calc(var(--font-size-base, 14px) * 1.25); }\n  #hypo-form-root .hypo-q > * + * { margin-block-start: calc(var(--font-size-base, 14px) * 0.5); }\n  #hypo-form-root .hypo-intro { margin-block-start: calc(var(--font-size-base, 14px) * 0.75); }\n  #hypo-form-root ul { margin: 0; padding-inline-start: 1.25em; line-height: 1.6; }\n  #hypo-form-root [hidden] { display: none !important; }\n  #hypo-form-root .hypo-card {\n    inline-size: auto; flex-direction: column; align-items: flex-start; justify-content: flex-start;\n    white-space: normal; text-align: start; padding-block: 8px;\n  }\n  #hypo-form-root .hypo-card-topic { overflow-wrap: anywhere; }\n  #hypo-form-root .hypo-tabs-label { margin: 0 0 8px; }\n  #hypo-form-root .hypo-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }\n  #hypo-form-root .hypo-tab {\n    font: inherit; display: flex; flex-direction: column; align-items: flex-start; gap: 2px;\n    min-block-size: 68px; padding: 12px 16px; text-align: start; cursor: pointer;\n    border: 2px solid var(--border); border-radius: 12px; background: transparent;\n    color: var(--text-primary, var(--foreground));\n  }\n  #hypo-form-root .hypo-tab:not(.active):not(:disabled):hover { border-color: var(--border-strong, var(--muted-foreground)); }\n  #hypo-form-root .hypo-tab.active {\n    border-color: var(--border-accent, var(--primary));\n    background: var(--bg-accent, var(--accent));\n    color: var(--text-accent, var(--accent-foreground));\n  }\n  #hypo-form-root .hypo-tab:disabled { opacity: 0.45; cursor: not-allowed; }\n  #hypo-form-root .hypo-tab-title { font-size: 17px; font-weight: 500; line-height: 1.3; }\n  #hypo-form-root .hypo-tab-sub { font-size: 13px; line-height: 1.4; opacity: 0.8; }\n#hypo-form-root { padding: 1rem 0; font-size: 16px; line-height: 1.7; color: var(--text-primary); }\n#hypo-form-root .form-label { display: block; font-size: 16px; font-weight: 500; line-height: 1.5; color: var(--text-primary); }\n#hypo-form-root .text-small { font-size: 13px; line-height: 1.6; color: var(--text-secondary); }\n#hypo-form-root .form-control {\n  display: block; inline-size: 100%; box-sizing: border-box; font: inherit; font-size: 15px; line-height: 1.5;\n  padding: 8px 10px; border: 1px solid var(--border); border-radius: var(--radius);\n  background: var(--surface-2); color: var(--text-primary); resize: vertical;\n}\n#hypo-form-root .form-control:focus { outline: 2px solid var(--border-accent); outline-offset: -1px; }\n#hypo-form-root .viz-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }\n#hypo-form-root .viz-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 8px; }\n#hypo-form-root .btn {\n  font: inherit; font-size: 14px; line-height: 1.4; display: inline-flex; align-items: center; gap: 4px;\n  padding: 6px 14px; border: 1px solid var(--border); border-radius: var(--radius);\n  background: var(--surface-2); color: var(--text-primary); cursor: pointer;\n}\n#hypo-form-root .btn:hover:not(:disabled) { border-color: var(--border-strong); }\n#hypo-form-root .btn[aria-pressed=\"true\"] { background: var(--bg-accent); border-color: var(--border-accent); color: var(--text-accent); }\n#hypo-form-root .btn-sm { font-size: 13px; padding: 4px 12px; border-radius: 999px; }\n#hypo-form-root .btn-primary { background: var(--text-primary); border-color: var(--text-primary); color: var(--surface-2); }\n#hypo-form-root .btn-ghost { background: transparent; }\n#hypo-form-root .btn:disabled { opacity: 0.5; cursor: not-allowed; }";
  mount.replaceChildren(style);
  mount.insertAdjacentHTML("beforeend", "<div id=\"hypo-form-root\">\n  <h2 class=\"sr-only\">영상 가설 입력 화면: 새 가설 또는 베리에이션</h2>\n  <p class=\"form-label hypo-tabs-label\" id=\"hypo-tabs-label\">어떤 가설을 쓰나요?</p>\n  <div class=\"hypo-tabs\" role=\"tablist\" aria-labelledby=\"hypo-tabs-label\">\n    <button class=\"hypo-tab active\" id=\"hypo-tab-new\" role=\"tab\" aria-controls=\"hypo-panel-new\" aria-selected=\"true\" type=\"button\">\n      <span class=\"hypo-tab-title\">새 가설</span>\n      <span class=\"hypo-tab-sub\">새로운 주제나 포맷 · 질문 1~8</span>\n    </button>\n    <button class=\"hypo-tab\" id=\"hypo-tab-var\" role=\"tab\" aria-controls=\"hypo-panel-var\" aria-selected=\"false\" type=\"button\">\n      <span class=\"hypo-tab-title\">베리에이션</span>\n      <span class=\"hypo-tab-sub\">올린 영상에서 하나만 바꿈 · 질문 4개</span>\n    </button>\n  </div>\n  <p class=\"text-small hypo-intro\" id=\"hypo-intro\">모든 칸은 선택입니다. 채울 수 있는 칸만 채워도 됩니다. 그녀의 말은 그녀가 실제로 할 법한 말로, 따옴표 안에 씁니다.</p>\n  <p class=\"text-small\" id=\"hypo-edit-note\" hidden></p>\n\n  <div id=\"hypo-panel-new\" role=\"tabpanel\" aria-labelledby=\"hypo-tab-new\">\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-new-creator\">어느 크리에이터, 어느 계정에 올리나요?</label>\n      <textarea class=\"form-control\" id=\"hypo-new-creator\" rows=\"1\" data-field=\"크리에이터·계정\" placeholder=\"크리에이터 / 계정\"></textarea>\n    </div>\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-new-link\">벌써 올렸다면 영상 링크를 붙여 주세요.</label>\n      <textarea class=\"form-control\" id=\"hypo-new-link\" rows=\"1\" data-field=\"영상 링크\" placeholder=\"https://www.tiktok.com/@.../video/...\"></textarea>\n    </div>\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-new-script\">대본이나 기획 메모를 붙여 주세요.</label>\n      <textarea class=\"form-control\" id=\"hypo-new-script\" rows=\"4\" data-field=\"대본\" placeholder=\"대본 전문 또는 기획 메모\"></textarea>\n    </div>\n\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-q1\">1. 누구인가? 이 영상을 보고 멈출 사람 한 명은 누구이고, 지금 어떤 상태인가? 그 사람은 다이어트에 돈을 낼 사람인가?</label>\n      <ul class=\"text-small\">\n        <li>타깃층이 아니라 한 명을 떠올립니다. 나이와 이 영상을 보는 순간(자기 전 침대, 점심시간)을 씁니다. 틱톡이면 10대와 20대 초반이 많습니다.</li>\n        <li>요즘 그녀가 가장 갈망하는 것은 무엇인가? 기능이 아니라 그녀가 보고 싶은 자기 모습으로 씁니다.</li>\n        <li>그녀는 이미 무엇을 믿고 있나? (\"한국 여자들은 원래 말랐잖아\", \"다이어트 앱은 다 칼로리만 세게 하잖아\")</li>\n        <li>무엇을 해보다 포기했고, 그래서 무엇에 좌절하고 있나? (\"굶으면 빠지는데 꼭 다시 쪄\")</li>\n        <li>방법을 찾는 중인가, 해보다 포기했나, 문제를 아직 모르나? 이미 다이어트에 돈이나 시간을 쓰고 있나?</li>\n      </ul>\n      <textarea class=\"form-control\" id=\"hypo-q1\" rows=\"3\" data-field=\"1 누구\" placeholder=\"그녀 한 명의 나이, 보는 순간, 갈망, 믿음, 좌절\"></textarea>\n    </div>\n\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-q2\">2. 왜 멈추고 끝까지 보나? 첫 3초에 멈출 이유는 무엇이고, 요즘 피드에서 보는 영상과 무엇이 다른가? 중간에 나간다면 어느 지점일까?</label>\n      <ul class=\"text-small\">\n        <li>첫 3초에 그녀는 속으로 뭐라고 하나? \"이거 본 적 있는데\"가 나오면 멈추지 않습니다.</li>\n        <li>약속을 들은 직후 그녀는 무엇을 의심하나? 영상은 그 의심에 무엇으로 답하나? 말하는 사람이 잃을 걸 걸고 약속하거나(\"효과 없으면 언팔해도 돼\"), 의사처럼 믿을 만한 사람이 말하게 할 수 있습니다.</li>\n        <li>유용하고 끝까지 볼 가치가 있나? 돈 내고 받을 만한 정보를 영상 안에서 주나? 그대로 따라 하기만 하면 되는 단계별 방법인가?</li>\n        <li>이 후킹은 검증됐나? 그녀 같은 사람들이 최근 반응한 영상의 링크, 올린 날짜, 조회수를 적습니다. 조회수가 안 보이면 좋아요 수에 10을 곱해 어림합니다. 우리 크리에이터와 조건이 비슷한 크리에이터의 영상이면 더 좋습니다.</li>\n        <li>기존 영상과 무엇이 다른가? 그녀가 이 후킹이나 포맷에 질리지 않았나? 후킹만 바꾸고 내용이 같으면 빨리 식습니다.</li>\n        <li>두 번째, 세 번째 문장도 첫 문장만큼 긴장감이 있나? 나간다면 어느 문장에서인가?</li>\n      </ul>\n      <textarea class=\"form-control\" id=\"hypo-q2\" rows=\"3\" data-field=\"2 멈춤·시청\" placeholder=\"첫 3초 속마음 / 의심과 답 / 가치 / 검증 링크·날짜·조회수 / 다른 점\"></textarea>\n    </div>\n\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-q3\">3. 어떻게, 왜 반응하나? 저장과 댓글 중 무엇이 가장 많이 나올 것이고 왜인가? 그 반응은 Glow가 풀어주는 욕구에서 나오나, 웃음이나 논쟁 같은 다른 데서 나오나?</label>\n      <ul class=\"text-small\">\n        <li>다 보고 나서 그녀는 무엇을 하나? 저장하나, 댓글을 다나, 프로필을 누르나, 그냥 넘기나?</li>\n        <li>그녀가 달 댓글을 그녀의 말로 한 줄 써봅니다. (\"나 내일부터 이거 한다\", \"무슨 앱이야?\")</li>\n        <li>그녀는 무엇을 더 궁금해하나? (\"근데 내 몸엔 얼마나 먹어야 돼?\") 이 궁금증이 5번에서 앱이 채워줄 부분이 됩니다.</li>\n      </ul>\n      <textarea class=\"form-control\" id=\"hypo-q3\" rows=\"3\" data-field=\"3 반응\" placeholder=\"가장 많을 반응과 이유 / 그녀의 댓글 / 남은 궁금증\"></textarea>\n    </div>\n\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-q4\">4. 왜 퍼뜨리나? 이 영상을 누구에게, 어떤 말을 붙여서 보낼까?</label>\n      <ul class=\"text-small\">\n        <li>지금: 그녀는 누구를 태그하거나 누구에게 DM으로 보내나? 뭐라고 붙이나? (\"우리 이거 같이 하자\", \"너 이거 봐야 돼\")</li>\n        <li>일주일 뒤: 앱을 써본 그녀는 친구에게 Glow에 대해 뭐라고 말하나? \"진짜 내 식단 짜주네\"인가, \"영상이랑 다르네\"인가? 앞의 말이 나와야 다음 입소문이 생기고, 뒤의 말이 나오면 이미 산 사람도 떠납니다.</li>\n      </ul>\n      <textarea class=\"form-control\" id=\"hypo-q4\" rows=\"3\" data-field=\"4 퍼뜨림\" placeholder=\"지금 보낼 때 붙이는 말 / 일주일 뒤 친구에게 하는 말\"></textarea>\n    </div>\n\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-q5\">5. 왜 앱이 필요한가? 영상을 다 보고도 채워지지 않는 부분은 무엇인가? 무료 영상을 따라 하거나 다른 앱을 쓰는 대신 왜 Glow인가?</label>\n      <ul class=\"text-small\">\n        <li>3번에서 그녀가 궁금해한 것을 앱이 실제로 채워주나?</li>\n        <li>영상과 앱을 잇는 대본 한 줄은 무엇인가? (\"디테일은 영상에서 생략했어. 너한테 맞는 플랜은 앱에서 받아.\")</li>\n        <li>그녀가 Glow 대신 할 수 있는 것(무료 영상 따라 하기, 다른 앱, ChatGPT, 아무것도 안 하기) 중에서 왜 Glow인가?</li>\n        <li>이 이야기를 왜 Glow만 할 수 있나? 핵심 문장에서 Glow를 다른 앱 이름으로 바꿔도 말이 되면, 아직 Glow만의 이야기가 아닙니다.</li>\n      </ul>\n      <textarea class=\"form-control\" id=\"hypo-q5\" rows=\"3\" data-field=\"5 앱 필요\" placeholder=\"채워지지 않는 부분 / 잇는 한 줄 / 왜 Glow인가\"></textarea>\n    </div>\n\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-q6\">6. 왜 돈을 내나? 결제 직전에 망설이게 하는 것은 무엇이고, 영상과 앱 중 어디서 없애나? 영상이 약속한 것을 앱 첫 화면, 온보딩, 페이월에서 바로 보게 되나?</label>\n      <ul class=\"text-small\">\n        <li>이 영상이 그녀에게 하는 약속은 한 문장으로 무엇인가? 앱은 첫 화면부터 첫 주까지 그 약속을 지킬 수 있나? 지킬 수 없으면 약속을 줄입니다. 비현실적인 결과를 확정된 사실처럼 약속하지 않습니다. (Glow 규칙)</li>\n        <li>다 본 그녀가 앱까지 오는 길은 몇 단계인가? 앱 이름을 기억하고 바로 검색할 수 있나? 예전에 \"댓글 달면 앱 알려줄게\"로 안내했을 때는 영상이 3M 터져도 다운로드가 적었습니다. 영상 끝에 앱스토어 화면을 2초 보여주자 사람들이 직접 검색해서 들어왔습니다.</li>\n        <li>결제 직전에 그녀는 속으로 뭐라고 하나? (\"또 돈만 쓰고 안 되면 어떡해\", \"AI가 나에 대해 뭘 알아\")</li>\n      </ul>\n      <textarea class=\"form-control\" id=\"hypo-q6\" rows=\"3\" data-field=\"6 결제\" placeholder=\"약속 한 문장 / 앱까지 오는 길 / 결제 직전 속마음\"></textarea>\n    </div>\n\n    <div class=\"hypo-q\">\n      <span class=\"form-label\" id=\"hypo-weak-label\">7. 가장 먼저 끊길 것 같은 고리는 어디인가요?</span>\n      <div class=\"viz-row\" role=\"group\" aria-labelledby=\"hypo-weak-label\" data-choice=\"7 약한 고리\">\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"1 누구\" aria-pressed=\"false\">1 누구</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"2 멈춤·시청\" aria-pressed=\"false\">2 멈춤·시청</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"3 반응\" aria-pressed=\"false\">3 반응</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"4 퍼뜨림\" aria-pressed=\"false\">4 퍼뜨림</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"5 앱 필요\" aria-pressed=\"false\">5 앱 필요</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"6 결제\" aria-pressed=\"false\">6 결제</button>\n      </div>\n      <textarea class=\"form-control\" rows=\"2\" data-field=\"7 이유\" aria-label=\"왜 거기가 약한가요?\" placeholder=\"왜 거기가 약한가요?\"></textarea>\n    </div>\n\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-new-pred\">8. 무엇을 예측하고, 얼마나 확신하나요?</label>\n      <textarea class=\"form-control\" id=\"hypo-new-pred\" rows=\"2\" data-field=\"8 예측\" placeholder=\"24시간 뷰가 계정 기준선의 몇 배 / 가장 많을 반응 / 구매 의도 댓글이 나올지\"></textarea>\n      <div class=\"viz-row\" role=\"group\" aria-label=\"확신도\" data-choice=\"8 확신도\">\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"100%\" aria-pressed=\"false\">100%</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"70~80%\" aria-pressed=\"false\">70~80%</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"why not\" aria-pressed=\"false\">why not</button>\n      </div>\n      <textarea class=\"form-control\" rows=\"2\" data-field=\"8 확신 근거\" aria-label=\"그 확신의 근거는?\" placeholder=\"그 확신의 근거는?\"></textarea>\n    </div>\n  </div>\n\n  <div id=\"hypo-panel-var\" role=\"tabpanel\" aria-labelledby=\"hypo-tab-var\" hidden>\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-var-creator\">어느 크리에이터, 어느 계정에 올리나요?</label>\n      <textarea class=\"form-control\" id=\"hypo-var-creator\" rows=\"1\" data-field=\"크리에이터·계정\" placeholder=\"크리에이터 / 계정\"></textarea>\n    </div>\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-var-link\">벌써 올렸다면 영상 링크를 붙여 주세요.</label>\n      <textarea class=\"form-control\" id=\"hypo-var-link\" rows=\"1\" data-field=\"영상 링크\" placeholder=\"https://www.tiktok.com/@.../video/...\"></textarea>\n    </div>\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-var-script\">대본이나 기획 메모를 붙여 주세요.</label>\n      <textarea class=\"form-control\" id=\"hypo-var-script\" rows=\"4\" data-field=\"대본\" placeholder=\"대본 전문 또는 기획 메모\"></textarea>\n    </div>\n\n    <div class=\"hypo-q\">\n      <span class=\"form-label\" id=\"hypo-orig-label\">1. 어느 영상의 베리에이션인가요?</span>\n      <div class=\"viz-grid\" role=\"group\" aria-labelledby=\"hypo-orig-label\" data-choice=\"원본 가설 ID\" id=\"hypo-cards\">\n        <button type=\"button\" class=\"btn hypo-card\" data-value=\"__other__\" data-other-label=\"직접 적음\" aria-pressed=\"false\"><span class=\"hypo-card-title\">목록에 없음</span><span class=\"text-small hypo-card-topic\">링크, 제목, 주제 무엇이든</span></button>\n      </div>\n      <input type=\"text\" class=\"form-control\" data-other aria-label=\"원본 영상의 링크 또는 제목·주제\" placeholder=\"링크 또는 제목·주제 (예: 지난주 생리 주기 다이어트 영상)\" hidden>\n    </div>\n\n    <div class=\"hypo-q\">\n      <span class=\"form-label\" id=\"hypo-var-label\">2. 원본에서 무엇 하나를 바꿨나요?</span>\n      <div class=\"viz-row\" role=\"group\" aria-labelledby=\"hypo-var-label\" data-choice=\"바꾼 변수\">\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"후킹\" aria-pressed=\"false\">후킹</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"내용\" aria-pressed=\"false\">내용</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"크리에이터\" aria-pressed=\"false\">크리에이터</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"편집\" aria-pressed=\"false\">편집</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"CTA\" aria-pressed=\"false\">CTA</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"__other__\" data-other-label=\"기타\" aria-pressed=\"false\">기타</button>\n      </div>\n      <input type=\"text\" class=\"form-control\" data-other aria-label=\"무엇을 바꿨나요?\" placeholder=\"무엇을 바꿨나요?\" hidden>\n      <textarea class=\"form-control\" rows=\"3\" data-field=\"바꾼 내용\" aria-label=\"어떻게 바꿨나요?\" placeholder=\"어떻게 바꿨나요? 바뀐 대본이나 장면도 붙여 주세요\"></textarea>\n    </div>\n\n    <div class=\"hypo-q\">\n      <label class=\"form-label\" for=\"hypo-var-pred\">3. 그 변화로 어떤 숫자가 어떻게 달라질까요?</label>\n      <textarea class=\"form-control\" id=\"hypo-var-pred\" rows=\"2\" data-field=\"8 예측\" placeholder=\"원본 대비 24시간 뷰, 저장, 댓글, 구매 의도 댓글이 어떻게 달라질지\"></textarea>\n    </div>\n\n    <div class=\"hypo-q\">\n      <span class=\"form-label\" id=\"hypo-var-conf-label\">4. 얼마나 확신하나요?</span>\n      <div class=\"viz-row\" role=\"group\" aria-labelledby=\"hypo-var-conf-label\" data-choice=\"8 확신도\">\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"100%\" aria-pressed=\"false\">100%</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"70~80%\" aria-pressed=\"false\">70~80%</button>\n        <button type=\"button\" class=\"btn btn-sm\" data-value=\"why not\" aria-pressed=\"false\">why not</button>\n      </div>\n      <textarea class=\"form-control\" rows=\"2\" data-field=\"8 확신 근거\" aria-label=\"그 확신의 근거는?\" placeholder=\"그 확신의 근거는?\"></textarea>\n    </div>\n  </div>\n\n  <div class=\"viz-row hypo-actions\">\n    <button type=\"button\" class=\"btn btn-primary\" id=\"hypo-submit\">채팅으로 보내기</button>\n    <button type=\"button\" class=\"btn btn-ghost\" id=\"hypo-copy\">복사용 답변 보기</button>\n    <span class=\"text-small\" id=\"hypo-status\" role=\"status\"></span>\n  </div>\n  <div class=\"hypo-q\" id=\"hypo-fallback\" hidden>\n    <label class=\"form-label\" for=\"hypo-fallback-text\">직접 보내려면 아래 내용을 복사해 채팅에 붙여 주세요.</label>\n    <textarea class=\"form-control\" id=\"hypo-fallback-text\" rows=\"8\" readonly></textarea>\n  </div>\n</div>");
})();
(() => {
  const root = document.getElementById("hypo-form-root");
  const DATA = window.HYPO_DATA || { offline: true };
  const OTHER = "__other__";
  const MARK = (field) => `【${field}】`;
  const tabs = { "새 가설": root.querySelector("#hypo-tab-new"), "베리에이션": root.querySelector("#hypo-tab-var") };
  const panels = { "새 가설": root.querySelector("#hypo-panel-new"), "베리에이션": root.querySelector("#hypo-panel-var") };
  const status = root.querySelector("#hypo-status");
  const prefill = DATA.prefill || null;
  let mode = "새 가설";
  const submit = root.querySelector("#hypo-submit");
  const fallback = root.querySelector("#hypo-fallback");
  let editing = false;

  function setMode(next) {
    if (!panels[next]) return;
    mode = next;
    for (const [key, tab] of Object.entries(tabs)) {
      const on = key === next;
      tab.classList.toggle("active", on);
      tab.setAttribute("aria-selected", String(on));
      panels[key].hidden = !on;
    }
  }
  for (const [key, tab] of Object.entries(tabs)) tab.addEventListener("click", () => {
    setMode(key);
    save();
  });

  // Recent-hypothesis cards for the variation's original.
  const cardBox = root.querySelector("#hypo-cards");
  const otherCard = cardBox.querySelector(`[data-value="${OTHER}"]`);
  for (const card of DATA.cards || []) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn hypo-card";
    button.dataset.value = card.id;
    button.setAttribute("aria-pressed", "false");
    const title = document.createElement("span");
    title.className = "hypo-card-title";
    title.textContent = card.label;
    const topic = document.createElement("span");
    topic.className = "text-small hypo-card-topic";
    topic.textContent = card.topic || "";
    button.append(title, topic);
    cardBox.insertBefore(button, otherCard);
  }

  const otherInput = (group) => group.closest(".hypo-q").querySelector("input[data-other]");
  if (DATA.offline) {
    cardBox.hidden = true;
    otherInput(cardBox).hidden = false;
    root.querySelector("#hypo-edit-note").textContent = "답은 이 채팅으로만 보내며 공유 시트에 저장되지 않습니다.";
    root.querySelector("#hypo-edit-note").hidden = false;
  }
  function syncOther(group) {
    const input = otherInput(group);
    if (!input) return;
    const picked = group.querySelector('button[aria-pressed="true"]');
    input.hidden = !(picked && picked.dataset.value === OTHER);
  }
  function pick(group, value) {
    let match = null;
    for (const button of group.querySelectorAll("button[data-value]")) {
      const on = value != null && button.dataset.value === value;
      button.setAttribute("aria-pressed", String(on));
      if (on) match = button;
    }
    syncOther(group);
    return match;
  }
  for (const group of root.querySelectorAll("[data-choice]")) {
    group.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-value]");
      if (!button || !group.contains(button)) return;
      const wasOn = button.getAttribute("aria-pressed") === "true";
      pick(group, wasOn ? null : button.dataset.value);
      if (!wasOn && button.dataset.value === OTHER) otherInput(group)?.focus();
      save();
    });
  }

  // Read the active panel's answers as [sheet header, value] pairs, in screen order.
  function answers(panel) {
    const out = [];
    for (const el of panel.querySelectorAll("textarea[data-field], [data-choice]")) {
      if (el.matches("textarea")) {
        const value = el.value.trim();
        out.push([el.dataset.field, value]);
        continue;
      }
      if (DATA.offline && el === cardBox) {
        const original = otherInput(el).value.trim();
        out.push([el.dataset.choice, original ? `직접 적음: ${original}` : ""]);
        continue;
      }
      const picked = el.querySelector('button[aria-pressed="true"]');
      let value = picked ? picked.dataset.value : "";
      if (value === OTHER) {
        const typed = (otherInput(el)?.value || "").trim();
        value = typed ? `${picked.dataset.otherLabel}: ${typed}` : picked.dataset.otherLabel;
      }
      out.push([el.dataset.choice, value]);
    }
    return out;
  }

  function apply(panel, fields) {
    for (const el of panel.querySelectorAll("textarea[data-field]")) {
      if (fields[el.dataset.field] != null) el.value = fields[el.dataset.field];
    }
    for (const group of panel.querySelectorAll("[data-choice]")) {
      const value = fields[group.dataset.choice];
      if (value == null) continue;
      if (DATA.offline && group === cardBox) {
        otherInput(group).value = value.replace(/^직접 적음: /, "");
        continue;
      }
      if (!value) {
        pick(group, null);
        continue;
      }
      if (!pick(group, value)) {
        const other = group.querySelector(`[data-value="${OTHER}"]`);
        if (other) {
          pick(group, OTHER);
          const label = other.dataset.otherLabel;
          otherInput(group).value = value === label ? ""
            : value.startsWith(label + ": ") ? value.slice(label.length + 2) : value;
        }
      }
    }
  }

  function buildPrompt() {
    const pairs = answers(panels[mode]);
    let head;
    let chosen;
    if (prefill) {
      const before = prefill.fields || {};
      chosen = pairs.filter(([field, value]) => value !== (before[field] || "").trim())
        .map(([field, value]) => [field, value || "(비움)"]);
      head = `[hypo 폼 답] 수정 ${prefill.id}`;
    } else {
      chosen = pairs.filter(([, value]) => value);
      head = DATA.offline
        ? `[hypo 채팅 전용] ${mode} (Google 조회·저장 없이 이 채팅에서만 정리해 주세요.)`
        : `[hypo 폼 답] ${mode}`;
    }
    if (!chosen.length) return "";
    const line = String.fromCharCode(10);
    return [head, ...chosen.map(([field, value]) => MARK(field) + line + value)].join(line + line);
  }

  function snapshot() {
    const drafts = {};
    for (const [key, panel] of Object.entries(panels)) drafts[key] = Object.fromEntries(answers(panel));
    return { v: 2, mode, drafts, editId: prefill?.id || null };
  }
  function save() {
    editing = true;
    status.textContent = "";
    fallback.hidden = true;
    try {
      const state = snapshot();
      if (new TextEncoder().encode(JSON.stringify(state)).length > 15000) return;
      const pending = window.openai?.setWidgetState?.({ modelContent: null, privateContent: state });
      pending?.catch?.(() => {});
    } catch (error) {}
  }
  root.addEventListener("input", (event) => {
    if (event.target.matches("textarea[data-field], input[data-other]")) save();
  });

  async function shareAnswers(sendToChat) {
    const prompt = buildPrompt();
    if (!prompt) {
      status.textContent = prefill ? "바뀐 칸이 없습니다." : "채운 칸이 없습니다.";
      return;
    }
    if (sendToChat && typeof window.openai?.sendFollowUpMessage === "function") {
      submit.disabled = true;
      status.textContent = "확인 창이 뜨면 보내기를 눌러 주세요.";
      try {
        await window.openai.sendFollowUpMessage({ prompt, title: prefill ? "고친 내용을 채팅으로 보낼까요?" : "가설 답을 채팅으로 보낼까요?" });
        return;
      } catch {
        // Keep the draft available for manual submission.
      } finally {
        submit.disabled = false;
      }
    } else if (sendToChat && typeof window.sendPrompt === "function") {
      // Claude: the answer goes into the message box; the member presses send.
      window.sendPrompt(prompt);
      status.textContent = "메시지 창에 넣었습니다. 보내기를 눌러 주세요.";
      return;
    }
    fallback.hidden = false;
    const text = root.querySelector("#hypo-fallback-text");
    text.value = prompt;
    text.select();
    status.textContent = "";
  }
  submit.addEventListener("click", () => shareAnswers(true));
  root.querySelector("#hypo-copy").addEventListener("click", () => shareAnswers(false));

  setMode(DATA.mode || "새 가설");
  if (prefill) {
    setMode(prefill.mode === "베리에이션" ? "베리에이션" : "새 가설");
    for (const [key, tab] of Object.entries(tabs)) if (key !== mode) tab.disabled = true;
    const note = root.querySelector("#hypo-edit-note");
    note.textContent = `${prefill.id}을 고칩니다. 바꾼 칸만 보내집니다.`;
    note.hidden = false;
    apply(panels[mode], prefill.fields || {});
  }
  function restore(saved) {
    if (editing || saved?.v !== 2 || saved.editId !== (prefill?.id || null) || !saved.drafts) return;
    if (!prefill) setMode(saved.mode);
    for (const [key, panel] of Object.entries(panels)) apply(panel, saved.drafts[key] || {});
  }
  restore(window.openai?.widgetState?.privateContent);
  window.addEventListener("openai:set_globals", event => restore(event.detail?.globals?.widgetState?.privateContent));
})();
