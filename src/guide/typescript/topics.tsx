import { TypeLesson, type TypeTopic } from './TypeLesson'

const lessons: TypeTopic[] = [
  {
    path: 'javascript-vs-typescript', title: 'JavaScript와 TypeScript의 차이', file: 'Difference',
    description: '컴파일할 때 걸러지는 오류와 실행해야만 알 수 있는 값을 구분합니다.',
    practice: '숫자 42와 문자열 42를 번갈아 넘겨 보세요. 두 버전 모두 실행 시 typeof로 확인해야 숫자 메서드를 안전하게 호출할 수 있습니다.',
    points: [
      ['정적 검사와 실행', '빌드 전에 tsc가 인수, 프로퍼티와 반환값을 검사합니다. 타입 정보는 실행 코드에서 지워집니다. Vite 개발 서버가 열린다는 사실만으로 타입 검사를 통과한 것은 아닙니다.'],
      ['unknown / any', 'unknown은 입력을 받되 검사 전에는 숫자 메서드를 허용하지 않습니다. any는 이후 코드의 검사까지 건너뛰기 쉬워 외부 데이터 경계에 적합하지 않습니다.'],
      ['타입 가드와 좁히기', 'typeof 조건에서 숫자가 아닌 경로를 반환하면 남은 줄에서 value는 number입니다. 객체는 null을 먼저 제외하고 in 연산자로 속성을 확인하세요.'],
      ['타입 단언', 'value as number는 문자열을 숫자로 변환하거나 검사하지 않습니다. 이미 보장한 사실을 컴파일러가 알 수 없을 때만 사용합니다.'],
      ['never', '모든 경우를 처리한 분기의 남은 값이나 항상 예외를 던지는 함수의 반환 타입입니다. 상태별 switch의 default에서 남은 값을 never 매개변수에 넘기면 새 상태 추가를 발견할 수 있습니다.'],
    ],
    links: [
      ['타입 좁히기', 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html'],
    ],
  },
  {
    path: 'inference', title: '기본 타입 및 타입 추론', file: 'Inference',
    description: '초기값으로 충분한 상태와 나중에 다른 값이 들어올 상태를 구분합니다.',
    practice: '미지정에서 시작해 상태와 변경 횟수를 확인하세요. 문자열 후보를 추가하면 Phase에도 반영됩니다.',
    points: [
      ['추론', 'useState(0)은 number, 비교 결과 done은 boolean으로 추론됩니다. string, number, boolean은 소문자 기본 타입을 사용합니다.'],
      ['명시적 선언', 'null로만 초기화하면 다음에 들어올 문자열을 알 수 없습니다. Phase | null을 지정하면 미지정과 정해진 단계만 허용합니다.'],
      ['as const', '배열을 읽기 전용 튜플로 추론하고 문자열 리터럴을 유지합니다. 실행 중 객체를 동결하는 기능은 없습니다.'],
      ['typeof와 [number]', '타입 위치의 typeof phases가 튜플의 타입을 얻습니다. [number]로 원소를 모으면 대기 또는 완료라는 유니언이 됩니다.'],
      ['null과 undefined', '직접 비워 둔 값에는 null, 생략된 속성에는 undefined를 주로 사용합니다. ??는 0과 빈 문자열을 유지합니다.'],
    ],
    links: [
      ['기본 타입', 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html'],
      ['추론', 'https://www.typescriptlang.org/docs/handbook/type-inference.html'],
    ],
  },
  {
    path: 'type-interface', title: 'Type과 Interface', file: 'Contracts',
    description: '객체의 공통 구조와 허용할 역할을 서로 다른 방식으로 표현합니다.',
    practice: '역할을 전환해도 같은 식별자와 이름을 유지합니다. 역할에 허용되지 않은 문자열을 넣으면 타입 검사에서 발견됩니다.',
    points: [
      ['interface', 'Person은 여러 곳에서 공유하는 객체의 모양을 선언합니다. interface Member extends Person 형태로 확장할 수 있고 같은 이름의 호환되는 선언은 병합됩니다.'],
      ['type alias', 'type은 객체 외에 유니언, 튜플, 함수에도 이름을 붙입니다. 같은 범위에서 같은 이름으로 다시 열어 선언할 수 없습니다.'],
      ['Union과 Literal', 'Role의 | 는 두 문자열 리터럴 중 하나를 허용합니다. 오탈자나 임의의 문자열이 저장되지 않도록 후보를 제한합니다.'],
      ['Intersection', 'Person & { role: Role }은 양쪽 요구를 모두 만족해야 합니다. 중복 속성에 string과 number를 동시에 요구하면 해당 속성은 never가 됩니다.'],
      ['readonly', 'id의 직접 대입을 막습니다. 새 객체로 복사할 때 값이 바뀌지 않는다는 보장까지 제공하지 않으므로 업데이트 코드에서 보존합니다.'],
    ],
    links: [
      ['객체 타입', 'https://www.typescriptlang.org/docs/handbook/2/objects.html'],
    ],
  },
  {
    path: 'objects-arrays', title: '객체 및 배열 타입', file: 'Arrays',
    description: '배열 원소의 필수 속성과 선택 속성, 읽기 전용 목록을 구분합니다.',
    practice: '담당자 키가 빠진 작업과 null인 작업을 함께 걸러 보세요. 원본 데이터는 유지됩니다.',
    points: [
      ['Task[]', '각 원소의 id와 title은 필수입니다. 빈 상태에서 시작하는 목록은 useState<Task[]>([])로 원소의 타입을 알려 줍니다.'],
      ['owner?: string | null', '키가 없거나, 값이 명시적으로 null이거나, 문자열인 경우를 모델링합니다. 읽을 때 undefined가 포함되므로 대체 표시를 정합니다.'],
      ['이름 있는 튜플', '[file: string, title: string, explanation: string]은 세 자리에 담을 의미와 개수를 명시합니다. 이 가이드의 실습 목록도 해당 튜플의 배열입니다. 위치와 무관하게 필드를 추가해야 한다면 객체가 적합합니다.'],
      ['readonly Task[]', '매개변수로 받은 배열의 push와 sort를 막습니다. 원소의 속성까지 모두 읽기 전용으로 바꾸지는 않습니다.'],
      ['satisfies', '목록이 Task[]에 맞는지 검사하면서 표현식의 구체적인 추론을 활용합니다. as Task[]로 단언하는 것과 달리 필수 속성 누락을 찾아냅니다.'],
      ['가공 결과', 'labels는 map 콜백 때문에 string[]을 반환합니다. map이 원본과 다른 구조를 만들면 가공 후 타입을 다시 추론하게 두세요.'],
    ],
    links: [
      ['배열과 객체', 'https://www.typescriptlang.org/docs/handbook/2/objects.html'],
      ['satisfies', 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html'],
    ],
  },
  {
    path: 'functions', title: '함수 타입', file: 'Functions',
    description: '호출부의 요구를 매개변수와 반환값, 콜백으로 분리합니다.',
    practice: '두 승인 버튼은 같은 함수를 사용합니다. 메모를 생략했을 때 표시할 문구는 함수가 정합니다.',
    points: [
      ['매개변수', 'id: number는 숫자를 요구하지만 양수 조건은 실행 시 검사합니다. report는 Report와 호환되는 함수를 받습니다.'],
      ['선택 인자', 'memo?: string은 생략할 수 있어 함수 안에서는 string | undefined입니다. 필수 인자 뒤에 둡니다.'],
      ['반환값', 'boolean은 성공 여부를 반환하겠다는 계약입니다. 값이 정해진 짧은 내부 함수라면 반환 타입은 추론에 맡겨도 됩니다.'],
      ['콜백과 void', 'Report는 문자열을 받아 호출자가 반환값을 사용하지 않는 콜백입니다. 상태 변경 함수를 그대로 전달할 수 있습니다. void와 정상 종료하지 않는 never는 쓰임이 다릅니다.'],
    ],
    links: [
      ['함수', 'https://www.typescriptlang.org/docs/handbook/2/functions.html'],
    ],
  },
  {
    path: 'props', title: 'Props', file: 'Props',
    description: '부모가 선택 상태를 보관하고 자식은 선택된 식별자만 알립니다.',
    practice: '두 버튼에 다른 id를 전달했습니다. 자식은 선택 결과를 어떻게 저장하는지 몰라도 같은 콜백을 호출합니다.',
    points: [
      ['함수형 컴포넌트', '함수의 구조 분해 매개변수에 ActionProps만 지정합니다. JSX 반환 타입은 추론됩니다. React.FC 사용은 필수가 아닙니다.'],
      ['children', 'ReactNode는 텍스트, 요소, 배열과 null 등을 포함합니다. 특정 요소만 허용해야 한다면 ReactElement를 검토합니다.'],
      ['선택 Props', 'disabled?: boolean을 생략하면 구조 분해 기본값 false가 적용됩니다. 명시적인 null은 기본값으로 대체되지 않습니다.'],
      ['콜백 Props', 'onSelect는 버튼 클릭 이벤트 대신 업무에 필요한 숫자 id를 올려 보냅니다. 부모는 number | null로 선택 여부를 관리합니다.'],
      ['기존 Props 재사용', 'ComponentProps<typeof Button>으로 컴포넌트의 속성을 얻을 수 있습니다. 전부 노출할 필요가 없으면 Pick으로 공개할 키를 정합니다.'],
    ],
    links: [
      ['React와 TypeScript', 'https://ko.react.dev/learn/typescript'],
    ],
  },
  {
    path: 'events', title: 'Events', file: 'Events',
    description: '이벤트 핸들러를 분리할 때 React 이벤트의 종류와 실제 요소를 함께 적습니다.',
    practice: '문자를 입력하고 Escape를 누른 뒤 Tab으로 이동하고 저장을 누르세요. 마지막으로 실행한 이벤트가 표시됩니다.',
    points: [
      ['React.ChangeEvent', 'HTMLInputElement의 value는 문자열입니다. 다중 행이면 HTMLTextAreaElement로 바꿉니다. JSX 안의 인라인 핸들러에는 문맥 추론을 사용하세요.'],
      ['React.KeyboardEvent', 'key로 Escape 등을 구분합니다. IME 조합 여부는 nativeEvent.isComposing에서도 확인합니다.'],
      ['React.FocusEvent', 'onFocus와 onBlur에서 사용합니다. 다른 요소로 이동할 때 relatedTarget은 null일 수 있습니다.'],
      ['React.MouseEvent', '버튼 안에 아이콘이 있으면 target은 아이콘일 수 있습니다. currentTarget은 핸들러가 달린 버튼입니다.'],
      ['import type', '브라우저 전역 MouseEvent와 React의 이벤트를 구분합니다. 타입 전용 import는 실행 코드에 남지 않습니다.'],
    ],
    links: [
      ['React 이벤트', 'https://react.dev/reference/react-dom/components/common'],
    ],
  },
  {
    path: 'generics', title: 'Generics', file: 'Generics',
    description: '입력 데이터와 결과 타입 사이의 관계가 유지되어야 할 때 제네릭을 사용합니다.',
    practice: '공통 Select에서 선택한 숫자 ID로 팀을 찾습니다. choose에서 꺼낸 결과는 area 속성을 그대로 가지고 있습니다.',
    points: [
      ['T extends { id: number }', '검색에 꼭 필요한 id만 요구합니다. T로 받은 원소를 그대로 반환하므로 호출부에서 team은 구체적인 팀 객체 또는 undefined입니다.'],
      ['keyof T', '객체에서 읽을 수 있는 키들의 유니언입니다. K extends keyof T로 제한하면 오타가 있는 속성을 넘길 수 없습니다.'],
      ['T[K]', '키에 따라 반환 타입도 달라집니다. read(team, "id")는 number, read(team, "area")는 string입니다.'],
      ['Select<number, Team>', '첫 타입은 선택값, 둘째는 옵션 원소입니다. fieldNames는 실행 시 실제 키를 연결합니다. 타입만 지정하면 id와 name이 자동으로 연결되지 않습니다.'],
      ['사용 기준', '타입을 여러 위치에서 연결할 이유가 없다면 구체 타입으로 시작합니다. 타입 인수가 추론되면 choose처럼 호출할 때 생략하세요.'],
    ],
    links: [
      ['제네릭', 'https://www.typescriptlang.org/docs/handbook/2/generics.html'],
      ['keyof', 'https://www.typescriptlang.org/docs/handbook/2/keyof-types.html'],
    ],
  },
  {
    path: 'utility-types', title: 'Utility Types', file: 'Utilities',
    description: '업무 모델에서 수정 요청, 등록 초안, 표시 데이터를 파생합니다.',
    practice: '완료와 보류를 번갈아 선택하세요. 메모만 수정하고 표시 단계에서 비어 있는 메모도 문자열로 맞춥니다.',
    points: [
      ['Omit', '등록 초안에서 서버가 부여하는 id를 제외합니다. 실제 객체에서 id를 제거하는 런타임 연산은 별도로 해야 합니다.'],
      ['Pick', '사용자가 수정할 수 있는 title과 note만 골라 내부 필드 변경을 방지합니다.'],
      ['Partial', '수정 가능한 필드를 선택적으로 바꿔 필요한 변경만 전달합니다. 중첩 객체까지 재귀적으로 적용하지 않습니다.'],
      ['Required', '화면에 필요한 필드의 선택 표시를 제거합니다. 빠진 데이터는 prepare가 직접 채웁니다.'],
      ['NonNullable', 'note를 읽을 때 생기는 undefined와 null을 타입에서 제외합니다. 실행 시에는 별도 검사나 대체값이 필요합니다.'],
      ['Record', 'ok와 hold 두 상태에 대응하는 문자열 사전을 만들며 누락된 키를 확인합니다.'],
      ['Parameters', '함수의 매개변수 타입을 튜플로 얻습니다. [0]은 첫 인자입니다.'],
      ['ReturnType', 'prepare의 반환 타입을 상태에 연결합니다. 이 예제에서는 추론도 가능해 단순하게 작성하려면 useState의 타입 인자를 생략할 수 있습니다.'],
    ],
    links: [
      ['Utility Types', 'https://www.typescriptlang.org/docs/handbook/utility-types.html'],
    ],
  },
  {
    path: 'hooks', title: 'React Hooks', file: 'Hooks',
    description: '렌더링을 바꾸는 값과 DOM에 접근할 참조를 분리합니다.',
    practice: '초안을 편집한 뒤 복원 버튼을 누르세요. 문자열이 돌아오고 입력 요소에 포커스가 이동합니다.',
    points: [
      ['useState', 'initial이 string이므로 text도 string입니다. 여러 상태를 허용해야 할 때만 타입 인자를 명시합니다.'],
      ['useRef<HTMLInputElement>', '마운트 전이나 해제 후에는 current가 null입니다. ?.로 요소가 있을 때만 focus를 호출합니다. 참조 자체를 바꿔도 렌더링이 발생하지 않습니다.'],
      ['DOM과 컴포넌트', '네이티브 input에는 HTMLInputElement, Ant Design Input에는 InputRef를 사용합니다. 컴포넌트가 노출하는 메서드는 실제 DOM과 다를 수 있습니다.'],
      ['커스텀 Hook', 'useDraft의 매개변수만 명시해 반환 객체와 setText가 추론됩니다. 다른 컴포넌트에 전체 결과를 넘길 때 ReturnType<typeof useDraft>로 재사용할 수 있습니다.'],
    ],
    links: [
      ['Hooks 타입', 'https://ko.react.dev/learn/typescript'],
    ],
  },
  {
    path: 'api', title: 'API 데이터 타입', file: 'Api',
    description: '외부 JSON을 신뢰하기 전에 검증하고 화면에 필요한 형태로 바꿉니다.',
    practice: '버튼으로 정상 데이터와 잘못된 ID를 가진 샘플을 교체하세요. 앱의 QueryClientProvider를 사용하며 실제 통신은 하지 않습니다.',
    points: [
      ['요청과 응답', 'Request는 페이지 번호, Users는 검사된 배열입니다. JSON.parse는 값의 모양을 보증하지 않습니다. 문법 자체가 잘못된 JSON은 파싱 단계에서 예외가 발생합니다.'],
      ['AxiosResponse<unknown>', 'HTTP 응답의 data와 응답 전체를 구분합니다. 여기서는 Pick으로 data만 흉내 냅니다. 실제 연결 시에도 응답에 제네릭을 적는 것만으로 데이터 검사가 실행되지 않습니다.'],
      ['z.infer와 safeParse', '스키마에서 결과 타입을 얻고 success로 성공과 오류를 좁힙니다. name의 nullish는 null과 누락을 허용합니다. 스키마에 변환이 있으면 z.input과 z.output이 다를 수 있습니다.'],
      ['TanStack Query', 'queryFn이 Promise<Users>를 반환해 select 인자가 Users로 추론됩니다. map의 결과 때문에 query.data는 string[] | undefined가 됩니다. 페이지를 queryKey에 담아 결과가 섞이지 않게 합니다.'],
    ],
    links: [
      ['Axios 응답', 'https://axios-http.com/docs/res_schema'],
      ['TanStack Query', 'https://tanstack.com/query/latest/docs/framework/react/typescript'],
      ['Zod', 'https://zod.dev/basics'],
    ],
  },
  {
    path: 'antd', title: 'Ant Design 타입 활용', file: 'AntTypes',
    description: '기존 컴포넌트의 Props를 보존하면서 필요한 이벤트만 바꾸는 방법을 비교합니다.',
    practice: '작업명을 저장하세요. 여기서는 타입 변환을 보여주려고 예제 안에서만 Title을 정의했습니다. 기본 입력은 antd에서 바로 가져옵니다.',
    points: [
      ['InputProps', '입력 이벤트는 InputProps["onChange"]에서 가져옵니다. Omit으로 기존 onChange를 제외한 뒤 문자열 콜백을 추가하면 충돌 없이 새 계약을 정의할 수 있습니다.'],
      ['interface extends', 'ConsentCheckboxProps extends CheckboxProps는 checked와 onChange를 그대로 받으면서 requiredMark와 description을 추가합니다. 컴포넌트에서 이 속성들을 먼저 분리하면 나머지 속성만 {...props}로 전달할 수 있습니다.'],
      ['이벤트 분리', 'FormattedInput은 원본 onChange와 숫자 문자열 전용 onValueChange를 분리합니다. 원본 콜백을 감쌀 때는 호출자가 넘긴 함수도 호출합니다.'],
      ['ref 전달', 'React 19에서 함수 컴포넌트가 ref를 받을 때 원본 Props에 ref가 빠져 있다면 Ref<GetRef<typeof InputNumber>>처럼 대상 타입을 추출합니다. WonInput은 이를 나머지 속성과 함께 원본으로 전달합니다.'],
      ['Pick과 확장', 'Pick<InputProps, "placeholder" | "disabled"> & { label: string }처럼 허용할 속성과 추가 필드를 조합합니다. 복잡한 컴포넌트는 GetProps<typeof Input.TextArea>도 사용할 수 있습니다.'],
      ['SelectProps', 'SelectProps<number>["options"]로 숫자 선택 필드의 목록 타입을 참조합니다. 항목 모양도 고정하려면 두 번째 인수에 { value: number, label: string }을 넣으세요.'],
      ['Radio와 Checkbox', 'RadioChangeEvent.target.value는 범위가 넓어 선택 코드 검사 후 사용합니다. CheckboxChangeEvent.target.checked는 boolean이고 Checkbox.Group은 값 배열을 직접 전달합니다.'],
      ['Form<Values>', '제출 데이터의 title을 string으로 추론합니다. 실제 필수값은 Form.Item의 rules로 별도 검사합니다.'],
      ['Table<Member>', '회원 관리에서 Member는 한 행의 타입입니다. TableColumnsType<Member>를 사용하면 render의 두 번째 인자가 Member로 추론됩니다. TableProps<Member>["rowSelection"]은 같은 행 타입을 사용하는 선택 설정의 타입을 가져옵니다.'],
    ],
    links: [
      ['Ant Design TypeScript', 'https://ant.design/docs/blog/type-util/'],
      ['Form', 'https://ant.design/components/form/'],
    ],
  },
  {
    path: 'errors', title: '자주 발생하는 타입 오류', file: 'Errors',
    description: '오류 메시지에서 실제 값의 타입과 요구되는 타입을 나눠 읽습니다.',
    practice: '검색에 실패하면 find 결과가 undefined입니다. 존재하지 않는 ID를 조회하여 대체 문구를 확인하세요.',
    points: [
      ['진단 순서', '오류 위치에서 기대한 타입을 확인하고 전달한 값이 어디서 만들어졌는지 추적합니다. 잘못된 원본 데이터, 선언 누락, 처리하지 않은 상태를 구분합니다.'],
      ['수정 기준', '누락이 정상이라면 분기하거나 대체값을 제시합니다. 필수값이라면 처음부터 검증합니다. 타입 단언으로 검사만 통과시키면 실행 중 실패가 남습니다.'],
    ],
    links: [
      ['타입 좁히기', 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html'],
      ['TSConfig strict', 'https://www.typescriptlang.org/tsconfig/strict.html'],
    ],
  },
]

export const typescriptTopics = lessons.map(lesson => ({
  path: lesson.path,
  title: lesson.title,
  Page: () => <TypeLesson {...lesson} />,
}))
