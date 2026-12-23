// 견본 문항(QD4YRG)의 오답 진단. 교사용 출제 설계서의 내용을 그대로 따른다.
const misread = {
  ㄱ: '모인 물의 부피가 큰 날에 비가 더 많이 왔다고 보았습니다.',
  ㄴ: '두 입구의 넓이가 다른데도 부피를 합쳐 큰 입구의 넓이로 나눴습니다.',
  ㄷ: '우량계를 바꿔도 모이는 물의 양이 같다고 보았습니다.',
};
const wrong = { 1: ['ㄴ'], 2: ['ㄱ'], 3: ['ㄱ', 'ㄴ', 'ㄷ'], 5: ['ㄱ', 'ㄷ'] };
const result = document.querySelector('#result');

function row(term, text) {
  const dt = document.createElement('dt');
  const dd = document.createElement('dd');
  dt.textContent = term;
  dd.textContent = text;
  return [dt, dd];
}

function show(choice) {
  const title = document.createElement('h3');
  const list = document.createElement('dl');
  if (wrong[choice]) {
    title.textContent = '오답입니다. 이렇게 생각했을 수 있습니다';
    for (const key of wrong[choice]) list.append(...row(`보기 ${key}`, misread[key]));
    list.append(...row('지도 방법', '높이 1 cm인 물기둥을 두 입구에 각각 그리게 합니다. 부피가 두 배인 것과 강수량이 두 배인 것을 구분하는지 확인합니다.'));
  } else {
    title.textContent = '정답입니다';
    list.append(
      ...row('보기 ㄱ', '첫날은 360 ÷ 50 = 7.2 cm, 둘째 날은 380 ÷ 100 = 3.8 cm입니다.'),
      ...row('보기 ㄴ', '더하면 11 cm, 곧 110 mm입니다.'),
      ...row('보기 ㄷ', '이틀 모두 A를 썼다면 11 × 50 = 550 cm³가 모입니다.'),
      ...row('수업 질문', '입구가 80 cm²인 우량계 하나만 썼다면 이틀 동안 몇 cm³가 모일까요? 답은 880 cm³입니다.'),
    );
  }
  result.replaceChildren(title, list);
}

document.querySelector('.choices').addEventListener('change', (event) => show(event.target.value));
const checked = document.querySelector('.choices input:checked');
if (checked) show(checked.value);
