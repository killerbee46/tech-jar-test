import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { TaskTypes } from "../types/Task.types";

export type PageStateTypes = {
    page:Number;
    perPage:Number;
}

type PaginationTypes = {
    data:TaskTypes;
    pageState: PageStateTypes;
    changePageState:()=> void;
}

export const Pagination = ({ data,pageState, changePageState }: PaginationTypes) => {

  const totalData = data?.length;
  const totalPages = Math.ceil(totalData/pageState.perPage)

  const changePage = (page: number) => {
    changePageState({...pageState,page:page })
  };

return (
    <div className="flex justify-center gap-2">
      {Array.from({ length: totalPages }).map((_, i) => (
        <div 
        onClick={() => {
                if (i+1 !== pageState.page) {
                  changePage(i+1);
                } else {
                  return;
                }
              }}
        key={i} className={`rounded cursor-pointer py-1 px-2 ${i+1 === pageState.page ? "bg-[#ae4225] text-white" : ""} font-semibold`}>
          {i + 1}
        </div>
      ))}
    </div>
)
};
