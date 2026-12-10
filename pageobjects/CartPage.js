class CartPage{

    constructor(page){
        this.page = page;
        this.cartAssertion = page.locator("h3:has-text('ZARA COAT 3')")
        this.waitforlastItem = page.locator("div li").last()
        this.ClickCheckout = page.locator("text=Checkout")

    }
    async isCartItemVisible(){
        return await this.cartAssertion.isVisible()
    }
    async clickCheckout(){
        await this.ClickCheckout.click()
    }
    async waitForlastCartItemToLoad(){
        await this.waitforlastItem.waitFor()
    }
}
module.exports={CartPage}