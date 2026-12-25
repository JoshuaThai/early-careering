import { expect, type Locator, type Page } from "@playwright/test";

export class NavBar{
    readonly page: Page;
    readonly logoButton: Locator;
    readonly homeButton: Locator;
    readonly featuresButton: Locator;
    readonly aboutButton: Locator;
    readonly loginButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.logoButton = this.page.getByRole('banner').getByRole('link', { name: 'EarlyCareering' });
        this.homeButton = this.page.getByRole('banner').getByRole('link', { name: 'Home' });
        this.featuresButton = this.page.getByRole('banner').getByRole('link', { name: 'Features' });
        this.aboutButton =  this.page.getByRole('banner').getByRole('link', { name: 'About' });
        this.loginButton = this.page.getByRole('banner').getByRole('link', { name: 'Login/ Sign Up' });
    }

    async verifyLogoExists() {
        await this.logoButton.scrollIntoViewIfNeeded();
        await expect(this.logoButton).toBeVisible();
    }

    async verifyHomeButtonExists(){
        await this.homeButton.scrollIntoViewIfNeeded();
        await expect(this.homeButton).toBeVisible();
    }

    async verifyFeaturesButtonExists(){
        await this.featuresButton.scrollIntoViewIfNeeded();
        await expect(this.featuresButton).toBeVisible();
    }

    async verifyAboutButtonExists(){
        await this.aboutButton.scrollIntoViewIfNeeded();
        await expect(this.aboutButton).toBeVisible();
    }

    async verifyLoginButtonExists(){
        await this.loginButton.scrollIntoViewIfNeeded();
        await expect(this.loginButton).toBeVisible();
    }
}