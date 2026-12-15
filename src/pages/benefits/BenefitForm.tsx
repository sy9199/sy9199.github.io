import { ConfigProvider, Form, Input, InputNumber, Radio, Select } from 'antd'
import styles from './Benefit.module.css'

const radioClasses = { root: styles.radioGroup, item: styles.radioItem }
const numberClasses = { root: styles.numberField, input: styles.numberInput }

// 단수제 등록과 수정에서 같은 필드와 선택값을 사용한다.
export type BenefitValues = {
    name: string
    note?: string
    category: '퇴직급여' | '퇴직격려'
    base: string
    start: '기산일' | '입사일'
    calculation: string
    years: number
    method: '단수제'
    allocation: '기산기간' | '지급률'
    multiplier: number
}

type BenefitFormProps = {
    plan: { number: string, name: string }
    initialValues: BenefitValues
    onSave: (values: BenefitValues) => void
}

export function BenefitForm({ plan, initialValues, onSave }: BenefitFormProps) {
    return (
        <ConfigProvider theme={{
            token: { controlHeight: 40, borderRadius: 7, colorTextDisabled: '#626d7d' },
            components: { Form: { itemMarginBottom: 0, verticalLabelPadding: '0 0 8px' } },
        }}>
            <Form<BenefitValues>
                name="benefit-form"
                className={`form-grid ${styles.form}`}
                layout="vertical"
                classNames={{ label: styles.label }}
                requiredMark={(label, { required }) => (
                    <>{label}{required && <span className={styles.requiredMark} aria-hidden="true">*</span>}</>
                )}
                initialValues={initialValues}
                scrollToFirstError={{ focus: true }}
                onFinish={onSave}
            >
                <Form.Item label="플랜번호" htmlFor="plan-number" required>
                    <Input id="plan-number" value={plan.number} disabled />
                </Form.Item>
                <Form.Item label="플랜명" htmlFor="plan-name" required>
                    <Input id="plan-name" value={plan.name} disabled />
                </Form.Item>
                <Form.Item label="이름" name="name"
                    rules={[{ required: true, whitespace: true, message: '급여 이름을 입력하세요.' }]}>
                    <Input />
                </Form.Item>
                <Form.Item label="비고" name="note">
                    <Input />
                </Form.Item>
                <Form.Item className="form-wide" label="급여구분" name="category" required>
                    <Radio.Group classNames={radioClasses} aria-label="급여구분" name="category" options={['퇴직급여', '퇴직격려']} />
                </Form.Item>
                <div className={`form-grid form-wide ${styles.criteria}`}>
                    <Form.Item label="기준급여 정의" name="base" required>
                        <Select disabled options={[{ value: initialValues.base, label: initialValues.base }]} />
                    </Form.Item>
                    <Form.Item label="기산기간 정의" name="start" required>
                        <Radio.Group classNames={radioClasses} aria-label="기산기간 정의" name="start" options={['기산일', '입사일']} />
                    </Form.Item>
                    <Form.Item label="기산기간 계산기준" name="calculation" required>
                        <Select options={[
                            { value: '일할계산', label: '일할계산' },
                            { value: '월할계산', label: '월할계산' },
                        ]} />
                    </Form.Item>
                    <Form.Item label="수급자격년수" name="years" rules={[
                        { type: 'integer', required: true, min: 0, message: '0 이상의 연수를 입력하세요.' },
                    ]}>
                        <InputNumber classNames={numberClasses} min={0} controls={false} suffix="년" />
                    </Form.Item>
                </div>
                <Form.Item label="지급률 설계" name="method" required>
                    <Radio.Group classNames={radioClasses} aria-label="지급률 설계" name="method" options={[
                        '단수제',
                        { label: '누진제', value: '누진제', disabled: true },
                        { label: '자유산식', value: '자유산식', disabled: true },
                    ]} />
                </Form.Item>
                <Form.Item label="근무원가 할당방식" name="allocation" required>
                    <Radio.Group classNames={radioClasses} aria-label="근무원가 할당방식" name="allocation" options={['기산기간', '지급률']} />
                </Form.Item>
                <Form.Item className="form-wide" label="지급배수" htmlFor="benefit-form_multiplier" required>
                    <div className={styles.multiplier}>
                        기준급여의
                        <Form.Item name="multiplier"
                            rules={[{ type: 'number', required: true, min: 0, message: '배수를 입력하세요.' }]}>
                            <InputNumber classNames={numberClasses} min={0} controls={false} suffix="배" />
                        </Form.Item>
                        <span>가 퇴직금으로 지급됩니다.</span>
                    </div>
                </Form.Item>
            </Form>
        </ConfigProvider>
    )
}
