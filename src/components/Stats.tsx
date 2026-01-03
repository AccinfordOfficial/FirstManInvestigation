
export const Stats = () => {
  const stats = [
    { number: "500+", label: "Cases Completed" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support Available" },
    { number: "15+", label: "Years Experience" }
  ];

  return (
    <section
  className="py-16 bg-cover bg-center relative"
  style={{ backgroundImage: "url('../images/7.jpeg')" }} // Replace with your image path
>
  <div className="absolute inset-0"></div>

  <div className="relative container mx-auto px-4">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white">
      {stats.map((stat, index) => (
        <div key={index} className="text-center">
          <div className="text-4xl md:text-5xl text-orange-600 font-bold mb-2">{stat.number}</div>
          <div className="text-lg opacity-90">{stat.label}</div>
        </div>
      ))}
    </div>
  </div>
</section>

  );
};
