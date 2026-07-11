import { StatCard } from '../Card/Card';
import './StatesCard.css';

export const StatesCard = () => {
  const statsData = [
    { title: "Total Projects", value: "24", trend: "12% from last month", trendDirection: "up", titleColor: "blue" },
    { title: "Completed Tasks", value: "128", trend: "8% from last month", trendDirection: "up", titleColor: "green" },
    { title: "In Progress", value: "8", trend: "4% from last month", trendDirection: "down", titleColor: "orange" },
    { title: "Overdue Tasks", value: "3", trend: "2% from last month", trendDirection: "down", titleColor: "red" },
  ];

  return (
    <section className="states-card-section">
      {statsData.map((stat, index) => (
        <StatCard 
          key={index}
          title={stat.title}
          value={stat.value}
          trend={stat.trend}
          trendDirection={stat.trendDirection as "up" | "down"}
          titleColor={stat.titleColor as "blue" | "green" | "orange" | "red"}
        />
      ))}
    </section>
  );
};
