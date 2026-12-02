import type { Plugin } from 'vite'

/**
 * 将 form-create 设计器右侧「组件样式配置」从组件配置中拆成独立 Tab。
 * 依赖 @form-create/designer 3.4.x 的编译产物结构；升级设计器后需核对补丁是否仍命中。
 */
export function patchFcDesignerCode(code: string): string {
  if (code.includes('_fc-r-tab-style') && code.includes('activeTab === "style"')) {
    return code
  }

  let next = code

  const tabsNeedle =
    'onClick: i[19] || (i[19] = (Q) => e.activeTab = "props")\n                          }, ye(e.t("designer.component")), 3)) : Ce("", !0),\n                          !e.config || e.config.showFormConfig !== !1 ? (ee(), pe("div", {\n                            key: 1,\n                            class: Ye(["_fc-r-tab", { active: e.activeTab === "form" && (!!e.activeRule || e.customForm.isShow) }]),\n                            onClick: i[20] || (i[20] = (Q) => e.activeTab = "form")\n                          }, ye(e.t("designer.form")), 3)) : Ce("", !0)'
  const tabsReplacement =
    'onClick: i[19] || (i[19] = (Q) => e.activeTab = "props")\n                          }, ye(e.t("designer.component")), 3)) : Ce("", !0),\n                          !!e.activeRule || e.customForm.isShow || e.config && e.config.showFormConfig === !1 ? (ee(), pe("div", {\n                            key: 2,\n                            class: Ye(["_fc-r-tab", { active: e.activeTab === "style" }]),\n                            onClick: i[54] || (i[54] = (Q) => e.activeTab = "style")\n                          }, ye(e.t("designer.style")), 3)) : Ce("", !0),\n                          !e.config || e.config.showFormConfig !== !1 ? (ee(), pe("div", {\n                            key: 1,\n                            class: Ye(["_fc-r-tab", { active: e.activeTab === "form" && (!!e.activeRule || e.customForm.isShow) }]),\n                            onClick: i[20] || (i[20] = (Q) => e.activeTab = "form")\n                          }, ye(e.t("designer.form")), 3)) : Ce("", !0)'
  if (!next.includes(tabsNeedle)) {
    return code
  }
  next = next.replace(tabsNeedle, tabsReplacement)

  const styleInGridNeedle =
    'Y("div", jw, [\n                              e.styleForm.isShow ? (ee(), Ee(F, {\n                                key: 0,\n                                id: "_fd-config-style"\n                              }, {\n                                default: Z(() => [\n                                  Re(ye(e.t("designer.style")), 1)\n                                ]),\n                                _: 1\n                              })) : Ce("", !0),\n                              Fn(le(P, {\n                                rule: e.styleForm.rule,\n                                option: e.styleForm.options,\n                                modelValue: e.styleForm.value,\n                                onChange: e.styleChange,\n                                api: e.styleForm.api,\n                                "onUpdate:api": i[30] || (i[30] = (Q) => e.styleForm.api = Q)\n                              }, null, 8, ["rule", "option", "modelValue", "onChange", "api"]), [\n                                [Gn, e.styleForm.isShow]\n                              ])\n                            ]),'
  if (!next.includes(styleInGridNeedle)) {
    return code
  }
  next = next.replace(styleInGridNeedle, '')

  const propsShowNeedle = '[Gn, e.activeTab === "props"]\n                      ])'
  const styleTabPanel = `[Gn, e.activeTab === "props"]
                      ]),
                      Fn((ee(), Ee(_, {
                        class: "_fc-r-tab-style",
                        key: e.activeRule ? "style-" + e.activeRule._fc_id : "style"
                      }, {
                        default: Z(() => [
                          Fn(le(P, {
                            rule: e.styleForm.rule,
                            option: e.styleForm.options,
                            modelValue: e.styleForm.value,
                            onChange: e.styleChange,
                            api: e.styleForm.api,
                            "onUpdate:api": i[30] || (i[30] = (Q) => e.styleForm.api = Q)
                          }, null, 8, ["rule", "option", "modelValue", "onChange", "api"]), [
                            [Gn, e.styleForm.isShow]
                          ])
                        ]),
                        _: 1
                      })), [
                        [Gn, e.activeTab === "style"]
                      ])`
  if (!next.includes(propsShowNeedle)) {
    return code
  }
  next = next.replace(propsShowNeedle, styleTabPanel)

  next = next.replace(
    'const $ = ["base", "props", "style", "event", "validate"];',
    'const $ = ["base", "props", "event", "validate"];'
  )
  return next
}

export function createFcDesignerStyleTabPlugin(): Plugin {
  return {
    name: 'fc-designer-style-tab',
    enforce: 'pre',
    transform(code, id) {
      const normalized = id.replace(/\\/g, '/')
      if (!normalized.includes('@form-create/designer/dist/index.es.js')) {
        return
      }
      const patched = patchFcDesignerCode(code)
      if (patched === code) {
        return
      }
      return { code: patched, map: null }
    }
  }
}
