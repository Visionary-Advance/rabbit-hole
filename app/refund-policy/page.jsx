import LegalPage from "@/Components/LegalPage";

const business = {
  name: "The Rabbit Hole Tea Bar",
  address: "240 E 17th Ave, Eugene, OR 97401",
  phone: "(541) 654-0425",
  phoneHref: "tel:+15416540425",
  email: "TheRabbitHoletc@gmail.com",
  updated: "December 16, 2026",
};

export const metadata = {
  title: `Refund Policy | ${business.name}`,
  description: `How to get help with an order from ${business.name}.`,
  alternates: { canonical: "https://therabbitholeteabar.com/refund-policy" },
};

export default function RefundPolicy() {
  return (
    <LegalPage title="Refund Policy" updated={business.updated}>
      <section>
        <h2>If something is wrong with your order</h2>
        <p>
          Please let us know as soon as you can. You can tell our staff when you pick up your order, call
          us at <a href={business.phoneHref}>{business.phone}</a>, or email{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a>. Have the name on the order ready so we
          can find it, and we&apos;ll review your request.
        </p>
      </section>

      <section>
        <h2>How refunds are paid</h2>
        <p>
          Online payments are processed by Square. If we approve a refund for an order you paid for online,
          it goes back to the card or wallet you paid with. Your bank decides how long it takes to show on
          your statement.
        </p>
        <p>If you chose to pay in store, any refund is handled at the shop.</p>
      </section>

      <section>
        <h2>Contact us</h2>
        <p>
          {business.name}
          <br />
          {business.address}
          <br />
          Phone: <a href={business.phoneHref}>{business.phone}</a>
          <br />
          Email: <a href={`mailto:${business.email}`}>{business.email}</a>
        </p>
      </section>
    </LegalPage>
  );
}
