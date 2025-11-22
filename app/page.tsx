import Counter from "@/components/Counter";

export default function Home() {
  return (
    <div className="flex justify-center items-center flex-col mt-5 text-3xl">
      <h2 className="text-4xl font-bold">Redux Tool Kit</h2>
      <Counter />
    </div>
  );
}
