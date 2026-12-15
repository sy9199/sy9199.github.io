import { Example } from '../shared/GuideUI'
import { NativeLesson } from './NativeLesson'
import RadioExample from './examples/Radio'
import source from './examples/Radio.tsx?raw'

export function RadioGuide() {
    return (
        <NativeLesson
            title="Radio"
            description="하나의 배송 코드를 부모 상태로 보관합니다. 항목마다 checked를 계산하고 그룹 이름과 라벨은 HTML로 연결합니다."
            types={<>
                RadioProps는 <code>ComponentPropsWithoutRef&lt;'input'&gt;</code>에서 type과 value를 제외합니다.
                type은 radio로 고정하고 value는 문자열 코드로 좁힙니다. checked와 onChange는 HTML input의 타입을 유지합니다.
            </>}
            rows={[
                { name: 'label', type: 'string', description: '입력을 감싸는 라벨입니다. 글자까지 클릭할 수 있습니다.' },
                { name: 'name', type: 'string', description: '같은 그룹의 항목은 이름을 공유합니다. useId로 예제 인스턴스 간 간섭을 막습니다.' },
                { name: 'value', type: 'string', description: '각 옵션의 고유 코드입니다. 선택 상태와 구분합니다.' },
                { name: 'checked', type: 'boolean', description: '부모의 선택 코드와 해당 항목의 코드가 일치할 때 true입니다.' },
                { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '마감된 항목을 선택과 폼 전송에서 제외합니다.' },
                { name: 'onChange', type: '(event: ChangeEvent<HTMLInputElement>) => void', description: '이벤트의 currentTarget.value를 부모에 저장합니다.' },
            ]}
            notes={[
                'fieldset과 legend로 그룹의 목적을 전달합니다. 라벨을 클릭해도 선택할 수 있습니다.',
                'Tab으로 그룹에 진입하고 방향키로 항목을 바꾸거나 Space로 선택합니다. 브라우저가 처리하므로 별도의 키 핸들러를 추가하지 않습니다.',
                '기본 라디오는 같은 항목을 다시 눌러도 해제되지 않습니다. 선택 해제 버튼이 부모 값을 빈 문자열로 변경합니다.',
                '미선택 상태에서 Shift + Tab으로 진입하는 위치와 포커스 표시는 브라우저마다 다를 수 있습니다. 터치 화면에서는 라벨 영역을 충분히 확보하세요.',
            ]}
            links={[
                ['MDN radio', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio'],
                ['React input', 'https://ko.react.dev/reference/react-dom/components/input'],
            ]}
        >
            <Example title="배송 방식 단일 선택" description="특급 배송을 선택하고 기본값 복원 또는 선택 해제를 실행해 보세요." code={source}>
                <RadioExample />
            </Example>
        </NativeLesson>
    )
}
