import React from "react";
import { UserButton, currentUser, auth } from "@clerk/nextjs";
import { fetchOrGenerateTokens } from "@/utils/action";

const MemberProfile = async () => {
  const user = await currentUser();

  const { userId } = auth();

  await fetchOrGenerateTokens(userId);

  return (
    <div className="px-1 sm:px-4 flex items-center gap-2">
      <UserButton afterSignOutUrl="/" />
      <p className="text-xs sm:text-sm truncate">
        {user.emailAddresses[0].emailAddress}
      </p>
    </div>
  );
};

export default MemberProfile;
