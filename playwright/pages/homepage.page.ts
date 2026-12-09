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
    }
}