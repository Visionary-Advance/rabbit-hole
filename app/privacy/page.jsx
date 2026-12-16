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
  title: `Privacy Policy | ${business.name}`,
  description: `How ${business.name} collects, uses and protects your information.`,
  alternates: { canonical: "https://therabbitholeteabar.com/privacy" },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated={business.updated}>
      <section>
        <p>
          This policy explains what information {business.name} (&quot;we&quot;, &quot;us&quot;) collects
          through this website, how we use it and the choices you have.
        </p>
      </section>

      <section>
        <h2>Information we collect</h2>
        <ul>
          <li>
            <strong>Contact form:</strong> your first and last name, email address, phone number (optional)
            and your message. The form is delivered to us by email.
          </li>
          <li>
            <strong>Online orders:</strong> the name for your order, the items and options you choose, any
            special instructions, and any tip you add.
          </li>
          <li>
            <strong>Payments:</strong> when you pay online, your card or wallet details (such as Apple Pay or
            Google Pay) are entered into a secure payment form run by Square. Square processes the payment.
            We don&apos;t receive or store your full card number.
          </li>
          <li>
            <strong>Information stored in your browser:</strong> your cart is saved in your browser&apos;s
            local storage so it stays in place while you shop, and we remember whether you&apos;ve already
            seen our specials pop-up during your visit. This information stays on your device.
          </li>
          <li>
            <strong>Technical information:</strong> like most websites, our hosting provider records standard
            information such as your IP address, browser type and the pages you request, to deliver and
            secure the site.
          </li>
        </ul>
        <p>This website doesn&apos;t use advertising trackers or analytics cookies.</p>
      </section>

      <section>
        <h2>How we use your information</h2>
        <ul>
          <li>To prepare your order and have it ready for pickup.</li>
          <li>To process payments and handle questions about an order.</li>
          <li>To reply to messages you send us.</li>
          <li>To keep the website working and secure.</li>
        </ul>
      </section>

      <section>
        <h2>Who we share it with</h2>
        <p>
          We don&apos;t sell your personal information, and we don&apos;t share it for targeted
          advertising. We share it only with the service providers that help us run this website and our
          ordering:
        </p>
        <ul>
          <li>
            <strong>Square</strong>, which processes payments and receives your orders (
            <a href="https://squareup.com/us/en/legal/general/privacy" target="_blank" rel="noopener noreferrer">
              Square&apos;s privacy notice
            </a>
            ).
          </li>
          <li>
            <strong>Our email delivery provider</strong>, which sends contact form messages to us.
          </li>
          <li>
            <strong>Our website host</strong>, which serves the site.
          </li>
          <li>
            <strong>Google Maps</strong>, which shows the map on our contact section. Google may collect
            information when you view the map, under{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              Google&apos;s privacy policy
            </a>
            .
          </li>
        </ul>
        <p>We may also share information when the law requires it.</p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep your information only as long as we need it for the purposes above, or as long as the law
          requires.
        </p>
      </section>

      <section>
        <h2>Your choices and rights</h2>
        <p>
          You can ask us what personal information we have about you, ask us to correct it, or ask us to
          delete it. Depending on where you live, including California and Oregon, you may have other rights
          under state privacy laws. To make a request, contact us using the details below. We won&apos;t treat
          you differently for making a request.
        </p>
      </section>

      <section>
        <h2>Children</h2>
        <p>
          This website isn&apos;t directed to children under 13, and we don&apos;t knowingly collect
          personal information from them.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>If we change this policy, we&apos;ll post the new version here and update the date above.</p>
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
