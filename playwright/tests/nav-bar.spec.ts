import { expect, test } from "@playwright/test";
import { NavBar } from "../pages/navBar.page";

test.describe('Testing Nav Bar', () =>{
    let navBar: NavBar;

    test.beforeEach(async ({page}) =>{
        navBar = new NavBar(page);
        await page.goto('http://localhost:3000');
    });

    // VERIFY the buttons exist in nav bar
    test('Verify that logo button exists', async() =>{
        await navBar.verifyLogoExists();
    });

    test('Verify the home button exists', async() =>{
        await navBar.verifyHomeButtonExists();
    });

    test('Verify the features button exists', async() =>{
        await navBar.verifyFeaturesButtonExists();
    });

    test('Verify the about button exists', async() =>{
        await navBar.verifyAboutButtonExists();
    });

    test('Verify the login button exists', async() =>{
        await navBar.verifyLoginButtonExists();
    });
});