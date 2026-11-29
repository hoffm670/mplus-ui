"use client";

import { BIG_RAIDER_LOGO, GITHUB_ISSUES, GITHUB_REPO, RAIDER_IO } from "@/domain/constants";
import useGetStats from "@/domain/queries/get-stats";
import { parseAppPath } from "@/domain/path";
import { Footer as FlowFooter, FooterBrand } from "flowbite-react";
import { usePathname } from "next/navigation";
import { FC } from "react";

export const Footer: FC = () => {
  const pathname = usePathname();
  const appPath = parseAppPath(pathname);
  const { data, isLoading, error, isValidating } = useGetStats(
    appPath?.title ?? "hero",
    appPath?.region ?? "us"
  );

  return (
    <div className="w-full bg-gray-800 flex flex-row justify-center min-w-[768px] h-[88px]">
      <FlowFooter
        container
        className="bg-gray-800 text-sm rounded-none flex items-center justify-between max-w-7xl mt-0 shadow-none px-6 py-2"
      >
        <div className="flex flex-1 flex-row items-center">
          <FooterBrand src={BIG_RAIDER_LOGO} href={RAIDER_IO} />
          <div className="flex flex-col justify-center text-sm">Data from Raider.io</div>
        </div>

        <div className="flex flex-col items-center gap-1 text-gray-300 whitespace-nowrap">
          <a
            href={GITHUB_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="GitHub Repository"
            title="GitHub Repository"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>
          <a
            href={GITHUB_ISSUES}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white hover:underline transition-colors"
          >
            Report an Issue
          </a>
        </div>

        <div className="flex flex-1 flex-col items-end">
          {!isLoading && !isValidating && data?.timestamp && (
            <>
              <span>Last Updated</span>
              <span>{new Date(data?.timestamp * 1000).toLocaleString()}</span>
            </>
          )}
        </div>
      </FlowFooter>
    </div>
  );
};
