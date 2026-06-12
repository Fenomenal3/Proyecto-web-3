import Hero from "../../components/Hero";
import ProductoCard from "../../components/ProductoCard";

function Home() {
  return (
    <div className="space-y-10">

      <Hero />

      <section>
        <h2 className="text-2xl font-bold mb-4">
          Productos destacados
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* productos mock o API */}
        </div>
      </section>

    </div>
  );
}

export default Home;