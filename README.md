# CommandCode 套餐用量

在 DSH 界面右下角显示 CommandCode 套餐的实时用量面板。

## 安装

发布包名：`@ghyhc/dsh-commandcode-usage`

```sh
dsh plugin add "github:GHYHC/dsh-commandcode-usage"
```

安装后重启或刷新 DSH，然后在右下角查看胶囊。使用前需要在 DSH 凭据中配置 `COMMANDCODE_API_KEY`（或在插件配置中改为其他凭据引用）。

## 显示内容

- 本月剩余额度与已用额度（按套餐月额度或接口返回的额度上限计算）
- 5 小时滚动窗口的已用额度、上限、百分比与重置时间
- 每周滚动窗口的已用额度、上限、百分比与重置时间
- 套餐名称、订阅状态、账期结束时间与是否到期后取消
- 最近刷新时间、下次自动刷新倒计时、手动刷新按钮

收起时是参考同类额度面板的 128×34px 单行胶囊：不显示 `CommandCode`，也不显示额外文字，只有三组“状态圆点 + 整数百分比”（依次对应 5 小时、周、月），鼠标悬停可查看每组对应的额度明细。点击后展开宽 184px 的面板：顶部同一行左侧是 `CommandCode` 与套餐徽标（如 `GOAT`），右侧是刷新和收起图标；下面以平面纵向列表显示 5小时、周、月的用量条与重置倒计时，再用“本期月度额度”分区展示本期费用和剩余额度。面板默认位于界面右下角，展开后按 `Esc` 可收起并回到胶囊。

**拖动**：按住收起胶囊即可拖动；展开后按住顶部 `CommandCode` 这一行拖动。位置保存在浏览器 `localStorage`，刷新后仍保留，窗口缩放或展开面板超出视口时会自动约束在可视区域内。

配色逻辑与参考插件一致：圆点按状态着色（正常绿、接近上限黄、超限红；加载为灰、过期为空心中性灰），展开后的 `CommandCode` 名称在接近上限时变黄、超限时变红、过期时为灰，展开后的进度条沿用对应圆点的状态色（加载或过期时为中性灰）；阈值是 70% 接近上限、90% 超限。

## 使用

插件通过 DSH 凭据 `COMMANDCODE_API_KEY` 读取 CommandCode API Key，不会把 key 或上游原始响应发送到浏览器。面板每 15 秒自动刷新一次；页面隐藏时暂停，重新可见时立即刷新；也支持手动刷新。刷新失败时，如果服务端返回 `Retry-After` 就按它等待（最长 5 分钟），否则按配置间隔重试。界面上的倒计时与实际刷新调度使用同一个截止时间。

键盘操作：刷新与展开/收起按钮都有可见焦点和 ARIA 标签；展开后焦点落在收起按钮，按 `Esc` 收起后回到胶囊。

如果尚未配置凭据，请在 DSH 设置中写入 `COMMANDCODE_API_KEY`，或修改 profile patch 中本插件的 `config.credential` 指向另一个 `UPPER_SNAKE_CASE` 凭据引用。

## 配置

`cordis.patch.yml` 中本插件的配置：

| 字段 | 默认值 | 说明 |
|---|---|---|
| `refreshMs` | `15000` | 自动刷新间隔，范围 5000–300000 毫秒 |
| `credential` | `COMMANDCODE_API_KEY` | 解析 CommandCode API Key 的 DSH 凭据引用 |

## 数据与隐私

- 请求发往 `https://api.commandcode.ai/alpha/billing/credits` 与 `/alpha/billing/subscriptions`。
- Host 端只向浏览器返回归一化后的展示数据，不返回 API Key、账号标识或上游原始 JSON。
- RPC 通道 `/commandcode-usage` 使用 DSH Connection 的鉴权通道，只接受已认证的同源请求。
- 请求超时 12 秒，响应体上限 1 MiB，且禁用跟随重定向，避免凭据被带到其他地址。

## 关闭插件

停用插件后，Host 端停止响应用量查询，界面上的面板也会消失。

## 素材

图标为原创 SVG，不包含第三方商标。

## 许可证

[MIT](LICENSE)
