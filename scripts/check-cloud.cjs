const assert=require("node:assert/strict");
module.exports=async(page,base)=>{
 page.setDefaultTimeout(12000);
 await page.goto(base);
 await page.getByText(/Đã lưu bài và từ điển/).waitFor();
 await page.locator("form input").fill("hello");
 await page.getByText("Kiểm tra",{exact:true}).click();
 await page.getByText("✓ Chính xác").waitFor();
 await page.locator("#listen").click();
 await page.getByText("Tải âm thanh bài này").click();
 await page.getByText(/✓ Đã tải/).waitFor();
 await page.context().setOffline(true);
 await page.reload();
 await page.getByText(/1 đã học/).waitFor();
 await page.locator("#library").click();
 await page.getByLabel("Tra từ",{exact:true}).fill("xin chao");
 await page.locator("section.row b").first().waitFor();
 await page.locator("#listen").click();
 await page.locator("summary").first().click();
 await page.locator("details p").first().waitFor();
 assert.ok(await page.evaluate(async()=>{const lines=(await (await fetch("./course.json")).json()).lines;return lines.every(x=>x.audio)&&(await fetch(lines[0].audio)).ok}));
 await page.setViewportSize({width:360,height:760});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
 console.log("Offline reload, audio, recall, search and mobile checks passed");
}