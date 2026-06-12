import { Locator, Page } from "@playwright/test";

export class BaseClass {

  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async sendKeys(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async clickElement(locator: Locator): Promise<void> {
    try{
    await locator.click();
    }catch(error){
      console.error("Error haciendo click: ",error);
    }
  }
}