export function formSection(note: string) {
  return {
    id: 'forms',
    label: '폼과 유효성 검사',
    body: <p>{note} 빈 상태로 제출해 오류를 확인한 후 값을 채워 다시 제출하세요. 결과는 화면에만 저장합니다.</p>,
    demos: [
      ['AntForm', 'Ant Design Form', 'Form.Item의 name으로 값을 연결하고 rules로 검사합니다. 초기값은 Form의 initialValues에 둡니다.'],
      ['HookForm', 'React Hook Form', 'Controller가 값과 이벤트를 연결합니다. defaultValues는 reset의 기준이며 fieldState.error에서 메시지를 읽습니다.'],
    ] satisfies [string, string, string][],
  }
}
