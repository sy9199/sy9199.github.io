import { Link } from 'react-router-dom'
import { CodeBlock, DocsLink, Example, GuideArticle, GuideTip } from '../shared/GuideUI'
import styles from './StyleComparison.module.css'
import DirectBenefit from './style-comparison/DirectBenefit'
import directExample from './style-comparison/DirectBenefit.tsx?raw'
import Benefit from './style-comparison/Benefit'
import moduleExample from './style-comparison/Benefit.tsx?raw'
import moduleCss from './style-comparison/Benefit.module.css?raw'
import classNames from '@/utils/classNames.ts?raw'
import styledExample from './style-comparison/Benefit.tsx.txt?raw'
import styledSheet from './style-comparison/Benefit.styles.ts.txt?raw'

const contents = [
    { id: 'compare', label: '선택 기준' },
    { id: 'direct', label: 'CSS Modules 기본' },
    { id: 'modules', label: 'CSS Modules + cx()' },
    { id: 'styled', label: 'styled-components' },
    { id: 'scope', label: '격리와 Ant Design' },
    { id: 'files', label: '파일 분리 기준' },
]

const comparison = [
    ['내부망 의존성', '현재 Vite 설정으로 바로 사용합니다.', '같은 설정에 직접 작성한 바인딩 함수를 추가합니다.', '호환되는 styled-components 패키지가 필요합니다.'],
    ['스타일 작성', 'styles.item처럼 로컬 클래스를 명시합니다. 여러 개를 조합하면 styles가 반복됩니다.', 'cx로 여러 이름을 한 번에 조합합니다. 전역과 로컬을 구분하려면 CSS 파일을 확인해야 합니다.', '스타일과 사용처를 한 파일에서 봅니다. 규칙이 늘면 JSX를 찾기 어려워집니다.'],
    ['격리 단위', 'CSS 파일에 정의한 로컬 클래스마다 고유 이름이 생깁니다.', '기본 방식과 같습니다. cx는 이름을 조합하는 역할만 합니다.', '생성된 루트 클래스 아래로 선택자를 제한합니다. 하위 클래스 이름은 그대로입니다.'],
    ['조건 처리', '삼항식이나 배열로 조합합니다. 없는 키를 읽으면 undefined가 됩니다.', '객체에서 참인 키만 포함합니다. 오타도 전역 이름으로 남을 수 있습니다.', '일반 클래스 문자열을 조합하거나 props로 스타일을 계산합니다.'],
    ['어울리는 상황', '로컬 클래스가 적고 전역과 로컬을 코드에서 분명히 구분하고 싶을 때', '조건과 클래스 조합이 많고 기존 CSS 파일을 유지하고 싶을 때', '패키지 사용이 가능하고 상태별 스타일을 React 코드와 함께 관리할 때'],
]

export function StyleComparisonGuide() {
    return (
        <GuideArticle title="스타일 작성 방식 비교" contents={contents}
            description="같은 급여구분 폼을 현재 프로젝트의 CSS Modules 기본 방식, cx() 방식, styled-components로 작성합니다. 강조 표시와 입력 잠금을 바꿀 때 어떤 클래스가 붙는지 비교하세요.">
            <section id="compare" className="lesson">
                <h2>선택 기준</h2>
                <div className="api">
                    <table className={styles.comparison}>
                        <caption>페이지와 컴포넌트 전용 스타일을 작성하는 세 가지 방법</caption>
                        <thead>
                            <tr><th scope="col">기준</th><th scope="col">CSS Modules 기본</th><th scope="col">CSS Modules + cx()</th><th scope="col">styled-components</th></tr>
                        </thead>
                        <tbody>
                            {comparison.map(([label, direct, modules, styled]) => (
                                <tr key={label}>
                                    <th scope="row">{label}</th>
                                    <td data-method="CSS Modules 기본">{direct}</td>
                                    <td data-method="CSS Modules + cx()">{modules}</td>
                                    <td data-method="styled-components">{styled}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <GuideTip>
                    CSS Modules 기본 방식과 cx() 실습은 같은 <code>Benefit.module.css</code>를 사용합니다.
                    두 실습에서 같은 상태를 선택하면 같은 클래스명이 표시됩니다. styled-components는 패키지가 없어 참고 코드로 제공합니다.
                </GuideTip>
            </section>

            <section id="direct" className="lesson">
                <h2>CSS Modules 기본 · styles 직접 사용</h2>
                <p>
                    현재 급여 등록 폼에서 쓰는 방식입니다. <code>import styles from './Benefit.module.css'</code>로
                    가져온 객체에서 로컬 클래스는 <code>styles.item</code>처럼 읽고 전역 클래스는 문자열로 씁니다.
                    별도 함수나 패키지가 필요 없습니다.
                </p>
                <Example title="급여구분 · styles로 클래스 조합" code={directExample}
                    description="강조 표시와 입력 잠금을 바꿔 보세요. 조건에 맞는 로컬 클래스만 추가되고 전역 form-grid는 그대로 남습니다."
                    files={[{ name: 'Benefit.module.css', code: moduleCss }]}>
                    <DirectBenefit />
                </Example>
                <ul>
                    <li>단일 클래스는 <code>{'className={styles.item}'}</code>으로 지정합니다.</li>
                    <li>여러 로컬 클래스는 <code>{'`${styles.container} ${styles.content}`'}</code>처럼 공백으로 연결합니다.</li>
                    <li>전역과 로컬을 섞을 때는 <code>{'`form-grid ${styles.criteria}`'}</code>처럼 로컬 이름만 styles에서 가져옵니다.</li>
                    <li>조건이 하나면 <code>{'isActive ? styles.active : undefined'}</code>를 씁니다. 여러 개면 배열에서 <code>filter(Boolean)</code>으로 거짓 값을 빼고 <code>join(' ')</code>으로 연결합니다.</li>
                </ul>
                <GuideTip>
                    기존 BenefitForm.tsx의 <code>.radioGroup</code>은 <code>styles.radioGroup</code>으로 읽습니다.
                    비교 예제처럼 이름에 하이픈을 넣은 <code>.radio-group</code>은 <code>styles['radio-group']</code>으로 읽습니다.
                    두 표기 모두 CSS Modules의 기본 기능입니다.
                </GuideTip>
            </section>

            <section id="modules" className="lesson">
                <h2>CSS Modules + cx()</h2>
                <p>
                    파일 상단에서 <code>const cx = bindClassNames(styles)</code>를 한 번 선언합니다.
                    함수가 공백으로 나눈 각 이름을 CSS Module에서 찾고, 정의된 이름만 변환합니다.
                    예제의 TSX와 CSS를 같은 폴더에 두고 프로젝트의 공통 유틸을 가져오면 됩니다.
                </p>
                <Example title="급여구분 · 클래스 변환 실습" code={moduleExample}
                    description="두 체크박스를 각각 켜고 끄면서 적용된 클래스명을 확인하세요. 입력 잠금은 점선 표시와 Radio.Group의 disabled를 함께 바꿉니다."
                    files={[
                        { name: 'Benefit.module.css', code: moduleCss },
                        { name: 'src/utils/classNames.ts', code: classNames },
                    ]}>
                    <Benefit />
                </Example>
                <ul>
                    <li>단일 클래스는 <code>cx('container')</code>로 사용합니다.</li>
                    <li><code>cx('container content')</code>와 <code>cx('container', 'content')</code>는 두 클래스가 같은 요소에 붙습니다.</li>
                    <li><code>cx('form-grid criteria')</code>는 전역 form-grid를 유지하고 로컬 criteria만 변환합니다.</li>
                    <li><code>{"cx('item', { active: isActive, disabled: isDisabled })"}</code>는 참인 키만 남깁니다. 두 상태가 모두 참이면 둘 다 적용됩니다.</li>
                    <li><code>cx('item', isActive &amp;&amp; 'active')</code>처럼 조건식을 바로 전달해도 됩니다. false, null, undefined는 건너뜁니다.</li>
                </ul>
                <p>
                    <code>ClassValue</code>는 문자열, 클래스별 참·거짓을 담은 <code>Record&lt;string, boolean&gt;</code>과
                    생략 가능한 값을 허용합니다. 이 함수는 예제에 필요한 입력만 지원하며 배열과 중첩 객체를 받지 않습니다.
                    <Link to="/members/signup">회원가입</Link>과 <Link to="/members">회원 목록</Link>도 같은 유틸을 사용합니다.
                </p>
                <CodeBlock language="Benefit.tsx" code={`import styles from './Benefit.module.css'
import { bindClassNames } from '@/utils/classNames'

const cx = bindClassNames(styles)`} />
            </section>

            <section id="styled" className="lesson">
                <h2>styled-components</h2>
                <p>
                    짧은 결과 표시 스타일은 <code>styled.div</code>로 컴포넌트 파일 위쪽에 두고,
                    폼의 여러 하위 규칙은 <code>styled(Form)</code>으로 묶어 <code>Benefit.styles.ts</code>에 둡니다.
                    두 선언 모두 함수 바깥에 두어 렌더링마다 새 컴포넌트가 만들어지지 않게 합니다.
                </p>
                <p>
                    고정 클래스는 <code>className="form-grid criteria"</code>처럼 작성합니다.
                    조건이 여러 개라면 배열의 거짓 값을 제거한 뒤 공백으로 합칩니다.
                    <code> &amp;.active</code>는 같은 요소의 활성 상태를, <code> .active</code>는 하위 요소를 가리킵니다.
                </p>
                <div className="example">
                    <h3>같은 급여구분 폼 · 참고 코드</h3>
                    <p>아래 두 파일을 한 쌍으로 사용합니다. styled-components가 설치된 환경에서 실행하세요.</p>
                    <details>
                        <summary>Benefit.tsx · 짧은 스타일과 조건부 클래스</summary>
                        <CodeBlock language="Benefit.tsx" code={styledExample} />
                    </details>
                    <details>
                        <summary>Benefit.styles.ts · 폼과 하위 요소</summary>
                        <CodeBlock language="Benefit.styles.ts" code={styledSheet} />
                    </details>
                </div>
            </section>

            <section id="scope" className="lesson">
                <h2>격리 범위와 Ant Design</h2>
                <ul>
                    <li><strong>CSS Modules 기본</strong>에서는 <code>styles.item</code>과 <code>"item"</code>으로 같은 이름의 로컬 클래스와 전역 클래스를 구분합니다. 없는 키를 읽으면 전역 이름으로 바뀌지 않습니다.</li>
                    <li><strong>CSS Modules + cx()</strong>에서 로컬 이름이 전역 이름과 같으면 cx는 로컬을 우선합니다. 전역을 명시하려면 <code>className="form-grid"</code>처럼 직접 쓰세요. 정의하지 않은 이름은 오타여도 남으므로 실제 className을 확인하세요.</li>
                    <li><strong>styled-components</strong>에서 <code>.item</code>은 래퍼 안의 중첩 컴포넌트까지 선택할 수 있습니다. 필요한 경우 <code>&gt; .item</code>으로 직접 자식만 지정합니다. 전역 <code>.active</code>도 해당 요소에 적용될 수 있습니다.</li>
                    <li>세 방식 모두 상속되는 색상과 글꼴, 전역 선택자의 영향을 받습니다. 디자인 기본값은 <code>ConfigProvider</code>의 토큰으로 관리합니다.</li>
                    <li>Ant Design의 <code>className</code>은 루트에 적용합니다. 직접 만든 컴포넌트를 <code>styled</code>로 감쌀 때도 전달받은 className을 실제 요소에 연결해야 합니다.</li>
                    <li>내부 요소는 <code>classNames</code>로 지정합니다. 다음은 Radio.Group의 루트와 각 항목에 연결하는 코드입니다.</li>
                </ul>
                <div className={styles.examples}>
                    <CodeBlock language="CSS Modules 기본" code={`classNames={{
    root: styles['radio-group'],
    item: styles['radio-item'],
}}`} />
                    <CodeBlock language="CSS Modules + cx()" code={`classNames={{
    root: cx('radio-group'),
    item: cx('radio-item'),
}}`} />
                    <CodeBlock language="styled-components" code={`classNames={{
    root: 'radio-group',
    item: 'radio-item',
}}`} />
                </div>
                <GuideTip>
                    Select 팝업이 body 아래 열리면 폼의 하위 선택자가 닿지 않습니다.
                    <code> classNames.popup.root</code>에 독립된 로컬 클래스를 전달하거나
                    <code> styles.popup.root</code>로 직접 지정합니다. <Link to="/guide/components/select#styling">Select 예제 보기</Link>
                </GuideTip>
            </section>

            <section id="files" className="lesson">
                <h2>공통 스타일과 파일 분리 기준</h2>
                <ul>
                    <li>여러 화면이 공유하는 색상과 간격은 variables.css, 문서 기본값은 global.css, Header와 LNB는 layout.css에 유지합니다.</li>
                    <li>검색 영역, form-grid와 button-group은 common.css를 재사용합니다. 토큰으로 조정하기 어려운 공통 보정만 antd.css에 둡니다.</li>
                    <li>특정 페이지나 컴포넌트의 상태와 배치는 해당 소스 옆에 둡니다. CSS Modules는 <code>Benefit.module.css</code>에 작성합니다. Sass 또는 sass-embedded가 준비된 프로젝트에서만 <code>.module.scss</code>를 고려합니다.</li>
                    <li>styled-components는 짧은 스타일을 TSX에 두고, 하위 선택자와 상태 규칙이 늘어 화면 로직을 읽기 어려워지면 <code>Benefit.styles.ts</code>로 분리합니다. 파일을 나누어도 격리 범위는 바뀌지 않습니다.</li>
                </ul>
                <div className="links">
                    <Link to="/guide/antd/custom-style#dashboard">공통 CSS 실습</Link>
                    <DocsLink href="https://vite.dev/guide/features.html#css-modules">Vite CSS Modules</DocsLink>
                    <DocsLink href="https://styled-components.com/docs/basics">styled-components 기본 사용</DocsLink>
                    <DocsLink href="https://ant.design/components/radio/">Ant Design Radio</DocsLink>
                </div>
            </section>
        </GuideArticle>
    )
}
