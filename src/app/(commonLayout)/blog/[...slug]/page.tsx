const CatchAllRoute = async ({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) => {
  console.log(params);

  return (
    <div>
      <h2>Catch All Route</h2>
    </div>
  );
};

export default CatchAllRoute;
