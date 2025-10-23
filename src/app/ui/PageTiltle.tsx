import { MoveLeft } from "lucide-react";
import Link from "next/link";

export default function PageTitle({
  title,
  subtitle,
  withBackLink,
  link,
}: {
  title: string;
  subtitle: string;
  withBackLink?: boolean;
  link?: string;
}) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2">
        {withBackLink && link && (
          <Link href={link} className="flex items-center rounded-md px-2 hover:bg-fifth-gray/50 transition-colors duration-300 cursor-pointer">
            <MoveLeft />
          </Link>
        )}
        <h1
          className={`${
            withBackLink ? "text-xl font-semibold" : "text-2xl font-bold"
          }  `}>
          {title}
        </h1>
      </div>

      <p className="text-sm font-normal">{subtitle}</p>
    </div>
  );
}
