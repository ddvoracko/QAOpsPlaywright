class APiUtils {
  constructor(apiContext, loginPayLoad) {
    this.apiContext = apiContext;
    this.loginPayLoad = loginPayLoad;
  }
  async getToken() {
    const loginResponse = await this.apiContext.post(
      "https://rahulshettyacademy.com/api/ecom/auth/login",
      { data: this.loginPayLoad },
    );

    const loginResponseJson = await loginResponse.json();
    const token = loginResponseJson.token;
    console.log(token);
    return token;
  }

  async createOrder(orederPayLoad) {
    let response = {};
    response.token = await this.getToken();
    const odrerResponse = await this.apiContext.post(
      "https://rahulshettyacademy.com/api/ecom/order/create-order",
      {
        data: orederPayLoad,
        headers: {
          Authorization: response.token,
          "Content-Type": "application/json",
        },
      },
    );
    const oredrResponseJson = await odrerResponse.json();
    console.log(oredrResponseJson);
    const orderId = oredrResponseJson.orders[0];
    response.orederId = orderId;
    return response;
  }
}

module.exports = { APiUtils };
