public with sharing class AccountController {

    @AuraEnabled
    public static Id createAccount(String name, String phone, String website, String industry) {
        Account acc = new Account();

        acc.Name = name;
        acc.Phone = phone;
        acc.Website = website;
        acc.Industry = industry;

        insert acc;

        return acc.Id;
    }
}