import { ImageResponse } from "next/og";
import { OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "MyShop AI: open a store in a chat, get paid in naira";

const G = { green: "#02462e", green2: "#0c5f3f", yellow: "#fec700", white: "#ffffff", mint: "#bfe3cf" };

// The card font has no ₦ or ₮ glyphs, so prices and tokens are written out.
function Bubble({ who, text, mine }: { who: string; text: string; mine?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: mine ? "flex-end" : "flex-start", marginBottom: 14 }}>
      <div style={{ display: "flex", fontSize: 16, color: G.mint, marginBottom: 4 }}>{who}</div>
      <div
        style={{
          display: "flex",
          maxWidth: 330,
          padding: "12px 16px",
          borderRadius: 16,
          fontSize: 20,
          lineHeight: 1.3,
          background: mine ? G.yellow : G.white,
          color: G.green,
        }}
      >
        {text}
      </div>
    </div>
  );
}

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: G.green, fontFamily: "sans-serif", padding: "56px 64px" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", paddingRight: 40 }}>
          <div style={{ display: "flex", fontSize: 36, fontWeight: 800, color: G.white, letterSpacing: -1 }}>
            MyShop<span style={{ color: G.yellow }}>&nbsp;AI</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 56, fontWeight: 800, color: G.white, lineHeight: 1.02, letterSpacing: -2 }}>
              Open a store in a chat.
            </div>
            <div style={{ display: "flex", fontSize: 56, fontWeight: 800, color: G.yellow, lineHeight: 1.02, letterSpacing: -2, marginTop: 6 }}>
              Get paid in naira.
            </div>
            <div style={{ display: "flex", fontSize: 26, color: G.mint, marginTop: 22, lineHeight: 1.35 }}>
              People and AI agents pay in USDT on Celo. Sellers receive cNGN, converted on Textile FX.
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: G.mint }}>myshopai.store</div>
        </div>
        <div
          style={{
            width: 400,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            background: G.green2,
            borderRadius: 28,
            padding: "28px 26px",
          }}
        >
          <Bubble who="Seller" text="I sell ankara bags. 15,000 naira each." mine />
          <Bubble who="MyShop AI" text="Your store is live. Share this link on WhatsApp." />
          <Bubble who="Buyer's agent" text="Paid 10.5 USDT for 1 ankara bag." mine />
          <Bubble who="MyShop AI" text="Seller paid 15,000 cNGN." />
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
