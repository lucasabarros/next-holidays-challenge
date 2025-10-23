import { TopTabs } from "@shared/navigation/TopTabs";
import { PageHeader } from "@shared/ui/PageHeader";

export default function RootShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader />
      <TopTabs />
      {children}
    </>
  );
}
