const { expect } = require('@playwright/test');

class AddressDetailsPage{

    constructor(page){
        this.page = page;
        this.countryInput = page.locator("[placeholder*='Country']")
        this.checkUsername = page.locator(".user__name>label")
        this.placeOrderButton = page.locator("text =Place Order")

    }

    async selectCountry(countryName){
        await this.countryInput.pressSequentially(countryName,{ delay: 150 })
        const dropdown = this.page.locator(".ta-item")
        await dropdown.first().waitFor()
        const dropdwncount = await dropdown.count()
        for(let i=0; i<dropdwncount; ++i)
        {   
            let text =await dropdown.nth(i).textContent()
            if(text.trim() === "India")
                {
                    await dropdown.nth(i).click()
                    break;
                }
        }
    }
    async checkUserName(userName){
        await expect(this.checkUsername).toHaveText(userName) //assertion to check the email is correct in checkout page or not
    }
    async clickPlaceOrder(){
        await this.placeOrderButton.click() //click on place order button
    }

}
module.exports={AddressDetailsPage}