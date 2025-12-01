// "use client";
// import { useRouter } from "next/navigation";

const HomePage = () => {
  // const router = useRouter();
  // const handleClick = () => {
  //   router.push("/dashboard");
  // };
  return (
    <div className="flex flex-col h-screen justify-center items-center">
      <h2 className="text-4xl">Welcome To Home page</h2>
      {/* <button onClick={handleClick}>Dashboard</button> */}
    </div>
  );
};

export default HomePage;
