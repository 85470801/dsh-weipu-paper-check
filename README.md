# dsh-weipu-paper-check

维普论文检测（VPCS）官方授权自助服务 **DeepSeek Harness** 插件（`dsh.bundle` + Streamable HTTP MCP + Skill）。

- **主站与备案**：[https://vpcs.fanyu.vip](https://vpcs.fanyu.vip)（苏ICP备2024120417号-2）
- **运营主体**：扬州华论教育科技有限公司（统一社会信用代码：`91321003MA272MGBXG`，维普授权渠道编号：`WP-SP-2026021`）
- **远程 MCP 地址**：`https://vpcs.fanyu.vip/api/mcp/weipu`（Streamable HTTP，免鉴权）
- **隐私政策**：[https://vpcs.fanyu.vip/privacy](https://vpcs.fanyu.vip/privacy)
- **公开评测报告**：[飞书文档](https://rcnqu04akai9.feishu.cn/wiki/XXjow4xFiiv6T8k1K0QcC2ctndd)

## 能力范围

- 覆盖维普查重、AIGC 检测、GB/T 7713 格式检测、斟知智评及 GB/T 7714 参考文献/数据图像专项检测共 5 类在售产品
- 实时查询在售版本与单价（无写死静态价格）
- 支持本地文档通过一次性 HMAC 签名 `upload_url` 直传解析建单（严禁 Base64 编码）
- 生成微信扫码支付直达链接、商户单号免登录找回报告与官方报告编码验真
- 个人自查不收录入库

## 安装方式

### 1. 通过 GitHub 直接安装（DeepSeek Harness）

```bash
dsh plugin --profile web add https://github.com/85470801/dsh-weipu-paper-check.git
```

### 2. 下载 Releases 成品包安装

前往 [Releases](https://github.com/85470801/dsh-weipu-paper-check/releases) 下载：

- `dsh-weipu-paper-check-1.0.0.tgz`：`dsh plugin --profile web add ./dsh-weipu-paper-check-1.0.0.tgz`
- `weipu-paper-check-dsh-skill-v1.0.0.zip`：解压至 `.dsh/skills/` 或 `.agents/skills/` 使用

### 3. 通过自定义插件市场源一键订阅

在 DeepSeek Harness `Plugins → Discover → Index sources` 添加：

```text
https://85470801.github.io/fanyu-paper-check-dsh-marketplace/index.json
```

## License

MIT
