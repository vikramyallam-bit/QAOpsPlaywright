Feature:Ecommerce validations
   @Validation
   Scenario Outline: Placing the Order
          Given a login to Ecommerce applications with "<Username>" and "<Password>"
          When Add "zara coat 3" to Cart
          Then verify "zara coat 3" is displayed in the Cart
          When Enter valid details and Place the Order
          Then Verify order in present in OrderHistory  

    Examples:
    | Username                   | Password     |
    | gopi.guntupalli18@gmail.com| Gopi@659     |
    | Ramkrishna@gmail.com       | Ram@659144   |
   @Regression
   Scenario: Placing the Order
          Given a login to Ecommerce2 applications with "gopi.guntupalli18@gmail.com" and "Gopi659"
          Then Verify Error message is displayed

