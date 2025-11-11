import { dict as en } from "../en/entry"

const home = {
  ...en.home,
  toolbar: {
    ...en.home.toolbar,
    baidu_save_share: "保存百度分享",
    baidu_save_share_link: "分享链接",
    baidu_save_share_placeholder: "请输入百度分享链接",
    baidu_save_share_password: "提取码",
    baidu_save_share_password_placeholder: "输入提取码（可选）",
  },
}

export const dict = {
  ...en,
  home,
}
