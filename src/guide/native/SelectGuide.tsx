import { Example } from '../shared/GuideUI'
import { NativeLesson } from './NativeLesson'
import SelectExample from './examples/Select'
import nativeSource from './examples/Select.tsx?raw'
import CustomSelectExample from './examples/CustomSelect'
import customSource from './examples/CustomSelect.tsx?raw'

export function SelectGuide() {
    return (
        <NativeLesson
            title="Select"
            description="같은 팀 선택을 HTML select와 직접 만든 단일 선택 콤보박스로 구현합니다. 두 예제 모두 부모가 최종 선택값을 보관합니다."
            types={<>
                SelectProps는 <code>ComponentPropsWithoutRef&lt;'select'&gt;</code>에 label을 추가하므로
                option과 optgroup도 children으로 받습니다. CustomSelectProps는 실제 select 변경 이벤트가 없어
                onValueChange로 확정된 문자열만 전달합니다. Option은 표시명과 고유한 코드, 비활성 여부를 묶습니다.
            </>}
            rows={[
                { name: 'label / value', type: 'string', description: '표시할 필드명과 부모의 선택 코드입니다. 이 예제에서 빈 문자열은 미선택입니다.' },
                { name: 'name / disabled', type: 'string / boolean', description: '전송 키와 잠금 여부입니다. 커스텀 예제는 name을 주면 hidden input으로 값을 전달합니다.' },
                { name: 'required', type: 'boolean', defaultValue: 'false', description: 'HTML select의 필수 검사입니다. 커스텀 구현에는 기본 유효성 검사가 없습니다.' },
                { name: 'onChange', type: '(event: ChangeEvent<HTMLSelectElement>) => void', description: 'HTML select의 이벤트 인자입니다. currentTarget.value는 문자열입니다.' },
                { name: 'options', type: 'readonly Option[]', description: '커스텀 목록입니다. value는 중복되지 않는 비어 있지 않은 코드로 지정합니다.' },
                { name: 'onValueChange', type: '(value: string) => void', description: '선택 확정 시 부모 상태를 갱신합니다.' },
                { name: 'keyDown (내부)', type: '(event: KeyboardEvent<HTMLButtonElement>) => void', description: '커스텀 콤보박스 내부에서 이동과 선택을 처리하는 이벤트 인자입니다.' },
            ]}
            notes={[
                'HTML select는 브라우저가 키보드 이동, 필수 검사, 모바일 선택 UI를 제공합니다. 옵션 모양과 키 동작은 OS에 따라 다릅니다.',
                '커스텀 목록은 Enter, Space 또는 방향키로 엽니다. 위아래 방향키로 이동하고 Home과 End로 양 끝을 찾습니다. 마감된 옵션은 건너뜁니다.',
                'Enter와 Space는 선택을 확정합니다. Tab은 확정 후 다음 요소로 이동합니다. Esc나 바깥 클릭은 변경을 취소합니다.',
                '버튼에 포커스를 두고 aria-activedescendant로 현재 탐색 위치를 알립니다. 테두리는 탐색 위치, 체크 표시는 확정된 값입니다.',
                '영문 팀 코드의 앞부분을 연달아 입력해 탐색할 수 있습니다. 조합 중인 키는 건너뜁니다. 한글 검색이 필요하면 편집 가능한 입력창과 조합 이벤트를 별도로 설계하세요.',
                '커스텀 예제는 단일 선택용입니다. 모바일과 스크린 리더 조합에 따라 지원이 달라질 수 있어 적용 전에 실제 기기로 확인하세요.',
            ]}
            links={[
                ['React select', 'https://ko.react.dev/reference/react-dom/components/select'],
                ['WAI-ARIA 콤보박스', 'https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/'],
            ]}
        >
            <Example title="HTML 기본 Select" description="팀을 선택하고 제출해 현재 값과 FormData에 담긴 코드를 비교하세요." code={nativeSource}>
                <SelectExample />
            </Example>
            <Example title="커스텀 Select" description="목록을 열고 방향키로 이동하다 Esc를 누르면 기존 선택이 유지됩니다." code={customSource}>
                <CustomSelectExample />
            </Example>
        </NativeLesson>
    )
}
