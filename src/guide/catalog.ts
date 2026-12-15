import { AntDesignOutlined, AppstoreOutlined, CodeOutlined, FormOutlined } from '@ant-design/icons'
import type { ComponentType } from 'react'
import { antdTopics } from './antd/topics'
import { componentTopics } from './components/topics'
import { nativeTopics } from './native/topics'
import { typescriptTopics } from './typescript/topics'

type Topic = {
  path: string
  title: string
  Page: ComponentType
}

export const groups = [
  {
    path: 'antd', title: 'Ant Design', Icon: AntDesignOutlined,
    description: '테마 설정부터 폼 연동까지 Ant Design의 활용법을 살펴봅니다.',
    topics: antdTopics,
  },
  {
    path: 'components', title: 'Components', Icon: AppstoreOutlined,
    description: 'Ant Design 기본 사용, 스타일 변경과 업무 기능 확장을 비교합니다.',
    topics: componentTopics,
  },
  {
    path: 'native', title: 'Native Components', Icon: FormOutlined,
    description: 'HTML 폼 요소를 React로 제어하고 CSS Modules로 꾸며 봅니다.',
    topics: nativeTopics,
  },
  {
    path: 'typescript', title: 'TypeScript', Icon: CodeOutlined,
    description: 'JavaScript와 비교하며 React에 필요한 타입을 익힙니다.',
    topics: typescriptTopics,
  },
]

export const pages = groups.flatMap(group =>
  group.topics.map(({ path, title, Page }: Topic) => ({
    path: group.path + '/' + path, title, group, Page,
  })),
)
