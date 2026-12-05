import { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";
import { DEMO_CLINICS } from "@constants/demoClinics";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method Not Allowed" });

  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  // No token configured: serve fictional demo clinics instead of failing.
  if (!token) return res.status(200).json({ data: { features: DEMO_CLINICS }, demo: true });

  const searchQuery = "mental%20health%20clinics";
  const latitude = 14.5644361;
  const longitude = 120.9879857;
  const mapBoxURL = `https://api.mapbox.com/geocoding/v5/mapbox.places/${searchQuery}.json?proximity=${longitude},${latitude}&access_token=${token}`;
  try {
    const response = await axios.get(mapBoxURL);
    return res.status(200).json({ data: response.data });
  } catch (error: any) {
    // Invalid or revoked token: degrade to the demo records.
    return res.status(200).json({ data: { features: DEMO_CLINICS }, demo: true });
  }
}
