import Counter from "../components/Counter";

export default function HelloPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-2xl font-semibold">Hello — this is a demo page at /hello</h1>
      <Counter initial={3} label="Clicks" />
    </div>
  );
}
