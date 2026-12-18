import { UploadOutlined } from '@ant-design/icons'
import { Button, Checkbox, DatePicker, Form, Input, Radio, Select, Switch, Upload } from 'antd'
import { LimitedTextarea } from '@/components/common/Textarea/LimitedTextarea'

const departments = ['기획팀', '개발팀', '운영팀'].map(value => ({ value, label: value }))

export function FormPage() {
    return (
        <Form layout="vertical" component={false}>
            <section>
                <h2>Input · 한 줄 입력</h2>
                <div className="form-grid">
                    <Form.Item label="기본" htmlFor="name">
                        <Input id="name" placeholder="이름 입력" allowClear />
                    </Form.Item>
                    <Form.Item label="필수" htmlFor="subject" required>
                        <Input id="subject" required placeholder="제목 입력" />
                    </Form.Item>
                    <Form.Item label="읽기 전용" htmlFor="member">
                        <Input id="member" readOnly value="홍길동" />
                    </Form.Item>
                    <Form.Item label="비활성화" htmlFor="number">
                        <Input id="number" disabled value="자동 부여" />
                    </Form.Item>
                    <Form.Item label="오류" htmlFor="email" validateStatus="error" help="이메일 형식을 확인하세요.">
                        <Input id="email" type="email" defaultValue="user@" aria-invalid />
                    </Form.Item>
                </div>
            </section>
            <section>
                <h2>Textarea · 여러 줄 입력</h2>
                <div className="form-grid">
                    <Form.Item label="기본" htmlFor="memo">
                        <Input.TextArea id="memo" rows={3} placeholder="메모 입력" />
                    </Form.Item>
                    <Form.Item label="글자 수 제한" htmlFor="reason">
                        <LimitedTextarea id="reason" rows={3} limit={100} description="변경 사유를 입력하세요." />
                    </Form.Item>
                </div>
            </section>
            <section>
                <h2>Select · Datepicker</h2>
                <div className="form-grid">
                    <Form.Item label="부서" htmlFor="department">
                        <Select id="department" placeholder="부서 선택" options={departments} allowClear />
                    </Form.Item>
                    <div className="form-field">
                        <label className="field-label" htmlFor="start">시작일</label>
                        <DatePicker id="start" placeholder="날짜 선택" />
                    </div>
                </div>
            </section>
            <section>
                <h2>Radio · Checkbox · Switch</h2>
                <div className="form-grid">
                    <Form.Item label="단일 선택">
                        <Radio.Group aria-label="공개 범위" defaultValue="전체" options={['전체', '부서', '개인']} />
                    </Form.Item>
                    <Form.Item label="다중 선택">
                        <Checkbox.Group aria-label="알림 수단" options={['이메일', '문자', '앱']} defaultValue={['앱']} />
                    </Form.Item>
                    <Form.Item label="알림 받기" htmlFor="notify">
                        <Switch id="notify" defaultChecked />
                    </Form.Item>
                    <Form.Item label="비활성화">
                        <Checkbox checked disabled>동의 완료</Checkbox>
                    </Form.Item>
                </div>
            </section>
            <section>
                <h2>File Upload · 첨부파일</h2>
                <Upload beforeUpload={() => false} maxCount={1}>
                    <Button data-button="secondary" icon={<UploadOutlined />}>파일 선택</Button>
                </Upload>
                <p className="page-description">파일 1개를 선택할 수 있습니다. 서버로 전송되지 않습니다.</p>
            </section>
        </Form>
    )
}
