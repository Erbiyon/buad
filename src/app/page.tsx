import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  HeartHandshake,
  Info,
  Landmark,
  MapPin,
  MessageCircle,
  Shirt,
  Sparkles,
  Sun,
} from "lucide-react";
import { CopyAddressButton, HeroActionButtons } from "@/components/ActionButtons";
import { CountdownTimer } from "@/components/CountdownTimer";
import { ImageLightboxCard } from "@/components/ImageLightboxCard";
import {
  CornerFiligree,
  LotusEmblem,
  ThaiDivider,
} from "@/components/SacredOrnaments";
import { INVITATION } from "@/config/invitation";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      {/* Sticky Minimal Ceremonial Header */}
      <header className="sticky top-0 z-40 border-b border-[#E6D7B9]/80 bg-[#FDFBF7]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-[#1F1A17] transition-opacity hover:opacity-85"
          >
            <LotusEmblem className="h-8 w-8 shrink-0" />
            <div className="leading-snug">
              <span className="block font-serif text-sm font-semibold text-[#9A3412] sm:text-base">
                งานอุปสมบท (บวชนาคคู่)
              </span>
              <span className="block text-xs text-[#5C4F42]">
                นาคไก่ • นาคมัด • 28 ธ.ค. 69
              </span>
            </div>
          </a>

          <nav aria-label="เมนูหลัก" className="hidden items-center gap-1 md:flex">
            <a
              href="#schedule"
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg px-3.5 text-sm font-medium text-[#5C4F42] transition-colors hover:bg-[#F7F1E5] hover:text-[#1F1A17]"
            >
              กำหนดการ
            </a>
            <a
              href="#shirt"
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg px-3.5 text-sm font-medium text-[#5C4F42] transition-colors hover:bg-[#F7F1E5] hover:text-[#1F1A17]"
            >
              เสื้อเพื่อนนาค
            </a>
            <a
              href="#blessing"
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg px-3.5 text-sm font-medium text-[#5C4F42] transition-colors hover:bg-[#F7F1E5] hover:text-[#1F1A17]"
            >
              ขอขมาลาบวช
            </a>
            <a
              href="#location"
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg px-3.5 text-sm font-medium text-[#5C4F42] transition-colors hover:bg-[#F7F1E5] hover:text-[#1F1A17]"
            >
              สถานที่จัดงาน
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg px-3.5 text-sm font-medium text-[#5C4F42] transition-colors hover:bg-[#F7F1E5] hover:text-[#1F1A17]"
            >
              ติดต่อ
            </a>
          </nav>

          <a
            href={INVITATION.venue.googleMapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#9A3412] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#7C2D12] sm:text-sm"
          >
            <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>นำทางไปวัด</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Section 1: Hero Invitation Frame & Ordination Card */}
        <section className="px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12">
          <div className="mx-auto max-w-4xl">
            <div className="ceremonial-frame relative rounded-3xl px-5 py-10 text-center sm:px-10 sm:py-14">
              <CornerFiligree position="top-left" />
              <CornerFiligree position="top-right" />
              <CornerFiligree position="bottom-left" />
              <CornerFiligree position="bottom-right" />

              <div className="mx-auto max-w-3xl space-y-6">
                <div className="flex flex-col items-center gap-3">
                  <LotusEmblem className="h-14 w-16 sm:h-16 sm:w-20" />
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#E6D7B9] bg-[#F7F1E5] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#6B4C12] sm:text-sm">
                    <Sparkles className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                    <span>{INVITATION.badge}</span>
                  </span>
                </div>

                <h1 className="font-serif text-3xl font-bold text-[#1F1A17] leading-relaxed sm:text-4xl lg:text-[2.65rem] lg:leading-[1.4]">
                  {INVITATION.headline}
                </h1>

                <p className="mx-auto max-w-xl text-base text-[#5C4F42] leading-relaxed sm:text-lg">
                  {INVITATION.subheadline}
                </p>

                {/* Prominent Date & Venue Highlight Strip */}
                <div className="mx-auto max-w-xl rounded-2xl border border-[#C59638]/60 bg-gradient-to-b from-[#FDFBF7] to-[#F7F1E5] p-5 shadow-xs">
                  <div className="flex flex-col items-center gap-2">
                    <div className="inline-flex items-center gap-2 text-[#9A3412]">
                      <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span className="font-serif text-xl font-bold leading-relaxed sm:text-2xl">
                        {INVITATION.dateText}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#6B4C12] sm:text-base">
                      {INVITATION.fullDateThai} • {INVITATION.singleDayNote}
                    </p>
                    <ThaiDivider className="my-1 w-48" />
                    <div className="inline-flex items-start justify-center gap-2 text-sm text-[#1F1A17] sm:text-base">
                      <MapPin
                        className="mt-1 h-4 w-4 shrink-0 text-[#9A3412]"
                        aria-hidden="true"
                      />
                      <span className="font-medium leading-relaxed">
                        {INVITATION.venue.fullAddress}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Official Ordination Card Image */}
                <div className="pt-1 text-left">
                  <ImageLightboxCard
                    src={INVITATION.ordinationCard.src}
                    width={INVITATION.ordinationCard.width}
                    height={INVITATION.ordinationCard.height}
                    alt={INVITATION.ordinationCard.alt}
                    caption={INVITATION.ordinationCard.caption}
                    downloadHref={INVITATION.ordinationCard.src}
                    downloadName={INVITATION.ordinationCard.downloadName}
                    preload={true}
                    sizes="(max-width: 768px) 92vw, 768px"
                  />
                </div>

                {/* Dual Ordinands ("บวชนาคคู่") Cards */}
                <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                  {INVITATION.ordinands.map((ordinand) => (
                    <article
                      key={ordinand.name}
                      className="rounded-2xl border border-[#E6D7B9] bg-[#FDFBF7] p-5 text-left transition-colors duration-200 hover:border-[#C59638]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-[#9A3412]/10 px-3 py-1 text-xs font-semibold text-[#9A3412]">
                          {ordinand.role}
                        </span>
                        <span className="text-xs font-medium text-[#6B4C12]">
                          {ordinand.label}
                        </span>
                      </div>
                      <h2 className="mt-3 font-serif text-lg font-semibold text-[#1F1A17] leading-relaxed">
                        {ordinand.name}
                      </h2>
                      <p className="mt-1.5 text-sm text-[#5C4F42] leading-relaxed">
                        {ordinand.note}
                      </p>
                    </article>
                  ))}
                </div>

                <ThaiDivider className="w-64 pt-1" />

                {/* Live Countdown */}
                <CountdownTimer />

                {/* Primary Hero CTAs */}
                <div className="pt-2">
                  <HeroActionButtons />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Ceremony Schedule */}
        <section
          id="schedule"
          className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D7B9] bg-[#F7F1E5] px-3.5 py-1 text-xs font-semibold text-[#6B4C12]">
                <Clock className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                <span>กำหนดการวันงาน</span>
              </span>
              <h2 className="mt-3 font-serif text-2xl font-bold text-[#1F1A17] leading-relaxed sm:text-3xl">
                {INVITATION.scheduleTitle}
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-base text-[#5C4F42] leading-relaxed">
                {INVITATION.scheduleSubtitle}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {INVITATION.schedule.map((item, idx) => {
                const isMorning = idx === 0;
                return (
                  <article
                    key={item.id}
                    className="ceremonial-frame flex flex-col justify-between rounded-2xl p-6 transition-shadow duration-200 hover:shadow-md sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-xl bg-[#9A3412] px-3.5 py-1.5 text-sm font-semibold text-white">
                          {isMorning ? (
                            <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <Landmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                          )}
                          <span>{item.period}</span>
                        </span>
                        <span className="text-xs font-semibold text-[#6B4C12] sm:text-sm">
                          {item.timeHint}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-2xl font-bold text-[#1F1A17] leading-relaxed">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-base text-[#5C4F42] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#E6D7B9]/80 pt-3 text-xs font-medium text-[#6B4C12]">
                      วันจันทร์ที่ 28 ธันวาคม 2569 • {item.locationNote}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Dress code & Single-day guidance strip */}
            <div className="ceremonial-surface mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl px-5 py-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#1F1A17] sm:text-base">
                <Shirt className="h-5 w-5 shrink-0 text-[#9A3412]" aria-hidden="true" />
                <span>{INVITATION.dressCode}</span>
              </div>
              <span className="inline-flex shrink-0 items-center rounded-full border border-[#C59638]/60 bg-white px-3.5 py-1 text-xs font-semibold text-[#6B4C12]">
                จัดพิธี 1 วันเต็ม (28 ธ.ค. 69)
              </span>
            </div>
          </div>
        </section>

        {/* Section 3: Friends of Ordinands Shirt */}
        <section
          id="shirt"
          className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D7B9] bg-[#F7F1E5] px-3.5 py-1 text-xs font-semibold text-[#6B4C12]">
                <Shirt className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                <span>{INVITATION.friendsShirt.badge}</span>
              </span>
              <h2 className="mt-3 font-serif text-2xl font-bold text-[#1F1A17] leading-relaxed sm:text-3xl">
                {INVITATION.friendsShirt.title}
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-base text-[#5C4F42] leading-relaxed">
                {INVITATION.friendsShirt.subtitle}
              </p>
            </div>

            <div className="ceremonial-frame mt-8 rounded-3xl p-5 sm:p-8">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-7">
                  <ImageLightboxCard
                    src={INVITATION.friendsShirt.src}
                    width={INVITATION.friendsShirt.width}
                    height={INVITATION.friendsShirt.height}
                    alt={INVITATION.friendsShirt.alt}
                    caption="แบบเสื้อสำหรับเพื่อนนาค (กดที่ภาพเพื่อขยายดูรายละเอียด)"
                    sizes="(max-width: 1024px) 92vw, 520px"
                  />
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-2xl border border-[#C59638]/70 bg-[#F7F1E5] p-5">
                    <div className="flex items-center gap-2 text-[#9A3412]">
                      <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <h3 className="font-serif text-lg font-bold leading-relaxed">
                        แจ้งเพื่อน ๆ เรื่องเสื้อเพื่อนนาค
                      </h3>
                    </div>

                    <ul className="mt-3 space-y-2.5 text-sm text-[#1F1A17] leading-relaxed sm:text-base">
                      <li className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9A3412]" />
                        <span>
                          <strong className="font-semibold text-[#9A3412]">
                            ไม่ได้แจกครบทุกคน
                          </strong>{" "}
                          — จัดทำสำหรับเพื่อนนาคในจำนวนจำกัดตามที่เตรียมไว้
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9A3412]" />
                        <span>
                          <strong className="font-semibold text-[#9A3412]">
                            ไม่ได้กำหนดขนาด (Size) เสื้อ
                          </strong>{" "}
                          — ไม่ได้เปิดเลือกไซซ์เฉพาะรายบุคคล
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-2xl border border-[#E6D7B9] bg-[#FDFBF7] p-4 text-sm text-[#5C4F42] leading-relaxed">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#9A3412]"
                      aria-hidden="true"
                    />
                    <span>{INVITATION.friendsShirt.notes[2]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Traditional Apology & Blessing */}
        <section
          id="blessing"
          className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-3xl">
            <div className="ceremonial-surface relative rounded-3xl px-6 py-10 text-center sm:px-12 sm:py-12">
              <CornerFiligree position="top-left" />
              <CornerFiligree position="top-right" />
              <CornerFiligree position="bottom-left" />
              <CornerFiligree position="bottom-right" />

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C59638]/60 bg-white text-[#9A3412]">
                <HeartHandshake className="h-6 w-6" aria-hidden="true" />
              </div>

              <p
                style={{ fontFamily: "var(--font-charm), cursive" }}
                className="mt-4 text-xl text-[#6B4C12] sm:text-2xl leading-relaxed"
              >
                {INVITATION.apology.paliHeader}
              </p>

              <h2 className="mt-1 font-serif text-2xl font-bold text-[#1F1A17] leading-relaxed sm:text-3xl">
                {INVITATION.apology.title}
              </h2>

              <ThaiDivider className="my-5 w-48" />

              <p className="text-base text-[#1F1A17]/90 leading-loose sm:text-lg sm:leading-loose">
                {INVITATION.apology.body}
              </p>

              <p className="mt-5 text-sm font-medium text-[#6B4C12] leading-relaxed sm:text-base">
                {INVITATION.apology.closingBlessing}
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Venue & Map */}
        <section
          id="location"
          className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D7B9] bg-[#F7F1E5] px-3.5 py-1 text-xs font-semibold text-[#6B4C12]">
                <MapPin className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                <span>สถานที่ประกอบพิธี</span>
              </span>
              <h2 className="mt-3 font-serif text-2xl font-bold text-[#1F1A17] leading-relaxed sm:text-3xl">
                {INVITATION.venue.name}
              </h2>
              <p className="mt-1 text-base font-medium text-[#5C4F42] leading-relaxed sm:text-lg">
                {INVITATION.venue.subdistrict} {INVITATION.venue.district}{" "}
                {INVITATION.venue.province}
              </p>
            </div>

            <div className="ceremonial-frame mt-8 overflow-hidden rounded-3xl">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-2">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#6B4C12] uppercase">
                        ที่อยู่วัดสำหรับนำทาง
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-bold text-[#1F1A17] leading-relaxed">
                        {INVITATION.venue.name}
                      </h3>
                      <p className="mt-1 text-base text-[#5C4F42] leading-relaxed">
                        {INVITATION.venue.subdistrict}
                        <br />
                        {INVITATION.venue.district}
                        <br />
                        {INVITATION.venue.province}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#C59638]/80 bg-[#F7F1E5] p-4">
                      <div className="flex items-center gap-2 text-[#9A3412]">
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <p className="text-sm font-semibold">
                          {INVITATION.venue.houseLocationTitle}
                        </p>
                      </div>
                      <p className="mt-1.5 text-sm text-[#1F1A17] leading-relaxed">
                        {INVITATION.venue.houseLocationNote}
                      </p>
                      <a
                        href="#contact"
                        className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#9A3412] underline underline-offset-4 hover:text-[#7C2D12]"
                      >
                        ไปที่ช่องทางการติดต่อ
                      </a>
                    </div>

                    <div className="rounded-xl border border-[#E6D7B9] bg-[#FDFBF7] p-4 text-sm text-[#5C4F42] leading-relaxed">
                      สามารถกดเปิด Google Maps เพื่อนำทางจากตำแหน่งปัจจุบัน หรือคัดลอกชื่อวัดไปวางในแอปนำทางได้ทันที
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <a
                      href={INVITATION.venue.googleMapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#9A3412] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#7C2D12] sm:text-base"
                    >
                      <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>เปิดนำทางด้วย Google Maps</span>
                    </a>
                    <CopyAddressButton />
                  </div>
                </div>

                <div className="min-h-[300px] border-t border-[#E6D7B9] bg-[#F7F1E5] lg:col-span-3 lg:min-h-[380px] lg:border-l lg:border-t-0">
                  <iframe
                    title="แผนที่ วัดศรีสมบูรณ์ ตำบลสักงาม อำเภอคลองลาน จังหวัดกำแพงเพชร"
                    src={INVITATION.venue.googleMapsEmbedUrl}
                    className="h-full min-h-[300px] w-full border-0 lg:min-h-[380px]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Contact */}
        <section
          id="contact"
          className="scroll-mt-24 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16"
        >
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D7B9] bg-[#F7F1E5] px-3.5 py-1 text-xs font-semibold text-[#6B4C12]">
                <MessageCircle className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                <span>{INVITATION.contacts.badge}</span>
              </span>
              <h2 className="mt-3 font-serif text-2xl font-bold text-[#1F1A17] leading-relaxed sm:text-3xl">
                {INVITATION.contacts.title}
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-base text-[#5C4F42] leading-relaxed">
                {INVITATION.contacts.subtitle}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Mud Contact Card */}
              <article className="ceremonial-frame flex flex-col justify-between gap-5 rounded-2xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#9A3412]/10 px-3 py-1 text-xs font-semibold text-[#9A3412]">
                      {INVITATION.contacts.mud.role}
                    </span>
                    <span className="text-xs font-medium text-[#6B4C12]">
                      ผู้จัดทำเว็บ • ติดต่อหลัก
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold text-[#1F1A17] leading-relaxed">
                    {INVITATION.contacts.mud.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#5C4F42] leading-relaxed sm:text-base">
                    {INVITATION.contacts.mud.description}
                  </p>
                </div>

                <a
                  href={INVITATION.contacts.mud.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#9A3412] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#7C2D12] sm:text-base"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0"
                  >
                    <path d="M13.5 21v-7.5h2.5l.375-3H13.5V8.625c0-.868.241-1.46 1.486-1.46h1.588V4.482A21.3 21.3 0 0 0 14.26 4.36c-2.29 0-3.858 1.398-3.858 3.965V10.5H7.8v3h2.602V21h3.098Z" />
                  </svg>
                  <span>{INVITATION.contacts.mud.facebookLabel}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </article>

              {/* Kai Note Card */}
              <article className="ceremonial-frame flex flex-col justify-between gap-5 rounded-2xl p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#9A3412]/10 px-3 py-1 text-xs font-semibold text-[#9A3412]">
                      {INVITATION.contacts.kai.role}
                    </span>
                    <span className="text-xs font-medium text-[#6B4C12]">
                      หมายเหตุช่องทางติดต่อ
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold text-[#1F1A17] leading-relaxed">
                    {INVITATION.contacts.kai.name}
                  </h3>
                </div>

                <div className="rounded-xl border border-[#E6D7B9] bg-[#F7F1E5] p-4 text-sm text-[#5C4F42] leading-relaxed sm:text-base">
                  {INVITATION.contacts.kai.note}
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E6D7B9] bg-[#F7F1E5]/70 px-4 py-8 text-center sm:px-6">
        <div className="mx-auto max-w-4xl space-y-2">
          <LotusEmblem className="mx-auto h-10 w-12" />
          <p className="font-serif text-base font-semibold text-[#1F1A17]">
            {INVITATION.headline} (นาคไก่ • นาคมัด)
          </p>
          <p className="text-sm text-[#5C4F42]">
            {INVITATION.dateText} • {INVITATION.venue.fullAddress}
          </p>
        </div>
      </footer>
    </div>
  );
}
