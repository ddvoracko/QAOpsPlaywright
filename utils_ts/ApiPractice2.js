class ApiPractice2 {
    constructor(apiContext, loginGmail, loginYahoo) {
        this.apiContext = apiContext;
        this.loginGmail = loginGmail;
        this.loginYahoo = loginYahoo;
    }

    async getToken() {
        const resLoginYahoo = await this.apiContext.post(
            'https://api.eventhub.rahulshettyacademy.com/api/auth/login',
        {data: this.loginYahoo
        });

        const resLoginGamil = await this.apiContext.post(
            'https://api.eventhub.rahulshettyacademy.com/api/auth/login',
        {data: this.loginGmail
        });
        
        const loginYahooJson = await resLoginYahoo.json();
        const tokenYahoo = loginYahooJson.token;

        const loginGmailJson = await resLoginGamil.json();
        const tokenGmail = loginGmailJson.token;
        
        console.log(tokenYahoo, tokenGmail);
        
        return {tokenYahoo, tokenGmail};   
    }

}

module.exports = {ApiPractice2};