import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import Aura from '@primeuix/themes/aura'
import PrimeVue from 'primevue/config'
import ConfirmationService from 'primevue/confirmationservice'
import DialogService from 'primevue/dialogservice'
import ToastService from 'primevue/toastservice'

// Components
import InputGroup from 'primevue/inputgroup'
import InputGroupAddon from 'primevue/inputgroupaddon'
import Password from 'primevue/password'
import Button from 'primevue/button'
import ButtonGroup from 'primevue/buttongroup'
import SplitButton from 'primevue/splitbutton'
import Toast from 'primevue/toast'
import Rating from 'primevue/rating'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import ColumnGroup from 'primevue/columngroup'
import Row from 'primevue/row'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import MultiSelect from 'primevue/multiselect'
import DatePicker from 'primevue/datepicker'
import Checkbox from 'primevue/checkbox'
import RadioButton from 'primevue/radiobutton'
import ToggleSwitch from 'primevue/toggleswitch'
import Textarea from 'primevue/textarea'
import InputNumber from 'primevue/inputnumber'
import Slider from 'primevue/slider'
import Knob from 'primevue/knob'
import ColorPicker from 'primevue/colorpicker'
import AutoComplete from 'primevue/autocomplete'
import TreeSelect from 'primevue/treeselect'
import Listbox from 'primevue/listbox'
import SelectButton from 'primevue/selectbutton'
import ToggleButton from 'primevue/togglebutton'
import Panel from 'primevue/panel'
import Fieldset from 'primevue/fieldset'
import Card from 'primevue/card'
import Accordion from 'primevue/accordion'
import AccordionPanel from 'primevue/accordionpanel'
import AccordionHeader from 'primevue/accordionheader'
import AccordionContent from 'primevue/accordioncontent'
import Dialog from 'primevue/dialog'
import Drawer from 'primevue/drawer'
import Popover from 'primevue/popover'
import Tooltip from 'primevue/tooltip'
import Tag from 'primevue/tag'
import Badge from 'primevue/badge'
import Message from 'primevue/message'
import InlineMessage from 'primevue/inlinemessage'
import ProgressBar from 'primevue/progressbar'
import ProgressSpinner from 'primevue/progressspinner'
import Skeleton from 'primevue/skeleton'
import Avatar from 'primevue/avatar'
import AvatarGroup from 'primevue/avatargroup'
import Chip from 'primevue/chip'
import Divider from 'primevue/divider'
import Menubar from 'primevue/menubar'
import Menu from 'primevue/menu'
import TieredMenu from 'primevue/tieredmenu'
import MegaMenu from 'primevue/megamenu'
import PanelMenu from 'primevue/panelmenu'
import ContextMenu from 'primevue/contextmenu'
import Breadcrumb from 'primevue/breadcrumb'
import Steps from 'primevue/steps'
import TabMenu from 'primevue/tabmenu'
import Toolbar from 'primevue/toolbar'
import Tree from 'primevue/tree'
import TreeTable from 'primevue/treetable'
import Timeline from 'primevue/timeline'
import FileUpload from 'primevue/fileupload'
import Image from 'primevue/image'
import Galleria from 'primevue/galleria'
import Carousel from 'primevue/carousel'
import Chart from 'primevue/chart'
import MeterGroup from 'primevue/metergroup'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import FloatLabel from 'primevue/floatlabel'
import IftaLabel from 'primevue/iftalabel'
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import TabPanels from 'primevue/tabpanels'
import TabPanel from 'primevue/tabpanel'
import Stepper from 'primevue/stepper'
import StepList from 'primevue/steplist'
import Step from 'primevue/step'
import StepPanels from 'primevue/steppanels'
import StepPanel from 'primevue/steppanel'
import ConfirmDialog from 'primevue/confirmdialog'
import ConfirmPopup from 'primevue/confirmpopup'
import SpeedDial from 'primevue/speeddial'
import Dock from 'primevue/dock'
import ScrollTop from 'primevue/scrolltop'
import ScrollPanel from 'primevue/scrollpanel'
import Splitter from 'primevue/splitter'
import SplitterPanel from 'primevue/splitterpanel'
import DataView from 'primevue/dataview'
import OrderList from 'primevue/orderlist'
import PickList from 'primevue/picklist'
import VirtualScroller from 'primevue/virtualscroller'
import InputOtp from 'primevue/inputotp'
import InputChips from 'primevue/inputchips'
import CascadeSelect from 'primevue/cascadeselect'
import Fluid from 'primevue/fluid'

// Directives
import StyleClass from 'primevue/styleclass'
import BadgeDirective from 'primevue/badgedirective'
import Ripple from 'primevue/ripple'
import FocusTrap from 'primevue/focustrap'
import AnimateOnScroll from 'primevue/animateonscroll'

import { createPinia } from 'pinia'

import '@/assets/tailwind.css'
import '@/assets/styles.scss'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: '.app-dark',
        },
    },
})
app.use(ToastService)
app.use(ConfirmationService)
app.use(DialogService)

// Register Directives
app.directive('tooltip', Tooltip)
app.directive('styleclass', StyleClass)
app.directive('badge', BadgeDirective)
app.directive('ripple', Ripple)
app.directive('focustrap', FocusTrap)
app.directive('animateonscroll', AnimateOnScroll)

// Register Components
app.component('Button', Button)
app.component('ButtonGroup', ButtonGroup)
app.component('SplitButton', SplitButton)
app.component('Toast', Toast)
app.component('Rating', Rating)
app.component('DataTable', DataTable)
app.component('Column', Column)
app.component('ColumnGroup', ColumnGroup)
app.component('Row', Row)
app.component('InputText', InputText)
app.component('Select', Select)
app.component('MultiSelect', MultiSelect)
app.component('DatePicker', DatePicker)
app.component('Checkbox', Checkbox)
app.component('RadioButton', RadioButton)
app.component('ToggleSwitch', ToggleSwitch)
app.component('Textarea', Textarea)
app.component('InputNumber', InputNumber)
app.component('Slider', Slider)
app.component('Knob', Knob)
app.component('ColorPicker', ColorPicker)
app.component('AutoComplete', AutoComplete)
app.component('TreeSelect', TreeSelect)
app.component('Listbox', Listbox)
app.component('SelectButton', SelectButton)
app.component('ToggleButton', ToggleButton)
app.component('Panel', Panel)
app.component('Fieldset', Fieldset)
app.component('Card', Card)
app.component('Accordion', Accordion)
app.component('AccordionPanel', AccordionPanel)
app.component('AccordionHeader', AccordionHeader)
app.component('AccordionContent', AccordionContent)
app.component('Dialog', Dialog)
app.component('Drawer', Drawer)
app.component('Popover', Popover)
app.component('Tag', Tag)
app.component('Badge', Badge)
app.component('Message', Message)
app.component('InlineMessage', InlineMessage)
app.component('ProgressBar', ProgressBar)
app.component('ProgressSpinner', ProgressSpinner)
app.component('Skeleton', Skeleton)
app.component('Avatar', Avatar)
app.component('AvatarGroup', AvatarGroup)
app.component('Chip', Chip)
app.component('Divider', Divider)
app.component('Menubar', Menubar)
app.component('Menu', Menu)
app.component('TieredMenu', TieredMenu)
app.component('MegaMenu', MegaMenu)
app.component('PanelMenu', PanelMenu)
app.component('ContextMenu', ContextMenu)
app.component('Breadcrumb', Breadcrumb)
app.component('Steps', Steps)
app.component('TabMenu', TabMenu)
app.component('Toolbar', Toolbar)
app.component('Tree', Tree)
app.component('TreeTable', TreeTable)
app.component('Timeline', Timeline)
app.component('FileUpload', FileUpload)
app.component('Image', Image)
app.component('Galleria', Galleria)
app.component('Carousel', Carousel)
app.component('Chart', Chart)
app.component('MeterGroup', MeterGroup)
app.component('IconField', IconField)
app.component('InputIcon', InputIcon)
app.component('FloatLabel', FloatLabel)
app.component('IftaLabel', IftaLabel)
app.component('Tabs', Tabs)
app.component('TabList', TabList)
app.component('Tab', Tab)
app.component('TabPanels', TabPanels)
app.component('TabPanel', TabPanel)
app.component('Stepper', Stepper)
app.component('StepList', StepList)
app.component('Step', Step)
app.component('StepPanels', StepPanels)
app.component('StepPanel', StepPanel)
app.component('ConfirmDialog', ConfirmDialog)
app.component('ConfirmPopup', ConfirmPopup)
app.component('SpeedDial', SpeedDial)
app.component('Dock', Dock)
app.component('ScrollTop', ScrollTop)
app.component('ScrollPanel', ScrollPanel)
app.component('Splitter', Splitter)
app.component('SplitterPanel', SplitterPanel)
app.component('DataView', DataView)
app.component('OrderList', OrderList)
app.component('PickList', PickList)
app.component('VirtualScroller', VirtualScroller)
app.component('InputOtp', InputOtp)
app.component('InputChips', InputChips)
app.component('CascadeSelect', CascadeSelect)
app.component('Fluid', Fluid)
app.component('InputGroup', InputGroup)
app.component('InputGroupAddon', InputGroupAddon)
app.component('Password', Password)
app.mount('#app')