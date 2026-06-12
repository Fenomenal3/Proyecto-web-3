function StatsCard({
  titulo,
  valor,
  icono,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">
      <div>
        <p className="text-gray-500">
          {titulo}
        </p>

        <h3 className="text-3xl font-bold mt-2">
          {valor}
        </h3>
      </div>

      <div>{icono}</div>
    </div>
  );
}

export default StatsCard;