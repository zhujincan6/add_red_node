#!/usr/bin/env node
// 简单的 Node.js 保存 JSON 示例（可在项目根目录运行）
const fs = require('fs');
const path = require('path');

function saveToJson(data, filename) {
  const out = path.resolve(process.cwd(), filename || 'niivue-data.json');
  fs.writeFileSync(out, JSON.stringify(data, null, 2), { encoding: 'utf8' });
  console.log(`已保存 JSON 到: ${out}`);
}

if (require.main === module) {
  // 如果作为脚本运行，写入一个示例对象
  const filename = process.argv[2] || 'niivue-data-sample.json';
  const sample = {
    generatedAt: new Date().toISOString(),
    note: '这是一个示例 JSON 文件。将真实数据作为第一个参数传入 saveToJson 函数。',
  };
  saveToJson(sample, filename);
}

module.exports = { saveToJson };
