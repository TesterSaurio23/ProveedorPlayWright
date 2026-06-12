import { test, expect } from '@playwright/test';
import { LoginPom } from '../pom/LoginPom';
import { HomePom } from '../pom/HomePom';
import { FacturadorPom } from '../pom/FacturadorPom';

test('Test Login G&A', async ({ page }) => {

  await page.goto('https://backoffice.vendedor.gya.staging.pidego.app');

  const loginPom = new LoginPom(page);
   await loginPom.enterUserName('qas@pidego.com');   
   await loginPom.enterPassword('Ism2025');           
   await loginPom.clickLogin();                        

  const homePom = new HomePom(page);
  await expect(homePom.getMessageWelcome()).toBeVisible();  
  await homePom.clickHamburgerMenu();
  await homePom.clickOnFacturadorItem();

  const facturadorPom=new FacturadorPom(page);
  await facturadorPom.initPedido();
  page.pause();

});