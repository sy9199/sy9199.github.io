import { Lesson } from '../shared/Lesson'
import { formSection } from './formSection'

export function SelectGuide() {
  return (
    <Lesson title="Select" folder="components/examples/Select"
      description="담당 팀을 고르는 화면에서 단일 값, 배열, 화면에 표시할 이름을 구분합니다."
      extension={{
        name: 'CodeSelect',
        styling: 'form-field 안에서는 antd.css가 Select의 폭을 채웁니다. Select의 optionSelectedBg와 optionSelectedColor로 선택 항목을 강조하고 classNames.popup.root에 CSS Module을 연결합니다. styles.suffix는 화살표에만 적용합니다.',
        contract: '단순한 필드 이름 변경에는 fieldNames를 사용합니다. CodeSelect는 그룹 필터, 사용 여부와 코드 표시 규칙을 함께 적용합니다. SelectProps<string | undefined>에서 options, children, fieldNames, mode, labelInValue를 제외한 단일 선택용입니다. onChange와 onClear는 그대로 사용할 수 있습니다.',
        practice: '팀을 선택하고 직무 코드로 전환하세요. 부모가 목록을 바꾸면서 이전 선택을 지웁니다. 이름과 코드로 검색하거나 지우기 버튼을 사용하세요.',
        rows: [
          { name: 'codes', type: 'readonly CodeItem[]', description: 'group, code, name, active를 가진 공통 코드 목록입니다. 같은 그룹 안에서 코드는 고유해야 합니다.' },
          { name: 'group', type: 'string', description: '표시할 그룹입니다. 활성 코드만 옵션으로 변환합니다.' },
          { name: 'onCodeChange', type: '(item: CodeItem | undefined) => void', description: '선택한 원본 레코드를 전달합니다. 지우면 undefined가 됩니다.' },
        ],
      }}
      sections={[
        {
          id: 'basics', label: '선택과 초기화',
          body: <p>options에는 고유한 value와 화면에 보일 label을 넣습니다. defaultValue는 처음 마운트할 때만 읽는 비제어 방식입니다.</p>,
          demos: [
            ['Basic', '기본 Select', '목록을 열고 담당 팀을 고르세요.'],
            ['Single', '단일 선택', 'mode를 생략하면 한 팀만 선택합니다. 개발팀이 초기값입니다.'],
            ['Multiple', '다중 선택', 'multiple은 배열로 받습니다. tags는 목록에 없는 새 값도 허용합니다.'],
            ['Search', '검색과 필터링', 'showSearch 안의 optionFilterProp을 label로 지정하면 한국어 팀 이름을 검색할 수 있습니다.'],
            ['Placeholder', '안내 문구', '값이 없을 때 보입니다. 빈 문자열도 옵션 값이 될 수 있어 미선택과 구별합니다.'],
            ['Clear', '선택값 지우기', 'allowClear로 지우면 단일 선택은 undefined, 다중 선택은 빈 배열이 됩니다.'],
          ],
        },
        {
          id: 'options', label: '옵션과 상태',
          body: <p>권한이 없으면 disabled를 사용하세요. 공식 readOnly 속성은 없으므로 복사가 필요한 조회 화면에서는 선택된 이름을 텍스트로 제공합니다.</p>,
          demos: [
            ['Disabled', '전체 비활성화', '마감 후 변경을 막습니다.'],
            ['DisabledOption', '개별 옵션 비활성화', '마감한 운영팀만 제외합니다.'],
            ['Groups', '옵션 그룹', '상위 항목의 options로 하위 팀을 묶습니다.'],
            ['Dynamic', '동적 데이터', '스위치로 범위를 변경합니다. key를 바꿔 이전 범위의 선택도 지웁니다.'],
            ['Render', '커스텀 옵션 렌더링', 'optionRender로 목록에만 코드를 덧붙입니다.'],
            ['Limit', '선택 개수 제한', 'maxCount는 실제 선택을 제한합니다. maxTagCount는 표시할 태그 수만 바꿉니다.'],
            ['Loading', '불러오는 중', 'loading은 진행 표시입니다. 변경도 막으려면 disabled를 함께 사용합니다.'],
            ['Empty', '데이터 없음', '목록을 열면 notFoundContent가 표시됩니다.'],
          ],
        },
        {
          id: 'value', label: '부모 제어와 타입',
          body: <p>제어 방식에서는 부모가 value를 저장하고 onChange에서 갱신합니다. labelInValue를 켜면 값의 형태가 바뀌므로 초기값과 폼 스키마도 함께 바꿉니다.</p>,
          demos: [
            ['LabelValue', 'label과 value 분리', '서버에 보낼 팀 코드를 저장하고 현재 목록에서 이름을 찾습니다.'],
            ['LabelInValue', 'labelInValue', '표시 이름까지 필요한 경우 객체로 받습니다. label이 ReactNode일 수 있어 그대로 전송하지 않습니다.'],
            ['Controlled', '부모가 선택값 제어', '지우기와 기본 팀 복원을 비교하세요. 미선택도 타입에 포함합니다.'],
            ['Typed', '옵션과 이벤트 타입', 'typeof options와 [number]로 배열 원소 타입을 얻고 SelectProps의 콜백을 재사용합니다.'],
          ],
        },
        {
          id: 'style', label: '팝업과 접근성',
          body: <p>Tab으로 진입하고 방향키로 탐색한 뒤 Enter로 선택하거나 Esc로 닫습니다. 터치 화면에서는 팝업이 키보드나 스크롤 영역에 가려지는지 확인하세요. 가상 목록을 끄면 전체 옵션을 DOM에 노출할 수 있지만 긴 목록의 비용이 늘어납니다.</p>,
          demos: [
            ['Popup', '드롭다운 위치와 스타일', 'placement의 선호 위치는 화면 여백에 따라 바뀔 수 있습니다. 팝업은 styles.popup.root로 한정합니다.'],
            ['Long', '긴 옵션 텍스트', '목록을 열어 전체 제목을 확인하세요. 가변 행 높이에 맞춰 가상 스크롤을 끕니다.'],
          ],
        },
        formSection('단일 선택은 코드 하나를, 다중 선택은 배열을 검사합니다.'),
      ]}
      rows={[
        { name: 'options', type: 'SelectProps<string>["options"]', description: '선택 목록과 그룹' },
        { name: 'value / defaultValue', type: 'T', description: '현재 값 또는 최초 값' },
        { name: 'mode', type: 'multiple | tags', defaultValue: '단일', description: '선택 방식' },
        { name: 'showSearch', type: 'boolean | SearchConfig', defaultValue: '단일 false, 다중 true', description: '검색과 필터 기준' },
        { name: 'labelInValue', type: 'boolean', defaultValue: 'false', description: '이름과 값 묶기' },
        { name: 'disabled / allowClear', type: 'boolean', defaultValue: 'false', description: '잠금 / 지우기 허용' },
        { name: 'status', type: 'error | warning', description: '검사 결과 표시' },
        { name: 'onChange', type: '(value: T, option?) => void', description: '선택값 변경' },
        { name: 'onOpenChange', type: '(open: boolean) => void', description: '목록 열림 상태 변경' },
        { name: 'onClear', type: '() => void', description: '지우기 실행' },
      ]}
      tip="6.7.3에서는 Select.Option, dropdownRender, 최상위 filterOption이 deprecated입니다. options, popupRender, showSearch.filterOption을 사용하세요."
      links={[['Select', 'https://ant.design/components/select/'], ['Form', 'https://ant.design/components/form/']]}
    />
  )
}
