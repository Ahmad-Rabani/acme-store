export default function notFound() {
  return (
    <div className="h-full w-full">
      <div className="flex flex-col w-full h-full justify-center items-center bg-background text-foreground">
        <h1 className="text-[max(5vw,2rem)] font-bold">ERROR 404</h1>
        <h1 className="text-[max(2.5vw,1rem)] font-bold">Page Not Found</h1>
      </div>
    </div>
  );
}
