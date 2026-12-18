import { useTabState } from '@/components/layout/useTabState'
import { ArrowLeftOutlined, UserAddOutlined } from '@ant-design/icons'
import { Button, Card, ConfigProvider, Divider, Form, Input, Typography } from 'antd'
import { useLayoutEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ConsentCheckbox } from '@/components/common/Checkbox/ConsentCheckbox'
import { FormattedInput } from '@/components/common/Input/FormattedInput'
import { bindClassNames } from '@/utils/classNames'
import { useMembers, type Member } from './members'
import styles from './Member.module.css'

const cx = bindClassNames(styles)

// 가입할 때만 검사하는 비밀번호와 동의 항목을 회원 기본 정보와 구분한다.
type SignupValues = Pick<Member, 'name' | 'email' | 'phone'> & {
    password: string
    confirmPassword: string
    consent: boolean
}

// Form.Item의 onChange에 화면 표시값 대신 숫자 원문을 전달한다.
function PhoneField({ value = '', onChange, ...props }: { value?: string, onChange?: (digits: string) => void }) {
    return (
        <FormattedInput {...props} format="phone" autoComplete="tel-national" placeholder="010-0000-0000"
            value={value} onValueChange={digits => onChange?.(digits)} />
    )
}

export function MemberSignupPage() {
    const navigate = useNavigate()
    // 비밀번호와 동의는 탭을 바꿀 때 보관하지 않는다.
    const [draft, setDraft] = useTabState<Partial<Pick<SignupValues, 'name' | 'email' | 'phone'>>>('draft', {})
    const [form] = Form.useForm<SignupValues>()
    const { members, addMember } = useMembers()

    const [initialDraft] = useState(draft)
    useLayoutEffect(() => form.setFieldsValue(initialDraft), [form, initialDraft])

    function signup({ name, email, phone }: SignupValues) {
        addMember({ name, email, phone })
        setDraft({})
        navigate('/members', { replace: true })
        window.scrollTo(0, 0)
    }

    return (
        <div className={cx('content-area signup')}>
            <div className="page-heading">
                <Typography.Title level={1} className="page-title">회원가입</Typography.Title>
                <Link to="/members"><ArrowLeftOutlined /> 회원 목록</Link>
            </div>
            <ConfigProvider theme={{
                token: { controlHeight: 40 },
                components: { Form: { itemMarginBottom: 0 } },
            }}>
                <Card>
                    <Form<SignupValues> name="signup" layout="vertical" onFinish={signup}
                        initialValues={{ consent: false }}
                        form={form}
                        onValuesChange={(_, { name, email, phone }) => setDraft({ name, email, phone })}
                        onReset={() => setDraft({})}
                        scrollToFirstError={{ focus: true }} noValidate>
                        <div className="form-grid">
                            <div className="form-wide">
                                <Typography.Title level={2} className={cx('sectionTitle')}>기본 정보</Typography.Title>
                                <Typography.Text type="secondary">
                                    회원가입 예시 화면입니다. 실제 개인정보와 비밀번호는 입력하지 마세요.
                                </Typography.Text>
                            </div>
                            <Form.Item label="이름" name="name" rules={[
                                { required: true, whitespace: true, message: '이름을 입력해 주세요.' },
                            ]}>
                                <Input autoComplete="name" placeholder="홍길동" maxLength={30} />
                            </Form.Item>
                            <Form.Item label="휴대전화" name="phone" validateFirst rules={[
                                { required: true, message: '휴대전화 번호를 입력해 주세요.' },
                                { pattern: /^010\d{8}$/, message: '010으로 시작하는 11자리를 입력해 주세요.' },
                            ]}>
                                <PhoneField />
                            </Form.Item>
                            <Form.Item className="form-wide" label="이메일" name="email" validateFirst rules={[
                                { required: true, whitespace: true, message: '이메일을 입력해 주세요.' },
                                { type: 'email', transform: value => value.trim(), message: '이메일 형식을 확인해 주세요.' },
                                {
                                    validator: (_, value: string) => members.some(member => member.email === value.trim().toLowerCase())
                                        ? Promise.reject(new Error('이미 가입한 이메일입니다.'))
                                        : Promise.resolve(),
                                },
                            ]}>
                                <Input type="email" autoComplete="email" placeholder="name@example.com" maxLength={254} />
                            </Form.Item>
                        </div>

                        <Divider />
                        <div className="form-grid">
                            <Typography.Title level={2} className={cx('form-wide sectionTitle')}>비밀번호 설정</Typography.Title>
                            <Form.Item name="password" label="비밀번호" validateFirst rules={[
                                { required: true, whitespace: true, message: '비밀번호를 입력해 주세요.' },
                                { min: 8, message: '비밀번호는 8자 이상 입력해 주세요.' },
                            ]}>
                                <Input.Password autoComplete="new-password" placeholder="8자 이상 입력" />
                            </Form.Item>
                            <Form.Item name="confirmPassword" label="비밀번호 확인" dependencies={['password']}
                                validateFirst rules={[
                                    { required: true, message: '비밀번호를 한 번 더 입력해 주세요.' },
                                    ({ getFieldValue }) => ({
                                        validator: (_, value: string) => value === getFieldValue('password')
                                            ? Promise.resolve()
                                            : Promise.reject(new Error('비밀번호가 일치하지 않습니다.')),
                                    }),
                                ]}>
                                <Input.Password autoComplete="new-password" placeholder="비밀번호 다시 입력" />
                            </Form.Item>
                        </div>

                        <Divider />
                        <Form.Item name="consent" valuePropName="checked"
                            rules={[{ type: 'enum', enum: [true], message: '회원 정보 표시에 동의해 주세요.' }]}>
                            <ConsentCheckbox requiredMark aria-required="true"
                                description="이름, 휴대전화, 이메일은 새로고침 전까지 목록에 표시됩니다. 비밀번호는 저장하지 않습니다.">
                                회원 목록에 입력한 정보를 표시하는 데 동의합니다.
                            </ConsentCheckbox>
                        </Form.Item>
                        <div className={cx('button-group buttons-end actions')}>
                            <Button data-button="neutral" htmlType="reset">초기화</Button>
                            <Button data-button="primary" type="primary" htmlType="submit" icon={<UserAddOutlined />}>가입하기</Button>
                        </div>
                    </Form>
                </Card>
            </ConfigProvider>
        </div>
    )
}
