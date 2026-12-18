import { ButtonGuide } from './ButtonGuide'
import { IconGuide } from './IconGuide'
import { CheckboxGuide } from './CheckboxGuide'
import { RadioGuide } from './RadioGuide'
import { TextareaGuide } from './TextareaGuide'
import { InputGuide } from './InputGuide'
import { SelectGuide } from './SelectGuide'

export const componentTopics = [
  { path: 'select', title: 'Select', Page: SelectGuide },
  { path: 'input', title: 'Input', Page: InputGuide },
  { path: 'textarea', title: 'Textarea', Page: TextareaGuide },
  { path: 'radio', title: 'Radio', Page: RadioGuide },
  { path: 'checkbox', title: 'Checkbox', Page: CheckboxGuide },
  { path: 'icon', title: 'Icon', Page: IconGuide },
  { path: 'button', title: 'Button', Page: ButtonGuide },
]
