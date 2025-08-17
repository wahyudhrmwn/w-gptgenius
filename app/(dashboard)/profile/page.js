import React from "react";
import { auth, UserProfile } from "@clerk/nextjs";
import { fetchUserTokensById } from "@/utils/action";

const ProfilePage = async () => {
  const { userId } = auth();
  const currentTokens = await fetchUserTokensById(userId);
  return (
    <div className="w-full max-w-full overflow-hidden">
      <h2 className="mb-6 sm:mb-8 text-lg sm:text-xl font-extrabold">
        Token Amount : {currentTokens}
      </h2>
      <div className="w-full max-w-4xl">
        <UserProfile />
      </div>
    </div>
  );
};

export default ProfilePage;
