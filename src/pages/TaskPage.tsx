import { useTabState } from '@/components/layout/useTabState'
import { PlusOutlined } from '@ant-design/icons'
// import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Button, Card, Input, Table, Tag, Typography } from 'antd'
import dayjs from 'dayjs'
import { Controller, useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
// import { z } from 'zod'

// 개발 단계에서 Zod를 연결할 때 아래 스키마와 resolver를 활성화하고 TaskInput을 추론 타입으로 교체한다.
// const taskSchema = z.object({
//   title: z.string().trim().min(1, '작업 이름을 입력해 주세요.').max(60, '60자 이하로 입력해 주세요.'),
// })
// type TaskInput = z.infer<typeof taskSchema>

// 퍼블리싱 예제에서는 작업 이름만 입력받는다.
type TaskInput = Pick<Task, 'title'>
type Task = {
  id: string
  title: string
  status: '대기' | '진행 중' | '완료'
  createdAt: string
  path?: string
}

const taskKey = ['tasks']
const sampleTasks: Task[] = [
  { id: 'benefits', title: '급여 등록/수정', status: '진행 중', createdAt: '2026-12-15', path: '/benefits' },
  { id: 'member-signup', title: '회원가입', status: '완료', createdAt: '2026-12-15', path: '/members/signup' },
  { id: 'members', title: '회원 목록', status: '완료', createdAt: '2026-12-15', path: '/members' },
  { id: 'members-list2', title: '회원 목록 2', status: '완료', createdAt: '2026-12-15', path: '/members/list2' },
  { id: 'members-manage', title: '회원 관리', status: '완료', createdAt: '2026-12-15', path: '/members/manage' },
//   { id: 'sample-1', title: '공통 레이아웃 구성', status: '완료', createdAt: '2026-12-09' },
//   { id: 'sample-2', title: '작업 목록 화면 검토', status: '진행 중', createdAt: '2026-12-10' },
//   { id: 'sample-3', title: '입력 폼 접근성 확인', status: '대기', createdAt: '2026-12-11' },
]
const statusColors = { 대기: 'default', '진행 중': 'processing', 완료: 'success' }

export function TaskPage() {
  const [draft, setDraft] = useTabState('title', '')
  const queryClient = useQueryClient()
  const { data: tasks } = useQuery({
    queryKey: taskKey,
    queryFn: () => sampleTasks,
    initialData: sampleTasks,
    staleTime: Infinity,
    gcTime: Infinity,
  })
  const { control, handleSubmit, reset } = useForm<TaskInput>({
    // resolver: zodResolver(taskSchema),
    defaultValues: { title: draft },
  })

  function addTask({ title }: TaskInput) {
    const task: Task = {
      id: crypto.randomUUID(),
      title,
      status: '대기',
      createdAt: dayjs().format('YYYY-MM-DD'),
    }
    queryClient.setQueryData<Task[]>(taskKey, (current = []) => [task, ...current])
    setDraft('')
    reset({ title: '' })
  }

  return (
    <>
      <Typography.Title level={1} className="page-title">작업 목록</Typography.Title>
      <Typography.Paragraph type="secondary">
        샘플 작업을 확인하고 새 작업을 추가해 보세요. 추가한 작업은 새로고침하면 초기화됩니다.
      </Typography.Paragraph>
      <Card className="form-panel">
        <form onSubmit={handleSubmit(addTask)}>
          <label className="field-label" htmlFor="task-title">작업 이름</label>
          <div className="form-row">
            <Controller
              name="title"
              control={control}
              render={({ field, fieldState }) => (
                <div className="form-field">
                  <Input
                    {...field}
                    onChange={event => {
                      field.onChange(event)
                      setDraft(event.target.value)
                    }}
                    id="task-title"
                    placeholder="예: 필터 UI 검토"
                    status={fieldState.invalid ? 'error' : undefined}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={fieldState.error ? 'task-title-error' : undefined}
                  />
                  {fieldState.error && (
                    <Typography.Text id="task-title-error" type="danger" role="alert">
                      {fieldState.error.message}
                    </Typography.Text>
                  )}
                </div>
              )}
            />
            <Button data-button="primary" type="primary" htmlType="submit" icon={<PlusOutlined />}>추가</Button>
          </div>
        </form>
      </Card>
      <Table<Task> className="fill-table"
        rowKey="id"
        dataSource={tasks}
        pagination={false}
        scroll={{ x: 460, y: '100%' }}
        columns={[
          {
            title: '작업',
            dataIndex: 'title',
            render: (_, task) => task.path ? <Link to={task.path}>{task.title}</Link> : task.title,
          },
          {
            title: '상태',
            dataIndex: 'status',
            width: 110,
            render: (_, { status }) => <Tag color={statusColors[status]}>{status}</Tag>,
          },
          {
            title: '등록일',
            dataIndex: 'createdAt',
            width: 125,
            render: (_, { createdAt }) => dayjs(createdAt).format('YYYY.MM.DD'),
          },
        ]}
      />
    </>
  )
}
