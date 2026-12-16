import iconSource from '@/components/common/Icon/Icon.tsx?raw'
import iconCss from '@/components/common/Icon/Icon.module.css?raw'
import sprite from '@/components/common/Icon/sprite.svg?raw'
import { ApiTable, CodeBlock, Example, GuideArticle, GuideTip } from '../shared/GuideUI'
import Gallery from './examples/Icon/Gallery'
import gallerySource from './examples/Icon/Gallery.tsx?raw'
import galleryCss from './examples/Icon/Gallery.module.css?raw'
import Buttons from './examples/Icon/Buttons'
import buttonSource from './examples/Icon/Buttons.tsx?raw'

const contents = [
    { id: 'basic', label: '기본 사용과 스타일' },
    { id: 'buttons', label: 'Ant Design 버튼' },
    { id: 'api', label: 'Props와 접근성' },
    { id: 'sprite', label: '아이콘 추가 방법' },
]

export function IconGuide() {
    return (
        <GuideArticle title="Icon" contents={contents}
            description="업무 메뉴와 열린 탭에 사용하는 커스텀 SVG 아이콘입니다. 하나의 스프라이트에서 이름으로 아이콘을 선택합니다.">
            <section id="basic">
                <h2>기본 사용과 스타일</h2>
                <code className="basic-import">{"import { Icon } from '@/components/common/Icon/Icon'"}</code>
                <p><code>{'<Icon name="members" />'}</code>는 부모의 글자색을 상속합니다.
                    특정 아이콘의 색만 바꿀 때는 className에 연결한 CSS Module에서 <code>color</code>를 지정하세요.</p>
                <Example title="샘플 아이콘" description="크기와 색상을 선택해 선과 면의 색이 함께 바뀌는지 확인하세요."
                    code={gallerySource} files={[{ name: 'Gallery.module.css', code: galleryCss }]}>
                    <Gallery />
                </Example>
            </section>
            <section id="buttons" className="lesson">
                <h2>Ant Design 버튼</h2>
                <p>Button의 <code>icon</code>에 Icon과 기존 <code>@ant-design/icons</code> 컴포넌트를 모두 사용할 수 있습니다.</p>
                <Example title="조회와 닫기" description="닫기 버튼으로 결과를 숨긴 뒤 조회 또는 초기화로 다시 표시해 보세요."
                    code={buttonSource}>
                    <Buttons />
                </Example>
            </section>
            <section id="api" className="lesson">
                <h2>Props와 접근성</h2>
                <ApiTable title="IconProps" rows={[
                    { name: 'name', type: 'IconName', description: '필수. 위 목록에 있는 symbol의 id를 지정합니다.' },
                    { name: 'size', type: 'number', defaultValue: '16', description: '가로와 세로에 같은 픽셀 크기를 적용합니다.' },
                    { name: 'className', type: 'string', description: 'svg 요소에 색상, 회전 등의 클래스를 추가합니다.' },
                    { name: 'aria-label', type: 'string', description: '아이콘 자체가 의미를 전달할 때만 지정합니다. 이 경우 role="img"를 적용합니다.' },
                ]} />
                <GuideTip>기본 아이콘은 장식용으로 aria-hidden이 적용됩니다. 아이콘만 있는 버튼은 버튼에
                    <code> aria-label="회원 목록 탭 닫기"</code>처럼 동작과 대상을 적습니다. 옆에 글자가 있으면 같은 이름을 중복해서 읽히지 마세요.</GuideTip>
            </section>
            <section id="sprite" className="lesson">
                <h2>아이콘 추가 방법</h2>
                <ol>
                    <li><code>src/components/common/Icon/sprite.svg</code>에 고유한 id와 원본 viewBox가 있는 symbol을 추가합니다.</li>
                    <li>채운 도형에는 <code>fill="currentColor"</code>, 선에는 <code>fill="none" stroke="currentColor"</code>를 적용합니다.
                        하위 path의 고정 색상도 확인하세요.</li>
                    <li>같은 id를 <code>Icon.tsx</code>의 <code>iconNames</code>에 추가하면 허용 타입과 위 샘플 목록에 반영됩니다.</li>
                </ol>
                <p>Vite의 <code>?no-inline</code>으로 SVG를 별도 파일로 빌드합니다.
                    배포 시 앱과 같은 출처에 두고 하위 경로에 배포할 때는 Vite의 <code>base</code>를 해당 경로로 지정하세요.</p>
                <div className="example">
                    <h3>공통 컴포넌트 소스</h3>
                    {[
                        { name: 'Icon.tsx', code: iconSource },
                        { name: 'Icon.module.css', code: iconCss },
                        { name: 'sprite.svg', code: sprite },
                    ].map(({ name, code }) => (
                        <details key={name}>
                            <summary>{name}</summary>
                            <CodeBlock language={name} code={code} />
                        </details>
                    ))}
                </div>
            </section>
        </GuideArticle>
    )
}
