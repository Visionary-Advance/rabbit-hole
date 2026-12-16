import Link from "next/link";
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
  title: `Terms of Service | ${business.name}`,
  description: `Terms for using the ${business.name} website and placing online orders.`,
  alternates: { canonical: "https://therabbitholeteabar.com/terms" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of Service" updated={business.updated}>
      <section>
        <p>
          These terms apply when you use this website or place an order online with {business.name}. By
          placing an order, you agree to these terms, our{" "}
          <Link href="/refund-policy">Refund Policy</Link> and our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </section>

      <section>
        <h2>Online orders</h2>
        <ul>
          <li>Online orders are for pickup at {business.address}.</li>
          <li>Online ordering is available only during our posted ordering hours.</li>
          <li>Ready times shown at checkout are estimates and can change when we&apos;re busy.</li>
          <li>
            Menu items, options and prices can change, and an item may sell out. If we can&apos;t fill
            part of your order, we&apos;ll let you know at pickup.
          </li>
          <li>Please check your order, including any special instructions, before you submit it.</li>
        </ul>
      </section>

      <section>
        <h2>Payment</h2>
        <ul>
          <li>
            You can pay online when you order, or choose to pay in store when you pick up your order.
          </li>
          <li>
            Online payments are processed by Square. When you pay online, you authorize us to charge the
            total shown at checkout, including any tip you choose.
          </li>
        </ul>
      </section>

      <section>
        <h2>Problems with an order</h2>
        <p>
          If something is wrong with your order, please see our{" "}
          <Link href="/refund-policy">Refund Policy</Link> and contact us.
        </p>
      </section>

      <section>
        <h2>Using this website</h2>
        <p>
          Please don&apos;t misuse the website, interfere with how it works, or place orders you don&apos;t
          intend to pick up. The text, photos and logos on this site belong to {business.name} or are used
          with permission.
        </p>
      </section>

      <section>
        <h2>Changes to these terms</h2>
        <p>If we change these terms, we&apos;ll post the new version here and update the date above.</p>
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
