import {test,expect} from '@playwright/test'
import { HomePom } from '../pom/HomePom';

test('Open Facturador page',async ({page})=>{
    const homePom=new HomePom(page);
    await homePom.clickHamburgerMenu();
    await homePom.clickOnFacturadorItem();
});