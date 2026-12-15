import { Link } from 'react-router-dom'
import { Lesson } from '../shared/Lesson'

export function FormGuide() {
  return (
    <Lesson title="Form" folder="antd/examples/Form"
      description="구매자와 여러 상품을 입력하는 주문 폼에서 값, 오류와 목록을 한 저장소로 관리합니다."
      sections={[
        {
          id: 'usage', label: '초기화와 검증',
          body: <p>Form.useForm으로 타입이 지정된 인스턴스를 만들고 form에 전달합니다. name이 있는 Form.Item은 자식에 value와 onChange를 주입합니다. 단일 Checkbox는 valuePropName="checked"가 필요합니다. rules의 message는 필드 아래에 표시됩니다.</p>,
          demos: [['Order', '상품 추가와 삭제', '구매자를 바꾸고 상품을 추가한 뒤 빈 값으로 저장하세요. 오류를 수정하고 초기화하면 최초 상품과 구매자가 복원됩니다.']],
        },
        {
          id: 'practice', label: '동적 데이터',
          body: <p>initialValues는 최초 값과 복원 기준입니다. 이후 데이터는 setFieldsValue로 반영합니다. 이 메서드는 onValuesChange를 호출하지 않으므로 현재 값 표시에는 useWatch가 적합합니다. Form.List에서 key는 React 식별자, name은 배열 인덱스입니다. 초기 항목은 Form 또는 Form.List에 두세요.</p>,
        },
        {
          id: 'modal', label: '모달에서 등록과 수정',
          body: (
            <p>
              <Link to="/benefits">급여 등록/수정</Link>에서는 Modal의 destroyOnHidden으로 창을 닫은 뒤
              내부 Form을 제거합니다. 다시 열면 등록 기본값이나 선택한 행의 값으로 시작합니다.
              모달 하단의 제출 버튼은 htmlType="submit"과 form 속성으로 폼의 id에 연결합니다.
              scrollToFirstError의 focus를 켜면 검증에 실패한 첫 입력란으로 포커스가 이동합니다.
            </p>
          ),
        },
      ]}
      rows={[
        { name: 'initialValues', type: '객체', description: '초기화 기준' },
        { name: 'Form.Item.name', type: 'NamePath', description: '값 경로' },
        { name: 'rules', type: 'Rule[]', description: '필드 검사와 메시지' },
        { name: 'onFinish', type: '(values: Order) => void', description: '검증 성공 시 저장' },
        { name: 'onFinishFailed', type: 'FormProps<Order>["onFinishFailed"]', description: '실패 필드 확인' },
        { name: 'resetFields', type: '() => void', description: '값과 오류 복원' },
      ]}
      tip="Form.Item 바로 아래 입력을 두세요. 임의의 div로 감싸면 값과 이벤트가 div로 전달됩니다. resetFields는 필드 하위 컴포넌트를 재마운트할 수 있습니다."
      links={[
        ['Form', 'https://ant.design/components/form/'],
      ]}
    />
  )
}
