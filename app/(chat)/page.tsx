"use client";

import { EmailClassifier } from "@/components/email-classifier";
import { generateUUID } from "@/lib/utils";

const Home = () => {
  const id = generateUUID();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
  return (
    <>
      <EmailClassifier key={id} apiUrl={apiUrl} chatId={id} />
    </>
  );
};

export default Home;
