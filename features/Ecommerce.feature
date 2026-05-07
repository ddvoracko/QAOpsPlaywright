Feature: Ecommerce valications

  Scenario: Placin the Order
    Given A loging to Ecommerce application with "denisdvoracko@gmail.com" and "Nikolina1607"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is diplayed in the Cart
    When Enter valid details and Place the Order 
        | creditCardNumber | 4111111111111111 |
        | cvv        | 123              |
        | day        | 12               |
        | month      | 25               |
    Then Verify order in present in the OrderHistory
