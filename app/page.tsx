import { Gradient } from "../components/gradient";

async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function Home() {
  await delay(2000);

  return (
    <div>
      <Gradient />
    </div>
  );
}
