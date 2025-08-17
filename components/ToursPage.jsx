"use client";
import { getAllTours } from "@/utils/action";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import ToursList from "./ToursList";

const ToursPage = () => {
  const [searchValue, setSearchValue] = useState("");

  const { data, isPending } = useQuery({
    queryKey: ["tours", searchValue],
    queryFn: () => getAllTours(searchValue),
  });

  return (
    <>
      <form className="max-w-lg mb-8 sm:mb-12">
        <div className="flex flex-col sm:flex-row sm:join w-full gap-2 sm:gap-0">
          <input
            type="text"
            placeholder="enter city or country here..."
            className="input input-bordered w-full sm:join-item"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            required
          />
          <button
            className="btn btn-primary w-full sm:w-auto sm:join-item"
            type="button"
            disabled={isPending}
            onClick={() => setSearchValue("")}
          >
            {isPending ? "please wait.." : "reset"}
          </button>
        </div>
      </form>

      {isPending ? (
        <span className="loading"></span>
      ) : (
        <ToursList list={data} />
      )}
    </>
  );
};

export default ToursPage;
