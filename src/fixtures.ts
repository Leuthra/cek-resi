import type { Tracking } from "./types.js";

/** Sample results served in demo mode. Names and numbers are made up. */
export const samples: Record<string, Tracking> = {
  JP0000000001: {
    courier: "J&T Express",
    trackingNumber: "JP0000000001",
    status: "DELIVERED",
    shippedAt: "02-12-2026 10:14",
    sender: "SAMPLE STORE",
    destination: "BANDUNG",
    lastUpdate: "Delivered to [Budi | 04-12-2026 13:42 | Bandung]",
    history: [
      { time: "02-12-2026 10:14", description: "Package picked up by courier [Jakarta Timur]" },
      { time: "02-12-2026 18:30", description: "Arrived at sorting center [Jakarta Gateway]" },
      { time: "03-12-2026 02:05", description: "Departed from sorting center [Jakarta Gateway]" },
      { time: "03-12-2026 16:48", description: "Arrived at destination hub [Bandung]" },
      { time: "04-12-2026 08:20", description: "Out for delivery [Bandung, Coblong]" },
      { time: "04-12-2026 13:42", description: "Delivered to [Budi | Bandung]" },
    ],
  },
  CGK0000000002: {
    courier: "JNE Express",
    trackingNumber: "CGK0000000002",
    status: "ON PROCESS",
    shippedAt: "12-12-2026 15:02",
    sender: "SAMPLE SHOP",
    destination: "SURABAYA",
    lastUpdate: "Received at warehouse [Surabaya, Tebel Inbound]",
    history: [
      { time: "12-12-2026 15:02", description: "Shipment received by JNE counter officer [Jakarta]" },
      { time: "12-12-2026 22:40", description: "Received at sorting center [Jakarta, Megahub]" },
      { time: "13-12-2026 01:15", description: "Departed from transit [Gateway, Megahub]" },
      { time: "14-12-2026 06:51", description: "Received at warehouse [Surabaya, Tebel Inbound]" },
    ],
  },
};

export const sampleNumbers = Object.keys(samples);
