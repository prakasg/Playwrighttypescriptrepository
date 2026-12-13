import{test, expect} from "@playwright/test"
test("validate the operator", function(){
    expect(45).toBeGreaterThan(35)

})