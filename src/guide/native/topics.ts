import { CheckboxGuide } from './CheckboxGuide'
import { InputGuide } from './InputGuide'
import { RadioGuide } from './RadioGuide'
import { SelectGuide } from './SelectGuide'
import { TextareaGuide } from './TextareaGuide'

export const nativeTopics = [
    { path: 'input', title: 'Input', Page: InputGuide },
    { path: 'select', title: 'Select', Page: SelectGuide },
    { path: 'textarea', title: 'Textarea', Page: TextareaGuide },
    { path: 'radio', title: 'Radio', Page: RadioGuide },
    { path: 'checkbox', title: 'Checkbox', Page: CheckboxGuide },
]
