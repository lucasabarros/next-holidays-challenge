import { getHolidays } from "@features/holidays";
import { formatBR } from "@shared/lib/date";
import { slugify } from "@shared/lib/slugify";
import { Badge } from "@shared/ui/Badge";

export default async function FeriadoDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const holidays = await getHolidays(2025);
  const holiday =
    holidays.find((h) => h.id === params.slug) ??
    holidays.find((h) => slugify(h.name) === params.slug);

  if (!holiday) {
    return (
      <div className="p-8 text-center text-gray-600">
        Feriado não encontrado.
      </div>
    );
  }

  const v = holiday.type.toLowerCase();
  const variant = v.includes("national")
    ? "national"
    : v.includes("municipal")
    ? "municipal"
    : "neutral";

  return (
    <section className="min-h-screen flex flex-col">
      <div className="p-8 flex-1">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {holiday.name}
        </h1>

        <div className="flex items-center gap-4 mb-4">
          <div className="text-gray-700 text-sm">
            {formatBR(holiday.dateISO)}
          </div>
          <Badge variant={variant as any} className="capitalize">
            {holiday.type}
          </Badge>
        </div>

        <div className="text-gray-800 text-sm space-y-1">
          <p className="font-semibold">Descrição</p>
          <p>
            Este texto é apenas uma simulação para a tela de detalhes. Todos os
            feriados exibirão o mesmo conteúdo de exemplo.
          </p>
        </div>
      </div>
    </section>
  );
}
