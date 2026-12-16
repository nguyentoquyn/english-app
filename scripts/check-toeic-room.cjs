// Run with a signed-in test page on an isolated server. Accelerates only the test tab.
module.exports=async function checkRoom(page,base,code='K'){
 const assert=require("node:assert/strict")
 await page.addInitScript(()=>{
   if("offset" in window)return
   const original=Date.now
   window.offset=0
   Date.now=()=>original()+window.offset
 })
 await page.goto(base+'/toeic')
 await page.getByText('Thi đề '+code+' →').click()
 await page.getByText('Chuẩn bị đề thi').click()
 await page.getByText('Bắt đầu thi').click({timeout:45000})
 await page.waitForFunction(()=>document.querySelector('.exam-room audio').currentTime>.1)
 const skip=async t=>page.evaluate(x=>{window.offset=x*1000},t)
 await page.locator('fieldset button').first().click()
 assert.equal(await page.locator('fieldset button[aria-pressed=true]').count(),1)
 await skip(755)
 await page.waitForFunction(()=>document.querySelectorAll("fieldset").length===3)
 await page.waitForFunction(()=>!document.querySelector('.exam-room audio').paused)
 assert.equal(await page.getByText("Nghe chậm").count(),0)
 await skip(1860)
 await page.getByText(/Part 4 · Câu/).waitFor()
 await skip(2700)
 await page.getByText('☆ Đánh dấu').click()
 assert.equal(await page.locator('.exam-room button.size-11').count(),100)
 await page.getByLabel("Lọc câu đọc").selectOption("flag")
 assert.equal(await page.locator('.exam-room button.size-11').count(),1)
 await page.locator('fieldset button').first().click()
 await page.getByText('Tiếp →').click()
 await skip(7200)
 await page.getByText("Phân tích sau thi").waitFor({timeout:20000})
 await page.getByText(/Bỏ trống 198/).waitFor()
 console.log("Listening, reading lock, flags and timed submission passed")
}