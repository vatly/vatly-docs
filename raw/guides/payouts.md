# Payouts & Settlement

> How Vatly settles with you once per settlement period, how your earnings reach your Mollie balance, and how you pay them out to your bank.

## How you get paid

Vatly settles with you once per settlement period. Your money takes three steps:

1. **Settlement period.** By default, a settlement period is one calendar month.
2. **Transfer to your Mollie balance.** No later than 8 calendar days after the period ends, Vatly authorises Mollie to transfer what you earned in that period to your Mollie balance.
3. **Payout to your bank.** You set up the payout from your Mollie balance to your bank account yourself, in Mollie.

Your share of each sale is the sale price excluding the customer's tax, minus Vatly's fee. Where VAT applies to your supply to Vatly, it is settled along with it.

<note>

You need a connected Mollie account to receive live payments. Connect it during onboarding in the Vatly dashboard.

</note>

## The settlement period

By default, a settlement period is one calendar month. Vatly may set a different settlement period for your account, depending on its risk profile and processing volume.

## Transfer to your Mollie balance

No later than 8 calendar days after each settlement period ends, Vatly authorises Mollie to transfer what you earned in that period to your Mollie balance. Mollie then executes the transfer.

What you earned takes into account the period's refunds, chargebacks and other adjustments. Vatly may apply a longer delay or hold back part of a transfer where its risk checks require it. Refunds and chargebacks that come in after a transfer are reflected in a later settlement.

For each period, Vatly issues a settlement document in your name: a self-billed invoice for your sales to Vatly. It sets out the period's sales, refunds and chargebacks, and how the amount authorised for transfer is calculated.

## Payout to your bank

The transfer to your Mollie balance is separate from Mollie's payout to your bank. In your Mollie account, you set up payouts to your own bank account or another one. Mollie's payout schedule and payout fees apply, and Vatly does not control when Mollie pays out.

## Follow your settlements in the dashboard

Open **Settlements** in the Vatly dashboard. Each settlement period shows its documents, the orders it covers, and its **Payout release status**:

<table>
<thead>
  <tr>
    <th>
      Line
    </th>
    
    <th>
      Meaning
    </th>
  </tr>
</thead>

<tbody>
  <tr>
    <td>
      Released to your account
    </td>
    
    <td>
      Released to your Mollie balance, minus what later refunds and chargebacks took back.
    </td>
  </tr>
  
  <tr>
    <td>
      Scheduled for release
    </td>
    
    <td>
      Waiting for the period's release. The next release date is shown alongside.
    </td>
  </tr>
  
  <tr>
    <td>
      Held for settlement
    </td>
    
    <td>
      Not released yet. It is awaiting resolution.
    </td>
  </tr>
  
  <tr>
    <td>
      Canceled direct payments
    </td>
    
    <td>
      Not released, for example because the payment was charged back before its release.
    </td>
  </tr>
  
  <tr>
    <td>
      Credited through settlement
    </td>
    
    <td>
      Not released directly, and credited to you through the settlement instead.
    </td>
  </tr>
  
  <tr>
    <td>
      Refunded or charged back after release
    </td>
    
    <td>
      Refunded or charged back after it was released.
    </td>
  </tr>
</tbody>
</table>

The figures show the current status. A credit or a refunded amount in this table does not by itself confirm a transfer or a recovery.

## Test mode

Test-mode sales have their own settlement periods, so they never mix with your live settlements. You see them in the dashboard while test mode is on, with their settlement documents. Each test-mode sale is released shortly after it is paid, without waiting for the period to end. Test-mode settlement documents are not emailed, and no real money moves.
