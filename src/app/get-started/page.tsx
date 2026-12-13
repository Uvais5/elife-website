import type { Metadata } from "next";
import GetStartedClient from "@/components/GetStartedClient";
import SubpageShell from "@/components/SubpageShell";

export const metadata: Metadata = {
  title: "Get Started — Book ¥0 Online Consultation | elife Clinic",
  description:
    "Start your ¥0 online medical consultation with Japanese-licensed and English-speaking doctors at elife Clinic.",
};

export default function GetStartedPage() {
  return (
    <SubpageShell>
      <GetStartedClient />
    </SubpageShell>
  );
}
