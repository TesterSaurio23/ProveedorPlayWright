import { Locator, Page } from "@playwright/test";
import { BaseClass } from "../utils/BaseClass";

export class LoginPom extends BaseClass {

  private readonly userName: Locator;
  private readonly userPassword: Locator;
  private readonly buttonLogin: Locator;

  constructor(page: Page) {
    super(page);  // ✅ ahora pasa page al padre
    this.userName    = page.getByRole('textbox', { name: 'Ingrese su Usuario' });
    this.userPassword = page.getByRole('textbox', { name: 'Ingrese su Contraseña' });
    this.buttonLogin  = page.getByRole('button',  { name: 'Ingresar' });
  }

  async enterUserName(value: string): Promise<void> {
    await this.sendKeys(this.userName, value);  // ✅ await
  }

  async enterPassword(value: string): Promise<void> {
    await this.sendKeys(this.userPassword, value);  // ✅ await
  }

  async clickLogin(): Promise<void> {
    await this.clickElement(this.buttonLogin);  // ✅ await via BaseClass
  }
}