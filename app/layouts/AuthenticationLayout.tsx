import Image from 'next/image';
import Link from 'next/link';
import React, { ReactNode } from 'react';

const list = [
  { id: 1, label: 'Privacy policy', path: '#' },
  { id: 2, label: 'Terms of use', path: '#' },
];

const AuthenticationLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="max-h-screen grid md:grid-cols-[1.5fr_1fr] h-screen">
      <main className="flex flex-col md:justify-between md:items-start sm:justify-center sm:items-center h-full w-full">
        <nav className="flex gap-[10px] items-start justify-center py-[48px] px-5 lg:px-[128px]">
          <div className="flex gap-[8.64px] items-center">
            <Image
              className="cursor-pointer"
              src="/assets/icons/jobkitt_logo.svg"
              alt="jobkitt"
              width={30}
              height={24}
            />
            <Image
              className="cursor-pointer"
              src="/assets/icons/jobkitt_font_logo.svg"
              alt="jobkitt"
              width={71}
              height={73}
            />
          </div>
        </nav>

        <article className="flex flex-col p-5 lg:px-[128px] pt-0 justify-center items-center">
          <div className="w-[344px]">{children}</div>
        </article>

        <footer className="flex py-[24px] px-5 lg:px-[128px] justify-center items-center gap-[48px] text-[12px] text-[#928E9E]">
          <em className="not-italic">Jobkitt &copy; 2024</em>
          <ul className="flex gap-[48px]">
            {list.map((item) => (
              <li key={item.id}>
                <Link href={item.path} className="underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </footer>
      </main>

      <figure className="auth_selling_point_area hidden md:flex lg:flex flex-col px-5 md:py-[128px] lg:py-[128px] min-[1250px]:px-[128px] justify-center items-center gap-[10px] flex-[1 0 0]">
        <figure className="h-full w-full"></figure>
        <div className="flex flex-col gap-[32px] items-center">
          <article className="flex flex-col text-center gap-[10px]">
            <h2 className="text-[25px] font-[700] leading-[30px] text-white">
              Apply, organise & get hired!
            </h2>
            <p className="text-[14px] text-[#D1C4FC] font-[500]">
              Streamline your job hunt with ease — track, manage, and conquer
              your career journey with our Kanban CRM!
            </p>
          </article>
          <figure>
            <Image
              className="cursor-pointer"
              src="/assets/icons/pagination.svg"
              alt="jobkitt"
              width={40}
              height={100}
            />
          </figure>
        </div>
      </figure>
    </div>
  );
};

export default AuthenticationLayout;
