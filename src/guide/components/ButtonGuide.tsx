import { Example, GuideArticle } from '../shared/GuideUI'
import Samples from './examples/Button/Samples'
import source from './examples/Button/Samples.tsx?raw'
import css from './examples/Button/Samples.module.css?raw'

export function ButtonGuide() {
    return (
        <GuideArticle title="Button" contents={[{ id: 'styles', label: '유형과 상태' }]}
            description="Ant Design Button에 data-button으로 업무용 스타일을 지정합니다.">
            <section id="styles">
                <h2>유형과 상태</h2>
                <code className="basic-import">{'<Button data-button="primary" htmlType="submit">저장</Button>'}</code>
                <p>기본 높이는 32px이고 모서리 반경은 4px입니다. 아이콘만 쓰면 aria-label로 동작을 설명하세요.
                    비활성화와 처리 중 상태는 disabled와 loading으로 제어합니다.</p>
                <Example title="업무 버튼" description="Default 열에서 마우스와 Tab 키로 상태를 확인하세요. data-preview는 비교용입니다."
                    code={source} files={[{ name: 'Samples.module.css', code: css }]}>
                    <Samples />
                </Example>
            </section>
        </GuideArticle>
    )
}
