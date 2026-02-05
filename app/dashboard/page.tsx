import { redirect } from "next/navigation";

import { auth } from "@/auth";
import CourseContent from "@/components/CourseContent";
import { SignOutButton } from "@/components/sign-out";

const Dashboard = async () => {
  const session = await auth();

  if (!session || !session.user) {
    redirect("/login");
  }

  const userId = session.user.id!;
  return (
    <div>
      <h1 className="text-3xl">Dashboard</h1>
      <CourseContent userId={userId} />
      <SignOutButton />
    </div>
  );
};

export default Dashboard;
