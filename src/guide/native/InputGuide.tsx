import { Example } from '../shared/GuideUI'
import { NativeLesson } from './NativeLesson'
import InputExample from './examples/Input'
import source from './examples/Input.tsx?raw'

export function InputGuide() {
    return (
        <NativeLesson
            title="Input"
            description="텍스트 입력값과 적용한 검색어를 부모에서 따로 관리합니다. 빈 검색어 오류를 입력창에 연결하고 한글 조합 중에는 검색을 보류합니다."
            types={<>
                TextInputProps는 <code>Omit&lt;ComponentPropsWithoutRef&lt;'input'&gt;, 'type'&gt;</code>으로
                type을 제외해 텍스트 입력 전용으로 만듭니다. label은 필수이고 <code>error?: string</code>은
                생략할 수 있습니다. useId는 부모가 id를 생략해도 라벨을 고유하게 연결합니다.
            </>}
            rows={[
                { name: 'label / error?', type: 'string', description: '보이는 이름과 선택적 오류 문구입니다. aria-describedby에 오류 ID를 연결합니다.' },
                { name: 'value', type: 'string', description: '부모가 입력 중인 원문을 유지합니다. 초기화할 때도 빈 문자열을 전달합니다.' },
                { name: 'name / required', type: 'string / boolean', description: '폼 전송 키와 필수 여부입니다. 이 예제는 공백만 있는 값도 직접 검사합니다.' },
                { name: 'onChange', type: '(event: ChangeEvent<HTMLInputElement>) => void', description: '핸들러 인자의 currentTarget.value를 즉시 저장합니다.' },
                { name: 'onKeyDown', type: '(event: KeyboardEvent<HTMLInputElement>) => void', description: 'Enter, 키 반복, nativeEvent.isComposing을 확인합니다.' },
                { name: 'onCompositionStart', type: '(event: CompositionEvent<HTMLInputElement>) => void', description: '한글 조합이 시작되면 ref에 기록해 적용을 보류합니다.' },
                { name: 'onCompositionEnd', type: '(event: CompositionEvent<HTMLInputElement>) => void', description: '조합이 끝나면 다시 적용할 수 있도록 ref를 갱신합니다.' },
            ]}
            notes={[
                'Tab으로 이동하고 Enter 또는 적용 버튼으로 확정합니다. 공백만 넣고 적용하면 오류가 표시되고 다시 입력하면 해제됩니다.',
                '조합 중에는 trim이나 정규식 치환을 미룹니다. 프런트엔드에서 값을 다시 쓰면 커서가 이동하거나 조합 중인 글자가 끊길 수 있습니다.',
                'IME와 브라우저에 따라 compositionend와 keydown 순서가 달라집니다. 실제 입력기에서 확정 키를 확인하세요. 모바일 enterKeyHint는 자판 표시를 위한 힌트입니다.',
                '검색 폼으로 옮길 때는 Enter 처리와 onSubmit 양쪽에서 같은 요청을 보내지 않도록 실행 경로를 하나로 정하세요.',
            ]}
            links={[
                ['React input', 'https://ko.react.dev/reference/react-dom/components/input'],
                ['MDN 한글 조합과 keydown', 'https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event'],
            ]}
        >
            <Example title="검색어 적용과 초기화" description="검색어 앞뒤에 공백을 넣어 보세요. 적용한 결과에서만 공백을 정리합니다." code={source}>
                <InputExample />
            </Example>
        </NativeLesson>
    )
}
