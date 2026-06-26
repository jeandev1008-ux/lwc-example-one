public with sharing class RenderPdfController {

    public Date startDate { get; set; }
    public Date endDate { get; set; }
    public List<Account> accounts { get; set; }

    public RenderPdfController() {
        String startDateParam = ApexPages.currentPage().getParameters().get('startDate');
        String endDateParam = ApexPages.currentPage().getParameters().get('endDate');

        accounts = new List<Account>();

        if (String.isNotBlank(startDateParam) && String.isNotBlank(endDateParam)) {
            startDate = Date.valueOf(startDateParam);
            endDate = Date.valueOf(endDateParam);

            DateTime startDateTime = DateTime.newInstance(startDate, Time.newInstance(0, 0, 0, 0));
            DateTime endDateTime = DateTime.newInstance(endDate.addDays(1), Time.newInstance(0, 0, 0, 0));

            accounts = [
                SELECT Id, Name, Phone, Website, Industry, CreatedDate
                FROM Account
                WHERE CreatedDate >= :startDateTime
                AND CreatedDate < :endDateTime
                ORDER BY CreatedDate DESC
            ];
        }
    }
}