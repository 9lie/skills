---
name: pagination-scraper
description: 通过编写脚本抓取分页网页内容。解决MCP工具循环获取分页导致的上下文溢出问题。工作方式：先用MCP验证数据提取逻辑，再编写本地脚本处理全量数据并存储到本地文件。
---

# 分页抓取核心原则

## 问题

直接用MCP循环获取所有分页会导致上下文爆炸。

## 解决方案

分离MCP和脚本的职责：
- **MCP**：验证selector、测试单页提取
- **脚本**：批量抓取、文件存储

## 工作流程

### 步骤1：用MCP验证数据提取

先确认能正确提取一页数据：

```javascript
await playwright_browser_evaluate({
  function: `() => {
    // 返回提取的数据
    return document.querySelector('selector').textContent;
  }`
});
```

### 步骤2：编写本地脚本

创建Node.js脚本抓取数据并保存到本地：

```javascript
const { chromium } = require('playwright');
const fs = require('fs');

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
const allData = [];

for (let pageNum = 1; pageNum <= 100; pageNum++) {
  const data = await page.evaluate(() => {
    // 使用MCP验证通过的提取逻辑
    return extractedData;
  });
  
  allData.push(...data);
  await page.click('button:has-text("下一页")');
  await page.waitForTimeout(500);
}

fs.writeFileSync('data.json', JSON.stringify(allData));
await browser.close();
```

### 步骤3：小规模测试

先用小数量验证脚本正确性：

```javascript
const totalPages = 2; // 先测试2页
```

确认能获取数据后，再改为全量。

## 设计思路

### 为什么这样设计？

**避免上下文溢出**：100页数据如果通过MCP逐页获取并返回，每页20条记录，每次MCP调用返回的数据都会占用上下文空间，最终导致上下文耗尽。

**渐进式验证**：先在MCP中用小数据量验证提取逻辑正确性，确保selector准确，再运行脚本全量抓取。

**本地存储**：脚本将数据写入本地文件，不占用上下文空间。

### 关键区别

| 方式 | 上下文占用 | 适用场景 |
|------|-----------|---------|
| MCP循环 | 高 | 少量数据(1-3页) |
| 本地脚本 | 低 | 大量分页数据 |

## 何时使用

- 分页数量 > 5页
- 单页数据量 > 10条
- 需要保存完整数据集
