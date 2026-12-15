import { Lesson } from '../shared/Lesson'
import { formSection } from './formSection'

export function RadioGuide() {
  return (
    <Lesson title="Radio" folder="components/examples/Radio"
      description="서로 배타적인 선택지에서 배송 방식 하나를 고릅니다."
      extension={{
        name: 'DeliveryRadio',
        styling: '공통 라벨을 aria-labelledby로 연결합니다. Radio의 radioSize와 dotSize로 원을 조절하고 classNames.item에 선택 영역의 배경을, styles.itemLabel에 글자 굵기를 적용합니다.',
        contract: 'RadioGroupProps에서 options와 children을 제외합니다. 배송 방식별 마감 여부와 주문 금액을 조합해 disabled와 이유를 만듭니다. 원본 onChange의 RadioChangeEvent와 선택한 레코드를 각각 받을 수 있습니다.',
        practice: '주문 금액을 6만 원으로 바꾸고 특급 배송을 선택하세요. 3만 원으로 돌아가면 부모가 선택 조건을 다시 확인하고 특급 배송을 해제합니다.',
        rows: [
          { name: 'methods', type: 'readonly DeliveryMethod[]', description: '고유 코드, 이름, 최소 주문 금액, 선택적 마감 여부를 가진 목록입니다.' },
          { name: 'orderAmount', type: 'number', description: '현재 주문 금액입니다. 마감되거나 최소 금액에 못 미치는 방식은 선택할 수 없습니다.' },
          { name: 'onMethodChange', type: '(method: DeliveryMethod) => void', description: '선택한 배송 데이터 전체를 부모에 전달합니다.' },
        ],
      }}
      sections={[
        {
          id: 'usage', label: '기본 사용과 상태',
          body: <p>Radio 하나의 체크 상태와 Radio.Group의 선택값을 구분하세요. 그룹은 같은 name으로 묶고 서로 다른 그룹은 이름을 분리합니다.</p>,
          demos: [
            ['Basic', '기본 Radio와 가로 그룹', '단일 항목은 defaultChecked를, 비제어 그룹은 defaultValue를 사용합니다. 마감 항목과 전체 그룹의 disabled를 비교하세요.'],
            ['Buttons', '버튼 형태', 'optionType으로 버튼 모양을 적용하고 선택 항목은 solid로 강조합니다.'],
            ['Controlled', '동적 옵션과 세로 배치', '선택한 배송 코드로 금액을 계산합니다. 부모가 value를 null로 되돌리면 선택이 해제됩니다.'],
          ],
        },
        {
          id: 'types', label: '타입과 접근성',
          body: <><p>RadioChangeEvent의 target.value를 읽습니다. 원본은 값 타입이 넓어 외부 값은 unknown으로 받고 문자열인지 확인한 후 저장합니다. 그룹에는 readOnly와 독립적인 status가 없어 고정값은 텍스트, 오류는 Form.Item 또는 메시지로 표시합니다.</p><p>Tab으로 그룹에 들어가고 방향키로 이동하며 Space로 선택합니다. 이름이 없는 아이콘만 쓰지 마세요. 모바일에서는 긴 선택지를 세로로 배치하고 라벨까지 터치할 수 있게 합니다. 미선택 그룹으로 역방향 진입할 때는 브라우저별 첫 포커스를 확인하세요.</p></>,
        },
        formSection('Radio.Group은 value로 연결합니다. 초기 상태는 어떤 옵션과도 일치하지 않는 값입니다.'),
      ]}
      rows={[
        { name: 'checked / defaultChecked', type: 'boolean', defaultValue: 'false', description: '단일 항목의 상태 / 초깃값' },
        { name: 'value / defaultValue', type: '선택 코드', description: '그룹 선택 / 첫 선택' },
        { name: 'options', type: '배열', description: '개별 label, value, disabled' },
        { name: 'optionType', type: 'default | button', defaultValue: 'default', description: '표현 방식' },
        { name: 'orientation', type: 'horizontal | vertical', defaultValue: 'horizontal', description: '배치 방향' },
        { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '선택 차단' },
        { name: 'onChange', type: '(event: RadioChangeEvent) => void', description: '그룹 값 변경' },
      ]}
      tip="이미 선택된 항목을 다시 눌러 해제하는 동작은 기본 Radio에 없습니다. 미선택이 허용된다면 초기화 버튼이나 해당 없음 옵션을 두세요."
      links={[['Ant Design Radio', 'https://ant.design/components/radio/'], ['Controller', 'https://react-hook-form.com/docs/usecontroller/controller']]}
    />
  )
}
