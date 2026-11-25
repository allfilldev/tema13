import Image from "next/image";
import { TeamMessageForm } from "@/components/team/team-message-form";
import { Container } from "@/components/shared/container";

type TeamFormSectionProps = {
  penerima: string;
};

export function TeamFormSection({ penerima }: TeamFormSectionProps) {
  return (
    <div className="relative isolate">
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 -z-1 hidden h-full w-[37.5%] xl:block"
      >
        <Image
          src="/img/normal/appointment-form-thumb.png"
          alt=""
          fill
          sizes="38vw"
          className="object-cover"
        />
      </div>
      <Container>
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 xl:col-span-8">
            <TeamMessageForm penerima={penerima} />
          </div>
        </div>
      </Container>
    </div>
  );
}
