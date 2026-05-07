let message1 : string = "Hello";
message1 = "bye";
console.log(message1);

let age1: number = 20;
console.log(age1)

let isActiv: boolean = false;
console.log(isActiv); 
let number1: number[] = [1,2,3];
console.log(number1)
let data: any = 'this cloud be aneythig';

function add(a: number, b: number): number 
{
    return a+b;
}

add(3,4);

let user:{name:string, age:number, location:string} = { name: "Bob", age: 34, location:''}
user.location = "hyderaded";

import { type Locator, type Page}  from '@playwright/test';

class CartPage 
{
    page: Page;
    cartItem: Locator;
    buy: Locator;

    constructor(page:any) 
    {
        this.page = page;
        this.cartItem = page.locator('div li');
        this.buy = page.getByRole('button',{name:'Buy Now'});
    }

}



