import { Example } from '../shared/GuideUI'
import { NativeLesson } from './NativeLesson'
import CheckboxExample from './examples/Checkbox'
import source from './examples/Checkbox.tsx?raw'

export function CheckboxGuide() {
    return (
        <NativeLesson
            title="Checkbox"
            description="부모의 선택 배열 하나로 개별 체크 상태, 전체 선택, 부분 선택을 표시합니다. 체크 개수와 선택값도 함께 확인합니다."
            types={<>
                CheckboxProps는 <code>ComponentPropsWithoutRef&lt;'input'&gt;</code>에서 type을 빼고 label과
                indeterminate를 추가합니다. 전체 선택 여부를 따로 저장하지 않고 선택 배열에서 계산합니다.
                ref 콜백은 렌더링된 input에 부분 선택 상태를 동기화합니다.
            </>}
            rows={[
                { name: 'label / name', type: 'string', description: '표시할 이름과 폼 전송 키입니다. 같은 name의 값은 FormData.getAll로 읽습니다.' },
                { name: 'checked', type: 'boolean', description: '현재 선택 여부입니다. 비제어 입력의 초기값은 defaultChecked로 지정합니다.' },
                { name: 'value', type: 'string', description: '체크된 경우에만 폼에 포함될 채널 값입니다.' },
                { name: 'indeterminate', type: 'boolean', defaultValue: 'false', description: '전체 중 일부만 선택한 상태를 표시하는 DOM 속성입니다.' },
                { name: 'onChange', type: '(event: ChangeEvent<HTMLInputElement>) => void', description: 'currentTarget.checked로 추가와 제거를 구분하고 value로 항목을 식별합니다.' },
            ]}
            notes={[
                'Tab으로 각 항목을 이동하고 Space로 전환합니다. fieldset과 legend로 관련 항목을 묶고 각 선택지는 label로 감쌉니다.',
                'indeterminate는 HTML 마크업만으로 설정할 수 없습니다. checked와 별개이며 자체적으로 폼 전송값을 바꾸지 않습니다.',
                '브라우저와 운영체제에 따라 부분 선택 표시와 강조색이 다릅니다. 체크 개수를 함께 표시하고 스크린 리더에서 부분 선택이 전달되는지 확인하세요.',
                '전체 선택에는 name을 두지 않아 개별 채널만 전송됩니다. 가입 양식처럼 필수 동의가 필요하면 각 체크박스의 required 의미도 따로 확인하세요.',
            ]}
            links={[
                ['MDN checkbox', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/checkbox'],
                ['MDN indeterminate', 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/indeterminate'],
            ]}
        >
            <Example title="알림 채널과 전체 선택" description="이메일만 선택된 상태에서 전체를 선택하고 한 항목을 해제하세요." code={source}>
                <CheckboxExample />
            </Example>
        </NativeLesson>
    )
}
