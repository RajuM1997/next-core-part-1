const DynamicBlogPage = async ({
  params,
}: {
  params: Promise<{ blogId: string }>;
}) => {
  const { blogId } = await params;
  return (
    <div>
      <h2>Details Page {blogId}</h2>
    </div>
  );
};

export default DynamicBlogPage;
