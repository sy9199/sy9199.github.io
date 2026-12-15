import { OverviewGuide } from './OverviewGuide'
import { ConfigGuide } from './ConfigGuide'
import { TokensGuide } from './TokensGuide'
import { ThemeGuide } from './ThemeGuide'
import { StyleGuide } from './StyleGuide'
import { StyleComparisonGuide } from './StyleComparisonGuide'
import { FormGuide } from './FormGuide'
import { HookFormGuide } from './HookFormGuide'

export const antdTopics = [
  { path: 'overview', title: 'Overview', Page: OverviewGuide },
  { path: 'config-provider', title: 'ConfigProvider', Page: ConfigGuide },
  { path: 'design-token', title: 'Design Token', Page: TokensGuide },
  { path: 'theme', title: 'Theme', Page: ThemeGuide },
  { path: 'custom-style', title: 'Custom Style', Page: StyleGuide },
  { path: 'style-comparison', title: '스타일 작성 방식 비교', Page: StyleComparisonGuide },
  { path: 'form', title: 'Form', Page: FormGuide },
  { path: 'react-hook-form', title: 'React Hook Form 연동', Page: HookFormGuide },
]
