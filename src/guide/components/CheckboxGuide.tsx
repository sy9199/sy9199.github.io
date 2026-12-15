import { Lesson } from '../shared/Lesson'
import { formSection } from './formSection'

export function CheckboxGuide() {
  return (
    <Lesson title="Checkbox" folder="components/examples/Checkbox"
      description="알림 채널처럼 독립적으로 켜고 끌 수 있는 값과 다중 선택 배열을 관리합니다."
      extension={{
        name: 'ConsentCheckbox',
        styling: '공통 button-group으로 배치합니다. Checkbox는 전용 토큰이 없어 components.Checkbox에서 colorText와 borderRadiusSM 같은 공용 토큰을 이 컴포넌트에만 재정의합니다. classNames.root는 배경, styles.label은 글자 굵기를 담당합니다.',
        contract: 'CheckboxProps를 상속해 checked, defaultChecked, disabled와 onChange를 그대로 사용합니다. 별표는 표시만 담당합니다. 부모가 aria-required로 필수 여부를 전달하고 제출 시 동의값을 검사합니다. 오류와 안내 문구는 aria-describedby로 함께 연결합니다.',
        practice: '먼저 신청을 눌러 오류를 확인하세요. 안내 내용을 확인한 다음 체크하고 다시 신청하세요. 초기화하면 확인 단계로 돌아갑니다.',
        rows: [
          { name: 'requiredMark', type: 'boolean', defaultValue: 'false', description: '필수 표시만 추가합니다. HTML required나 폼 유효성 검사를 활성화하지 않습니다.' },
          { name: 'description', type: 'string', description: '선택 조건을 설명하는 안내 문구입니다.' },
          { name: 'canAgree', type: 'boolean', defaultValue: 'true', description: 'false이면 선택을 잠급니다. true일 때도 부모가 설정한 disabled를 유지합니다.' },
        ],
      }}
      sections={[
        {
          id: 'usage', label: '기본 사용과 상태',
          body: <p>단일 항목은 boolean, Checkbox.Group은 선택한 코드 배열을 다룹니다. 여러 개를 선택할 수 있다는 점을 라벨로 설명하세요.</p>,
          demos: [
            ['Basic', '단일 체크와 비활성화', '부모가 checked를 제어합니다. CheckboxChangeEvent에서 target.checked를 읽고 styles.label로 강조합니다.'],
            ['Group', '다중 선택과 개별 잠금', 'defaultValue 배열은 최초 선택만 지정합니다. 앱 옵션은 개별적으로 비활성화했습니다.'],
            ['All', '동적 목록과 전체 선택·해제', '부분 선택은 indeterminate로 표시합니다. 부모가 가진 배열에서 전체·부분 상태를 계산하고 빈 배열로 초기화합니다.'],
          ],
        },
        {
          id: 'types', label: '타입과 접근성',
          body: <><p>단일 비제어 항목은 defaultChecked, 제어 항목은 checked를 사용합니다. Group&lt;string&gt;의 onChange에는 string[]이 직접 전달됩니다. readOnly나 status를 가정하지 말고 고정값은 텍스트로, 오류는 별도 메시지로 제공합니다.</p><p>Tab으로 항목을 이동하고 Space로 전환합니다. 라벨을 눌러도 상태가 바뀌는지 모바일에서 확인하세요. 부분 선택은 체크 개수로도 알려 색이나 모양에만 의존하지 않습니다.</p></>,
        },
        formSection('단일 Checkbox에는 Form.Item의 valuePropName="checked"를 지정합니다. true만 허용하려면 단순 존재 검사보다 값 검사가 적합합니다.'),
      ]}
      rows={[
        { name: 'checked / defaultChecked', type: 'boolean', defaultValue: 'false', description: '체크 상태 / 초기 체크' },
        { name: 'indeterminate', type: 'boolean', defaultValue: 'false', description: '일부만 선택된 표시' },
        { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '변경 차단' },
        { name: 'Group.value / defaultValue', type: 'T[]', defaultValue: '초기 []', description: '선택 목록 / 초기 목록' },
        { name: 'onChange', type: '(event: CheckboxChangeEvent) => void', description: '단일 체크 변경' },
        { name: 'Group.onChange', type: '(values: T[]) => void', description: '선택 목록 변경' },
      ]}
      tip="indeterminate는 시각적 상태입니다. 잠긴 항목이 있다면 전체 선택 계산에서 제외하고 잠긴 기존 값은 따로 보존하세요."
      links={[['Ant Design Checkbox', 'https://ant.design/components/checkbox/'], ['Controller', 'https://react-hook-form.com/docs/usecontroller/controller']]}
    />
  )
}
