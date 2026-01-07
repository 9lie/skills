const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function scrapeAllPages(baseUrl, totalPages = 100) {
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true
  });
  const page = await browser.newPage();
  const allData = [];
  
  try {
    await page.goto(baseUrl);
    await page.waitForTimeout(1000);
    
    for (let currentPage = 1; currentPage <= totalPages; currentPage++) {
      const pageData = await page.evaluate(() => {
        const rows = [];
        const allDivs = document.querySelectorAll('div');
        
        allDivs.forEach((div) => {
          const children = div.children;
          if (children.length >= 10 && children[0].textContent.match(/^\d+$/)) {
            rows.push({
              序号: children[0].textContent.trim(),
              姓名: children[1].textContent.trim(),
              状态: children[2].textContent.trim(),
              日期: children[3].textContent.trim(),
              地址: children[4].textContent.trim(),
              数值1: parseFloat(children[5].textContent.trim()) || 0,
              数值2: parseFloat(children[6].textContent.trim()) || 0,
              数值3: parseFloat(children[7].textContent.trim()) || 0,
              数值4: parseFloat(children[8].textContent.trim()) || 0,
              数值5: parseFloat(children[9].textContent.trim()) || 0
            });
          }
        });
        
        return rows;
      });
      
      allData.push(...pageData);
      console.log(`第 ${currentPage}/${totalPages} 页: ${pageData.length} 条`);
      
      if (currentPage < totalPages) {
        await page.click('button:has-text("下一页")');
        await page.waitForTimeout(500);
      }
    }
    
    const jsonPath = path.join(__dirname, 'all_data.json');
    fs.writeFileSync(jsonPath, JSON.stringify(allData, null, 2), 'utf8');
    console.log(`保存 ${allData.length} 条数据到 ${jsonPath}`);
    
  } finally {
    await browser.close();
  }
  
  return allData;
}

if (require.main === module) {
  scrapeAllPages('http://localhost:8000/', 2)  // 先测试2页
    .then(() => console.log('完成'))
    .catch(console.error);
}

module.exports = { scrapeAllPages };