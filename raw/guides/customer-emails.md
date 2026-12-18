# Customer Emails

> The billing emails Vatly sends to your customers as Merchant of Record, when each one is sent, and what you can configure.

## Vatly sends the billing emails

As Merchant of Record, Vatly is the seller on your customer's invoice. That makes Vatly responsible for the billing communication with your customers, so you don't need to build receipts, payment reminders or refund confirmations yourself.

Vatly sends these emails automatically. Use [webhooks](/guides/webhooks) to keep your own application in sync, for example to grant or revoke access. Anything about your product itself, such as onboarding or usage emails, stays with you.

## What your customers see

Every customer email:

- Shows your storefront name and logo in the header
- Is sent by Vatly, and states that the sale is made by Vatly
- Points billing and payment questions to [Vatly support](https://vatly.com/support)
- Is written in English, except the cancellation emails, which use the customer's language

Set your storefront name and logo in the Vatly dashboard under **Settings » Branding**. Until you set a name, customers see a placeholder name in their emails.

## Purchases and invoices

<table>
<thead>
  <tr>
    <th>
      Email
    </th>
    
    <th>
      When it is sent
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      Receipt
    </td>
    
    <td>
      After every successful payment: a one-off purchase, the first payment of a subscription, and every renewal. It lists the items, any discount and the VAT, and links to the invoice. For a purchase by a consumer, it also links to the online withdrawal page for that order.
    </td>
  </tr>
  
  <tr>
    <td>
      Invoice link
    </td>
    
    <td>
      When a customer opens an expired invoice link and requests a new one.
    </td>
  </tr>
</tbody>
</table>

Each order gets one receipt. The receipt links to the invoice in the customer portal instead of attaching a PDF.

## Subscriptions

<table>
<thead>
  <tr>
    <th>
      Email
    </th>
    
    <th>
      When it is sent
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      Upcoming renewal
    </td>
    
    <td>
      Ahead of the renewal of a subscription billed less often than monthly, or of its first charge after a free trial. It shows the amount, the date and how to cancel.
    </td>
  </tr>
  
  <tr>
    <td>
      Switch to monthly billing
    </td>
    
    <td>
      Instead of the upcoming renewal email, ahead of the end of a consumer's paid term longer than a month, when the subscription moves to monthly billing. It shows the date, the new monthly price including tax and how to cancel. When the monthly price is the minimum for monthly billing, it says so: 500 minor units of the subscription's currency per unit, such as €5.00 or $5.00, before discounts, before tax for tax-exclusive prices and including tax for tax-inclusive prices.
    </td>
  </tr>
  
  <tr>
    <td>
      Payment initiated
    </td>
    
    <td>
      When Vatly starts a recurring payment, such as a renewal. It shows the amount, the payment method and the expected charge date. Vatly skips preparing this email if the payment has already failed, expired or been canceled; a payment that has already succeeded still gets the email.
    </td>
  </tr>
  
  <tr>
    <td>
      Cancellation confirmation
    </td>
    
    <td>
      When the customer cancels their subscription in the customer portal. It confirms until when they keep access.
    </td>
  </tr>
  
  <tr>
    <td>
      Cancellation notice
    </td>
    
    <td>
      When you cancel a subscription through the API, or Vatly cancels it on your behalf. It tells the customer when their access ends.
    </td>
  </tr>
</tbody>
</table>

The upcoming renewal email goes out 7 days ahead for plans billed up to every 3 months, 14 days ahead for plans up to every 6 months, and 30 days ahead for longer plans. Monthly and shorter plans don't get one. If the renewal changes after the email went out, for example because you scheduled a plan change, the customer gets an updated email. That includes the minimum for monthly billing starting or stopping to apply, even when the total stays the same. If the renewal date changes or the subscription is canceled or paused before the email goes out, Vatly doesn't send it. A changed date gets its own email.

If you end a trial early with an immediate plan change, Vatly charges the first paid cycle on the day of the change, so the customer gets the payment emails that day. A subscription that was canceled during its trial keeps its trial end date.

## Payment methods

<table>
<thead>
  <tr>
    <th>
      Email
    </th>
    
    <th>
      When it is sent
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      Card expiring
    </td>
    
    <td>
      When the card used for a subscription is about to expire. It asks the customer to update their payment method.
    </td>
  </tr>
  
  <tr>
    <td>
      Recurring payment setup failed
    </td>
    
    <td>
      When a recurring payment could not be set up because the customer's first payment never completed. It asks the customer to set up their payment method again.
    </td>
  </tr>
  
  <tr>
    <td>
      Payment method update link
    </td>
    
    <td>
      When a customer opens an expired payment method update link and requests a new one.
    </td>
  </tr>
</tbody>
</table>

## Failed payments

When a recurring payment fails, Vatly starts a payment recovery process for the subscription. The customer receives:

1. A **Payment failed** email straight away.
2. A series of reminders while Vatly retries the payment. The reminders become more urgent as the process continues, ending with a final notice.
3. If the payment still fails, a **Service canceled** email. Vatly cancels the subscriptions that use the failed payment method.

Payment recovery also starts if a customer updates their payment method while a renewal payment is still processing and that payment then fails. Vatly retries using the updated payment method.

When the payment method can't be charged at all, for example because the card is no longer valid, Vatly does not retry. Instead, the customer receives reminders to update their payment method.

As soon as a retry succeeds or the customer adds a working payment method, the reminders stop and the customer receives the usual receipt.

Follow the process on your side with the `order.payment_failed` and `order.paid` webhooks. See [Handling failed subscription payments](/guides/webhooks#handling-failed-subscription-payments).

## Refunds

<table>
<thead>
  <tr>
    <th>
      Email
    </th>
    
    <th>
      When it is sent
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      Refund processed
    </td>
    
    <td>
      When a refund is completed, whether you created it through the API or the dashboard, or Vatly automatically refunded subscription lines canceled before their payment started. It lists the refunded items and the total.
    </td>
  </tr>
</tbody>
</table>

## Withdrawals

<table>
<thead>
  <tr>
    <th>
      Email
    </th>
    
    <th>
      When it is sent
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      Withdrawal notice received
    </td>
    
    <td>
      Each time a consumer sends a withdrawal notice online, through the <strong>
        Withdraw from contract here
      </strong>
      
       button in the customer portal or through the public withdrawal page, which needs no sign-in. Also when Vatly records a notice the consumer sent another way, such as by email. It confirms receipt and repeats the notice, names Vatly B.V. as the seller, and shows the date and time the notice was received, with the timezone.
    </td>
  </tr>
</tbody>
</table>

Every notice gets its own confirmation, also a repeated notice, one sent after the withdrawal period, or one for digital content whose right of withdrawal the consumer waived at checkout. The confirmation acknowledges receipt; it does not by itself confirm that the withdrawal applies.

A notice sent from the public withdrawal page after looking the order up only counts once the consumer confirms it. Its confirmation email goes to the email address on the order and has a button to confirm the notice, which the customer portal also offers. Once confirmed, the notice counts from the time it was first received. A notice sent through the link in the receipt, from the customer portal, or recorded by Vatly counts at once.

When a notice counts, Vatly also emails you, so you can end any access you give outside Vatly.

The button appears on each consumer purchase in the customer portal during the withdrawal period: 14 days after the day of purchase, ending at midnight Amsterdam time. For a free trial that converts to a paid subscription, the period starts with the trial. It does not appear on renewals or on purchases with a verified VAT number. On the public withdrawal page, customers find their order by email address and invoice number, or for a free trial by order or subscription ID. The order shows **Withdrawal notice received** in your dashboard with the time of the earliest notice. A withdrawal does not refund the order or cancel a subscription automatically.

## Contract cancellations

<table>
<thead>
  <tr>
    <th>
      Email
    </th>
    
    <th>
      When it is sent
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      Cancellation received
    </td>
    
    <td>
      Each time a customer sends a cancellation from the public cancellation page, which needs no sign-in. Also when Vatly records a cancellation the customer sent another way, such as by email. It repeats what the customer submitted, shows the date and time it was received, with the timezone, and says the requested end date or "earliest possible date".
    </td>
  </tr>
  
  <tr>
    <td>
      Cancellation end date confirmed
    </td>
    
    <td>
      When Vatly has reviewed the cancellation and established the date the contract ends. It names that date.
    </td>
  </tr>
</tbody>
</table>

Every customer email links to the public cancellation page. The page has its own address in each checkout language, in that language's words, such as `/de/kuendigen`, `/nl/opzeggen`, `/fr/resilier` and `/en/cancel`; your store has its own page under each, such as `/de/kuendigen/{storefront ID}`. The page and these two emails are in the language of the page the customer used, and the link in the two emails leads to the page in that language. Other customer emails link to the English page.

Vatly reviews every cancellation from the page before the contract ends: typing an order number or an email address does not prove the customer controls the account. Each email has an **I did not send this cancellation** button; using it holds the cancellation for Vatly's review. If Vatly changes the end date after such a review, the customer gets a new confirmation with the new date.

## Customer portal

<table>
<thead>
  <tr>
    <th>
      Email
    </th>
    
    <th>
      When it is sent
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      Sign-in link
    </td>
    
    <td>
      When a customer requests a sign-in link on the customer portal login page.
    </td>
  </tr>
</tbody>
</table>

[Customer portal sessions](/api-reference/customers#create-a-customer-portal-session) created through the API return a URL and do not send an email.

## Test mode

Emails for test mode orders are never delivered to a real inbox. Vatly still renders and saves them, so you can review what your customer would receive. Open an order in the dashboard and find its emails under **Emails**.

## Customization

You can't turn off these emails. Most of them are required for Vatly to bill your customers correctly, such as the receipt and the invoice.

Additional email branding is on the [roadmap](https://roadmap.vatly.com/projects/2-merchant-ui/items/26-email-co-branding). Vote for it to let us know it matters to you.
