#!/usr/bin/env node
/**
 * macOS 上 os.tmpdir() 返回 /var/folders/xx/...（约 60+ 字节），
 * 加上 Nuxt 的 nuxt-vite-node-*.sock 文件名后总长度会超过
 * macOS unix socket 的 103 字节上限，导致 dev 时 connect() 报 EINVAL。
 * 这里把 TMPDIR 指到一个更短的路径再启动 nuxt dev 即可。
 */
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'

const shortTmp = '/tmp/nv-tmp'
mkdirSync(shortTmp, { recursive: true })

const child = spawn('nuxt', ['dev', ...process.argv.slice(2)], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, TMPDIR: shortTmp }
})

child.on('exit', code => process.exit(code ?? 0))
