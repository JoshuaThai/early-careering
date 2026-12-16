import {expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    // Hero Section
    readonly heroTitle: Locator;
    readonly heroText: Locator;
    readonly heroButton: Locator;
    // What on Earth is EarlyCareering?
    readonly whatOnEarthTitle: Locator;
    readonly confusionImg: Locator;
    readonly confusionImgModal: Locator;
    readonly confusionImgInModal: Locator;
    // Core Features Section
    readonly coreFeaturesTitle: Locator;
    readonly trackJobAppBox: Locator;
    readonly exportJobBox: Locator;
    readonly analyzeJobBox: Locator;
    readonly viewAllFeaturesButton: Locator;
    // Bottom Call-To-Action Section
    readonly callToAction: Locator;
    readonly tryItNowButton: Locator;

    constructor(page: Page){
        this.page = page;

        this.heroTitle = this.page.locator('section').
        filter({ hasText: 'EarlyCareeringYour career' }).getByRole('heading');

        this.heroText = this.page.getByText('Your career starts here!');
        this.heroButton = this.page.getByRole('button', { name: 'Ready? Start Now!' });

        this.whatOnEarthTitle = this.page.getByRole('heading', { name: 'What on Earth is' });
        this.confusionImg = this.page.getByRole('img', { name: 'Confusion', exact: true});
        this.confusionImgModal = this.page.locator('div').filter({ hasText: 'X' }).nth(5);
        this.confusionImgInModal = this.page.getByRole('img', { name: 'Confusion' }).first();
        
        this.coreFeaturesTitle = this.page.getByRole('heading', { name: 'Core Features' });
        this.trackJobAppBox = this.page.locator('div').filter({ hasText: 'Track Job' }).nth(2);
        this.analyzeJobBox = this.page.locator('div').filter({ hasText: 'Analyze Job Search using' }).nth(2);
        this.exportJobBox = this.page.locator('div').filter({ hasText: 'Export Job Search DataWant to' }).nth(2);
        this.viewAllFeaturesButton = this.page.getByRole('button', { name: 'View all Features Here →' });
        this.callToAction = this.page.getByRole('heading', { name: 'Ready to take control of your' });
        this.tryItNowButton = this.page.getByRole('button', { name: 'Try it now! →' });
    }

    async heroSectionExists() {
        await expect(this.heroTitle).toBeVisible();
        await expect(this.heroText).toBeVisible();
        await expect(this.heroButton).toBeVisible();
    }

    async coreFeaturesExists(){
        await expect(this.coreFeaturesTitle).toBeVisible();
        await expect(this.trackJobAppBox).toBeVisible();
        await expect(this.analyzeJobBox).toBeVisible();
        await expect(this.exportJobBox).toBeVisible();
        await expect(this.viewAllFeaturesButton).toBeVisible();
    }

    async callToActionExists(){
        await expect(this.callToAction).toBeVisible();
        await expect(this.tryItNowButton).toBeVisible();
    }
    
}