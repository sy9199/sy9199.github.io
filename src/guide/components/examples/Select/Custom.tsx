import { useState } from 'react'
import { Switch } from 'antd'
import { CodeSelect, type CodeItem } from '@/components/common/Select/CodeSelect'

const codes: CodeItem[] = [
    { group: 'team', code: 'D01', name: '개발팀', active: true },
    { group: 'team', code: 'D02', name: '기획팀', active: true },
    { group: 'team', code: 'D03', name: '폐지된 팀', active: false },
    { group: 'role', code: 'R01', name: '관리자', active: true },
    { group: 'role', code: 'R02', name: '담당자', active: true },
]

export default function Custom() {
    const [group, setGroup] = useState('team')
    const [selected, setSelected] = useState<CodeItem>()

    return (
        <>
            <div className="button-group">
                <Switch aria-label="직무 코드 사용" checked={group === 'role'} onChange={checked => {
                    setGroup(checked ? 'role' : 'team')
                    setSelected(undefined)
                }} />
                직무 코드 사용
            </div>
            <div className="form-field">
                <label className="field-label" htmlFor="code-select">{group === 'team' ? '팀' : '직무'}</label>
                <CodeSelect id="code-select" codes={codes} group={group} value={selected?.code}
                    onCodeChange={setSelected} allowClear placeholder="코드를 선택하세요"
                    showSearch={{ optionFilterProp: 'label' }} />
            </div>
            <output>{selected ? selected.name + ' · 저장할 코드 ' + selected.code : '미선택'}</output>
        </>
    )
}
