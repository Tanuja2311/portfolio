// Side Quests: the 2027 nav and footer in a dark tone, around the existing series and episode pages.
import { MotionProvider } from "@/components/motion-provider";
import { QuestShell } from "@/components/case-2027/quest-shell";

export default function QuestsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <MotionProvider>
      <QuestShell>{children}</QuestShell>
    </MotionProvider>
  );
}
