import { Lesson } from '../shared/Lesson'
import { formSection } from './formSection'

export function TextareaGuide() {
  return (
    <Lesson title="Textarea" folder="components/examples/Textarea"
      description="장문의 인수인계 메모를 작성하고 줄바꿈과 공백을 보존합니다."
      extension={{
        name: 'LimitedTextarea',
        styling: 'Input.TextArea는 Input의 토큰을 사용합니다. inputFontSize와 activeBorderColor를 지정하고 공통 라벨 아래 classNames.textarea로 줄 간격을, styles.textarea로 크기 조절 방향을 설정합니다.',
        contract: 'GetProps<typeof Input.TextArea>에서 count, showCount, maxLength를 제외합니다. 내장 count의 strategy와 exceedFormatter가 같은 기준을 써서 결합 이모지도 한 글자로 셉니다. Intl.Segmenter가 없는 환경에서는 코드 포인트 단위로 셉니다. value, onChange와 allowClear는 원본을 따릅니다.',
        practice: '👍🏻를 붙여 넣고 남은 길이를 비교하세요. 입력은 20자에서 잘립니다. 부모가 불러온 기존 값과 제출값은 같은 기준으로 별도 검증하세요.',
        rows: [
          { name: 'limit', type: 'number', defaultValue: '200', description: '허용할 글자 수입니다. 양의 정수를 전달합니다.' },
          { name: 'description', type: 'string', description: '안내 문구 ID를 기존 aria-describedby에 추가합니다.' },
        ],
      }}
      sections={[
        {
          id: 'usage', label: '기본 사용과 상태',
          body: <p>기본 행 수는 rows로 지정합니다. autoSize와 수동 resize는 크기가 충돌할 수 있어 한 가지 방식만 적용하세요.</p>,
          demos: [
            ['Basic', '기본 메모', 'defaultValue가 비제어 입력의 처음 내용을 정합니다. Enter는 줄바꿈입니다.'],
            ['Auto', '자동 높이와 최대 길이', '첫 필드는 계속 늘어나고 두 번째 필드는 2~5행 사이에서 늘어납니다. maxLength로 입력을 제한하고 showCount로 길이를 표시합니다.'],
            ['States', '읽기 전용, 비활성화, 크기 고정', 'readOnly는 복사할 수 있습니다. disabled는 포커스에서 제외됩니다. styles.textarea로 실제 입력 요소의 resize를 조절합니다.'],
            ['Controlled', '인수인계 메모 저장', '부모가 문자열을 보관합니다. 조합 중에는 Enter 저장을 보류하고 저장 시에만 trim합니다. 중간 줄바꿈은 pre-wrap으로 보존합니다.'],
          ],
        },
        {
          id: 'types', label: '타입과 접근성',
          body: <><p>GetProps&lt;typeof Input.TextArea&gt;로 원본 속성 타입을 가져옵니다. onChange의 대상은 HTMLTextAreaElement입니다. 외부에서 value를 넣을 때는 maxLength를 넘는 기존 데이터도 직접 검증하세요.</p><p>Tab은 다음 항목으로 이동합니다. 저장 단축키를 쓸 수 없는 모바일에서는 버튼을 제공합니다. Safari 등에서 가상 키보드와 자동 높이 변경이 겹칠 때 스크롤과 커서 위치를 확인하세요.</p></>,
        },
        formSection('여러 줄의 공백만 있는 변경 사유도 거부합니다.'),
      ]}
      rows={[
        { name: 'rows', type: 'number', description: '처음 표시할 행 수' },
        { name: 'autoSize', type: 'boolean | { minRows?, maxRows? }', defaultValue: 'false', description: '내용에 맞춘 높이' },
        { name: 'value / defaultValue', type: 'string', description: '현재 내용 / 초기 내용' },
        { name: 'showCount', type: 'boolean | 설정 객체', defaultValue: '꺼짐', description: '글자 수 표시' },
        { name: 'maxLength', type: 'number', description: '최대 입력 길이' },
        { name: 'disabled / readOnly', type: 'boolean', defaultValue: 'false', description: '포커스 차단 / 편집 차단' },
        { name: 'onChange', type: 'ChangeEvent<HTMLTextAreaElement>', description: '변경 이벤트 인자' },
        { name: 'onPressEnter', type: 'KeyboardEvent<HTMLTextAreaElement>', description: 'Enter 이벤트 인자' },
      ]}
      tip="브라우저의 줄바꿈과 저장 포맷이 다르면 저장 경계에서 CRLF와 LF를 정규화하세요. 매 입력마다 줄바꿈을 제거하면 문단이 사라집니다."
      links={[['Ant Design Textarea', 'https://ant.design/components/input/'], ['Controller', 'https://react-hook-form.com/docs/usecontroller/controller']]}
    />
  )
}
