import { NextResponse } from "next/server";

export function GET() {
  const manifest = {
    name: "Merge Chess – Merge & Split Pieces Game",
    short_name: "Merge Chess",
    description:
      "Play an innovative chess variant online: merge & split pieces, AI engine, and peer-to-peer multiplayer.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d0d0d",
    theme_color: "#0d0d0d",
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };

  return NextResponse.json(manifest, {
    headers: {
      "Content-Type": "application/manifest+json",
    },
  });
}
