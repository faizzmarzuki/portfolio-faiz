import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudy, Chapter, Figure, Results, Stack } from "@/components/case-study";
import { DeliveryFee } from "@/components/delivery-fee";
import { FoodifyFilm } from "@/components/foodify-film";

export const metadata: Metadata = {
  title: "Foodify, one order across three apps — Faiz Marzuki",
  description: "Foodify is food delivery as three native apps: one for the customer, one for the shop and one for the rider.",
};

export default function Foodify() {
  return (
    <CaseStudy
      name="Foodify"
      icon={<Image src="/work/foodify/icon-customer.svg" alt="" width={22} height={22} className="rounded-md" />}
      title="Food delivery, seen from all three sides"
      intro="Foodify is three native apps for one order: the customer who’s hungry, the shop that cooks and the rider in between."
      facts={[
        { label: "Role", value: "Product, design, build" },
        { label: "Year", value: "2022–26" },
        { label: "Status", value: "In development" },
      ]}
      film={<FoodifyFilm />}
      note="Foodify’s own screens, played live in code. The shop, people and order are sample data. Map © OpenMapTiles © OpenStreetMap contributors."
    >
      <Chapter label="Context" title="An old project I wanted to do properly">
        <p>
          Foodify began in 2022 as one app that customers, sellers and admins all shared. In December 2026 I
          rebuilt it as native apps, with what I’d learned since.
        </p>
        <p>This time every person gets an app of their own, on both iPhone and Android.</p>
      </Chapter>

      <Chapter label="Problem" title="One order, three people waiting on each other">
        <p>
          The customer wants to know when. The shop has its hands full. The rider wants to know if the trip is worth it.
          Put all of that in one app and everybody gets the wrong screen.
        </p>
      </Chapter>

      <Chapter
        label="Approach"
        title="Say the number before asking for a yes"
        figures={
          <Figure caption="Move the distance. This is Foodify’s sample rule for a shop with a RM 3 fee; both sides rise by RM 0.80 a kilometre after the first two.">
            <DeliveryFee />
          </Figure>
        }
      >
        <p>
          <strong className="font-medium text-fg">No surprise fees.</strong> The delivery fee sits on every shop card, and
          the total stays in sight all the way to the button.
        </p>
        <p>
          <strong className="font-medium text-fg">Read it from across the kitchen.</strong> On the shop’s screen the
          dishes are the biggest words, and a new order rings until someone answers.
        </p>
        <p>
          <strong className="font-medium text-fg">Pay first, then the question.</strong> Riders see what a trip pays and
          how far it is before they slide to accept.
        </p>
      </Chapter>

      <Chapter
        label="Solution"
        title="The same order, live on every phone"
        figures={
          <Figure caption="One small cast of characters appears in all three apps, drawn in code like the icons.">
            <div className="grid gap-3 sm:grid-cols-3">
              {["delivery-hero", "shop-kitchen", "order-delivered"].map((name) => (
                <div key={name} className="relative aspect-[4/3] rounded-2xl bg-[#fff6df]">
                  <Image src={`/work/foodify/${name}.svg`} alt="" fill className="object-contain p-6" />
                </div>
              ))}
            </div>
          </Figure>
        }
      >
        <p>
          When the shop taps Packed, the customer and the rider see it right away. The rider needs the shop’s four-digit
          code to collect, and can only be seen on the map while carrying the food.
        </p>
      </Chapter>

      <Chapter label="Build" title="Native on both sides, one service in the middle">
        <p>
          The iPhone apps are SwiftUI and the Android apps are Kotlin with Jetpack Compose. All six share one Python
          service, which checks every price so a phone can’t send a wrong total.
        </p>
        <p>The map is OpenStreetMap drawn in Foodify’s own style, the same in every app.</p>
        <Stack names={["SwiftUI", "Kotlin", "Jetpack Compose", "Python", "SQLite", "MapLibre"]} />
      </Chapter>

      <Chapter label="So far" title="A full order works from bag to door">
        <Results
          rows={[
            { number: "6", text: "native apps: customer, shop and rider, on iPhone and Android" },
            { number: "1", text: "service behind all of them" },
            { number: "RM 0", text: "of real money so far: payments and hosting come next" },
          ]}
        />
      </Chapter>
    </CaseStudy>
  );
}
