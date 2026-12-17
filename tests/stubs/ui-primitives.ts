/**
 * 运行锁定版本发布包中的真实表单模型和输入控件。
 *
 * dsh 0.2.3+ / 0.3.0 起 `@deepseek-ai/dsh-client-ui-primitives` 是 `immediately` 动态插件包：
 * 包根 `lib/index.js` 只导出空的 `apply`，值与类型都落在 `/client`，且 client bundle 由
 * rolldown 打包、不再带 `//#region` 注释可切。因此这里不再切片发布产物，而是从包内随发的
 * `src/` 直接导入那两个模块；组件替身与类型重导出仍由本文件提供。
 *
 * `fields.tsx` 经 `../Tag.tsx` 间接依赖 `clsx`——那是上游的 devDependency（构建期内联，
 * 不随包安装），因此本包把 `clsx` 列为自己的 devDependency。
 */
import { createRequire } from 'node:module'
import type * as Primitives from '@deepseek-ai/dsh-client-ui-primitives/client'

export type {
  SettingsFormPathOp, SettingsFormScopeSnapshot, SettingsFormScope, SettingsFieldSpec,
  SettingsFieldState, SettingsFormShell, SettingsFormActions,
} from '@deepseek-ai/dsh-client-ui-primitives/client'

const require = createRequire(import.meta.url)
const SETTINGS_FORM = '@deepseek-ai/dsh-client-ui-primitives/src/client/settings-form'

export function Tag(_props: unknown): unknown { return null }
export function Switch(_props: unknown): unknown { return null }
export function IconChevronDownOutlineRegular(_props: unknown): unknown { return null }
export function IconChevronRightOutlineRegular(_props: unknown): unknown { return null }
export function SettingsForm(_props: unknown): unknown { return null }

/** 本仓库用到的发布包导出；类型取自包根声明的同一份接口。 */
type SettingsFormValues = Pick<typeof Primitives,
  'SettingsFormModel' | 'settingsTextField' | 'settingsNumberField' | 'SettingsSecretField' | 'SettingsValueField'>

const model = await import(require.resolve(`${SETTINGS_FORM}/form-model.ts`)) as unknown as
  Pick<SettingsFormValues, 'SettingsFormModel' | 'settingsTextField' | 'settingsNumberField'>
const fields = await import(require.resolve(`${SETTINGS_FORM}/fields.tsx`)) as unknown as
  Pick<SettingsFormValues, 'SettingsSecretField' | 'SettingsValueField'>

export const { SettingsFormModel, settingsTextField, settingsNumberField } = model
export const { SettingsSecretField, SettingsValueField } = fields
