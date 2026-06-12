import { Locator, Page } from "@playwright/test";
import { BaseClass } from "../utils/BaseClass";

export class HomePom extends BaseClass{

    private readonly welcomeMessage:Locator
    private readonly hamburgerMenu:Locator
    //private readonly facturadorItem:Locator
    
    constructor(page:Page){
        super(page);
        this.welcomeMessage = page.getByRole("heading",{name:'¡Bienvenido!'});
        this.hamburgerMenu  = page.locator('ion-menu-toggle [data-icon="bars"]');
     }

    public getMessageWelcome():Locator{
        return this.welcomeMessage;
    }

    async clickHamburgerMenu(){
        await this.clickElement(this.hamburgerMenu);
     } 
    
     async clickOnFacturadorItem(): Promise<void>{
       // const facturadorItem :Locator= this.page.getByText('Facturador', { exact: true });

        const facturadorItem = this.page.locator('div.btn-overlay:has(span.label-menu-items:has-text("Facturador"))');
        
      
        await this.clickElement(facturadorItem);

     }
}