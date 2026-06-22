import { BasePage } from "./BasePage";

export class InventoryPage extends BasePage {
    private bagPackLocator = '[data-test="add-to-cart-sauce-labs-backpack"]';
    private shoppingCartBadge = '[data-test="shopping-cart-badge"]'

    getBagPackLocator() {
        return this.bagPackLocator;
    }
    async cartBadge(value: string) {
        await this.validationText(this.shoppingCartBadge, value);
        console.log(`✓ Cart contains ${value} items!`);
    }
}