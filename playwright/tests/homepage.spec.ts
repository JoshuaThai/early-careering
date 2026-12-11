import { expect, test, Page } from "@playwright/test";
import { HomePage } from "../pages/homepage.page";

test.describe('HomePage UI', () =>{
    let homepage: HomePage;

    test.beforeEach(async({page}) =>{
        homepage = new HomePage(page);
        await page.goto('http://localhost:3000');
    });

    test('Hero Section exists',{
        tag : '@smoke',
    }, async() =>{
        await expect(homepage.heroTitle).toBeVisible();
        await expect(homepage.heroText).toBeVisible();
        await expect(homepage.heroButton).toBeVisible();
    });

    test('Hero Section button navigates to Login page', async({page}) =>{
        await expect(homepage.heroButton).toBeVisible();
        await homepage.heroButton.click();
        await expect(page).toHaveURL("http://localhost:3000/login");
    });

    test('What on Earth is EarlyCareering? section appears', async() =>{
        await expect(homepage.whatOnEarthTitle).toBeVisible();
        await expect(homepage.confusionImg).toBeVisible();
    });

    test('Clicking General Idea image opens up modal window with the image', async() =>{
        await expect(homepage.whatOnEarthTitle).toBeVisible();
        await expect(homepage.confusionImg).toBeVisible();

        await homepage.confusionImg.click();

        await expect(homepage.confusionImgModal).toBeVisible();
        await expect(homepage.confusionImgInModal).toBeVisible();
    });

    test('Core Features Section Exist', {
        tag: '@smoke'
    }, async() =>{
        await expect(homepage.coreFeaturesTitle).toBeVisible();
        await expect(homepage.trackJobAppBox).toBeVisible();
        await expect(homepage.analyzeJobBox).toBeVisible();
        await expect(homepage.exportJobBox).toBeVisible();
        await expect(homepage.viewAllFeaturesButton).toBeVisible();
    });

    test('View All Features redirects you to Features Page', {
        tag: '@regression'
    }, async({page}) =>{
        await expect(homepage.coreFeaturesTitle).toBeVisible();
        await expect(homepage.trackJobAppBox).toBeVisible();
        await expect(homepage.analyzeJobBox).toBeVisible();
        await expect(homepage.exportJobBox).toBeVisible();
        await expect(homepage.viewAllFeaturesButton).toBeVisible();

        await homepage.viewAllFeaturesButton.click();
        await expect(page).toHaveURL("http://localhost:3000/features");
    });
})