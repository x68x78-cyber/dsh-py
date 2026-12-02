export const name = 'moments-workbench'
export const inject = []
export const Config = undefined

export function apply(ctx) {
  // 本工作台的业务数据全部保存在客户端 localStorage，服务端不持久化业务数据。
  // 服务端入口仅用于满足 DSH 插件包格式要求，不注册任何宿主服务。
}