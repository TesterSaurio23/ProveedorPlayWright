import { expect, Locator, Page } from "@playwright/test";
import { BaseClass } from "../utils/BaseClass";

export class FacturadorPom extends BaseClass{

    private readonly cdSelector:Locator;
    private readonly pVisitSelector:Locator;
    private readonly searchVendor:Locator;
    private readonly searchPDV:Locator;
    private readonly sedeIca:Locator;
    private readonly buttonSelecionar:Locator;
    private readonly checkboxes:Locator;
    private readonly buttonComenzarPedido:Locator;
    private readonly buttonSearchProduct:Locator;

    constructor(page:Page){
        super(page)
        this.sedeIca=page.locator('svg.checkbox-icon').first();
        this.cdSelector=page.locator('input[placeholder="Centro de distribución"]');
        this.pVisitSelector=page.locator('div.select-outline-container');
        this.buttonSelecionar=page.getByRole('button',{name:'Seleccionar'});
        this.searchVendor=page.locator('button[aria-label="buscar"]').first();
        this.searchPDV=page.locator('button[aria-label="buscar"]').nth(1);
        this.checkboxes  =  page.locator('ion-item[role="listitem"]');
        this.buttonComenzarPedido=page.getByText('Comenzar Pedido');
        this.buttonSearchProduct=page.locator('ion-button[fill="clear"][slot="end"]');
    }

    async initPedido(){
         await this.clickElement(this.cdSelector);
         await this.clickElement(this.sedeIca);
         await this.clickElement(this.buttonSelecionar);
         await this.clickElement(this.searchVendor);
         await this.clickElement(this.buttonSelecionar.first());
         await this.clickElement(this.pVisitSelector);
         await this.clickElement(this.checkboxes.nth(2));
         await this.page.click('body');
         await this.clickElement(this.searchPDV);
         await this.clickElement(this.buttonSelecionar.nth(2));
         await this.clickElement(this.buttonComenzarPedido);
         await this.clickElement(this.buttonSearchProduct.last());
    }
}