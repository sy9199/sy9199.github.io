import { Lesson } from '../shared/Lesson'

export function HookFormGuide() {
  return (
    <Lesson title="React Hook Form 연동" folder="antd/examples/HookForm"
      description="React Hook Form이 값을 관리하고 Ant Design은 입력 UI를, Zod는 제출 데이터 검사를 담당합니다."
      sections={[
        {
          id: 'usage', label: 'Controller와 Zod',
          body: <p>useForm의 defaultValues에 처음 표시할 값을 둡니다. Controller의 field로 value, onChange, onBlur, name, ref를 연결하고 fieldState.error로 안내합니다. zodResolver는 스키마 오류를 폼 오류로 연결합니다. z.infer는 검사 결과의 타입입니다.</p>,
          demos: [['Task', '작업 이름 확인', '한 글자를 입력한 뒤 포커스를 옮기세요. 두 글자 이상으로 수정하고 제출하면 앞뒤 공백을 제거한 값이 저장됩니다.']],
        },
        {
          id: 'practice', label: '선택 기준',
          body: <p>Ant Design Form은 Form.Item의 레이아웃, 규칙, 동적 목록을 함께 쓸 때 편리합니다. React Hook Form은 여러 UI 라이브러리에서 필드를 재사용하거나 스키마 중심으로 검사할 때 적합합니다. 같은 필드를 양쪽에 등록하면 값과 오류의 기준이 갈립니다.</p>,
        },
      ]}
      rows={[
        { name: 'defaultValues', type: 'Task', description: '필드 초깃값과 reset 기준' },
        { name: 'mode', type: 'useForm 검사 시점', defaultValue: 'onSubmit', description: '최초 검증 시점' },
        { name: 'resolver', type: 'Resolver', description: '스키마 연결' },
        { name: 'Controller.render', type: '함수', description: '필드와 오류를 UI에 연결' },
        { name: 'handleSubmit', type: '함수', description: '유효한 데이터로 제출 콜백 실행' },
      ]}
      tip="Controller와 register를 같은 필드에 중복 적용하지 마세요. 스키마 변환으로 입력과 출력이 달라지면 z.input과 z.output으로 각각 선언합니다."
      links={[
        ['Controller', 'https://react-hook-form.com/docs/usecontroller/controller'],
        ['Resolver', 'https://github.com/react-hook-form/resolvers'],
        ['Zod', 'https://zod.dev/basics'],
      ]}
    />
  )
}
