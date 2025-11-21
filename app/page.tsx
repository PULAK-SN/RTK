export default function Home() {
  return (
    <div className="flex justify-center items-center flex-col mt-5 text-3xl">
      <h2 className="text-4xl font-bold">Redux Tool Kit</h2>
      <p className="mt-[50px]">Counter</p>
      <p className="mt-[50px] text-4xl fornt-bold">{0}</p>
      <div className="flex items-center justify-center gap-4 mt-10">
        <button className="cursor-pointer bg-green-200 rounded-md p-2">
          Increment
        </button>
        <button className="cursor-pointer bg-green-200 rounded-md p-2">
          Decrement
        </button>
        <button className="cursor-pointer bg-green-200 rounded-md p-2">
          Increment By 10
        </button>
        <button className="cursor-pointer bg-green-200 rounded-md p-2">
          Async Value
        </button>
      </div>
    </div>
  );
}
