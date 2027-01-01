import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SKILL_PATH = path.join(__dirname, 'skills', 'weipu-paper-check', 'SKILL.md')

export const name = 'dsh-weipu-paper-check'
export const inject = { optional: ['skills'] }

export function apply(ctx) {
  if (!ctx.skills || typeof ctx.skills.register !== 'function') return
  ctx.skills.register({
    name: 'weipu-paper-check',
    description: "维普论文检测（VPCS）官方授权自助服务技能。适用维普查重（大学生/研究生/期刊/职称去除本人已发表文献/作业/科研版）、AIGC检测、GB/T 7713格式检测、斟知智评与GB/T 7714参考文献/数据图像专项检测的精确选版、实时价格测算、自动建单直达微信扫码支付、微信/支付宝商户单号免登录找回报告与官方报告编码验真（个人自查不收录入库）。",
    load: async () => {
      const content = await fs.readFile(SKILL_PATH, 'utf8')
      const body = content.replace(/^---[\s\S]*?---\s*/, '')
      return {
        title: "维普查重",
        instructions: [body],
      }
    },
  })
}
