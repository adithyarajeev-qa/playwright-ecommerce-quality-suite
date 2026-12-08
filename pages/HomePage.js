class HomePage {
      // runs when you write: new HomePage(page)
constructor(page)
{
    this.page=page;// the browser tab, saved for later use
    this.productsLink=page.getByRole('link', {name:'Products'});
    this.loginLink=page.getByRole('link',{name:'Signup / Login'});
}
//open home page
async goto() {
    await this.page.goto('https://automationexercise.com/');
}
//click the link
async openProducts(){
    await this.productsLink.click();
}
async openLogin(){
    await this.loginLink.click();

}
}
export {HomePage}; // lets other files use this class