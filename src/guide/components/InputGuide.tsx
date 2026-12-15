import { Lesson } from '../shared/Lesson'
import { formSection } from './formSection'

export function InputGuide() {
  return (
    <Lesson title="Input" folder="components/examples/Input"
      description="작업 이름, 식별 코드, 수량처럼 성격이 다른 값을 입력받고 화면 문자열과 저장값을 구분합니다."
      extension={{
        name: 'FormattedInput · WonInput',
        styling: 'Input의 activeBorderColor와 paddingBlock을 바꿉니다. field-label은 공통 라벨이고 classNames.input은 품목 코드의 자간, styles.prefix는 접두어의 색상과 굵기를 지정합니다.',
        contract: 'FormattedInput은 InputProps에서 값과 입력 형식을 좁힙니다. 원본 onChange는 편집 이벤트이고 onValueChange는 조합이 끝난 숫자 문자열을 전달합니다. WonInput은 InputNumberProps<string>에서 금액 표현 규칙을 고정합니다. onChange는 문자열 또는 null입니다.',
        practice: '전화번호에서 포커스를 옮겨 하이픈을 확인하세요. 사번에 00A12를 붙여 넣거나 금액에 1250000을 입력한 뒤 부모 값과 비교하세요.',
        rows: [
          { name: 'format', type: "'phone' | 'digits'", description: '010 휴대전화는 최대 11자리로 제한하고 편집이 끝나면 3-4-4로 표시합니다. 숫자 코드는 앞자리 0을 보존합니다.' },
          { name: 'value', type: 'string', description: '부모가 관리하는 숫자 문자열입니다. defaultValue와 함께 쓰지 않습니다.' },
          { name: 'onValueChange', type: '(digits: string) => void', description: '숫자 원문이 달라질 때만 실행합니다. onChange는 원본 이벤트를 그대로 받습니다.' },
          { name: 'remainingBudget', type: 'string', description: 'WonInput의 원 단위 상한입니다. min, max, precision, stringMode와 쉼표 변환은 내부에서 지정합니다.' },
        ],
      }}
      sections={[
        {
          id: 'basics', label: '기본 입력',
          body: <p>defaultValue는 첫 렌더링의 값만 정합니다. 외부에서 수정하거나 되돌려야 한다면 부모가 문자열 value와 onChange를 함께 전달합니다. 제어 중에는 빈 값도 빈 문자열로 유지하세요.</p>,
          demos: [
            ['Basic', '기본 텍스트', '비제어 입력입니다. 입력한 값은 필드 내부에 남습니다.'],
            ['Numbers', 'Input과 InputNumber', 'type="number"도 event.target.value는 문자열입니다. 수량 계산은 InputNumber의 숫자 또는 null을 받으세요. stringMode에서는 정밀도를 위해 문자열로 받습니다.'],
            ['Password', '비밀번호', '표시 전환 아이콘을 사용해 보세요. 실제 비밀번호를 입력하지 마세요.'],
            ['Search', '검색', 'Enter 또는 검색 버튼으로 onSearch에 문자열을 전달합니다.'],
            ['Count', '최대 길이와 글자 수', 'maxLength는 UTF-16 단위로 제한합니다. 이모지와 화면상 글자 수가 다를 수 있습니다. showCount는 표시만 합니다.'],
            ['Decorate', 'Prefix와 Suffix', '앞뒤 장식은 값에 포함되지 않습니다. variant와 styles.prefix로 이 필드에만 스타일을 적용합니다.'],
            ['Controlled', '부모 제어와 오류 상태', '지우면 공백 검사를 실행합니다. status는 색상만 바꾸므로 메시지와 aria-invalid를 함께 제공합니다.'],
            ['Disabled', 'Disabled', '포커스와 기본 폼 전송에서 제외됩니다.'],
            ['ReadOnly', 'ReadOnly', '포커스, 복사 및 기본 폼 전송이 가능합니다.'],
          ],
        },
        {
          id: 'html', label: 'HTML 속성과 검증',
          body: <><p>기본 input 속성을 JSX 이름으로 전달할 수 있습니다. size는 Ant Design의 컴포넌트 크기이고 너비는 CSS로 조절합니다.</p>
            <ul>
              <li>type은 입력 의미와 브라우저 검증을 결정합니다. 앞자리 0이 중요한 코드는 text로 보존하세요.</li>
              <li>inputMode는 모바일 자판 힌트입니다. numeric도 붙여넣기와 물리 키보드 입력을 제한하지 않습니다.</li>
              <li>pattern은 지원하는 텍스트 계열에서 전체 값과 비교합니다. 빈 값도 막으려면 required가 필요합니다. number에는 pattern과 maxLength가 적용되지 않습니다.</li>
              <li>name은 FormData의 키입니다. autoComplete에는 email, tel 등 목적에 맞는 토큰을 사용합니다. off도 비밀번호 관리자가 무시할 수 있습니다.</li>
              <li>placeholder는 예시입니다. 별도의 label과 id로 이름을 연결하세요. Tab으로 필드를 이동하고 Enter 제출 전 오류를 확인합니다.</li>
            </ul></>,
          demos: [['Native', 'HTML 기본 유효성 검사', '한 자리, 영문, 네 자리 숫자를 차례로 제출해 보세요. 실제 저장 시 서버에서도 검사가 필요합니다.']],
        },
        {
          id: 'format', label: '화면 안에서 입력값 가공',
          body: <p>한 화면에서만 쓰는 규칙은 onChange나 formatter에 직접 작성할 수 있습니다. 아래 필터는 조합 중 원문을 유지하고 조합이 끝나면 허용 문자만 남깁니다. 붙여넣기도 같은 onChange를 통과합니다. 실제 이름이나 다국어에는 문자 삭제 대신 오류 안내가 적합할 수 있습니다.</p>,
          demos: [
            ['Digits', '숫자만', 'ASCII 0~9 이외 문자를 제거합니다. 기호와 소수점도 제외합니다.'],
            ['English', '영문만', '영문 대소문자만 허용하는 사내 ID 예시입니다.'],
            ['Korean', '한글 입력', 'NFC 정규화 후 현대 한글 음절, 호환 자모와 공백만 남깁니다.'],
            ['Symbols', '특수문자 제한', '완성형 한글, 영문, 숫자와 일반 공백만 받습니다.'],
            ['Whitespace', '공백 처리', '입력 도중에는 공백을 유지하고 포커스를 옮길 때 앞뒤만 정리합니다.'],
            ['Phone', '휴대전화 표시 형식', '국내 010 예시입니다. 포커스를 옮길 때만 하이픈을 넣어 편집 중 커서 이동을 줄입니다.'],
            ['Money', '금액과 천 단위 구분', '입력 중에는 원문을 보여 주고 확정 후 formatter로 구분합니다. 저장할 숫자는 onChange에서 받습니다.'],
          ],
        },
        {
          id: 'events', label: '이벤트와 한글 IME',
          body: <><p>React의 onChange는 편집할 때마다 값을 동기화합니다. onInput에서도 같은 처리를 하면 두 번 반영될 수 있습니다. onFocus와 onBlur는 편집 시작과 종료를 구분합니다.</p>
            <p>onCompositionStart부터 onCompositionEnd까지 변환을 미룹니다. onKeyDown은 관찰에만 쓰고 onPressEnter 한 곳에서 조합 여부와 키 반복을 검사합니다. 폼에서는 제출 경로를 onSubmit 하나로 통일하세요.</p>
            <p>onPaste에서는 clipboardData를 읽을 수 있습니다. 기본 삽입을 허용하면 선택 영역 교체도 브라우저가 처리합니다. 직접 문자열을 치환한다면 선택 시작·끝과 제거한 문자 수를 고려해 selection을 복구하세요.</p></>,
          demos: [['Events', '최근 이벤트 10개', '클릭, 한글 입력, 붙여넣기, Enter 후 Tab을 차례로 시도합니다. 입력 내용은 페이지 안에만 표시됩니다.']],
        },
        {
          id: 'compatibility', label: '브라우저와 모바일',
          body: <><h4>문서 기준</h4><p>MDN에 따르면 number의 부적절한 문자 입력 허용 여부는 브라우저마다 다릅니다. Firefox는 동적으로 바뀐 disabled를 새로고침 후에도 유지할 수 있습니다. IME 확정과 keydown 순서에 따라 isComposing이 먼저 false가 되는 경계 사례도 있습니다.</p>
            <h4>실기기 확인 항목</h4><ul>
              <li>Chrome·Edge에서는 자동완성 설정별로 값 반영과 숫자의 지수 표기를 비교하세요. Firefox에서는 새로고침과 조합 중 키 이벤트도 확인하세요.</li>
              <li>Safari와 iOS Safari에서는 조합 확정 Enter가 검색까지 실행되는지 확인하세요. 필요하면 명시적 버튼으로 제출을 분리합니다.</li>
              <li>iOS에서는 직접 탭한 시점에 포커스를 주고 비동기 처리 뒤 가상 키보드가 자동으로 나타난다고 가정하지 마세요. 작은 글꼴에서 화면 확대, 하단 가림, 스크롤도 점검합니다.</li>
            </ul><p>위 목록은 실기기 확인 계획입니다.</p>
            <h4>직접 확인한 범위</h4>
            <p>Linux용 헤드리스 Chromium 158에서 숫자와 한글 필터, 일반 Enter를 확인했습니다. 자동화로 조합 중 Enter를 보냈을 때 처리 횟수는 0회, 확정 후 다시 누르면 1회였습니다. 실제 OS 한글 입력기, 모바일 자판, Chrome·Edge·Firefox·Safari 제품별 동작은 미검증입니다.</p></>,
        },
        formSection('공백만 입력한 문자열도 거부합니다.'),
      ]}
      rows={[
        { name: 'type', type: 'string', defaultValue: 'text', description: 'HTML 입력 종류' },
        { name: 'value / defaultValue', type: 'string', description: '현재 값 또는 초기 문자열' },
        { name: 'allowClear / showCount', type: 'boolean | 설정 객체', defaultValue: '꺼짐', description: '지우기 / 길이 표시' },
        { name: 'disabled / readOnly', type: 'boolean', defaultValue: 'false', description: '사용 중지 / 읽기 전용' },
        { name: 'maxLength', type: 'number', description: '입력 길이 제한' },
        { name: 'status', type: 'error | warning', description: '검사 상태' },
        { name: 'onChange', type: 'ChangeEvent<HTMLInputElement>', description: '변경 이벤트 인자' },
        { name: 'onInput', type: 'InputProps["onInput"]', description: '입력 이벤트' },
        { name: 'onFocus / onBlur', type: 'FocusEvent<HTMLInputElement>', description: '포커스 이벤트 인자' },
        { name: 'onKeyDown / onPressEnter', type: 'KeyboardEvent<HTMLInputElement>', description: '키보드 이벤트 인자' },
        { name: 'onCompositionStart / onCompositionEnd', type: 'CompositionEvent<HTMLInputElement>', description: '조합 시작 / 끝의 인자' },
        { name: 'onPaste', type: 'ClipboardEvent<HTMLInputElement>', description: '붙여넣기 이벤트 인자' },
      ]}
      tip="prefix, suffix, showCount의 유무를 입력 중 바꾸면 DOM 구조가 달라져 포커스를 잃을 수 있습니다. 장식 자리를 유지하고 내용만 바꾸세요."
      links={[
        ['Input', 'https://ant.design/components/input/'], ['InputNumber', 'https://ant.design/components/input-number/'],
        ['HTML input', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input'],
        ['숫자 입력', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/number'],
        ['inputmode', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode'],
        ['자동완성', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete'],
        ['IME와 keydown', 'https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event'],
      ]}
    />
  )
}
