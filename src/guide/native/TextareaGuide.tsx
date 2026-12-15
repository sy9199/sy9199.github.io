import { Example } from '../shared/GuideUI'
import { NativeLesson } from './NativeLesson'
import TextareaExample from './examples/Textarea'
import source from './examples/Textarea.tsx?raw'

export function TextareaGuide() {
    return (
        <NativeLesson
            title="Textarea"
            description="여러 줄 메모를 편집하고 저장한 내용을 복원합니다. 줄바꿈과 연속 공백을 유지하면서 HTML의 길이 제한을 활용합니다."
            types={<>
                MemoProps는 <code>ComponentPropsWithoutRef&lt;'textarea'&gt;</code>와 label을 결합합니다.
                rows와 maxLength, readOnly, onBlur 등은 그대로 전달합니다. 인라인 onChange의 인자는 JSX가 추론하고,
                분리한 키보드 함수에는 실제 대상인 HTMLTextAreaElement를 지정합니다.
            </>}
            rows={[
                { name: 'label / id?', type: 'string', description: '라벨과 입력란을 연결합니다. id를 생략하면 useId로 생성합니다.' },
                { name: 'value', type: 'string', description: '부모가 관리하는 메모 초안입니다. 비제어 방식에서는 대신 defaultValue를 사용합니다.' },
                { name: 'rows / maxLength', type: 'number', description: '예제는 4줄을 표시하고 입력을 UTF-16 코드 단위 200개로 제한합니다.' },
                { name: 'onChange', type: '(event: ChangeEvent<HTMLTextAreaElement>) => void', description: 'currentTarget.value를 줄바꿈까지 보관합니다.' },
                { name: 'onKeyDown', type: '(event: KeyboardEvent<HTMLTextAreaElement>) => void', description: '저장 단축키를 처리할 때만 기본 줄바꿈을 막습니다.' },
            ]}
            notes={[
                'Enter는 줄바꿈입니다. Ctrl + Enter 또는 macOS의 ⌘ + Enter로 저장합니다. 터치 화면에서는 저장 버튼을 사용하세요.',
                '한글 조합 중에는 저장 단축키를 무시합니다. 저장 전후의 문단은 white-space: pre-wrap 규칙으로 표시합니다.',
                'maxLength와 문자열 length는 UTF-16 코드 단위 기준입니다. 이모지 하나가 두 단위 이상일 수 있습니다.',
                '세로 크기 조절 핸들은 브라우저에 따라 다르게 보입니다. 모바일에서도 읽을 수 있도록 기본 행 수와 최소 높이를 유지합니다.',
            ]}
            links={[
                ['React textarea', 'https://ko.react.dev/reference/react-dom/components/textarea'],
                ['MDN textarea', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea'],
            ]}
        >
            <Example title="메모 저장과 복원" description="두 줄을 작성해 저장하고 내용을 바꾼 뒤 마지막 저장값을 복원하세요." code={source}>
                <TextareaExample />
            </Example>
        </NativeLesson>
    )
}
