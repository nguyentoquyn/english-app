// Run against an isolated local production build with playwright-core available.
// Pass --model to explicitly test the 271 MB download in a fresh browser context.
const {chromium}=require("playwright-core")
const assert=require("node:assert/strict")
const base="http://127.0.0.1:"+Number(process.env.WIU_TEST_PORT||32781)
;(async()=>{
  const browser=await chromium.launchPersistentContext("",{channel:"chrome",headless:true})
  try{
    const page=await browser.newPage()
    const errors=[]
    page.on("console",m=>{if(m.type()==="error")console.log(m.text().slice(0,165))})
    page.on("pageerror",error=>errors.push(error.message))
    await page.goto(base+"/lab/index.html")
    await page.evaluate(async()=>{
      await navigator.serviceWorker.register("/sw.js",{type:"module"})
      await navigator.serviceWorker.ready
    })
    await page.waitForFunction(()=>navigator.serviceWorker.controller!==null)
    const ai=process.argv.includes("--model")
    if(ai){
      await page.click("#download")
      await page.waitForSelector("#cancel",{state:"hidden",timeout:240000})
      assert.ok(await page.isVisible("#remove"),await page.innerText("#status"))
    }
    await browser.setOffline(true)
    await page.reload()
    for(const id of ai?["guided","free"]:["guided"]){
      for(const level of id==="guided"?["A1","A2","B1"]:["A1"]){
        await page.selectOption("#level",level)
        await page.click("#"+id)
        for(const line of ["I like apples.","What about you?"]){
          await page.fill("#line",line)
          await page.click("#send")
          await page.waitForSelector("#cancel",{state:"hidden",timeout:180000})
        }
        assert.equal(await page.locator("#log p").count(),4)
        assert.match(await page.textContent("#stats"),new RegExp(level+" · "+(id==="free"?"AI":"Mẫu")+" · 1/1"))
      }
    }
    if(ai){
      await page.click("#remove")
      await page.waitForSelector("#download")
      assert.equal(await page.evaluate(()=>caches.has("wiu-model-v1")),false)
    }
    await page.goto(base+"/offline.html")
    await page.getByText("Gia sư ngoại tuyến").click()
    await page.locator(".wiu-tutor").waitFor()
    assert.deepEqual(errors,[])
    console.log("Offline pilot passed")
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
