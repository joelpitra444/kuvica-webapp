import PageTitle from "../../../ui/PageTiltle";
import SettingCard from "@/app/ui/SettingCard";

export default function Orders() {
  const options: {
    id: string | number;
    title: string;
    description: string;
    link: string;
  }[] = [
    {
      id: 1,
      title: "Pedidos Ativos",
      description: "Veja todos os seus pedidos pendentes na plataforma.",
      link: "/dashboard/contractor/orders/active",
    },
    {
      id: 2,
      title: "Publicar Pedido",
      description: "Publique pedidos e receba propostas de prestadores.",
      link: "/dashboard/contractor/orders/create",
    },
    {
      id: 3,
      title: "Histórico de Pedidos",
      description: "Veja o seu histórico de pedidos na plataforma.",
      link: "/dashboard/contractor/orders",
    },
    {
      id: 4,
      title: "Pedidos Cancelados",
      description:
        "Veja todo seu histórico de pedidos cancelados na plataforma.",
      link: "/dashboard/contractor/orders",
    },
  ];

  return (
    <div className="flex flex-col gap-6 w-full h-full">
      <PageTitle
        title="Pedidos de Serviço"
        subtitle={"Veja todos os seus pedidos pendentes na plataforma."}
      />

      <ul className="flex flex-col gap-6 w-2/4">
        {options.map((option) => (
          <SettingCard
            key={option.id}
            link={option.link}
            title={option.title}
            description={option.description}
          />
        ))}
      </ul>
    </div>
  );
}
